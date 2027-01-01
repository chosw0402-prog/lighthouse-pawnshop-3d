(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var er=1e3,fi=1001,_l=1002,vl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,L=35841,R=35842,z=35843,B=36196,ee=37492,V=37496,te=37488,ne=37489,re=37490,ie=37491,ae=37808,oe=37809,se=37810,ce=37811,H=37812,le=37813,ue=37814,de=37815,fe=37816,pe=37817,me=37818,he=37819,ge=37820,_e=37821,ve=36492,ye=36494,be=36495,xe=36283,Se=36284,Ce=36285,we=36286,Te=2300,Ee=2301,et=2302,tt=2303,U=2400,nt=2401,rt=2402,it=3200,at=`srgb`,W=`srgb-linear`,ot=`linear`,st=`srgb`,ct=7680,lt=35044,ut=2e3;function dt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ft={};function pt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ht(...e){let t=e.join(` `);t in ft||(ft[t]=!0,G(...e))}var gt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yt=1234567,bt=Math.PI/180,xt=180/Math.PI;function St(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vt[e&255]+vt[e>>8&255]+vt[e>>16&255]+vt[e>>24&255]+`-`+vt[t&255]+vt[t>>8&255]+`-`+vt[t>>16&15|64]+vt[t>>24&255]+`-`+vt[n&63|128]+vt[n>>8&255]+`-`+vt[n>>16&255]+vt[n>>24&255]+vt[r&255]+vt[r>>8&255]+vt[r>>16&255]+vt[r>>24&255]).toLowerCase()}function Ct(e,t,n){return Math.max(t,Math.min(n,e))}function wt(e,t){return(e%t+t)%t}function Tt(e,t,n){return(1-n)*e+n*t}function Et(e){return 2**Math.floor(Math.log2(e))}function en(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function tn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function nn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=en(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var rn={DEG2RAD:bt,RAD2DEG:xt,generateUUID:St,clamp:Ct,euclideanModulo:wt,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Tt,damp:function(e,t,n,r){return Tt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(wt(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yt=e);let t=yt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bt},radToDeg:function(e){return e*xt},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Et,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:nn,denormalize:tn},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new J,sn=new an,cn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ht(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ln.makeScale(e,t)),this}rotate(e){return ht(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ln.makeRotation(-e)),this}translate(e,t){return ht(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ln.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ln=new cn,un=new cn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dn=new cn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fn=function(){let e={enabled:!0,workingColorSpace:W,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ot:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[W]:{primaries:t,whitePoint:r,transfer:ot,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:at},outputColorSpaceConfig:{drawingBufferColorSpace:at}},[at]:{primaries:t,whitePoint:r,transfer:st,toXYZ:un,fromXYZ:dn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:at}}}),e}();function pn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function mn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var hn,gn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hn===void 0&&(hn=dt(`canvas`)),hn.width=e.width,hn.height=e.height;let t=hn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=hn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=pn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(pn(t[e]/255)*255):t[e]=pn(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},_n=0,vn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=St(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(yn(r[t].image)):e.push(yn(r[t]))}else e=yn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function yn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?gn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var bn=0,xn=new J,Sn=class e extends _t{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fi,i=fi,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=St(),this.name=``,this.source=new vn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xn).x}get height(){return this.source.getSize(xn).y}get depth(){return this.source.getSize(xn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x-=Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y-=Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null,Sn.DEFAULT_MAPPING=300,Sn.DEFAULT_ANISOTROPY=1;var Cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wn=class extends _t{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Cn(0,0,e,t),this.scissorTest=!1,this.viewport=new Cn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Sn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new vn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tn=class extends wn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},En=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vl,this.minFilter=vl,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vl,this.minFilter=vl,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),i=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ir,e,ar)}lookAt(e,t,n){let r=this.elements;return cr.subVectors(e,t),cr.lengthSq()===0&&(cr.z=1),cr.normalize(),or.crossVectors(n,cr),or.lengthSq()===0&&(Math.abs(n.z)===1?cr.x+=1e-4:cr.z+=1e-4,cr.normalize(),or.crossVectors(n,cr)),or.normalize(),sr.crossVectors(cr,or),r[0]=or.x,r[4]=sr.x,r[8]=cr.x,r[1]=or.y,r[5]=sr.y,r[9]=cr.y,r[2]=or.z,r[6]=sr.z,r[10]=cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),s=nr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rr.copy(this);let c=1/a,l=1/o,u=1/s;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,t.setFromRotationMatrix(rr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ut,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ut,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new J,rr=new tr,ir=new J(0,0,0),ar=new J(1,1,1),or=new J,sr=new J,cr=new J,lr=new tr,ur=new an,dr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ur.setFromEuler(this),this.setFromQuaternion(ur,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER=`XYZ`;var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pr=0,mr=new J,hr=new an,gr=new tr,_r=new J,vr=new J,yr=new J,br=new an,xr=new J(1,0,0),Sr=new J(0,1,0),Cr=new J(0,0,1),wr={type:`added`},Tr={type:`removed`},Er={type:`childadded`,child:null},ei={type:`childremoved`,child:null},ti=!0,ni=!0,ri=class e extends _t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=St(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new dr,r=new an,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tr},normalMatrix:{value:new cn}}),this.matrix=new tr,this.matrixWorld=new tr,this.matrixAutoUpdate=ti,this.matrixWorldAutoUpdate=ni,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(Sr,e)}rotateZ(e){return this.rotateOnAxis(Cr,e)}translateOnAxis(e,t){return mr.copy(e).applyQuaternion(this.quaternion),this.position.add(mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(Sr,e)}translateZ(e){return this.translateOnAxis(Cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(vr,_r,this.up):gr.lookAt(_r,vr,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(gr),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?K(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,yr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,br,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ht(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ht(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ht(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ht(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni=e}};ri.DEFAULT_UP=new J(0,1,0);var ii=class extends ri{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ai={type:`move`},oi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ai)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ci={h:0,s:0,l:0},li={h:0,s:0,l:0};function ui(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fn.workingColorSpace){return this.r=e,this.g=t,this.b=n,fn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fn.workingColorSpace){if(e=wt(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ui(i,r,e+1/3),this.g=ui(i,r,e),this.b=ui(i,r,e-1/3)}return fn.colorSpaceToWorking(this,r),this}setStyle(e,t=at){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=si[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return fn.workingToColorSpace(di.copy(this),e),Math.round(Ct(di.r*255,0,255))*65536+Math.round(Ct(di.g*255,0,255))*256+Math.round(Ct(di.b*255,0,255))}getHexString(e=at){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fn.workingColorSpace){fn.workingToColorSpace(di.copy(this),t);let n=di.r,r=di.g,i=di.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fn.workingColorSpace){return fn.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=at){fn.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,r=di.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(li),ci.s===0&&(ci.h=li.h),li.s===0&&(li.h=ci.h);let n=Tt(ci.h,li.h,t),r=Tt(ci.s,li.s,t),i=Tt(ci.l,li.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Y;Y.NAMES=si;var t=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},pi=class extends ri{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new J,hi=new J,gi=new J,_i=new J,vi=new J,yi=new J,bi=new J,xi=new J,Si=new J,Ci=new J,wi=new Cn,Ti=new Cn,Ei=new Cn,ea=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mi.subVectors(r,t),hi.subVectors(n,t),gi.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(hi),s=mi.dot(gi),c=hi.dot(hi),l=hi.dot(gi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_i)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_i.x),s.addScaledVector(a,_i.y),s.addScaledVector(o,_i.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wi.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),wi.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,i.x),a.addScaledVector(Ti,i.y),a.addScaledVector(Ei,i.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),hi.subVectors(e,t),mi.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),mi.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vi.subVectors(r,n),yi.subVectors(i,n),xi.subVectors(e,n);let s=vi.dot(xi),c=yi.dot(xi);if(s<=0&&c<=0)return t.copy(n);Si.subVectors(e,r);let l=vi.dot(Si),u=yi.dot(Si);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vi,a);Ci.subVectors(e,i);let f=vi.dot(Ci),p=yi.dot(Ci);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),!ga(ha,aa,oa,sa,fa)))return!1;ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return ga(t,aa,oa,sa,fa)?(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ga(t,aa,oa,sa,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new J,new J,new J,new J,new J,new J,new J,new J],ra=new J,ia=new ta,aa=new J,oa=new J,sa=new J,ca=new J,la=new J,ua=new J,da=new J,fa=new J,pa=new J,ma=new J,ha=[1,0,0,0,1,0,0,0,1];function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _a=new J,va=new q,ya=0,ba=class extends _t{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ya++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=lt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:en(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?tn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?nn(e,this.array):Math.round(e*t)}},xa=class extends ba{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sa=class extends ba{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ca=class extends ba{constructor(e,t,n){super(new Float32Array(e),t,n)}},wa=new ta,Ta=new J,Ea=new J,eo=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ta,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Ea)),this.expandByPoint(Ta.copy(e.center).sub(Ea)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},to=0,no=new tr,ro=new ri,io=new J,ao=new ta,oo=new ta,so=new J,co=new J,lo=new J,uo=class e extends _t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=St(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Sa:xa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return no.makeRotationFromQuaternion(e),this.applyMatrix4(no),this}rotateX(e){return no.makeRotationX(e),this.applyMatrix4(no),this}rotateY(e){return no.makeRotationY(e),this.applyMatrix4(no),this}rotateZ(e){return no.makeRotationZ(e),this.applyMatrix4(no),this}translate(e,t,n){return no.makeTranslation(e,t,n),this.applyMatrix4(no),this}scale(e,t,n){return no.makeScale(e,t,n),this.applyMatrix4(no),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ca(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,ao.min),lo.addVectors(this.boundingBox.max,ao.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(ao.min),this.boundingBox.expandByPoint(ao.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(ao.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(ao.min,oo.min),lo.addVectors(ao.max,oo.max),ao.expandByPoint(co),ao.expandByPoint(lo)):(ao.expandByPoint(oo.min),ao.expandByPoint(oo.max))}ao.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)so.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(so));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)so.fromBufferAttribute(a,t),o&&(io.fromBufferAttribute(e,t),so.add(io)),r=Math.max(r,n.distanceToSquared(so))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ba(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ba(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)so.fromBufferAttribute(e,t),so.normalize(),e.setXYZ(t,so.x,so.y,so.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ba(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=new J,po=new J,mo=new cn,ho=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fo.subVectors(n,t).cross(po.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mo.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},go=0,_o=class extends _t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=St(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ct,this.stencilZFail=ct,this.stencilZPass=ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ho().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vo=new J,yo=new J,bo=new J,xo=new J,So=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vo.copy(this.origin).addScaledVector(this.direction,t),vo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yo.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(yo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=xo.dot(this.direction),s=-xo.dot(bo),c=xo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yo).addScaledVector(bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;vo.subVectors(e.center,this.origin);let n=vo.dot(this.direction),r=vo.dot(vo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,ee=j-P*N,V=M-F*N,te=ee*B-V*z,ne=L*V-R*ee,re=z*R-B*L;if(r){if(te<0||ne<0||re<0)return null}else if((te<0||ne<0||re<0)&&(te>0||ne>0||re>0))return null;let ie=te+ne+re;if(ie===0)return null;let ae=I*(te*D+ne*A+re*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Co=class extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wo=new tr,To=new So,Eo=new eo,es=new J,ts=new J,ns=new J,rs=new J,is=new J,as=new J,os=new J,ss=new q,cs=new q,ls=new q,us=new Cn,ds=new Cn,fs=new J,ps=new J,ms=class extends ri{constructor(e=new uo,t=new Co){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ds.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(us.fromBufferAttribute(a[e],t),o?ds.addScaledVector(us,r):ds.addScaledVector(us.sub(n),r))}n.add(ds)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),To.copy(e.ray).recast(e.near),Eo.containsPoint(To.origin)===!1&&(To.intersectSphere(Eo,es)===null||To.origin.distanceToSquared(es)>(e.far-e.near)**2)||(wo.copy(i).invert(),To.copy(e.ray).applyMatrix4(wo),(n.boundingBox===null||To.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,To)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ts),e.getVertexAttribute(`position`,c,ns),e.getVertexAttribute(`position`,l,rs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ps.copy(s),ps.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ps);return c<n.near||c>n.far?null:{distance:c,point:ps.clone(),object:e}}(e,t,n,r,ts,ns,rs,fs);if(u){let t=new J;ea.getBarycoord(fs,ts,ns,rs,t),i&&(e.getVertexAttribute(`uv`,s,ss),e.getVertexAttribute(`uv`,c,cs),e.getVertexAttribute(`uv`,l,ls),u.uv=new q().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ss),e.getVertexAttribute(`uv1`,c,cs),e.getVertexAttribute(`uv1`,l,ls),u.uv1=new q().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),o&&(e.getVertexAttribute(`normal`,s,is),e.getVertexAttribute(`normal`,c,as),e.getVertexAttribute(`normal`,l,os),u.normal=new J().addScaledVector(is,t.x).addScaledVector(as,t.y).addScaledVector(os,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};ea.getNormal(ts,ns,rs,n.normal),u.face=n,u.barycoord=t}return u}var gs=class extends Sn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=vl,l=vl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_s=class extends ba{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vs=new tr,ys=new tr,bs=[],xs=new ta,Ss=new tr,Cs=new ms,ws=new eo,Ts=class extends ms{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ss)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),xs.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(xs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),ws.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vs),ys.multiplyMatrices(n,vs),Cs.matrixWorld=ys,Cs.raycast(e,bs);for(let e=0,n=bs.length;e<n;e++){let n=bs[e];n.instanceId=i,n.object=this,t.push(n)}bs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new eo,ec=new q(.5,.5),tc=new J,nc=class{constructor(e=new ho,t=new ho,n=new ho,r=new ho,i=new ho,a=new ho){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ut,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476+ec.distanceTo(e.center),Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new tr,ic=class e{constructor(){this.coordinateSystem=ut,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nc),n[e].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ac=class extends _o{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oc=new J,sc=new J,cc=new tr,lc=new So,uc=new eo,dc=new J,fc=new J,pc=class extends ri{constructor(e=new uo,t=new ac){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)oc.fromBufferAttribute(t,e-1),sc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=oc.distanceTo(sc);e.setAttribute(`lineDistance`,new Ca(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),uc.radius+=i,e.ray.intersectsSphere(uc)===!1)return;cc.copy(r).invert(),lc.copy(e.ray).applyMatrix4(cc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=mc(this,e,lc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=mc(this,e,lc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=mc(this,e,lc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=mc(this,e,lc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(oc.fromBufferAttribute(s,i),sc.fromBufferAttribute(s,a),n.distanceSqToSegment(oc,sc,dc,fc)>r)return;dc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dc);if(!(c<t.near||c>t.far))return{distance:c,point:fc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hc=new J,gc=new J,_c=class extends pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hc.distanceTo(gc);e.setAttribute(`lineDistance`,new Ca(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vc=class extends _o{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yc=new tr,bc=new So,xc=new eo,Sc=new J,Cc=class extends ri{constructor(e=new uo,t=new vc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=i,e.ray.intersectsSphere(xc)===!1)return;yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sc.fromBufferAttribute(l,n),wc(Sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sc.fromBufferAttribute(l,a),wc(Sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wc(e,t,n,r,i,a,o){let s=bc.distanceSqToPoint(e);if(s<n){let n=new J;bc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tc=class extends Sn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ec=class extends Sn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},el=class extends Sn{constructor(e,t,n=m,r,i,a,o=vl,s=vl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends el{constructor(e,t=m,n=301,r,i,a=vl,o=vl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class e extends uo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ca(c,3)),this.setAttribute(`normal`,new Ca(l,3)),this.setAttribute(`uv`,new Ca(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},il=class e extends uo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new J,g=new J;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Ca(o,3)),this.setAttribute(`normal`,new Ca(s,3)),this.setAttribute(`uv`,new Ca(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},al=class e extends uo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ca(a,3)),this.setAttribute(`normal`,new Ca(o,3)),this.setAttribute(`uv`,new Ca(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ol=class e extends uo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ca(u,3)),this.setAttribute(`normal`,new Ca(d,3)),this.setAttribute(`uv`,new Ca(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class e extends ol{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cl=class e extends uo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Ca(i,3)),this.setAttribute(`normal`,new Ca(i.slice(),3)),this.setAttribute(`uv`,new Ca(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ll=class e extends cl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ul=new J,dl=new J,fl=new J,pl=new ea,ml=class extends uo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(bt*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=pl;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),pl.getNormal(fl),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=pl[s[e]],d=pl[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(fl.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:fl.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;ul.fromBufferAttribute(i,t),dl.fromBufferAttribute(i,n),u.push(ul.x,ul.y,ul.z),u.push(dl.x,dl.y,dl.z)}this.setAttribute(`position`,new Ca(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},hl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new tr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gl=class extends hl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends gl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yl=new J,bl=new J,xl=new r,Sl=new r,Cl=new r,wl=class extends hl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(bl.subVectors(n[0],n[1]).add(n[0]),s=bl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(yl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=yl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Sl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Cl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(xl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Sl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Cl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(xl.calc(o),Sl.calc(o),Cl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function El(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function eu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var tu=class extends hl{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends hl{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(eu(e,n.x,r.x,i.x,a.x),eu(e,n.y,r.y,i.y,a.y),eu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ru=class extends hl{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends hl{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},au=class extends hl{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(El(e,n.x,r.x,i.x),El(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends hl{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(El(e,n.x,r.x,i.x),El(e,n.y,r.y,i.y),El(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends hl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Tl(a,o.x,s.x,c.x,l.x),Tl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:wl,CubicBezierCurve:tu,CubicBezierCurve3:nu,EllipseCurve:gl,LineCurve:ru,LineCurve3:iu,QuadraticBezierCurve:au,QuadraticBezierCurve3:ou,SplineCurve:su}),lu=class extends hl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},uu=class extends lu{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ru(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new au(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new tu(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new su([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},du=class extends uu{constructor(e){super(e),this.uuid=St(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new uu().fromJSON(n))}return this}};function fu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wu(o))}i.sort(bu);for(let e=0;e<i.length;e++)n=xu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hu(a,o,n,s,c,l,0),o}function pu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=cd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=cd(i/r|0,e[i],e[i+1],a);return a&&nd(a,a.next)&&(ld(a),a=a.next),a}function mu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(nd(n,n.next)||td(n.prev,n,n.next)===0)){if(ld(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Cu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_u(e,r,i,a):gu(e))t.push(c.i,e.i,l.i),ld(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=vu(mu(e),t),hu(e,t,n,r,i,a,2)):o===2&&yu(e,t,n,r,i,a):hu(mu(e),t,n,r,i,a,1);break}}}function gu(e){let t=e.prev,n=e.next;if(td(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Eu(r,o,i,s,a,c,p.x,p.y)&&td(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function _u(e,t,n,r){let i=e.prev,a=e.next;if(td(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Cu(f,p,t,n,r),_=Cu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Eu(o,l,s,u,c,d,v.x,v.y)&&td(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Eu(o,l,s,u,c,d,y.x,y.y)&&td(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Eu(o,l,s,u,c,d,v.x,v.y)&&td(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Eu(o,l,s,u,c,d,y.x,y.y)&&td(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!nd(r,i)&&rd(r,n,n.next,i)&&od(r,i)&&od(i,r)&&(t.push(r.i,n.i,i.i),ld(n),ld(n.next),n=e=i),n=n.next}while(n!==e);return mu(n)}function yu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ed(o,e)){let s=sd(o,e);o=mu(o,o.next),s=mu(s,s.next),hu(o,t,n,r,i,a,0),hu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function xu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(nd(e,n))return n;do{if(nd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Tu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);od(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Su(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=sd(n,e);return mu(r,r.next),mu(n,n.next)}function Su(e,t){return td(e.prev,e,t.prev)<0&&td(t.next,e,e.next)<0}function Cu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Tu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Eu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Tu(e,t,n,r,i,a,o,s)}function ed(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&rd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(od(e,t)&&od(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(td(e.prev,e,t.prev)||td(e,t.prev,t))||nd(e,t)&&td(e.prev,e,e.next)>0&&td(t.prev,t,t.next)>0)}function td(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function nd(e,t){return e.x===t.x&&e.y===t.y}function rd(e,t,n,r){let i=ad(td(e,t,n)),a=ad(td(e,t,r)),o=ad(td(n,r,e)),s=ad(td(n,r,t));return!!(i!==a&&o!==s||i===0&&id(e,n,t)||a===0&&id(e,r,t)||o===0&&id(n,e,r)||s===0&&id(n,t,r))}function id(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ad(e){return e>0?1:e<0?-1:0}function od(e,t){return td(e.prev,e,e.next)<0?td(e,t,e.next)>=0&&td(e,e.prev,t)>=0:td(e,t,e.prev)<0||td(e,e.next,t)<0}function sd(e,t){let n=ud(e.i,e.x,e.y),r=ud(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function cd(e,t,n,r){let i=ud(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ld(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ud(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var dd=class{static triangulate(e,t,n=2){return fu(e,t,n)}},fd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];pd(e),md(n,e);let a=e.length;t.forEach(pd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,md(n,t[e]);let o=dd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function pd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function md(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var hd=class e extends uo{constructor(e=new du([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ca(r,3)),this.setAttribute(`uv`,new Ca(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?gd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;fd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];fd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||K(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=fd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);z(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);z(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=fd.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),z(x.x,x.y,x.z)):z(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),z(x.x,x.y,x.z)):z(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);z(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?z(i.x,i.y+g[s-1].y,g[s-1].x+n):z(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];B(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];B(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];B(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;R(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];R(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function R(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ee(t+r+n,t+i+n,t+i+a,t+r+a)}}}function z(e,t,n){a.push(e),a.push(t),a.push(n)}function B(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);te(o[0]),te(o[1]),te(o[2])}function ee(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);te(s[0]),te(s[1]),te(s[3]),te(s[1]),te(s[2]),te(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function te(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cu[i.type]().fromJSON(i)),new e(r,t.options)}},gd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}},_d=class e extends uo{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Ca(a,3)),this.setAttribute(`uv`,new Ca(o,2)),this.setAttribute(`normal`,new Ca(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vd=class e extends uo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ca(p,3)),this.setAttribute(`normal`,new Ca(m,3)),this.setAttribute(`uv`,new Ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yd=class e extends uo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new J,p=new q;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Ca(s,3)),this.setAttribute(`normal`,new Ca(c,3)),this.setAttribute(`uv`,new Ca(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bd=class e extends uo{constructor(e=new du([new q(0,.5),new q(-.5,-.5),new q(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Ca(r,3)),this.setAttribute(`normal`,new Ca(i,3)),this.setAttribute(`uv`,new Ca(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;fd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];fd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=fd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},xd=class e extends uo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ca(p,3)),this.setAttribute(`normal`,new Ca(m,3)),this.setAttribute(`uv`,new Ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sd=class e extends cl{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cd=class e extends uo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Ca(c,3)),this.setAttribute(`normal`,new Ca(l,3)),this.setAttribute(`uv`,new Ca(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wd=class e extends uo{constructor(e=new ou(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Ca(u,3)),this.setAttribute(`normal`,new Ca(d,3)),this.setAttribute(`uv`,new Ca(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new cu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ef(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ef(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ed(e){let t={};for(let n=0;n<e.length;n++){let r=Td(e[n]);for(let e in r)t[e]=r[e]}return t}function ef(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fn.workingColorSpace}var nf={clone:Td,merge:Ed},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,of=class extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Td(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Cn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new tr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sf=class extends of{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cf=class extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lf=class extends cf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ht(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ht(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},uf=class extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=it,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},df=class extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ff=class extends _o{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new Y(0xffffff),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function pf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gf=class extends hf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:U,endingEnd:U}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nt:i=e,o=2*t-n;break;case rt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case nt:a=e,s=2*n-t;break;case rt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_f=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yf=class extends hf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sf(n,t,g,y,r);i[p]=bf(x,o,_,b,m)}return i}};function bf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pf(t,this.TimeBufferType),this.values=pf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pf(e.times,Array),values:pf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mf(e.settings)&&(n.settings={inTangents:pf(e.settings.inTangents,Array),outTangents:pf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Te:t=this.InterpolantFactoryMethodDiscrete;break;case Ee:t=this.InterpolantFactoryMethodLinear;break;case et:t=this.InterpolantFactoryMethodSmooth;break;case tt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Te;case this.InterpolantFactoryMethodLinear:return Ee;case this.InterpolantFactoryMethodSmooth:return et;case this.InterpolantFactoryMethodBezier:return tt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mf(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mf(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===et,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cf.prototype.ValueTypeName=``,Cf.prototype.TimeBufferType=Float32Array,Cf.prototype.ValueBufferType=Float32Array,Cf.prototype.DefaultInterpolation=Ee;var Ef=class extends Cf{constructor(e,t,n){super(e,t,n)}};Ef.prototype.ValueTypeName=`bool`,Ef.prototype.ValueBufferType=Array,Ef.prototype.DefaultInterpolation=Te,Ef.prototype.InterpolantFactoryMethodLinear=void 0,Ef.prototype.InterpolantFactoryMethodSmooth=void 0;var ep=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`color`;var tp=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}};tp.prototype.ValueTypeName=`number`;var np=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)an.slerpFlat(i,0,a,c-o,a,c,s);return i}},rp=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}};rp.prototype.ValueTypeName=`quaternion`,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Cf{constructor(e,t,n){super(e,t,n)}};ip.prototype.ValueTypeName=`string`,ip.prototype.ValueBufferType=Array,ip.prototype.DefaultInterpolation=Te,ip.prototype.InterpolantFactoryMethodLinear=void 0,ip.prototype.InterpolantFactoryMethodSmooth=void 0;var ap=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}};ap.prototype.ValueTypeName=`vector`;var op={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(sp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!sp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function sp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var cp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},lp=class{constructor(e){this.manager=e===void 0?cp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var up={},dp=class extends Error{constructor(e,t){super(e),this.response=t}},fp=class extends lp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=op.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(up[e]!==void 0){up[e].push({onLoad:t,onProgress:n,onError:r});return}up[e]=[],up[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&G(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=up[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new dp(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{op.add(`file:${e}`,t);let n=up[e];delete up[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=up[e];if(n===void 0)throw this.manager.itemError(e),t;delete up[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},pp=new WeakMap,mp=class extends lp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=op.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=pp.get(a);e===void 0&&(e=[],pp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=dt(`img`);function s(){l(),t&&t(this);let n=pp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}pp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),op.remove(`image:${e}`);let n=pp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}pp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),op.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},hp=class extends lp{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new gs,o=new fp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?K(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new gs;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?fi:t.wrapS,e.wrapT=t.wrapT===void 0?fi:t.wrapT,e.magFilter=t.magFilter===void 0?o:t.magFilter,e.minFilter=t.minFilter===void 0?o:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=c),t.mipmapCount===1&&(e.minFilter=o),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},gp=class extends lp{constructor(e){super(e)}load(e,t,n,r){let i=new Sn,a=new mp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},_p=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vp=class extends _p{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yp=new tr,bp=new J,xp=new J,Sp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new tr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cp=new J,wp=new an,Tp=new J,Ep=class extends ri{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tr,this.projectionMatrix=new tr,this.projectionMatrixInverse=new tr,this.coordinateSystem=ut,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cp,wp,Tp),Tp.x===1&&Tp.y===1&&Tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,wp,Tp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cp,wp,Tp),Tp.x===1&&Tp.y===1&&Tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,wp,Tp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},em=new J,tm=new q,nm=new q,rm=class extends Ep{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xt*2*Math.atan(Math.tan(bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){em.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(em.x,em.y).multiplyScalar(-e/em.z),em.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(em.x,em.y).multiplyScalar(-e/em.z)}getViewSize(e,t){return this.getViewBounds(e,tm,nm),t.subVectors(nm,tm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},im=class extends Sp{constructor(){super(new rm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},am=class extends _p{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new im}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},om=class extends Ep{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sm=class extends Sp{constructor(){super(new om(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cm=class extends _p{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lm=-90,um=1,dm=class extends ri{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rm(lm,um,e,t);r.layers=this.layers,this.add(r);let i=new rm(lm,um,e,t);i.layers=this.layers,this.add(i);let a=new rm(lm,um,e,t);a.layers=this.layers,this.add(a);let o=new rm(lm,um,e,t);o.layers=this.layers,this.add(o);let s=new rm(lm,um,e,t);s.layers=this.layers,this.add(s);let c=new rm(lm,um,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fm=class extends rm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mm(){this._document.hidden===!1&&this.reset()}var hm=RegExp(`[\\[\\]\\.:\\/]`,`g`),gm=`[^\\[\\]\\.:\\/]`,_m=`((?:WC+[\\/:])*)`.replace(`WC`,gm),vm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gm),ym=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gm),bm=RegExp(`^`+_m+`([^\\[\\]:\\/]+)?`+vm+ym+`$`),xm=[`material`,`materials`,`bones`,`map`],Sm=[`__proto__`,`constructor`,`prototype`],Cm=class{constructor(e,t,n){let r=n||wm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hm,``)}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sm.includes(r)||Sm.includes(n.objectIndex)||Sm.includes(i)||Sm.includes(a)){K(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){K(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){K(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wm.Composite=Cm,wm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wm.prototype.GetterByBindingType=[wm.prototype._getValue_direct,wm.prototype._getValue_array,wm.prototype._getValue_arrayElement,wm.prototype._getValue_toArray],wm.prototype.SetterByBindingTypeAndVersioning=[[wm.prototype._setValue_direct,wm.prototype._setValue_direct_setNeedsUpdate,wm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_array,wm.prototype._setValue_array_setNeedsUpdate,wm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_arrayElement,wm.prototype._setValue_arrayElement_setNeedsUpdate,wm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_fromArray,wm.prototype._setValue_fromArray_setNeedsUpdate,wm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tm=new tr,Em=class{constructor(e,t,n=0,r=1/0){this.ray=new So(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):K(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tm),this}intersectObject(e,t=!0,n=[]){return th(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)th(e[r],this,n,t);return n.sort(eh),n}};function eh(e,t){return e.distance-t.distance}function th(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)th(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var nh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),rh=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&G(`DataUtils.toHalfFloat(): Value out of range.`),e=Ct(e,-65504,65504),nh.floatView[0]=e;let t=nh.uint32View[0],n=t>>23&511;return nh.baseTable[n]+((t&8388607)>>nh.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return nh.uint32View[0]=nh.mantissaTable[nh.offsetTable[t]+(e&1023)]+nh.exponentTable[t],nh.floatView[0]}(e)}};function ih(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case z:return Math.max(e,16)*Math.max(t,8)/4;case I:case R:return Math.max(e,8)*Math.max(t,8)/2;case B:case ee:case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case V:case re:case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case H:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case le:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case fe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ge:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _e:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ve:case ye:case be:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ah(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function oh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var sh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ch=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rl(5,5,5),i=new of({name:`CubemapFromEquirect`,uniforms:Td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ms(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new dm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dm(1,10,null),this._boxMesh=new ms(new rl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uh(e,t,n){return new ch(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:W,depthBuffer:n})}function dh(e,t,n){return new of({name:e,uniforms:t,vertexShader:sh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fh(e){return dh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ph(e){return dh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mh=256,hh=256,gh=512,_h=class{constructor(e){this._cubeMapGenerator=new lh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Et(6/i),16),mh),s=Math.min(2*a,hh),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uh(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Et(n),hh),gh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cn}},envmap:{envMap:{value:null},envMapRotation:{value:new cn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cn},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0},uvTransform:{value:new cn}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cn},alphaMap:{value:null},alphaMapTransform:{value:new cn},alphaTest:{value:0}}},vh={basic:{uniforms:Ed([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:sh.meshbasic_vert,fragmentShader:sh.meshbasic_frag},lambert:{uniforms:Ed([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:sh.meshlambert_vert,fragmentShader:sh.meshlambert_frag},phong:{uniforms:Ed([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sh.meshphong_vert,fragmentShader:sh.meshphong_frag},standard:{uniforms:Ed([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sh.meshphysical_vert,fragmentShader:sh.meshphysical_frag},toon:{uniforms:Ed([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:sh.meshtoon_vert,fragmentShader:sh.meshtoon_frag},matcap:{uniforms:Ed([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:sh.meshmatcap_vert,fragmentShader:sh.meshmatcap_frag},points:{uniforms:Ed([X.points,X.fog]),vertexShader:sh.points_vert,fragmentShader:sh.points_frag},dashed:{uniforms:Ed([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sh.linedashed_vert,fragmentShader:sh.linedashed_frag},depth:{uniforms:Ed([X.common,X.displacementmap]),vertexShader:sh.depth_vert,fragmentShader:sh.depth_frag},normal:{uniforms:Ed([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:sh.meshnormal_vert,fragmentShader:sh.meshnormal_frag},sprite:{uniforms:Ed([X.sprite,X.fog]),vertexShader:sh.sprite_vert,fragmentShader:sh.sprite_frag},background:{uniforms:{uvTransform:{value:new cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sh.background_vert,fragmentShader:sh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cn}},vertexShader:sh.backgroundCube_vert,fragmentShader:sh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sh.cube_vert,fragmentShader:sh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sh.equirect_vert,fragmentShader:sh.equirect_frag},distance:{uniforms:Ed([X.common,X.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sh.distance_vert,fragmentShader:sh.distance_frag},shadow:{uniforms:Ed([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:sh.shadow_vert,fragmentShader:sh.shadow_frag}};vh.physical={uniforms:Ed([vh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cn},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cn},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cn},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cn},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cn},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cn}}]),vertexShader:sh.meshphysical_vert,fragmentShader:sh.meshphysical_frag};var yh={r:0,b:0,g:0},bh=new tr,xh=new cn;xh.set(-1,0,0,0,1,0,0,0,1);function Sh(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _h(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(yh,tf(e)),n.buffers.color.setClear(yh.r,yh.g,yh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ms(new rl(1,1,1),new of({name:`BackgroundCubeMaterial`,uniforms:Td(vh.backgroundCube.uniforms),vertexShader:vh.backgroundCube.vertexShader,fragmentShader:vh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xh),l.material.toneMapped=fn.getTransfer(i.colorSpace)!==st,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ms(new vd(2,2),new of({name:`BackgroundMaterial`,uniforms:Td(vh.background.uniforms),vertexShader:vh.background.vertexShader,fragmentShader:vh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fn.getTransfer(i.colorSpace)!==st,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Ch(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Th(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Eh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ho,s=new cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eg=256,tg=3,ng=20,rg=256,ig=16,ag=3,og=new J,sg=new Y,cg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=og}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sg));let h=new dm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uh(e,!1,!1),n=Math.log2(e)-tg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rg}u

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
	`),this._integrationMaterial=dh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ig}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ig);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ag)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new cg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ch(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ug(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ht(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Sa:xa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}}}function mg(e,t,n){let r=new WeakMap,i=new Cn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new En(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _g(e,t,n,r,i,a){let o=new Tn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uo;u.setAttribute(`position`,new Ca([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ca([0,2,0,0,2,0],2));let d=new sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ms(u,d),p=new om(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Tn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new el(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vg=new Sn,yg=new el(1,1),bg=new tl(1),xg=new En,Sg=new e,Cg=new Tc,wg=[],Tg=[],Eg=new Float32Array(16),e_=new Float32Array(9),t_=new Float32Array(4);function n_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wg[i];if(a===void 0&&(a=new Float32Array(i),wg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function r_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function i_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function a_(e,t){let n=Tg[t];n===void 0&&(n=new Int32Array(t),Tg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function o_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r_(n,t))return;e.uniform2fv(this.addr,t),i_(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(r_(n,t))return;e.uniform3fv(this.addr,t),i_(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r_(n,t))return;e.uniform4fv(this.addr,t),i_(n,t)}}function u_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),i_(n,t)}else{if(r_(n,r))return;t_.set(r),e.uniformMatrix2fv(this.addr,!1,t_),i_(n,r)}}function d_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),i_(n,t)}else{if(r_(n,r))return;e_.set(r),e.uniformMatrix3fv(this.addr,!1,e_),i_(n,r)}}function f_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(r_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),i_(n,t)}else{if(r_(n,r))return;Eg.set(r),e.uniformMatrix4fv(this.addr,!1,Eg),i_(n,r)}}function p_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r_(n,t))return;e.uniform2iv(this.addr,t),i_(n,t)}}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r_(n,t))return;e.uniform3iv(this.addr,t),i_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r_(n,t))return;e.uniform4iv(this.addr,t),i_(n,t)}}function __(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(r_(n,t))return;e.uniform2uiv(this.addr,t),i_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(r_(n,t))return;e.uniform3uiv(this.addr,t),i_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(r_(n,t))return;e.uniform4uiv(this.addr,t),i_(n,t)}}function x_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function S_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?x_(yg):vg,n.setTexture2D(t||a,i)}function C_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sg,i)}function w_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?x_(bg):Cg,n.setTextureCube(t||a,i)}function T_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xg,i)}function E_(e,t){e.uniform1fv(this.addr,t)}function e1(e,t){let n=n_(t,this.size,2);e.uniform2fv(this.addr,n)}function t1(e,t){let n=n_(t,this.size,3);e.uniform3fv(this.addr,n)}function n1(e,t){let n=n_(t,this.size,4);e.uniform4fv(this.addr,n)}function r1(e,t){let n=n_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i1(e,t){let n=n_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a1(e,t){let n=n_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o1(e,t){e.uniform1iv(this.addr,t)}function s1(e,t){e.uniform2iv(this.addr,t)}function c1(e,t){e.uniform3iv(this.addr,t)}function l1(e,t){e.uniform4iv(this.addr,t)}function u1(e,t){e.uniform1uiv(this.addr,t)}function d1(e,t){e.uniform2uiv(this.addr,t)}function f1(e,t){e.uniform3uiv(this.addr,t)}function p1(e,t){e.uniform4uiv(this.addr,t)}function m1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i),o;r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?x_(yg):vg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i);r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sg,a[e])}function g1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i),o;r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?x_(bg):Cg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _1(e,t,n){let r=this.cache,i=t.length,a=a_(n,i);r_(r,a)||(e.uniform1iv(this.addr,a),i_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xg,a[e])}var v1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return o_;case 35664:return s_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return h_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}(t.type)}},y1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return E_;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return r1;case 35675:return i1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return s1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}(t.type)}},b1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x1=/(\w+)(\])?(\[|\.)?/g;function S1(e,t){e.seq.push(t),e.map[t.id]=t}function C1(e,t,n){let r=e.name,i=r.length;for(x1.lastIndex=0;;){let a=x1.exec(r),o=x1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S1(n,l===void 0?new v1(s,e,t):new y1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b1(s),S1(n,e)),n=e}}}var w1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E1=37297,e0=0,t0=new cn;function n0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i0=new J;function a0(e){return e!==``}function o0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function l0(e){return e.replace(c0,u0)}function u0(e,t){let n=sh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l0(n)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f0(e){return e.replace(d0,p0)}function p0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g0={302:`ENVMAP_MODE_REFRACTION`},_0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a0).join(`
`)).length>0&&(g+=`
`)):(h=[m0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a0).join(`
`),g=[m0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r0[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sh.colorspace_pars_fragment,function(e,t){let n=function(e){fn._getMatrix(t0,fn.workingColorSpace,e);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(fn.getTransfer(e)){case ot:return[t,`LinearTransferOETF`];case st:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fn.getLuminanceCoefficients(i0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i0.x.toFixed(4)}, ${i0.y.toFixed(4)}, ${i0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a0).join(`
`)),o=l0(o),o=o0(o,n),o=s0(o,n),s=l0(s),s=o0(s,n),s=s0(s,n),o=f0(o),s=f0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T1(i,i.VERTEX_SHADER,v),x=T1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n0(i,b,`vertex`),n=n0(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y0=0,b0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x0(e),t.set(e,n)),n}},x0=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function S0(e,t,n,r,i,a){let o=new fr,s=new b0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,ee=!!i.bumpMap&&i.wireframe===!1,V=!!i.normalMap,te=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,H=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=ae&&!!i.anisotropyMap,pe=oe&&!!i.clearcoatMap,me=oe&&!!i.clearcoatNormalMap,he=oe&&!!i.clearcoatRoughnessMap,ge=se&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,ve=le&&!!i.iridescenceThicknessMap,ye=ue&&!!i.sheenColorMap,be=ue&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=de&&!!i.transmissionMap,Te=de&&!!i.thicknessMap,Ee=!!i.gradientMap,et=!!i.alphaMap,tt=i.alphaTest>0,U=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?it.length-1:null,envMapSize:R?it[0].width:null,aoMap:z,lightMap:B,bumpMap:ee,normalMap:V,displacementMap:te,emissiveMap:ne,normalMapObjectSpace:V&&i.normalMapType===1,normalMapTangentSpace:V&&i.normalMapType===0,packedNormalMap:V&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:fe,clearcoat:oe,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:se,diffuseRoughnessMap:ge,dispersion:ce,retroreflection:H,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:ue,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:de,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:U,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:ee&&p(i.bumpMap.channel),normalMapUv:V&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:et&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(V||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||et),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&V===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&fn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&fn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vh[t];n=nf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w0),r.length>1&&r.sort(t||T0),i.length>1&&i.sort(t||T0)}}}function ev(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E0,e.set(t,[i])):n>=r.length?(i=new E0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Y};break;case`SpotLight`:n={position:new J,direction:new J,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var nv=0;function rv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function iv(e){let t=new tv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new tr,o=new tr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(rv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=nv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function av(e){let t=new iv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ov(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new av(e),t.set(n,[a])):r>=i.length?(a=new av(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],uv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],dv=new tr,fv=new J,pv=new J;function mv(e,t,n){let r=new nc,i=new q,a=new q,s=new Cn,c=new uf,l=new df,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new of({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:sv,fragmentShader:cv}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new uo;v.setAttribute(`position`,new ba(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ms(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){G(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Tn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new el(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=vl,f.map.depthTexture.magFilter=vl}else u.isPointLight?(f.map=new ch(i.x),f.map.depthTexture=new tl(i.x,m)):(f.map=new Tn(i.x,i.y),f.map.depthTexture=new el(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=vl,f.map.depthTexture.magFilter=vl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fv.setFromMatrixPosition(u.matrixWorld),e.position.copy(fv),pv.copy(e.position),pv.add(lv[t]),e.up.copy(uv[t]),e.lookAt(pv),e.updateMatrixWorld(),n.makeTranslation(-fv.x,-fv.y,-fv.z),dv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(dv,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new Tn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hv(e,t){let n=new function(){let t=!1,n=new Cn,r=null,i=new Cn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ee(e.DEPTH_TEST):V(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ee(e.STENCIL_TEST):V(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new Cn().fromArray(F),R=new Cn().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ee(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),ee(e.CULL_FACE),re(0);function ee(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function V(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let te={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};te[103]=e.MIN,te[104]=e.MAX;let ne={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(V(e.BLEND),p=!1);else if(p===!1&&(ee(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(te[n],te[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ne[r],ne[i],ne[o],ne[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?V(e.CULL_FACE):(ee(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(ee(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):V(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ee,disable:V,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?V(e.CULL_FACE):ee(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):V(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?ee(e.SCISSOR_TEST):V(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gv(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new q,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):dt(`canvas`)}function C(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ot:fn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){F(e.target)}function P(e){I(e.target)}function F(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function I(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let R=0;function z(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=re(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=fe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(ne(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ee={[er]:e.REPEAT,[fi]:e.CLAMP_TO_EDGE,[_l]:e.MIRRORED_REPEAT},V={[vl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ht(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=vl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:vl),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,V[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,V[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=re(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=fn.getPrimaries(fn.workingColorSpace),r=i.colorSpace===``?null:fn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=fe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ne(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ih(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ih(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function oe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ue(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);de(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?B(i.depthTexture,0):z(i.depthTexture,0);let l=s.__webglTexture,u=ue(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)de(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function H(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(l.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=R;return e>=l.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=z,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=B,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&H(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&de(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),se(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ne(l,o),oe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&H(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=de,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?I(t):F(t))}y.clear(),g.clear()}}function _v(e,t){return{convert:function(n,r=``){let i,a=fn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,bv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new of({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ms(new vd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xv=class extends _t{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new bv,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new q,k=null,A=null,j=new rm;j.viewport=new Cn;let M=new rm;M.viewport=new Cn;let N=[j,M],P=new fm,F=null,I=null;function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,z);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function z(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,z),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Tn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new el(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Tn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;B(P,i);for(let e=0;e<a.length;e++)B(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let ee=null,V=new ah;V.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new rm,o.layers.enable(n),o.viewport=new Cn,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new nl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},Sv=new tr,Cv=new cn;Cv.set(-1,0,0,0,1,0,0,0,1);function wv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Tv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ey=null,ty=class{constructor(e={}){let{canvas:t=function(){let e=dt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,F=[],I=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,z=!1,B=null,ee=null,V=null,te=null;this._outputColorSpace=at;let ne=0,re=0,ie=null,ae=-1,oe=null,se=new Cn,ce=new Cn,H=null,le=new Y(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new Cn(0,0,de,fe),_e=new Cn(0,0,de,fe),ve=!1,ye=new nc,be=new ic,xe=!1,Se=!1,Ce=new tr,we=new J,Te=new Cn,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return ie===null?pe:1}let U=n;function nt(e,n){return t.getContext(e,n)}let rt,it,W,ot,st,ct,lt,ft,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,q,!1),t.addEventListener(`webglcontextrestored`,an,!1),t.addEventListener(`webglcontextcreationerror`,on,!1),U===null){let t=`webgl2`;if((U=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,q,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),K(`WebGLRenderer: `+e.message),e}function nn(){rt=new ug(U),rt.init(),Et=new _v(U,rt),it=new Th(U,rt,e,Et),W=new hv(U,rt),it.reversedDepthBuffer&&b&&W.buffers.depth.setReversed(!0),ee=U.createFramebuffer(),V=U.createFramebuffer(),te=U.createFramebuffer(),ot=new pg(U),st=new C0,ct=new gv(U,rt,W,st,it,Et,ot),lt=new lg(R),ft=new oh(U),en=new Ch(U,ft),mt=new dg(U,ft,ot,en),ht=new hg(U,mt,ft,en,ot),Ct=new mg(U,it,ct),bt=new Eh(st),gt=new S0(R,lt,rt,it,en,bt),_t=new wv(R,st),vt=new ev,yt=new ov(rt),St=new Sh(R,lt,W,ht,S,u),xt=new mv(R,ht,it),tn=new Tv(U,ot,it,W),wt=new wh(U,rt,ot),Tt=new fg(U,rt,ot),ot.programs=gt.programs,R.capabilities=it,R.extensions=rt,R.properties=st,R.renderLists=vt,R.shadowMap=xt,R.state=W,R.info=ot}C!==1009&&(L=new _g(C,t.width,t.height,s,r,i));let rn=new xv(R,U);function q(e){e.preventDefault(),pt(`WebGLRenderer: Context Lost.`),z=!0}function an(){pt(`WebGLRenderer: Context Restored.`),z=!1;let e=ot.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;nn(),ot.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function on(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=st.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),st.remove(e)}(t)}function cn(e,t,n,r){B!==null&&e.isNodeMaterial&&B.setObject(r,e),xe===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.xr=rn,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&e!==pe&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){rn.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}L.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),W.viewport(se.copy(ge).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),W.scissor(ce.copy(_e).multiplyScalar(tt()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){W.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ie!==null){let t=ie.texture.format;e=w.has(t)}if(e){let e=ie.texture.type,t=T.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,U.clearBufferuiv(U.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,U.clearBufferiv(U.COLOR,0,D))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),B=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,q,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),L!==null&&L.dispose(),St.dispose(),vt.dispose(),yt.dispose(),ct.dispose(),st.dispose(),lt.dispose(),ht.dispose(),mt.dispose(),en.dispose(),tn.dispose(),gt.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,un),rn.removeEventListener(`sessionend`,dn),pn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=Ee),ct.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:fn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=lt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(_=R.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=st.get(r),x=P.state.lights;if(xe===!0&&(Se===!0||e!==oe)){let t=e===oe&&r.id===ae;bt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==bt.numPlanes||b.numIntersection!==bt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===yn(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=st.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):bn(r,t,i),B&&r.isNodeMaterial&&B.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(W.useProgram(w.program)&&(D=E=T=!0),r.id!==ae&&(ae=r.id,E=!0),T||oe!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(U,`projectionMatrix`,e.projectionMatrix),O.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(U,we.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&O.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(U,`sunShadowMap`,x.state.sunShadowMap,ct),x.state.directionalShadowMap.length>0&&O.setValue(U,`directionalShadowMap`,x.state.directionalShadowMap,ct),x.state.spotShadowMap.length>0&&O.setValue(U,`spotShadowMap`,x.state.spotShadowMap,ct),x.state.pointShadowMap.length>0&&O.setValue(U,`pointShadowMap`,x.state.pointShadowMap,ct)),i.isSkinnedMesh){O.setOptional(U,i,`bindMatrix`),O.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(U,`boneTexture`,e.boneTexture,ct))}i.isBatchedMesh&&(O.setOptional(U,i,`batchingTexture`),O.setValue(U,`batchingTexture`,i._matricesTexture,ct),O.setOptional(U,i,`batchingIdTexture`),O.setValue(U,`batchingIdTexture`,i._indirectTexture,ct),O.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(U,`batchingColorTexture`,i._colorsTexture,ct));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ct.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(ey===null&&(ey=new gs(Ev,16,16,k,g),ey.name=`DFG_LUT`,ey.minFilter=o,ey.magFilter=o,ey.wrapS=fi,ey.wrapT=fi,ey.generateMipmaps=!1,ey.needsUpdate=!0),ey)),E){if(O.setValue(U,`toneMappingExposure`,R.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&_t.refreshFogUniforms(A,a),_t.refreshMaterialUniforms(A,r,pe,fe,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}w1.upload(U,xn(b),A,ct)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w1.upload(U,xn(b),A,ct),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(U,`center`,i.center),O.setValue(U,`modelViewMatrix`,i.modelViewMatrix),O.setValue(U,`normalMatrix`,i.normalMatrix),O.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,w),tn.bind(n,w)}}return w}(e,t,n,r,i);W.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=mt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;en.setup(i,r,c,n,l);let _,v=wt;if(l!==null&&(_=ft.get(l),(v=Tt).setIndex(_)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*tt()),v.setMode(U.LINES)):v.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*tt()),i.isLineSegments?v.setMode(U.LINES):i.isLineLoop?v.setMode(U.LINE_LOOP):v.setMode(U.LINE_STRIP)}else i.isPoints?v.setMode(U.POINTS):i.isSprite&&v.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ft.get(l).bytesPerElement:1,o=st.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),B!==null&&B.renderStart(e,t,n),P=yt.get(n),P.init(t),I.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),B!==null&&B.updateLights(P.state.lightsArray),Se=this.localClippingEnabled,(xe=bt.init(this.clippingPlanes,Se))===!0&&bt.setGlobalState(this.clippingPlanes,t),B!==null&&xt.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cn(o,n,t,e),r.add(o)}else cn(i,n,t,e),r.add(i)}}),P=I.pop(),B!==null&&B.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=st.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){pn.stop()}function dn(){pn.start()}let pn=new ah;function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=ht.update(e),a=e.material;a.visible&&N.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,Te.z,s,t)}}else a.visible&&N.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),xe===!0&&bt.setGlobalState(R.clippingPlanes,n),r&&W.viewport(se.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new Tn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fn.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*R.transmissionResolutionScale,o.w*R.transmissionResolutionScale);let s=R.getRenderTarget(),u=R.getActiveCubeFace(),d=R.getActiveMipmapLevel();R.setRenderTarget(a),R.getClearColor(le),(ue=R.getClearAlpha())<1&&R.setClearColor(0xffffff,.5),R.clear(),et&&St.render(n);let f=R.toneMapping;R.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),xe===!0&&bt.setGlobalState(R.clippingPlanes,r),_n(e,n,r),ct.updateMultisampleRenderTarget(a),ct.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ct.updateMultisampleRenderTarget(a),ct.updateRenderTargetMipmap(a))}R.setRenderTarget(s,u,d),R.setClearColor(le,ue),p!==void 0&&(r.viewport=p),R.toneMapping=f}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){B!==null&&i.isNodeMaterial&&B.setObject(e,i),e.onBeforeRender(R,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(R,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,R.renderBufferDirect(n,t,r,i,e,a),i.side=2):R.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(R,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=Ee);let r=st.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=lt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=gt.getUniforms(e),B!==null&&e.isNodeMaterial&&B.build(e,n,s),e.onBeforeCompile(s,R),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=st.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=st.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}pn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){ln=e,rn.setAnimationLoop(e),e===null?pn.stop():pn.start()},rn.addEventListener(`sessionstart`,un),rn.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(z===!0)return;B!==null&&B.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=L!==null&&(ie===null||n)&&L.begin(R,ie);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(R,e,t,ie),P=yt.get(e,I.length),P.init(t),P.state.textureUnits=ct.getTextureUnits(),I.push(P),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ce,ut,t.reversedDepth),Se=this.localClippingEnabled,xe=bt.init(this.clippingPlanes,Se),N=vt.get(e,F.length),N.init(),F.push(N),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=R.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,R.sortObjects)}mn(e,t,0,R.sortObjects),N.finish(),B!==null&&B.updateLights(P.state.lightsArray),R.sortObjects===!0&&N.sort(me,he),(et=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&St.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&bt.beginShadows();let i=P.state.shadowsArray;if(xt.render(i,e,t),xe===!0&&bt.endShadows(),(r&&L.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);et&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(N,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),et&&St.render(e),hn(N,e,t)}ie!==null&&re===0&&(ct.updateMultisampleRenderTarget(ie),ct.updateRenderTargetMipmap(ie)),r&&L.end(R),e.isScene===!0&&e.onAfterRender(R,e,t),en.resetDefaultState(),ae=-1,oe=null,I.pop(),I.length>0?(P=I[I.length-1],ct.setTextureUnits(P.state.textureUnits),xe===!0&&bt.setGlobalState(R.clippingPlanes,P.state.camera)):P=null,F.pop(),N=F.length>0?F[F.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(e,t,n){let r=st.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),st.get(e.texture).__webglTexture=t,st.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=st.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ie=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=st.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),H=e.scissorTest,W.viewport(se),W.scissor(ce),W.setScissorTest(H),ae=-1;return}if(o.__webglFramebuffer===void 0)ct.setupRenderTarget(e);else if(o.__hasExternalTextures)ct.rebindTextures(e,st.get(e.texture).__webglTexture,st.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&st.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ct.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=st.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ct.useMultisampledRTT(e)===!1?st.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),H=e.scissorTest}else se.copy(ge).multiplyScalar(pe).round(),ce.copy(_e).multiplyScalar(pe).round(),H=ve;if(n!==0&&(r=ee),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(se),W.scissor(ce),W.setScissorTest(H),i){let r=st.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=st.get(e.textures[r]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=st.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}ae=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=st.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=st.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Et.convert(u),Et.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ct.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(ct.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ct.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(ct.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=st.get(e),r=st.get(t),h=st.get(n.__renderTarget),g=st.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||st.has(e)){let n=st.get(e),r=st.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,V),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){st.get(e).__webglFramebuffer===void 0&&ct.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ct.setTextureCube(e,0):e.isData3DTexture?ct.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ct.setTexture2DArray(e,0):ct.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){ne=0,re=0,ie=null,W.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ut}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fn._getDrawingBufferColorSpace(e),t.unpackColorSpace=fn._getUnpackColorSpace()}},ny=class extends hp{constructor(e){super(e),this.type=g}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},s=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=rh.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=rh.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=rh.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=rh.toHalfFloat(1)},c=new Uint8Array(e);c.pos=0;let l=r(c),u=l.width,d=l.height,f=i(c.subarray(c.pos),u,d),p,m,_;switch(this.type){case h:_=f.length/4;let e=new Float32Array(_*4);for(let t=0;t<_;t++)a(f,t*4,e,t*4);p=e,m=h;break;case g:_=f.length/4;let t=new Uint16Array(_*4);for(let e=0;e<_;e++)s(f,e*4,t,e*4);p=t,m=g;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:u,height:d,data:p,header:l.string,gamma:l.gamma,exposure:l.exposure,type:m,colorSpace:W,minFilter:o,magFilter:o,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},ry={hint:`{name} · 클릭·R 살펴보기`,hintOpen:` · O 뚜껑`,ui:{titles:[`장부를 펼치다`,`골목의 가짜들`,`납품 상자`,`스승과 제자`,`금요일 마감`],temper:{급함:`[자꾸 문을 본다]`,여유:`[느긋이 기댄다]`,의심:`[팔짱을 낀다]`},band:{push:`[서랍이 이쪽으로 밀려온다]`,hesitate:`[망설인다]`,turn:`[몸을 돌린다]`,close:`[서랍이 닫힌다]`},verdictButtons:[[`진품`,`□ 진품`],[`위작`,`△ 위작`],[`장물`,`◇ 장물 신고`],[`보류`,`○ 판단 보류`]],wantedTitle:`오늘의 수배·유의 안내`,wantedNote:{1:`구항 분실품 및 하벨·오르뎅 위작 주의 (세부 각인은 5번 도록에서 확인).`,2:`오스텐 출처 불명 인장·만년필 유입 주의 (끊긴 원 표식 유의).`,3:`경찰서 수배: 항만 측량 나침반 (케이스 일련번호 9214 대조, 5번 도록 열람).`,4:`경찰서 수배: 모르 은방 촛대 (받침 옆 별 모양 흠집 확인, 5번 도록 열람).`,5:`조합 상환 마감일. 모든 감정서에 근거를 정확히 기록할 것.`}},perf:{calls:`드로우콜`,triangles:`삼각형`,fps:`FPS`,textures:`텍스처 수`,texMB:`텍스처 메모리(추정)`},script:JSON.parse(`{"prologue":["[병원 복도. 새벽 첫 전차 소리.]","간호사: \\"마르트 씨 손녀분이세요? 장부를 펼쳐 놓은 채 쓰러지셨대요.\\"","오토: \\"…가게… 금요일이다.\\"","레나: \\"알아요. 조합 돈, 이천이백. 제가 볼게요.\\"","오토: \\"값부터 말하지 마라. 뒷면부터 봐.\\"","[소금창고 골목 17번지. 셔터가 반쯤 올라간다.]","브루노: \\"열쇠는 화분 밑이다. 삼십 년째 거기야. 도둑도 지겨워서 안 가져가지.\\"","레나: \\"장부 여백에 이 동그라미, 뭐예요? 한쪽이 끊겨 있어요.\\"","브루노: \\"…글쎄다. 손님 온다. 앉아라.\\""],"case":{"C01":{"first":["아버지 시계요. 하벨 공방 거고, 백구십사… 아니, 천팔백구십사년.","배 들어오기 전에 가야 하니, 빨리 좀 봐 주시오."],"clue":"…그 각인까지 보는구먼. 아버지가 거긴 손도 못 대게 했는데.","deal":"됐소. 시계가 밥이 되면 아버지도 뭐라 안 하시겠지.","leave":"그 값이면 배 타고 나가 딴 데 알아보겠소."},"C02":{"first":["아이고, 새 주인이 이렇게 젊네. 이 잔 좀 봐요, 우리 할머니 거라니까.","오르뎅 가마에서 할머니가 손수 받으셨다우. 눈물 날 물건이지."],"clue":"어머, 그 불은 또 뭐람… 잔이 왜 파랗게 웃고 그런대?","deal":"에이, 인심 썼다. 가져가요, 가져가.","leave":"됐어요, 됐어. 우리 할머니를 그 값에는 못 보내지."},"C03":{"first":["실례합니다. 륀 안경점에서 맞춘 안경입니다만.","값을 말씀하시기 전에 근거부터 들려주시면 좋겠습니다."],"clue":"정확합니다. 학생들 답안도 그렇게 꼼꼼히 보면 좋았을 것을.","deal":"타당한 값입니다. 영수증을 한 장 써 주시겠습니까.","leave":"설명이 부족하군요. 안경은 도로 가져가겠습니다."},"C04":{"first":["어이, 금화 하나 바꿔 줘. 등대 새겨진 놈, 천팔백구십사년 거야.","내일 새벽 출항이라 오래 못 기다려."],"clue":"제길, 저울은 못 속이는구먼.","deal":"좋아, 술값은 되겠네. 넘겨.","leave":"됐어! 그 값이면 바다에 던지고 말지."},"C05":{"first":["오토는 아직 병원이라지. 그럼 네가 봐 다오.","우리 영감 인장 반지란다. 겨울을 나야 해서 잠깐 맡기는 거야."],"clue":"그래, 그 자리야. 영감이 늘 엄지로 문지르던 데란다.","deal":"고맙다. 봄에 찾으러 오마.","leave":"오늘은 그냥 끼고 가야겠구나. 손이 허전해서."},"C06":{"first":["저기, 이거… 급하게 처분하래서요. 세레 만년필이래요.","전 그냥 전해만 드리는 거예요. 진짜로."],"clue":"거, 거기 뭐가 찍혀 있어요? 전 몰랐어요.","deal":"그 값이면… 그대로 전할게요. 고맙습니다.","leave":"안 돼요, 빈손으로는… 아니에요, 갈게요."},"C07":{"first":["새 주인 아가씨, 모르 은방 촛대예요. 우리 여관 식당에 서 있던 거.","싸게는 안 돼요. 요즘 내가 사람 말을 잘 안 믿거든."],"clue":"흠, 곰 머리를 알아보네. 장사 헛배운 건 아니구먼.","deal":"좋아요. 방 하나 도배할 돈은 되겠네.","leave":"그만둡시다. 촛대는 밥값이라도 하지, 말값은 못 하겠네."},"C08":{"first":["악사의 마지막 반주를 맡기러 왔소. 피에르트 공방 오르골이라오.","서두를 것 없소. 곡이 끝날 때까지는 앉아 있겠소."],"clue":"아, 그 빠진 음을 들었구려. 나는 쉼표인 줄 알았소.","deal":"좋소, 후렴은 당신 가게에서 울리겠구려.","leave":"그 값은 곡조가 안 맞소. 다음 마을에서 뵙시다."},"C09":{"first":["형 유품이오. 선장이었소. 얼마요.","값만 말하시오. 사연은 됐고."],"clue":"…번호는 왜 보시오.","deal":"셈이 빠르군. 난 여기 온 적 없소.","leave":"신고? 필요 없소. 이리 내시오."},"C10":{"first":["처음 인사드리오. 상회 거리의 마틴 로크요. 할아버님께는 늘 신세를 졌지.","부끄럽지만 이 훈장, 내가 속아 산 게 아닌지 봐 주시겠소?"],"clue":"허, 파도를 세었구려. 그걸 세라고 가르친 분이 계셨지.","deal":"그 값에 두고 가리다. 공부값이라 여기겠소.","leave":"오늘은 도로 가져가겠소. 할아버님께 안부 전해 주시오."},"C11":{"first":["이건… 이건 제 거예요. 어머니가 주신 거.","약값이 사백은 있어야 하는데… 아니, 주시는 대로 받을게요."],"clue":"어머니가 매일 닦으셨어요. 그래서 소리가 그런가 봐요.","deal":"고맙습니다. 누나, 저 드릴 말씀이 있어요. 문 좀 닫아도 돼요?","leave":"괜찮아요. 안 팔게요. …어차피 다 제 잘못이니까."},"C12":{"first":["아가씨, 창고 치우다가 이게 나왔지 뭐예요. 오르뎅 잔.","지난번엔 잘 쳐 줬으니까 이번에도 믿어 볼까나."],"clue":"물결이 속에 있다고? 나는 삼십 년을 닦고도 몰랐네.","deal":"됐어요. 로크 씨한테 가져갈 걸 그랬나 했는데, 여기 오길 잘했네.","leave":"에이, 그 값이면 손님상에 그냥 내놓을래요."},"C13":{"first":["문 닫은 가게 물건을 통째로 떠 왔습니다. 촛대 한 점, 상태 최상.","오늘 현금이면 깎아 드리죠. 내일은 값 오릅니다."],"clue":"흠집요? 오래된 물건에 흠 없으면 그게 이상한 거죠.","deal":"거래 잘하십니다. 영수증은… 굳이 필요 없죠?","leave":"경찰이라니, 장사 그렇게 하시면 골목에 못 남아요."},"C14":{"first":["할아비 가게를 맡더니 눈빛이 제법이구나. 어디 시험해 보자.","삼십 년 낀 카스트 반지다. 값을 불러 봐."],"clue":"…칠십이라. 삼십 년 동안 거꾸로 읽고 살았구나.","deal":"됐다. 그 값이 내 어리석음 값이다.","leave":"됐다, 도로 다오. 아직 들을 준비가 안 됐나 보다."},"C15":{"first":["오늘이 금요일이지. 개국 기념 하벨 시계요. 조합도 반길 물건이오.","천천히 보시오. 그 전에, 당신에게 좋은 이야기가 하나 있소."],"clue":"그 째깍거림을 듣는 사람이 아직 있었구려. 스승님 말고는 없을 줄 알았소.","deal":"그 값에 넘기겠소? 좋소. 진짜와 똑같은 시계에 가짜 값이라.","leave":"당신도 스승님과 똑같군. 내 것은 끝내 인정하지 않는구려."}},"bribe":["로크: \\"조합에 갚을 이천이백, 내가 오늘 내겠소.\\"","로크: \\"당신은 감정서에 '진품'이라고 한 줄만 적으면 되오. 시계는 내가 가져가고.\\"","로크: \\"할아버님 가게요. 종이 한 장보다 무겁지 않겠소?\\""],"epilogue":{"1":["[수사 노트] 청자 잔 굽 안의 끊긴 원. 장부 여백의 그림과 같다.","[병원] 간호사: \\"할아버님이 죽을 반 그릇 드셨어요. 가게 문은 열었냐고 물으시던데요.\\"","[골목] 상회 거리의 로크 씨가 문틈에 따끈한 수프 단지와 쪽지를 두고 갔다. \\"첫날은 누구나 밥을 거르오.\\"","브루노: \\"그 수프… 아니다. 식기 전에 먹어라.\\""],"2":["[수사 노트] 만년필 펜촉에도 같은 원. 심부름을 시킨 사람은 아직 모른다.","[병원] 오토가 소냐의 이름을 듣고 웃었다. \\"그 반지, 잘 넣어 둬라.\\"","[골목] 로크 씨가 낡은 도록 한 권을 빌려주었다. \\"스승님께 물려받은 거요. 당신이 보는 게 맞지.\\"","[골목] 빵집 주인: \\"토비 녀석, 요즘 밤마다 짐을 나르더라고.\\""],"3":["[수사 노트] 오르골 덧판의 원. 파란 끈 상자에도 같은 표시가 있다는 말.","[경찰서] 이다: \\"수배서 두고 갑니다. 신고 한 건이 골목 하나를 살려요.\\"","[병원] 오토는 잠들어 있다. 머리맡에 로크 씨가 보낸 흰 국화가 있다.","[골목] 브루노가 파란 끈 토막을 주워 한참 들여다보다가 주머니에 넣었다."],"4":["[수사 노트] 끊긴 원은 제자 시절의 연습 검인. 연습하던 사람은 마틴 로크.","[병원] 오토: \\"원이 끊긴 자리를 봐라. 그 애는 늘 거기서 손이 떨렸어.\\"","토비: \\"파란 끈 상자요, 로크 아저씨 창고에서 나와요. 약값을 대 주셨어요.\\"","[골목] 상회 거리의 불이 밤새 꺼지지 않았다."],"5":["[수사 노트] 마지막 칸을 채웠다. 남은 건 적은 대로 말하는 일.","[병원] 간호사: \\"오늘은 일어나 앉으셨어요. 장부를 가져다 달래요.\\"","[골목] 조합 직원이 서류 가방을 들고 골목 어귀로 들어선다."]},"epilogueAlt":{"4":"[문틈의 쪽지] \\"파란 끈 상자는 로크 아저씨 창고에서 나와요. 법정엔 못 가요. 미안해요.\\""},"ending":{"good":["[조합 직원이 상환 영수증에 도장을 찍는다.]","이다: \\"창고 열었습니다. 수배품 열한 점, 검인 도구 한 벌.\\"","로크: \\"스승님은 내가 만든 걸 한 번도 좋다 하지 않으셨소.\\"","오토: \\"솜씨는 좋았다. 남의 이름을 새긴 게 싫었던 게지.\\"","[로크가 오래 말을 잃는다. 손목에 수갑이 채워진다.]","토비: \\"증언할게요. 어머니가, 이번엔 도망치지 말래요.\\"","브루노: \\"나도 적어 가시오. 속은 걸 삼십 년 숨긴 죄.\\"","레나: \\"간판 불부터 켤게요. 등대가 꺼져 있었더라고요.\\""],"normal":["[조합 직원이 영수증을 건네고 돌아선다.]","이다: \\"증거가 모자라요. 오늘은 로크를 못 데려갑니다.\\"","레나: \\"장부에는 다 적혀 있어요.\\"","이다: \\"장부에 없는 게 하나 있죠. 법정에 세울 물건.\\"","[상회 거리. 로크가 모자를 살짝 들어 인사한다.]","브루노: \\"가게는 남았다. 그럼 다음이 있는 거야.\\"","오토: \\"문 열어라. 가짜는 또 온다.\\""],"bad":["[조합 직원이 셔터에 압류 종이를 붙인다.]","레나: \\"하루만 더 주시면…\\"","직원: \\"서류에 하루라는 칸은 없습니다.\\"","[장부와 확대경이 나무 상자에 담긴다.]","로크: \\"건물은 내가 맡겠소. 스승님 가게를 남에게 줄 수야 없지.\\"","브루노: \\"상자는 내 제본소에 두마. 버리지는 말아라.\\"","[간판의 등대 그림 위로 새 페인트가 칠해진다.]"],"bribe":["[상환 영수증의 납부인 칸에 '마틴 로크'라고 적혀 있다.]","브루노: \\"가게는 남았구나. …간판은 누구 거냐.\\"","레나: \\"제 거예요. 아직은.\\"","오토: \\"감정서를 보여 다오.\\"","[레나는 서랍을 열지 못한다.]","로크: \\"다음에도 부탁하리다. 한 번 쓴 사람은 두 번도 쓰지.\\""]},"temperOver":{"급함":"아직도요? 난 갑니다.","여유":"흠만 잡는군.","의심":"말이 많구려. 속셈이 있는 게지."}}`),sys:{judged:`[{v} 판정을 듣고 값을 기다린다]`,wrong:`[무슨 상관이냐는 듯 고개를 젓는다]`,counter:`[값이 모자란다는 듯 다음 말을 기다린다]`,accepted:`[로크가 모자를 눌러쓰고 시계를 챙긴다]`}},iy={version:2,currency:`Cr`,start:2020,fixedPerDay:100,normalCash:2200,goodCash:2480,goodRep:70,badRep:20,startRep:50,haggle:{temperPercent:{급함:70,여유:85,의심:80},genuineBonus:10,perFlaw:-10,perForgeryClue:-5,perWrong:5,repStep:`floor((rep-50)/10)`,clamp:[20,100],roundUp:10,fallbackMinClues:2,leaveBelow:.85,maxOffers:2,temperRule:{급함:{scope:`전 케이스`,maxCards:2,over:`leave`},여유:{scope:`진품`,when:`flaws > praise`,effect:`flaw 효과 0, r +5`},의심:{scope:`진품`,freeCards:2,perExtra:10}}},tools:{T1:`확대경`,T2:`정밀 저울`,T3:`UV 램프`,T4:`캘리퍼스`,T5:`각인 도록·수배서`,T6:`두드림 소리`},props:{P01:{name:`회중시계`,maker:`하벨 공방`,weightG:82,size:`지름 48.0mm`,mark:`VH·1894, 문자판 로마자 IV`,triangles:12e3,texture:`2K`},P02:{name:`청자 잔`,maker:`오르뎅 가마`,weightG:210,size:`높이 72.0mm`,mark:`굽 안 물결 3줄`,triangles:8e3,texture:`2K`},P03:{name:`등대 금화`,maker:`벨로니아 조폐국`,weightG:31.1,size:`지름 33.0mm`,mark:`등대 빛줄기 5갈래, 테두리 톱니`,triangles:3e3,texture:`1K`},P04:{name:`인장 반지`,maker:`카스트 금방`,weightG:14,size:`안지름 19.0mm`,mark:`안쪽 V-07`,triangles:6e3,texture:`2K`},P05:{name:`금테 안경`,maker:`륀 안경점`,weightG:28,size:`폭 132.0mm`,mark:`다리 안쪽 RUNE, 일자 나사`,triangles:5e3,texture:`1K`},P06:{name:`은 촛대`,maker:`모르 은방`,weightG:460,size:`높이 210.0mm`,mark:`바닥 곰 머리 검인`,triangles:6e3,texture:`1K`},P07:{name:`오르골`,maker:`피에르트 공방`,weightG:640,size:`가로 160.0mm`,mark:`바닥판 일련번호 4자리, 빗살 18개`,triangles:11e3,texture:`1K`},P08:{name:`만년필`,maker:`세레 필방`,weightG:38,size:`길이 136.0mm`,mark:`펜촉 S자와 별`,triangles:4e3,texture:`1K`},P09:{name:`황동 나침반`,maker:`북항 계기창`,weightG:190,size:`지름 70.0mm`,mark:`뚜껑 안 닻과 제작번호`,triangles:7e3,texture:`1K`},P10:{name:`해난구조 훈장`,maker:`왕립 훈장소`,weightG:24,size:`지름 40.0mm`,mark:`뒷면 수여번호, 파도 7겹`,triangles:3500,texture:`1K`}},cases:[{id:`C01`,day:1,customer:`부두 하역부 한스`,prop:`P01`,claim:`아버지 유품, 하벨 공방 1894년`,ask:540,temper:`급함`,mod:0,answer:`진품`,need:1,clues:[{tool:`T1`,spot:`뒷면 뚜껑 안`,look:`각인 VH·1894가 깊고 균일, 도록과 동일`},{tool:`T2`,spot:`저울 접시`,look:`82g (기준 82g)`},{tool:`T4`,spot:`문자판 테두리`,look:`지름 48.0mm (기준 48.0mm)`}],trap:`용두(태엽 꼭지)의 손때: 매일 감은 흔적이라 값과 무관`,market:600,story:`첫 거래. 할아버지 장부 펼치는 법 안내`,org:!1,range:[330,450],fallbackBase:null,propName:`회중시계`,flaws:[{tool:`T1`,spot:`유리 덮개`,look:`잔흠집이 눈금을 가림`},{tool:`T1`,spot:`뒷뚜껑 경첩`,look:`경첩이 헐거워 뚜껑이 덜 닫힘`}],scriptKey:`case.C01`,weightG:82},{id:`C02`,day:1,customer:`행상 여인 마라`,prop:`P02`,claim:`할머니가 오르뎅 가마에서 직접 받은 잔`,ask:450,temper:`여유`,mod:0,answer:`위작`,need:1,clues:[{tool:`T3`,spot:`굽 둘레`,look:`접착제가 푸른빛 띠로 발광`},{tool:`T2`,spot:`저울 접시`,look:`168g (기준 210g)`},{tool:`T1`,spot:`굽 안 구석`,look:`틈이 벌어진 작은 원(5시 방향) 찍힘, 물결은 2줄`}],trap:`유약의 실금: 진품에도 생기는 무늬`,market:100,story:`끊긴 원 첫 등장. 장부 여백에 같은 그림`,org:!0,range:[50,80],fallbackBase:100,propName:`청자 잔`,flaws:[],scriptKey:`case.C02`,weightG:168},{id:`C03`,day:1,customer:`퇴직 교사 페터`,prop:`P05`,claim:`륀 안경점 맞춤 안경`,ask:180,temper:`의심`,mod:0,answer:`진품`,need:1,clues:[{tool:`T1`,spot:`경첩`,look:`일자 나사 2개, 도록과 동일`},{tool:`T5`,spot:`다리 안쪽`,look:`RUNE 각인 글꼴 일치`},{tool:`T4`,spot:`정면 폭`,look:`132.0mm (기준 132.0mm)`}],trap:`안경집에 적힌 다른 사람 이름: 물려받은 집일 뿐`,market:200,story:`브루노가 도구 사용법을 알려 줌`,org:!1,range:[110,150],fallbackBase:null,propName:`금테 안경`,flaws:[{tool:`T1`,spot:`콧대 받침`,look:`녹청이 파고들어 도금이 벗겨짐`},{tool:`T1`,spot:`오른쪽 다리`,look:`땜질로 이은 수리 자국`}],scriptKey:`case.C03`,weightG:28},{id:`C04`,day:2,customer:`선원 요리크`,prop:`P03`,claim:`1894년 등대 금화`,ask:720,temper:`급함`,mod:0,answer:`위작`,need:1,clues:[{tool:`T2`,spot:`저울 접시`,look:`24.8g (기준 31.1g)`},{tool:`T1`,spot:`테두리`,look:`톱니가 얕고 끊김`},{tool:`T6`,spot:`나무판에 떨어뜨리기`,look:`맑은 울림 없이 둔탁`}],trap:`앞면의 검은 변색: 진품에도 생김`,market:90,story:`요리크가 '상회 거리 좌판'에서 샀다고 흘림(상회 이름은 안 나옴)`,org:!1,range:[50,70],fallbackBase:90,propName:`등대 금화`,flaws:[],scriptKey:`case.C04`,weightG:24.8},{id:`C05`,day:2,customer:`과부 소냐 하겐`,prop:`P04`,claim:`남편의 인장 반지`,ask:420,temper:`여유`,mod:-5,answer:`진품`,need:2,clues:[{tool:`T1`,spot:`반지 안쪽`,look:`V-07 각인, 마모가 둘레와 자연스럽게 이어짐`},{tool:`T3`,spot:`보석 받침`,look:`발광 없음(접착제 없음)`},{tool:`T2`,spot:`저울 접시`,look:`14.0g (기준 14.0g)`}],trap:`반지 안쪽의 결혼 날짜(1913·5·12): 주문할 때 새긴 것이라 값과 무관`,market:480,story:`소냐가 남편과 오토의 옛 인연을 이야기`,org:!1,range:[270,360],fallbackBase:null,propName:`인장 반지`,flaws:[{tool:`T1`,spot:`보석 모서리`,look:`보석 한쪽이 깨짐`},{tool:`T1`,spot:`반지 뒤쪽`,look:`크기를 줄이느라 잘라 붙인 이음매`}],scriptKey:`case.C05`,weightG:14},{id:`C06`,day:2,customer:`심부름꾼 토비 렌`,prop:`P08`,claim:`주인이 급히 처분하라는 세레 만년필`,ask:300,temper:`급함`,mod:5,answer:`위작`,need:2,clues:[{tool:`T1`,spot:`펜촉`,look:`S자 옆 별이 없고 끊긴 원이 찍힘`},{tool:`T2`,spot:`저울 접시`,look:`29g (기준 38g)`},{tool:`T4`,spot:`몸통 끝`,look:`길이 133.0mm (기준 136.0mm)`}],trap:`몸통의 이니셜 새김: 주인 표시일 뿐 근거 아님`,market:40,story:`토비가 누구 심부름인지 말을 흐림`,org:!0,range:[20,30],fallbackBase:40,propName:`만년필`,flaws:[],scriptKey:`case.C06`,weightG:29},{id:`C07`,day:3,customer:`여관 주인 그레타`,prop:`P06`,claim:`모르 은방 촛대 한 점`,ask:660,temper:`의심`,mod:0,answer:`진품`,need:2,clues:[{tool:`T5`,spot:`바닥`,look:`곰 머리 검인이 도록과 일치`},{tool:`T2`,spot:`저울 접시`,look:`458g (기준 460g, 오차 2% 안)`},{tool:`T6`,spot:`몸통 두드림`,look:`길게 이어지는 맑은 울림`}],trap:`검게 앉은 은때: 위작처럼 보이나 진품의 산화`,market:720,story:`그레타가 로크 씨의 인심을 칭찬(난롯기름을 보내 줌)`,org:!1,range:[400,540],fallbackBase:null,propName:`은 촛대`,flaws:[{tool:`T5`,spot:`도록 촛대 항목`,look:`본래 두 점이 한 벌인데 짝이 없음`},{tool:`T1`,spot:`받침 가장자리`,look:`떨어뜨려 생긴 찌그러짐`}],scriptKey:`case.C07`,weightG:458},{id:`C08`,day:3,customer:`악사 빌렘`,prop:`P07`,claim:`피에르트 공방 오르골`,ask:780,temper:`여유`,mod:5,answer:`위작`,need:2,clues:[{tool:`T1`,spot:`바닥판`,look:`일련번호 위에 덧판, 덧판 모서리에 끊긴 원`},{tool:`T6`,spot:`태엽 재생`,look:`빗살 2개가 빠진 소리, 눈으로 세면 16개`},{tool:`T2`,spot:`저울 접시`,look:`540g (기준 640g)`}],trap:`상자 칠의 벗겨짐: 진위와 무관`,market:120,story:`끊긴 원 상자를 파란 끈으로 묶어 나르더라는 증언`,org:!0,range:[60,90],fallbackBase:120,propName:`오르골`,flaws:[],scriptKey:`case.C08`,weightG:540},{id:`C09`,day:3,customer:`외투 입은 낯선 남자`,prop:`P09`,claim:`선장이던 형의 나침반`,ask:390,temper:`급함`,mod:0,answer:`장물`,need:2,clues:[{tool:`T5`,spot:`수배서 3번`,look:`도난 나침반 제작번호 2281과 뚜껑 번호 일치`},{tool:`T1`,spot:`뚜껑 안`,look:`번호 옆에 긁어 지우려 한 새 자국`},{tool:`T3`,spot:`뚜껑 바깥`,look:`경찰 확인용 형광 도장 "항만청 비품" 발광`}],trap:`닻 각인이 선명함: 물건 자체는 진짜라 속기 쉬움`,market:0,story:`이다 조사관이 수배서를 두고 감`,org:!1,range:[0,0],fallbackBase:null,propName:`황동 나침반`,flaws:[],scriptKey:`case.C09`,weightG:190},{id:`C10`,day:4,customer:`신사 마틴 로크`,prop:`P10`,claim:`왕립 해난구조 훈장 원본`,ask:900,temper:`의심`,mod:5,answer:`위작`,need:2,clues:[{tool:`T5`,spot:`뒷면 번호`,look:`수여번호 0412는 도록에 "회수·폐기" 표기`},{tool:`T1`,spot:`파도 무늬`,look:`6겹 (기준 7겹)`},{tool:`T4`,spot:`지름`,look:`38.5mm (기준 40.0mm)`}],trap:`새것 같은 광택의 상자와 증명서: 종이는 근거 아님`,market:80,story:`로크가 첫 손님 자격으로 방문, '속아 산 것 같다'며 감정 의뢰. 반전 1: 오토의 옛 제자`,org:!1,range:[40,60],fallbackBase:80,propName:`해난구조 훈장`,flaws:[],scriptKey:`case.C10`,weightG:24},{id:`C11`,day:4,customer:`토비 렌`,prop:`P03`,claim:`어머니가 남긴 진짜 금화`,ask:660,temper:`급함`,mod:-15,answer:`진품`,need:3,clues:[{tool:`T2`,spot:`저울 접시`,look:`31.0g (기준 31.1g, 오차 2% 안)`},{tool:`T1`,spot:`등대`,look:`빛줄기 5갈래, 톱니 균일`},{tool:`T6`,spot:`나무판에 떨어뜨리기`,look:`맑고 긴 울림`}],trap:`뒷면에 긁힌 끊긴 원: 토비가 표시로 새긴 얕은 긁힘(타각 아님)`,market:720,story:`선택 1: 토비 어머니 금화의 값. 반전 2: 운반책 고백`,org:!1,range:[400,540],fallbackBase:null,propName:`등대 금화`,flaws:[{tool:`T1`,spot:`테두리 위쪽`,look:`목걸이 고리를 땜질했던 자국`},{tool:`T1`,spot:`앞면 높은 부분`,look:`손에 닳아 빛줄기 끝이 뭉개짐`}],scriptKey:`case.C11`,weightG:31},{id:`C12`,day:4,customer:`그레타`,prop:`P02`,claim:`창고에서 나온 오르뎅 잔`,ask:510,temper:`여유`,mod:0,answer:`진품`,need:2,clues:[{tool:`T1`,spot:`굽 안`,look:`물결 3줄이 유약 아래에 있음`},{tool:`T3`,spot:`굽 둘레`,look:`발광 없음`},{tool:`T2`,spot:`저울 접시`,look:`212g (기준 210g, 오차 2% 안)`}],trap:`유약의 실금: 진품에도 생기는 무늬`,market:560,story:`오토의 병원 전갈: "원이 끊긴 자리를 봐라"`,org:!1,range:[310,420],fallbackBase:null,propName:`청자 잔`,flaws:[{tool:`T1`,spot:`입술`,look:`금가루로 때운 수리 자국`},{tool:`T1`,spot:`굽 바닥`,look:`굽 한 귀퉁이 이 빠짐`}],scriptKey:`case.C12`,weightG:212},{id:`C13`,day:5,customer:`중개인 니콜`,prop:`P06`,claim:`폐업 상점에서 인수한 촛대`,ask:600,temper:`급함`,mod:0,answer:`장물`,need:3,clues:[{tool:`T5`,spot:`수배서 7번`,look:`구항 성당 촛대: 곰 검인 + 받침 옆 별 모양 흠`},{tool:`T1`,spot:`받침 옆`,look:`수배서 그림과 같은 별 모양 흠`},{tool:`T4`,spot:`높이`,look:`210.0mm, 수배서 기재와 동일`}],trap:`곰 검인·무게 모두 정상: 진품이라 사고 싶어짐`,market:0,story:`장물 경로가 로크 상회 창고로 이어짐`,org:!1,range:[0,0],fallbackBase:null,propName:`은 촛대`,flaws:[],scriptKey:`case.C13`,weightG:460},{id:`C14`,day:5,customer:`브루노 카일`,prop:`P04`,claim:`내가 30년 지닌 카스트 반지(네 눈을 시험하마)`,ask:360,temper:`여유`,mod:0,answer:`위작`,need:3,clues:[{tool:`T1`,spot:`반지 안쪽`,look:`V-70 각인(숫자 뒤바뀜)`},{tool:`T3`,spot:`보석 받침`,look:`접착제 푸른 발광`},{tool:`T2`,spot:`저울 접시`,look:`12.1g (기준 14.0g)`}],trap:`자연스러운 마모: 오래 지녔어도 위작일 수 있음`,market:50,story:`브루노가 오래전 로크에게 속았음을 털어놓음`,org:!1,range:[30,40],fallbackBase:50,propName:`인장 반지`,flaws:[],scriptKey:`case.C14`,weightG:12.1},{id:`C15`,day:5,customer:`마틴 로크`,prop:`P01`,claim:`개국 기념 하벨 시계, 조합 담보로도 통할 물건`,ask:1500,temper:`의심`,mod:5,answer:`위작`,need:3,clues:[{tool:`T1`,spot:`태엽 장치`,look:`덮개는 진짜, 장치판에 끊긴 원 타각`},{tool:`T2`,spot:`저울 접시`,look:`76g (기준 82g)`},{tool:`T6`,spot:`귀 대고 째깍 소리`,look:`기준 초당 5회보다 느린 4회, 도록에 기준 기재`}],trap:`뒷뚜껑 VH·1894 각인과 지름 48.0mm는 진짜: 겉만 보면 진품`,market:160,story:`선택 2: 로크의 눈감아 달라는 제안. 결전 판정`,org:!0,range:[80,120],fallbackBase:160,propName:`회중시계`,flaws:[],scriptKey:`case.C15`,weightG:76}],reputation:{correct:3,correctStolen:5,wrong:-5,hold:-1,perPraise:2,praiseMax:4,inRange:1,belowRange:-2,leave:-3,wrong2:-5,stolenBought:-15,acceptBribe:-10},debt:2200,endingCashTiming:`5일차 마감 정산 후, 상환 차감 전`,choices:{toby_fair:{case:`C11`,rule:`C11을 400 Cr 이상에 매입하면 참`},bribe:{case:`C15`,rule:`수락 시 C15 매입 없음, 상환 면제 처리, 평판 -10, 좋음 엔딩 불가`}},examples:[{case:`C01`,input:{praise:1,flaws:1},r:70,base:540,L:380},{case:`C05`,input:{flaws:2},r:95,base:420,L:400},{case:`C07`,input:{praise:3,flaws:2},r:100,base:660,L:660},{case:`C08`,input:{n:2,rep:53},r:80,base:120,L:100},{case:`C15`,input:{n:2,f:1,rep:60},r:79,base:160,L:130}],paths:{모범:{cash:2890,rep:100,spent:2550,got:3920,end:`좋음`},대충:{cash:2200,rep:95,spent:2600,got:3280,end:`보통`},돈만:{cash:3130,rep:100,spent:2310,got:3920,end:`보통`},무분별:{cash:-60,rep:8,spent:4530,got:2950,end:`나쁨`},"조금 서툰 모범":{cash:2480,rep:100,spent:2960,got:3920,end:`좋음`},"정직한 대충":{cash:2200,rep:100,spent:2600,got:3280,end:`보통`}},confirmed:{date:`2026-12-29`,musicBoxSerial:`3172`,musicBoxPlate:`7048`,glassesCaseName:`E. Dorn`,penInitials:`J.M.`,medalRefNo:`0238`,note:`Step 04 임시값을 클라 검토에서 확정`}},ay=new J;function oy(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ay.copy(t),ay[r]=0,ay.normalize();let l=.5*o/(o+s),u=1-ay.angleTo(e)/c;return Math.sign(ay[n])===1?u*l:s/(o+s)+l+l*(1-u)}var sy=class e extends rl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new J,c=new J,l=new J(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new J,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=oy(m,c,`z`,`y`,i,n),f[a+1]=1-oy(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-oy(m,c,`z`,`y`,i,n),f[a+1]=1-oy(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-oy(m,c,`x`,`z`,i,e),f[a+1]=oy(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-oy(m,c,`x`,`z`,i,e),f[a+1]=1-oy(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-oy(m,c,`x`,`y`,i,e),f[a+1]=1-oy(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=oy(m,c,`x`,`y`,i,e),f[a+1]=1-oy(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function cy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new uo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ly(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ly(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ly(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ba(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function uy(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function Z(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);return n&&(i.fillStyle=n,i.fillRect(0,0,e,t)),[r,i]}var dy={low:!1,post:!1},fy=new WeakMap;function Q(e,{srgb:t=!1,repeat:n}={}){let r=function(e){let t=1024/Math.max(e.width,e.height);if(!dy.low||t>=1)return e;let[n,r]=Z(Math.round(e.width*t),Math.round(e.height*t));return r.drawImage(e,0,0,n.width,n.height),n}(e),i=r instanceof HTMLCanvasElement?new Ec(r):new Sn(r);i.needsUpdate=!0,i.colorSpace=t?at:``,i.anisotropy=8;let a=`${t}|${!!n}`,o=fy.get(r)??fy.set(r,{}).get(r);return r instanceof HTMLImageElement&&(o[a]?i.source=o[a]:o[a]=i.source),n&&(i.wrapS=i.wrapT=er,i.repeat.set(...n)),i}function $(e,t,n,r,i,a,o,s){for(let c=0;c<i;c++){let i=r()*t,c=r()*n,l=o+r()*(s-o),u=e.createRadialGradient(i,c,0,i,c,l);u.addColorStop(0,a),u.addColorStop(1,`rgba(128,128,128,0)`),e.fillStyle=u,e.fillRect(i-l,c-l,l*2,l*2)}}function py(e,t,n,r,i,a,o,s=1){e.strokeStyle=a,e.lineWidth=s;for(let a=0;a<i;a++){let i=r()*t,a=r()*n,s=(r()-.5)*1.2,c=o*(.2+r());e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(s)*c*.5,a+Math.sin(s)*c*.5+(r()-.5)*6,i+Math.cos(s)*c,a+Math.sin(s)*c),e.stroke()}}function my(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(i()*Math.PI),e.strokeStyle=a,e.lineWidth=r*.035;for(let t=1;t<12;t++)e.beginPath(),e.ellipse((i()-.5)*3,(i()-.5)*3,r*t/12,r*t/9,0,i()*2,i()*2+4.6),e.stroke();e.restore()}var hy=(e,t)=>new q(e,t);function gy(e){let t=new ii;return{group:t,std:t=>new cf({metalness:1,roughness:1,envMap:e,envMapIntensity:1.15,...t}),phys:t=>new lf({envMap:e,...t}),add:(e,n,r=t,i=!0)=>{let a=new ms(e,n);return a.castShadow=i,a.receiveShadow=i,r.add(a),a}}}function _y(e,...t){return(e.userData.marks??=[]).push(...t),e}function vy(e,t){return e.userData.uv=!0,e.visible=!1,e.castShadow=!1,_y(e,t)}var yy=()=>new Co({color:5209599,transparent:!0,opacity:.85,side:2});function by(e,t,n,r){let[i,a]=Z(t,n);a.filter=`blur(1.2px)`,a.drawImage(e,0,0,t,n);let o=a.getImageData(0,0,t,n).data,s=a.createImageData(t,n),c=(e,r)=>o[((r+n)%n*t+(e+t)%t)*4]/255;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=(c(n+1,e)-c(n-1,e))*r,a=(c(n,e-1)-c(n,e+1))*r,o=Math.hypot(i,a,1),l=(e*t+n)*4;s.data[l]=(-i/o*.5+.5)*255,s.data[l+1]=(-a/o*.5+.5)*255,s.data[l+2]=(1/o*.5+.5)*255,s.data[l+3]=255}return a.filter=`none`,a.putImageData(s,0,0),Q(i)}var xy;function Sy(e,t,n,r,i){let[a,o]=Z(256,256);o.drawImage(function(){if(xy)return xy;let[e,t]=Z(256,256);return t.strokeStyle=`#000`,t.lineWidth=26,t.lineCap=`round`,t.beginPath(),t.arc(128,128,90,.35,Math.PI*2-.3),t.stroke(),xy=e}(),0,0),o.globalCompositeOperation=`source-in`,o.fillStyle=i,o.fillRect(0,0,256,256);let s=r*256/90;e.drawImage(a,t-s/2,n-s/2,s,s)}function Cy(e,t,n,r,i,a=3){e.save(),e.translate(a,a),r(e,`rgba(255,246,218,0.55)`),e.restore(),r(e,i),r(t,`#000`),n&&r(n,`rgb(150,150,150)`)}function wy(e,t){e.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let n of[].concat(e.material)){for(let e of Object.values(n))e&&e.isTexture&&e!==t&&e.dispose();n.dispose()}}}),e.removeFromParent()}function Ty(e,t,n=512){let[r,i]=Z(n,n,`rgb(74,74,74)`);for(let e=0;e<n;e+=2)i.fillStyle=t()>.5?`rgba(97,97,97,${.5+t()*.5})`:`rgba(56,56,56,${.5+t()*.5})`,i.fillRect(0,e,n,1);$(i,n,n,t,40,`rgba(100,100,100,0.45)`,n/40,n/7),py(i,n,n,t,90,`rgba(120,120,120,0.4)`,n/16);let a=Q(r);return new cf({color:0xbd9a5c,metalness:.92,roughness:1,roughnessMap:a,bumpMap:a,bumpScale:.25,envMap:e,envMapIntensity:1.1})}var Ey=64,e2={x0:-.22,x1:.28,z0:-.14,z1:.18},t2=(e,t)=>e>e2.x0&&e<e2.x1&&t>e2.z0&&t<e2.z1?.0045:9e-4,n2=null,r2=null,i2=8,a2=new tr,o2=new J,s2=new an,c2=new J,l2=new dr;function u2(e,t,n,r,i,a,o,s,c){!n2||e>=Ey||(s2.setFromEuler(l2.set(c?-Math.PI/2:0,s,0,`YXZ`)),n2.setMatrixAt(e,a2.compose(o2.set(t,n,r),s2,c2.set(i,a,1))),r2.setX(e,o),n2.instanceMatrix.needsUpdate=r2.needsUpdate=!0)}var d2=(e,t,n,r,i,a=0,o=t2(e,t))=>u2(i2++,e,o,t,n,r,i,a,!0),f2=(e,t,n,r,i,a)=>u2(i2++,e,t,n,r,i,a,0,!1),p2=(e,t,n,r,i,a,o,s)=>u2(e,t,n,r,i,a,o,s,!0),m2=e=>u2(e,0,0,0,0,0,0,0,!0),h2=.0155,g2=(e,t)=>new q(e,t);function _2(e,t){let n=e.index?e.toNonIndexed():e;return n.setAttribute(`aKind`,new ba(new Float32Array(n.attributes.position.count).fill(t),1)),n}function v2(e,t,n,r,i,a){let[o,s]=Z(n,r);e(s);let c=by(t,n,r,i);return s.globalCompositeOperation=`overlay`,s.globalAlpha=a,s.drawImage(c.image,0,0,n,r),c.dispose(),s.globalCompositeOperation=`source-over`,s.globalAlpha=1,o}var y2=e=>new cf(e);function b2(e,t,n,r,i,a,{cast:o=!1,receive:s=!0}={}){let c=new ms(t,n);return c.position.set(r,i,a),c.castShadow=o,c.receiveShadow=s,e.add(c),c}var x2=(e,t,n,r=.004)=>new sy(e,t,n,2,r);function S2(e,t,n,r,i,a){let o=(1-n/(t-1))*e.H;e.c.fillStyle=i,e.c.fillRect(0,o-r/2,e.W,r),e.g.fillStyle=a,e.g.fillRect(0,o-r/2,e.W,r)}function C2(e,t,n,r){let i=new du;return i.moveTo(-n/2,-t),i.lineTo(n/2,-t),i.lineTo(n*.35,e*.62),r&&(i.quadraticCurveTo(n*2.6,e*.7,0,e*.86),i.quadraticCurveTo(-n*2.6,e*.7,-n*.35,e*.62)),i.lineTo(0,e),i.lineTo(-n*.35,e*.62),i.closePath(),i}var w2=72,T2=[[.0165,.006],[.0172,2e-4],[.018,0],[.0206,0],[.0214,.001],[.0207,.0088],[.0232,.0098],[.031,.0175],[.0372,.03],[.041,.044],[.0432,.057],[.0448,.065],[.0476,.0712]],E2=[[.0476,.0712],[.0468,.072],[.0453,.0712],[.0424,.064],[.0406,.055],[.0384,.044],[.0342,.03],[.027,.019],[.018,.0135],[0,.012]],e4=(e,t=1)=>e.map(([e,n])=>hy(e*t,n)),t4=(e,t)=>new _d(e4(e,t),w2,Math.PI),n4=e=>{for(let t=6;t<T2.length-1;t++){let[n,r]=T2[t],[i,a]=T2[t+1];if(e>=r&&e<=a)return n+(i-n)*(e-r)/(a-r)}return .0476};function r4(e,t,n,r,i,a){for(let o of[-2048,0,2048])e.save(),e.translate(o,0),$(e,2048,1024,uy(t),n,r,i,a),e.restore()}var i4=1024,a4=.0165,o4=.0013;function s4(e,t,n,r,i,a){e.font=`700 ${a}px "Times New Roman", serif`,e.textAlign=`center`,e.textBaseline=`middle`,[...t].forEach((a,o)=>{let s=r+(i-r)*o/(t.length-1);e.save(),e.translate(512+Math.sin(s)*n,512-Math.cos(s)*n),e.rotate(s),e.fillText(a,0,0),e.restore()})}function c4(e,t,n){e.fillStyle=e.strokeStyle=t,e.lineWidth=10,e.beginPath(),e.arc(512,512,452,0,7),e.stroke(),s4(e,`VELLONIA`,380,-1.25,1.25,92),s4(e,`1894`,385,Math.PI+.42,Math.PI-.42,84),e.beginPath(),e.moveTo(455,720),e.lineTo(485,440),e.lineTo(539,440),e.lineTo(569,720),e.closePath(),e.fill(),e.fillRect(470,385,84,50),e.beginPath(),e.moveTo(462,385),e.lineTo(512,340),e.lineTo(562,385),e.fill(),e.fillRect(380,722,264,26);for(let t of[-1.75,-1.15,0,1.15,1.75]){let r=n?160:235;e.save(),e.translate(512,405),e.rotate(t),e.beginPath(),e.moveTo(-6,-75),e.lineTo(-20,-r),e.lineTo(20,-r),e.lineTo(6,-75),e.fill(),n&&(e.beginPath(),e.ellipse(0,-r,24,14,0,0,7),e.fill()),e.restore()}}function l4(e,t){e.fillStyle=e.strokeStyle=t,e.lineWidth=10,e.beginPath(),e.arc(512,512,452,0,7),e.stroke(),e.lineWidth=8,e.beginPath(),e.arc(512,512,250,0,7),e.stroke(),s4(e,`MINT OF VELLONIA`,368,-1.9,1.9,74),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 250px "Times New Roman", serif`,e.fillText(`20`,512,485),e.font=`700 70px "Times New Roman", serif`,e.fillText(`CROWN`,512,650)}function u4(e,{tarnish:t,scratch:n,worn:r,seed:i}){let a=uy(i),[o,s]=Z(i4,i4,`#d8b261`),[c,l]=Z(i4,i4,`#777`),[u,d]=Z(i4,i4,`rgb(82,82,82)`);if($(s,i4,i4,a,70,`rgba(116,82,30,0.22)`,30,170),$(d,i4,i4,a,60,`rgba(150,150,150,0.5)`,30,150),py(d,i4,i4,a,160,`rgba(170,170,170,0.4)`,60),s.save(),s.translate(5,6),e(s,`rgba(84,56,16,0.65)`,r),s.restore(),e(s,`#ecca7e`,r),e(l,`#fff`,r),r&&$(d,i4,i4,a,8,`rgba(30,30,30,0.7)`,90,190),t&&($(s,i4,i4,a,46,`rgba(22,14,8,0.62)`,30,150),$(d,i4,i4,a,46,`rgba(200,200,200,0.6)`,30,150)),n){let e=(e,t,n)=>{e.strokeStyle=t,e.lineWidth=n;for(let t=0;t<3;t++){e.beginPath();for(let t=.55;t<5.85;t+=.35)e.lineTo(690+Math.cos(t)*92+(a()-.5)*12,730+Math.sin(t)*92+(a()-.5)*12);e.stroke()}};e(s,`rgba(255,244,205,0.85)`,3.5),e(d,`rgb(215,215,215)`,5)}return{map:Q(o,{srgb:!0}),roughnessMap:Q(u),normalMap:by(c,i4,i4,3.4)}}var d4=.0095,f4=[[d4,-.0025],[.0106,-.0023],[.0112,-8e-4],[.0112,8e-4],[.0106,.0023],[d4,.0025]],p4=[[.05,0],[.055,.002],[.0552,.008],[.05,.012],[.038,.017],[.022,.026],[.013,.036],[.0095,.05],[.015,.058],[.0095,.066],[.0075,.09],[.0085,.125],[.011,.15],[.017,.158],[.011,.166],[.0095,.178],[.016,.188],[.024,.194],[.0245,.21],[.0215,.21],[.0205,.196],[0,.195]];function m4(e){let t=e.attributes.position,n=e.attributes.normal,r=e.attributes.uv;for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getY(e),o=t.getZ(e),s=Math.abs(n.getX(e)),c=Math.abs(n.getY(e)),l=Math.abs(n.getZ(e)),[u,d]=c>=s&&c>=l?[i,o]:s>=l?[o,a]:[i,a];r.setXY(e,u/.42+.13,d/.42+.37)}return e}function h4(e,t,n,r){let[i,a]=Z(1024,512,n),[o,s]=Z(1024,512,`#fff`);return $(a,1024,512,uy(t.length+4),40,`rgba(90,66,30,0.25)`,20,120),Cy(a,s,null,(n,r)=>{n.fillStyle=n.strokeStyle=r,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`600 92px "Times New Roman", serif`,n.fillText(e,512,150),n.font=`700 190px "Times New Roman", serif`,n.fillText(t,512,330),n.lineWidth=10,n.strokeRect(36,36,952,440)},`rgba(70,48,16,0.92)`,4),r&&(Sy(a,890,392,58,`rgba(56,38,12,0.95)`),Sy(s,890,392,58,`#000`)),{map:Q(i,{srgb:!0}),normalMap:by(o,1024,512,4)}}var g4=1024,_4=.035,v4=1024,y4={C01:[`P01`,`engraving`,`glassScratch`,`looseHinge`,`crownGrime`],C02:[`P02`,`wave2`,`brokenCircle`,`uvGlue`,`crackle`],C03:[`P05`,`screws`,`rune`,`verdigris`,`solder`,`ownerName`],C04:[`P03`,`shallowReeding`,`tarnish`],C05:[`P04`,`v07`,`gemChip`,`seam`,`weddingDate`],C06:[`P08`,`nibS`,`noStar`,`brokenCircle`,`len133`,`initials`],C07:[`P06`,`bearMark`,`tarnish`,`dent`],C08:[`P07`,`serial`,`plate`,`brokenCircle`,`comb16`,`paintWear`],C09:[`P09`,`anchor`,`serial2281`,`freshScratch`,`uvStamp`],C10:[`P10`,`wave6`,`no0412`,`d385`,`newBox`],C11:[`P03`,`reeding`,`solder`,`wornRays`,`scratchCircle`],C12:[`P02`,`wave3`,`goldRepair`,`footChip`,`crackle`],C13:[`P06`,`bearMark`,`star`],C14:[`P04`,`v70`,`uvGlue`,`wear`],C15:[`P01`,`engraving`,`movementStamp`],G07:[`P07`,`serial`,`comb18`],G08:[`P08`,`nibS`],G10:[`P10`,`wave7`]},b4={P01:function(e,t){let n=e=>t.has(e),r=gy(e),{group:i,std:a,phys:o,add:s}=r,c=[hy(.0203,-.0036),hy(.0209,-.0044),hy(.0216,-.0047),hy(.0229,-.0046),hy(.0236,-.0038),hy(.02395,-.0024),hy(.0234,-.0017),hy(.0239,-.001),hy(.024,6e-4),hy(.0239,.002),hy(.0233,.0024),hy(.0237,.003),hy(.0233,.004),hy(.0224,.0047),hy(.0215,.0049),hy(.0209,.0045),hy(.0205,.0029)],l=function(){let e=uy(1894),t=2048,n=1024,[r,i]=Z(t,n,`#d9ceb8`),[a,o]=Z(t,n,`rgb(72,72,72)`);$(i,t,n,e,260,`rgba(120,104,82,0.16)`,20,130),$(o,t,n,e,220,`rgba(150,150,150,0.45)`,20,150),$(o,t,n,e,90,`rgba(25,25,25,0.5)`,30,120),py(o,t,n,e,700,`rgba(160,160,160,0.35)`,60),py(i,t,n,e,160,`rgba(255,250,235,0.20)`,40);for(let r=0;r<14;r++)my(o,e()*t,e()*n,45+e()*40,e,`rgba(175,175,175,0.55)`);return{c:i,g:o,cc:r,rc:a,W:t,H:n}}();for(let e of[6,10,16])S2(l,c.length,e,26,`rgba(90,72,48,0.55)`,`rgb(140,140,140)`);for(let e of[3,8,13])S2(l,c.length,e,20,`rgba(255,248,232,0.35)`,`rgb(38,38,38)`);for(let e=0;e<l.W;e+=16)l.c.fillStyle=`rgba(80,66,46,0.4)`,l.c.fillRect(e,(1-9/16)*l.H,5,50);let u=a({map:Q(l.cc,{srgb:!0}),roughnessMap:Q(l.rc)}),d=[new _d(c,72)],f=s(new al(.0206,72),a({map:function(){let e=2048,t=uy(48),[n,r]=Z(e,e,`#e6dcc4`);$(r,e,e,t,90,`rgba(140,108,66,0.11)`,60,340),r.translate(e/2,e/2),r.strokeStyle=r.fillStyle=`#0f0b09`;for(let[e,t]of[[950,7],[890,4]])r.lineWidth=t,r.beginPath(),r.arc(0,0,e,0,Math.PI*2),r.stroke();for(let e=0;e<60;e++)r.save(),r.rotate(e*Math.PI/30),r.fillRect(e%5?-3:-9,-950,e%5?6:18,60),r.restore();r.textAlign=`center`,r.textBaseline=`middle`,r.font=`700 205px "Times New Roman", serif`,[`XII`,`I`,`II`,`III`,`IV`,`V`,``,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((e,t)=>{r.save(),r.rotate(t*Math.PI/6),r.translate(0,-755),r.fillText(e,0,0),r.restore()}),r.font=`600 104px "Times New Roman", serif`,r.fillText(`HAVEL`,0,-390),r.font=`italic 62px "Times New Roman", serif`,r.fillText(`Vellonia`,0,-290),r.lineWidth=4,r.beginPath(),r.arc(0,440,235,0,Math.PI*2),r.stroke();for(let e=0;e<60;e++)r.save(),r.translate(0,440),r.rotate(e*Math.PI/30),r.fillRect(-2,-235,4,e%5?22:40),r.restore();r.save(),r.translate(0,440),r.rotate(2.2),r.fillRect(-4,-200,8,250),r.restore(),r.strokeStyle=`rgba(90,66,40,0.28)`,r.lineWidth=2;let i=-600,a=250;r.beginPath(),r.moveTo(i,a);for(let e=0;e<22;e++)i+=12+t()*24,a+=(t()-.42)*46,r.lineTo(i,a);return r.stroke(),Q(n,{srgb:!0})}(),color:0xaaa397,metalness:0,roughness:.42,envMapIntensity:.55}));f.castShadow=!1,f.rotation.x=-Math.PI/2,f.position.y=.0029;let p=a({color:1779526,roughness:.26}),m=[],h=(e,t,n)=>{let r=new hd(e,{depth:22e-5,bevelEnabled:!1,curveSegments:6});r.rotateX(-Math.PI/2),r.rotateY(-n*Math.PI*2),m.push(r.translate(0,t,0))};h(C2(.0112,.0026,.0012,!0),.0034,10.13/12),h(C2(.0168,.0034,8e-4,!1),.0038,8/60),m.push(new ol(85e-5,.001,8e-4,24).translate(0,.0042,0).toNonIndexed()),s(cy(m),p);let[g,_]=Z(1024,1024,`rgb(10,10,10)`),v=uy(3);my(_,690,300,150,v,`rgb(120,120,120)`),my(_,300,760,120,v,`rgb(95,95,95)`),py(_,1024,1024,v,60,`rgb(140,140,140)`,70);let y=[];for(let e=0;e<=7;e++){let t=e/7;y.push(hy(.0209*Math.cos(t*Math.PI/2),.0046+.0021*Math.sin(t*Math.PI/2)))}s(new _d(y,72),o({color:0,metalness:0,roughness:1,roughnessMap:Q(g),envMapIntensity:1.6,ior:1.52,clearcoat:.5,clearcoatRoughness:.02,transparent:!0,blending:2,depthWrite:!1}),i,!1);let[b,x]=Z(1024,1024,`#c4b89f`),S=uy(11);for(let e=40;e<510;e+=7)x.strokeStyle=`rgba(${S()>.5?`255,250,238`:`70,58,40`},0.18)`,x.lineWidth=3,x.beginPath(),x.arc(512,512,e,0,Math.PI*2),x.stroke();for(let[e,t]of[[300,360],[724,664]])x.fillStyle=`#6f6656`,x.beginPath(),x.arc(e,t,34,0,7),x.fill(),x.fillStyle=`#2d261c`,x.fillRect(e-30,t-5,60,10);x.fillStyle=`rgba(52,42,28,0.8)`,x.textAlign=`center`,x.font=`600 70px "Times New Roman", serif`,x.fillText(`HAVEL`,512,300),$(x,1024,1024,S,60,`rgba(110,88,58,0.16)`,30,160);let[C,w]=Z(512,512,`rgb(88,88,88)`);$(w,512,512,S,50,`rgba(160,160,160,0.45)`,20,90),my(w,330,310,60,S,`rgba(180,180,180,0.55)`);let T=s(new al(.0204,72),a({map:Q(b,{srgb:!0}),roughnessMap:Q(C),roughness:1}));T.castShadow=!1,T.rotation.set(Math.PI/2,0,Math.PI);let E=new ii;E.position.set(0,-.0037,.0204),i.add(E),E.add(T),T.position.z=-.0204,s(new al(.0204,72).rotateX(-Math.PI/2),a({color:0xbdb29a,roughness:.42}),E,!1).position.set(0,5e-5,-.0204),i.add(function(e,t,n){let{std:r,add:i}=t,a=new ii,o=uy(82),s=2048,[c,l]=Z(s/2,s/2,`#b9a577`),[u,d]=Z(s/2,s/2,`#888`),[f,p]=Z(s/2,s/2,`rgb(92,92,92)`);for(let e of[l,d,p])e.scale(.5,.5);l.strokeStyle=`rgba(255,240,200,0.22)`,l.lineWidth=9;for(let e=-2048;e<s;e+=46)l.beginPath(),l.moveTo(e,0),l.quadraticCurveTo(e+560,s/2,e+200,s),l.stroke();$(l,s,s,o,80,`rgba(96,70,30,0.2)`,40,220),py(p,s,s,o,260,`rgba(170,170,170,0.4)`,70,2);for(let e of[l,d])e.strokeStyle=e===l?`#3f321a`:`#000`,e.lineWidth=16,e.beginPath(),e.moveTo(80,900),e.bezierCurveTo(600,760,900,1250,1980,1060),e.stroke(),e.beginPath(),e.moveTo(1150,1110),e.bezierCurveTo(1e3,1500,1250,1700,1150,2e3),e.stroke(),e.fillStyle=e===l?`#3a2c12`:`#111`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 110px "Times New Roman", serif`,e.fillText(`HAVEL · 15 RUBIS`,1024,1180),n&&(e===l&&Sy(l,1536,1507,190,`rgba(255,240,200,0.6)`),Sy(e,1530,1500,190,e===l?`#4a3612`:`#000`));let m=i(new al(.0203,72),r({map:Q(c,{srgb:!0}),roughnessMap:Q(f),normalMap:by(u,1024,1024,3),side:0}),a,!1);m.rotation.set(Math.PI/2,0,Math.PI),m.position.y=-.0029,n&&_y(m,`p01.movementStamp`);let h=(e,t,n,r)=>{let i=new du;for(let e=0;e<r*2;e++){let t=e/(r*2)*Math.PI*2,a=e%2?n:n*.86;i[e?`lineTo`:`moveTo`](Math.cos(t)*a,Math.sin(t)*a)}return i.holes.push(new uu().absarc(0,0,n*.55,0,Math.PI*2,!0)),new hd(i,{depth:25e-5,bevelEnabled:!1,curveSegments:8}).rotateX(Math.PI/2).translate(e,-.0031,t)};return i(cy([h(-.0085,-.008,.0062,40),h(.0045,-.0115,.0042,28),h(-.001,-.004,.0026,18)]),r({color:0xc69a4a,roughness:.3}),a,!1),i(cy([new Cd(.0055,35e-5,6,48).rotateX(Math.PI/2).translate(.0095,-.0033,-.003).toNonIndexed(),new rl(.0108,2e-4,5e-4).translate(.0095,-.0033,-.003).toNonIndexed()]),r({color:0xd8c690,roughness:.25}),a,!1),i(cy([[-.014,.006],[.0135,.0075],[-.006,.0145],[.015,-.0095],[.001,-5e-4]].map(([e,t])=>new ol(.0011,.0013,4e-4,16).translate(e,-.0031,t))),r({color:2240591,roughness:.25}),a,!1),i(cy([[-.0085,-.008],[.0045,-.0115],[.0095,-.003]].map(([e,t])=>new xd(7e-4,10,8).scale(1,.5,1).translate(e,-.0033,t))),r({color:9048098,metalness:0,roughness:.08}),a,!1),a}(e,r,n(`p01.movementStamp`)));let D=new ii;D.position.set(0,-.0047,.0229),i.add(D);let O=new ii;O.position.z=-.0229,D.add(O),s(new _d([hy(0,-.0022),hy(.006,-.00215),hy(.012,-.00185),hy(.0165,-.0014),hy(.0175,-.0016),hy(.0184,-.0013),hy(.021,-8e-4),hy(.0227,-2e-4),hy(.0229,1e-4),hy(.0222,2e-4),hy(.0212,-1e-4)],72),u,O);let k=new al(.0212,72);k.rotateX(-Math.PI/2),k.rotateY(Math.PI);let A=s(k,a({...function(){let e=2048,t=uy(7),[n,r]=Z(e,e,`#d3cbbb`),[i,a]=Z(e,e,`#ffffff`),[o,s]=Z(e,e,`rgb(80,80,80)`);$(r,e,e,t,110,`rgba(122,100,70,0.17)`,50,300),$(s,e,e,t,90,`rgba(150,150,150,0.45)`,40,280),py(s,e,e,t,500,`rgba(170,170,170,0.35)`,90,2);for(let e=0;e<5;e++)my(s,300+t()*1400,300+t()*1400,130,t,`rgba(180,180,180,0.55)`);return Cy(r,a,s,(t,n)=>{t.save(),t.translate(e/2,e/2),t.fillStyle=t.strokeStyle=n,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`bold 330px "Times New Roman", serif`,t.fillText(`VH·1894`,0,0);for(let[e,n]of[[880,10],[830,5],[690,4]])t.lineWidth=n,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();t.lineWidth=9;for(let e of[-1,1])t.beginPath(),t.moveTo(-430,e*250),t.bezierCurveTo(-200,e*420,200,e*180,430,e*250),t.stroke();t.restore()},`rgba(104,88,62,0.85)`,4),{map:Q(n,{srgb:!0}),roughnessMap:Q(o),normalMap:by(i,1024,1024,4.5)}}(),envMapIntensity:1}),O,!1);A.position.y=-1e-4,n(`p01.engraving`)&&_y(A,`p01.engraving`);for(let e of[-.0036,0,.0036])d.push(new ol(9e-4,9e-4,.0033,16).rotateZ(Math.PI/2).translate(e,-.0047,.0231));d.push(new ol(.0026,.0032,.0045,32).rotateX(Math.PI/2).translate(0,0,-.026));let j=new _d([hy(0,-.0028),hy(.0033,-.0028),hy(.0042,-.002),hy(.0042,.0018),hy(.0032,.003),hy(0,.0033)],48),M=j.attributes.position;for(let e=0;e<M.count;e++){let t=M.getX(e),n=M.getZ(e),r=Math.hypot(t,n)>.004&&Math.round(Math.atan2(t,n)/(Math.PI*2/48))%2?.9:1;M.setXYZ(e,t*r,M.getY(e),n*r)}j.computeVertexNormals();let N=s(j,a({color:0xc9c0ac,roughness:.33}));N.rotation.x=-Math.PI/2,N.position.z=-.0305,d.push(new Cd(.0072,.00125,14,48).rotateX(-Math.PI/2).translate(0,0,-.0335));let P=s(cy(d),u);if(n(`p01.glassScratch`)){let[e,t]=Z(1024,1024,`#000`),n=uy(61);t.strokeStyle=`rgba(190,190,190,0.75)`,t.lineWidth=1.6;for(let e=0;e<90;e++){let e=-.4+n()*1.7,r=300+n()*190,i=512+Math.sin(e)*r,a=512-Math.cos(e)*r,o=.5+n()*.9;t.beginPath(),t.moveTo(i,a),t.lineTo(i+Math.cos(o)*(20+n()*55),a+Math.sin(o)*(20+n()*55)),t.stroke()}let r=s(new al(.0196,72).rotateX(-Math.PI/2),new Co({map:Q(e,{srgb:!0}),transparent:!0,blending:2,depthWrite:!1,opacity:.6}),i,!1);r.position.y=.0046,_y(r,`p01.glassScratch`)}if(n(`p01.crownGrime`)){let e=s(new ol(.00428,.00428,.0024,48,1,!0).rotateX(Math.PI/2),a({color:3811348,roughness:.75,metalness:.2,transparent:!0,opacity:.55,depthWrite:!1}),i,!1);e.position.z=-.0305,_y(e,`p01.crownGrime`)}let F=n(`p01.looseHinge`);F&&_y(D,`p01.looseHinge`);let I=(e,t)=>{D.rotation.x=-rn.degToRad((F?5:0)+e*(165-(F?5:0))),E.rotation.x=-t*rn.degToRad(140)};return I(0,0),{group:i,pose:I,dim:{obj:P,axis:`x`},home:{y:.0109,rot:[0,-.32,0]},view:[Math.PI/2,0,0],center:[0,0,0],shadow:.064,stages:2}},P02:function(e,t){let n=e=>t.has(e),{group:r,std:i,phys:a,add:o}=gy(e),s=a({map:function(){let e=uy(210),[t,n]=Z(2048,1024,`#93b09a`);r4(n,211,260,`rgba(70,112,92,0.20)`,30,190),r4(n,212,160,`rgba(196,214,190,0.20)`,20,150);for(let t=0;t<2600;t++)n.fillStyle=`rgba(52,60,40,${e()*.35})`,n.beginPath(),n.arc(e()*2048,e()*1024,e()*1.8,0,7),n.fill();return Q(t,{srgb:!0})}(),color:0xdfe8df,roughness:.16,clearcoat:1,clearcoatRoughness:.08,sheen:.35,sheenColor:0xbfe0cf,envMapIntensity:.9});s.onBeforeCompile=e=>{e.vertexShader=`varying float vCupY;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCupY = position.y;`),e.fragmentShader=`varying float vCupY;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float thin = smoothstep(.05, .072, vCupY);
float graze = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2);
totalEmissiveRadiance += diffuseColor.rgb * vec3(.55, .95, .72) * (graze * (.34 + .5 * thin) + thin * .12);`)},s.customProgramCacheKey=()=>`celadonsss`;let c=t4(T2);if(n(`p02.footChip`)){let e=c.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t),a=Math.abs(Math.atan2(n,i)-.55);if(a<.22&&r<.0045){let o=1-a/.22;e.setXYZ(t,n*(1-.1*o),r+.0026*o,i*(1-.1*o))}}c.computeVertexNormals(),_y(o(new ll(.0028).scale(1.5,.5,.55).rotateY(.55).translate(Math.sin(.55)*.0188,.0022,Math.cos(.55)*.0188),i({color:0xb59a76,metalness:0,roughness:.95})),`p02.footChip`)}let l=o(cy([c,t4(E2)]),s),u=o(t4(T2.slice(5),1.004),i({map:function(){let e=uy(33),[t,n]=Z(2048,1024);n.lineWidth=1.1,n.lineCap=`round`;for(let t=0;t<170;t++){let t=e()*2048,r=150+e()*850,i=e()*7;n.strokeStyle=`rgba(84,98,70,${(.07+.2*(r/1024)**3).toFixed(3)})`,n.beginPath(),n.moveTo(t,r);for(let a=0;a<7;a++)i+=(e()-.5)*1.6,t+=Math.cos(i)*22,r+=Math.sin(i)*22,n.lineTo(t,r);n.stroke()}return Q(t,{srgb:!0})}(),metalness:0,roughness:.2,transparent:!0,depthWrite:!1,envMapIntensity:.3}),r,!1);n(`p02.crackle`)?_y(u,`p02.crackle`):u.visible=!1;let d=n(`p02.wave2`),f=o(new al(.0168,w2).rotateX(Math.PI/2),a({...function(e){let t=uy(5),[n,r]=Z(1024,1024,`#a3bba4`);$(r,1024,1024,t,60,`rgba(76,116,94,0.22)`,30,160);let[i,a]=Z(1024,1024,`#fff`),o=t=>{for(let n of e?[390,500]:[360,470,580]){t.beginPath();for(let e=230;e<=794;e+=6)t.lineTo(e,n+Math.sin((e-230)/564*Math.PI*6)*30);t.stroke()}};if(r.lineCap=a.lineCap=`round`,r.save(),r.filter=`blur(9px)`,r.strokeStyle=`rgba(70,104,94,0.45)`,r.lineWidth=44,o(r),r.restore(),r.save(),r.translate(3,4),r.strokeStyle=`rgba(214,230,212,0.7)`,r.lineWidth=22,o(r),r.restore(),r.strokeStyle=`rgba(78,108,108,0.82)`,r.lineWidth=19,o(r),a.strokeStyle=`#000`,a.lineWidth=24,o(a),e){let e=Math.PI*5/6,t=512+Math.sin(e)*320,n=512-Math.cos(e)*320;Sy(r,t+3,n+4,68,`rgba(214,230,212,0.7)`),Sy(r,t,n,68,`rgba(70,98,98,0.88)`),Sy(a,t,n,68,`#000`)}return $(r,1024,1024,t,40,`rgba(163,187,164,0.3)`,30,110),{map:Q(n,{srgb:!0}),normalMap:by(i,1024,1024,7)}}(d),roughness:.2,clearcoat:1,envMapIntensity:.7}),r,!1);if(f.position.y=.006,_y(f,d?`p02.wave2`:`p02.wave3`),n(`p02.brokenCircle`)&&_y(f,`p02.brokenCircle`),n(`p02.uvGlue`)&&vy(o(new yd(.018,.0212,w2).rotateX(Math.PI/2).translate(0,-8e-5,0),yy()),`p02.uvGlue`),n(`p02.goldRepair`)){let e=i({color:0xd9ad4e,roughness:.32}),t=(e,t)=>new wd(new wl(e.map(([e,t])=>{let n=n4(t)+12e-5;return new J(Math.sin(e)*n,t,Math.cos(e)*n)})),24,t,6);_y(o(cy([t([[-.5,.0718],[-.42,.065],[-.47,.058],[-.36,.05],[-.38,.043]],48e-5),t([[-.42,.065],[-.3,.061],[-.2,.062]],3e-4),t([[-.66,.0717],[-.55,.0722],[-.5,.0718],[-.36,.0721]],6e-4)]),e),`p02.goldRepair`)}return{group:r,home:{y:.004,rot:[0,0,0]},view:[.12,0,0],center:[0,.036,0],shadow:.075,dim:{obj:l,axis:`y`}}},P03:function(e,t){let n=e=>t.has(e),{group:r,std:i,add:a}=gy(e),o=i({color:0xd6ad5c,roughness:.34}),s=n(`p03.shallowReeding`),c=function(e){let t=new ol(a4,a4,o4*1.5,480,1,!0),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getZ(t),a=Math.atan2(r,i),o=Math.round((a+Math.PI)/(Math.PI*2)*480)%480,s=e&&Math.sin(a*7)+Math.sin(a*3+1)>.5?0:e?12e-5:48e-5,c=1-(o%4<2?0:s/a4);n.setX(t,r*c),n.setZ(t,i*c)}return t}(s).toNonIndexed();c.computeVertexNormals();let l=_y(a(c,o),s?`p03.shallowReeding`:`p03.reeding`),u=e=>new _d([hy(.0151,o4*.7),hy(.0154,o4),hy(.0161,o4),hy(.01602,o4*.75),hy(a4,o4*.75)].reverse(),96).scale(1,e,1);a(cy([u(1),u(1).rotateX(Math.PI)]),o);let d={tarnish:n(`p03.tarnish`),worn:n(`p03.wornRays`)},f=a(new al(.0152,96).rotateX(-Math.PI/2),i(u4(c4,{...d,seed:31})));f.position.y=o4*.72,d.tarnish&&_y(f,`p03.tarnish`),d.worn&&_y(f,`p03.wornRays`);let p=n(`p03.scratchCircle`),m=a(new al(.0152,96).rotateX(Math.PI/2).rotateY(Math.PI),i(u4(l4,{scratch:p,seed:32})));if(m.position.y=-.0013*.72,p&&_y(m,`p03.scratchCircle`),n(`p03.solder`)){let e=(e,t,n,r)=>new xd(e,12,8).scale(r,.75,.8).translate(t,0,n);_y(a(cy([e(.0017,0,-.0163,1.5),e(.001,.0022,-.0161,1.3),e(8e-4,-.0021,-.0162,1)]),i({color:0xb7b4aa,roughness:.55})),`p03.solder`)}return{group:r,home:{y:.0055,rot:[0,0,0]},view:[Math.PI/2,0,0],center:[0,0,0],shadow:.046,dim:{obj:l,axis:`x`}}},P04:function(e,t){let n=e=>t.has(e),{group:r,std:i,phys:a,add:o}=gy(e),s=i({color:0xd4a857,roughness:.27}),c=(e=0,t=Math.PI*2,n=96,r=1)=>new _d(f4.map(([e,t])=>hy(e>d4?e*r:e,t*r)),n,e,t),l=s;if(n(`p04.wear`)){let e=uy(70),[t,n]=Z(1024,256,`rgb(70,70,70)`);$(n,1024,256,e,60,`rgba(165,165,165,0.6)`,10,60),py(n,1024,256,e,260,`rgba(210,210,210,0.6)`,40),l=i({color:0xc9a055,roughness:1,roughnessMap:Q(t)})}let u=o(c(),l);n(`p04.wear`)&&_y(u,`p04.wear`);let d=n(`p04.v70`)?`p04.v70`:`p04.v07`,f=o(new ol(d4,d4,.005,96,1,!0,Math.PI),i({...function(e){let t=2048,n=uy(19),[r,i]=Z(t,256,`#d9b05c`),[a,o]=Z(t,256,`#fff`),[s,c]=Z(t,256,`rgb(86,86,86)`);$(i,t,256,n,120,`rgba(120,84,28,0.2)`,20,90),py(c,t,256,n,200,`rgba(170,170,170,0.4)`,50);let l=(e,n,r,i,a)=>{e.save(),e.translate(i*t,128),e.scale(-1,1),e.fillStyle=n,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${a}px "Times New Roman", serif`,e.scale(1,1.25),e.fillText(r,0,0),e.restore()},u=[[e.has(`p04.v70`)?`V-70`:`V-07`,.5,150]];e.has(`p04.weddingDate`)&&u.push([`1913·5·12`,.75,96]);for(let[e,t,n]of u)Cy(i,o,c,(r,i)=>l(r,i,e,t,n),`rgba(122,86,30,0.9)`,2);return{map:Q(r,{srgb:!0}),roughnessMap:Q(s),normalMap:by(a,t,256,4)}}(t),side:1,envMapIntensity:2.1,emissive:2365444}),r,!1);_y(f,d),n(`p04.weddingDate`)&&_y(f,`p04.weddingDate`),o(cy([new ol(.0048,.0037,.0028,32).rotateX(-Math.PI/2).translate(0,0,-.0117),new Cd(.0043,55e-5,8,32).translate(0,0,-.0131)]),s);let p=new ol(.0027,.0041,.0022,8).rotateX(-Math.PI/2).rotateZ(Math.PI/8).toNonIndexed(),m=n(`p04.gemChip`);if(m){let e=p.attributes.position;for(let t=0;t<e.count;t++)e.getX(t)>.0012&&e.getY(t)>4e-4&&e.getZ(t)<0&&e.setXYZ(t,e.getX(t)*.45,e.getY(t)*.45,e.getZ(t)*.25)}p.computeVertexNormals();let h=o(p,a({color:8130332,roughness:.05,metalness:0,clearcoat:1,flatShading:!0,envMapIntensity:1.8,emissive:1835524}));if(h.position.z=-.0138,m&&(_y(h,`p04.gemChip`),o(new Sd(9e-4).scale(1,1,.35).translate(.0016,.0013,-.0147),i({color:0xf0c4c8,metalness:0,roughness:.2}))),n(`p04.seam`)){let e=i({color:0xd6c084,roughness:.55}),t=i({color:6045974,roughness:.6});_y(o(c(-.978,.056,4,1.004),e),`p04.seam`),o(cy([c(-.99,.01,1,1.01),c(-.9199999999999999,.01,1,1.01)]),t),o(new ol(.00946,.00946,.005,4,1,!0,-.978,.056),i({color:0xd6c084,roughness:.55,side:1}),r,!1)}return n(`p04.uvGlue`)&&vy(o(new Cd(.0038,5e-4,8,32).translate(0,0,-.01335),yy()),`p04.uvGlue`),{group:r,home:{y:.0066,rot:[0,.5,0]},view:[.8,Math.PI,0],center:[0,0,-.0015],shadow:.036,dim:{obj:f,axis:`x`}}},P05:function(e,t){let n=e=>t.has(e),{group:r,std:i,phys:a,add:o}=gy(e),s=uy(55),[c,l]=Z(512,512,`rgb(72,72,72)`);$(l,512,512,s,40,`rgba(150,150,150,0.5)`,20,80),py(l,512,512,s,90,`rgba(190,190,190,0.5)`,30);let u=i({color:0xd3ac5e,roughness:1,roughnessMap:Q(c)}),d=new ii;r.add(d);let f=[-1,1].map(e=>new Cd(.0255,9e-4,8,48).scale(1,.82,1).translate(e*.0345,0,0)),p=new wd(new wl([[-.0095,.006,0],[0,.0115,.002],[.0095,.006,0]].map(e=>new J(...e))),16,8e-4,8),m=[-1,1].map(e=>new rl(.0068,.0058,.0036).translate(e*.0626,.006,-6e-4));o(cy([...f,p,...m]),u,d);let h=[],g=[];for(let e of[-1,1])for(let t of[-.0014,.0014])h.push(new ol(.0011,.0011,6e-4,16).rotateX(Math.PI/2).translate(e*.0626,.006+t,.0014)),g.push(new rl(.0019,32e-5,2e-4).rotateZ(.5*e+t*200).translate(e*.0626,.006+t,.00176));_y(o(cy(h),i({color:0xc9c2b0,roughness:.3}),r,!1),`p05.screws`),o(cy(g),i({color:2761238,roughness:.6}),r,!1);let _=a({color:0xcfe0e6,roughness:.03,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,clearcoat:1,envMapIntensity:1.8});o(cy([-1,1].map(e=>new al(.0252,40).scale(1,.82,1).translate(e*.0345,0,0))),_,r,!1);let v=n(`p05.verdigris`),y=[-1,1].map(e=>new wd(new wl([[e*.0105,-.001,0],[e*.0085,-.006,-.004],[e*.0095,-.01,-.0065]].map(e=>new J(...e))),10,5e-4,6)),b=u;if(v){let[e,t]=Z(256,256,`#b99650`);$(t,256,256,s,70,`rgba(62,128,104,0.95)`,8,34),$(t,256,256,s,30,`rgba(120,96,70,0.8)`,6,22),b=i({map:Q(e,{srgb:!0}),roughness:.6,metalness:.6})}let x=o(cy([...y,...[-1,1].map(e=>new xd(.0034,12,8).scale(.45,1.15,.7).translate(e*.0095,-.011,-.007))]),b);v&&_y(x,`p05.verdigris`);for(let e of[-1,1]){let t=e*.0635;o(cy([new rl(.0014,.0044,.094).translate(t,.006,-.049),new wd(new wl([[t,.006,-.095],[t,.004,-.112],[e*.062,-.01,-.123],[e*.0605,-.022,-.128]].map(e=>new J(...e))),20,.0012,8)].map(e=>e.index?e.toNonIndexed():e)),u)}let[S,C]=Z(512,64,`#d3ac5e`),[w,T]=Z(512,64,`#fff`);Cy(C,T,null,(e,t)=>{e.fillStyle=t,e.font=`700 46px "Times New Roman", serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`R U N E`,256,34)},`rgba(92,64,20,0.92)`,2);let E=o(new vd(.032,.004).rotateY(Math.PI/2),i({map:Q(S,{srgb:!0}),normalMap:by(w,512,64,3),roughness:.36}),r,!1);if(E.position.set(-.06274,.006,-.04),_y(E,`p05.rune`),n(`p05.solder`)){let e=(e,t,n)=>new xd(e,12,8).scale(.75,n,1.5).translate(.0635,.006,t);_y(o(cy([e(.0022,-.055,1.25),e(.0016,-.0582,1.5),e(.0013,-.052,1.55)]),i({color:0xbab7ac,roughness:.6})),`p05.solder`)}if(n(`p05.ownerName`)){let e=new ii;e.position.set(.102,-.0225,-.055),e.userData.accessory=!0,e.rotation.y=-Math.PI/2,r.add(e);let t=i({color:3810330,roughness:.62,metalness:0});o(cy([new rl(.15,.022,.046).translate(0,.011,0)]),t,e);let n=o(new vd(.066,.017).rotateX(-Math.PI/2),i({metalness:0,roughness:.7,map:function(e,t,n,r){let[i,a]=Z(e,t,n);return a.textAlign=`center`,a.textBaseline=`middle`,r(a),Q(i,{srgb:!0})}(512,128,`#d9cdb0`,e=>{e.fillStyle=`#3a2a1a`,e.font=`italic 62px "Times New Roman", serif`,e.fillText(`E. Dorn`,256,66)})}),e,!1);n.position.y=.0222,_y(n,`p05.ownerName`)}return{group:r,view:[.3,0,0],center:[0,0,-.03],shadow:.15,range:[.18,.4,.3],dim:{obj:d,axis:`x`}}},P06:function(e,t){let n=e=>t.has(e),{group:r,std:i,add:a}=gy(e),o=uy(92),s=1024,c=1024,[l,u]=Z(s,c,`#d9d8d2`),[d,f]=Z(s,c,`rgb(64,64,64)`);if($(u,s,c,o,80,`rgba(150,142,124,0.22)`,20,110),$(f,s,c,o,90,`rgba(140,140,140,0.5)`,20,110),py(f,s,c,o,260,`rgba(180,180,180,0.4)`,40),n(`p06.tarnish`)){for(let e of[1,4,7,9,14,16]){let t=(1-e/(p4.length-1))*c,n=u.createLinearGradient(0,t-34,0,t+34);n.addColorStop(0,`rgba(52,44,36,0)`),n.addColorStop(.5,`rgba(52,44,36,0.68)`),n.addColorStop(1,`rgba(52,44,36,0)`),u.fillStyle=n,u.fillRect(0,t-34,s,68)}$(u,s,c,o,46,`rgba(54,46,36,0.48)`,14,70),$(f,s,c,o,46,`rgba(175,175,175,0.5)`,14,70)}for(let e of[5,7,9,12,14,16]){let t=(1-e/(p4.length-1))*c;for(let[e,n]of[[u,`68,58,48,0.34`],[f,`155,155,155,0.52`]]){let r=e.createLinearGradient(0,t-20,0,t+20);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(.5,`rgba(${n})`),r.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=r,e.fillRect(0,t-20,s,40)}}for(let e=0;e<5e3;e++)u.fillStyle=`rgba(68,60,50,${.1+o()*.24})`,u.fillRect(o()*s,o()*c,1+o()*2,1+o()*2);py(f,s,c,o,500,`rgba(145,145,145,0.42)`,28);let p=i({map:Q(l,{srgb:!0}),roughnessMap:Q(d),roughness:1.65,color:0xe6e1d6,envMapIntensity:.85}),m=new _d(p4.map(([e,t])=>hy(e,t)),64,Math.PI),h=n(`p06.dent`);if(h){let e=m.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t),a=Math.abs(Math.atan2(n,i)-.45);if(a<.42&&r<.018&&Math.hypot(n,i)>.03){let o=(1-a/.42)**.7;e.setXYZ(t,n*(1-.14*o),r>.001?r*(1-.22*o):r,i*(1-.14*o))}}m.computeVertexNormals()}let g=a(m,p);n(`p06.tarnish`)&&_y(g,`p06.tarnish`),h&&_y(g,`p06.dent`);let[_,v]=Z(1024,1024,`#cfcdc4`),[y,b]=Z(1024,1024,`#fff`);$(v,1024,1024,o,60,`rgba(90,78,60,0.3)`,30,150),v.strokeStyle=`rgba(90,86,76,0.3)`;for(let e=60;e<500;e+=22)v.lineWidth=2,v.beginPath(),v.arc(512,512,e,0,7),v.stroke();if(Cy(v,b,null,(e,t)=>{e.strokeStyle=e.fillStyle=t,e.lineWidth=16;let n=(t,n,r,i)=>{e.beginPath(),e.arc(t,n,r,0,Math.PI*2),i?e.fill():e.stroke()};e.strokeRect(372,372,280,280),n(512,525,92),n(440,440,34),n(584,440,34),n(512,570,40),n(512,556,14,!0),n(478,500,12,!0),n(546,500,12,!0)},`rgba(70,62,48,0.92)`,4),_y(a(new al(.05,64).rotateX(Math.PI/2),i({map:Q(_,{srgb:!0}),normalMap:by(y,1024,1024,5),roughness:.4}),r,!1),`p06.bearMark`),n(`p06.star`)){let e=new du;for(let t=0;t<10;t++){let n=t/10*Math.PI*2,r=t%2?.0016:.0046;e[t?`lineTo`:`moveTo`](Math.sin(n)*r,Math.cos(n)*r)}let t=a(new bd(e),i({color:2367256,roughness:.7,metalness:.6,side:2}),r,!1),n=-.35;t.position.set(Math.sin(n)*.0442,.01495,Math.cos(n)*.0442),t.lookAt(Math.sin(n)*.048900000000000006,.025599999999999998,Math.cos(n)*.048900000000000006),_y(t,`p06.star`)}return{group:r,view:[.12,0,0],center:[0,.105,0],shadow:.15,range:[.25,.55,.42],dim:{obj:g,axis:`y`}}},P07:function(e,t){let n=e=>t.has(e),{group:r,std:i,phys:a,add:o}=gy(e),s=.007,c=n(`p07.paintWear`),l=function(e){let t=(e,t)=>{let n=new gp().load(`./assets/walnut_${e}_1k.jpg`);return n.wrapS=n.wrapT=er,n.anisotropy=8,t&&(n.colorSpace=at),n};return e({map:t(`diff`,!0),roughnessMap:t(`rough`),normalMap:t(`nor`),normalScale:new q(.55,.55),color:0xc8a48c,metalness:0,roughness:.6,envMapIntensity:.95})}(i),u=a({map:function(){let e=uy(31),[t,n]=Z(256,256,`#3b1418`);$(n,256,256,e,70,`rgba(96,36,44,0.35)`,8,40),$(n,256,256,e,70,`rgba(14,4,6,0.35)`,8,40);for(let t=0;t<9e3;t++)n.fillStyle=e()>.5?`rgba(150,70,80,0.2)`:`rgba(8,2,3,0.3)`,n.fillRect(e()*256,e()*256,1,2);return Q(t,{srgb:!0})}(),color:0xffffff,metalness:0,roughness:.96,sheen:.6,sheenColor:new Y(9058882),sheenRoughness:.45,envMapIntensity:.35}),d=function(){let e=uy(55),[t,n]=Z(512,512,`#efe6d0`),[r,i]=Z(512,512,`rgb(92,92,92)`);$(n,512,512,e,60,`rgba(96,70,34,0.42)`,14,80),$(i,512,512,e,60,`rgba(170,170,170,0.55)`,14,80);for(let t=0;t<260;t++){let t=e()*512,r=e()*512,a=40+e()*260,o=e()>.55;n.fillStyle=o?`rgba(255,248,224,0.4)`:`rgba(96,72,36,0.3)`,n.fillRect(t,r,1+e()*1.5,a),i.fillStyle=o?`rgba(40,40,40,0.6)`:`rgba(160,160,160,0.5)`,i.fillRect(t,r,1.5,a)}return{map:Q(t,{srgb:!0}),roughnessMap:Q(r)}}(),f=i({...d,color:0xd4aa58,roughness:.65,envMapIntensity:1.15}),p=i({...d,color:0xc69a48,roughness:.95,envMapIntensity:1.1}),m=i({...function(){let e=uy(77),[t,n]=Z(128,512,`#d4d6d8`),[r,i]=Z(128,512,`rgb(92,92,92)`);for(let t=0;t<420;t++){let t=e()*128,r=e()*512,a=60+e()*300,o=e()>.5;n.fillStyle=o?`rgba(255,255,255,0.5)`:`rgba(70,74,82,0.24)`,n.fillRect(t,r,1,a),i.fillStyle=o?`rgba(40,40,40,0.5)`:`rgba(150,150,150,0.5)`,i.fillRect(t,r,1,a)}let a=n.createLinearGradient(0,0,0,512);a.addColorStop(0,`rgba(255,255,255,0.45)`),a.addColorStop(.35,`rgba(255,255,255,0)`),a.addColorStop(1,`rgba(40,44,54,0.45)`),n.fillStyle=a,n.fillRect(0,0,128,512);let o=i.createLinearGradient(0,0,0,110);return o.addColorStop(0,`rgba(24,24,24,0.95)`),o.addColorStop(1,`rgba(24,24,24,0)`),i.fillStyle=o,i.fillRect(0,0,128,110),{map:Q(t,{srgb:!0}),roughnessMap:Q(r)}}(),color:0xd8dade,roughness:1,envMapIntensity:2.1}),h=(e,t,n,r,i,a)=>new rl(e,t,n).translate(r,i,a),g=o(cy([h(.16,s,.1,0,s/2,0),h(.16,.041,s,0,.0275,.05-s/2),h(.16,.041,s,0,.0275,-.0465),h(s,.041,.1-2*s,-.0765,.0275,0),h(s,.041,.1-2*s,.08-s/2,.0275,0)].map(m4)),l);c&&(_y(g,`p07.paintWear`),_y(o(function(e,t,n){let r=uy(160),i=[],a=(e,t)=>{let n=new du;for(let i=0;i<11;i++){let a=i/11*Math.PI*2,o=.55+r()*.45;n[i?`lineTo`:`moveTo`](Math.cos(a)*e/2*o,Math.sin(a)*t/2*o)}return new bd(n)};for(let[e,t,n,r]of[[.0715,.0255,.012,.009],[.0768,.031,.005,.012],[-.0765,.04,.006,.01],[-.06,.0455,.014,.004],[.04,.0462,.009,.0028],[.0755,.0065,.008,.007]])i.push(a(n,r).translate(e,t,.05015));for(let e of[-1,1])for(let[t,n,r,o]of[[.0465,.022,.006,.013],[-.044,.044,.01,.005]])i.push(a(r,o).rotateY(e*Math.PI/2).translate(e*.08015,n,t));return cy(i)}(.16,.048,.1),i({color:0xbe9868,roughness:.82,metalness:0,envMapIntensity:.5}),r,!1),`p07.paintWear`)),o(h(.16-2*s,.001,.1-2*s,0,.0075,0),u,r,!1);let _=-.016;o(new ol(.0105,.0105,.082,48).rotateZ(Math.PI/2).translate(0,.03,_),p),o(cy([new ol(.0025,.0025,.112,12).rotateZ(Math.PI/2).translate(0,.03,_),h(.005,.028,.016,-.054,.022,_),h(.005,.028,.016,.054,.022,_)]),f);let v=uy(18),y=[];for(let e=0;e<120;e++)y.push(new ol(48e-5,55e-5,.0022,8).translate(0,.011300000000000001,0).rotateX(v()*6.28).translate((Math.floor(v()*18)-8.5)*.0043,.03,_));o(cy(y),i({color:0xc9cbce,roughness:.28}),r,!1);let b=n(`p07.comb16`)?[5,11]:[],x=[];for(let e=0;e<18;e++)if(!b.includes(e)){let t=.03-e*45e-5;x.push(new sy(.0029,.0014,t,2,6e-4).translate((e-8.5)*.0043,.03,-.004+t/2))}let S=o(cy(x),m);S.userData.teeth=x.length,_y(S,b.length?`p07.comb16`:`p07.comb18`),o(cy([h(.084,.006,.012,0,.028999999999999998,.0285),h(.084,.023,.008,0,.0165,.030000000000000002)]),f),o(cy([-.028,0,.028].map(e=>new ol(.0022,.0022,.0016,16).translate(e,.0326,.0285))),i({color:2568780,roughness:.3}),r,!1);let C=new ii;C.position.set(0,.048,-.05),r.add(C),o(m4(h(.16,.014,.1,0,.007,.05)),l,C),o(h(.16-2*s,.001,.1-2*s,0,-4e-4,.05),u,C,!1),o(cy([h(.02,.012,.0015,0,.04,.050600000000000006)]),f),o(cy([-.05,.05].map(e=>new ol(.0022,.0022,.018,12).rotateZ(Math.PI/2).translate(e,.048,-.05))),f);let w=o(new vd(.07,.035).rotateX(Math.PI/2),i({...h4(`PIERT · No.`,`3172`,`#b8a06a`),roughness:.38}),r,!1);if(w.position.y=-1e-4,_y(w,`p07.serial`),n(`p07.plate`)){let e=o(h(.058,7e-4,.03,.002,-5e-4,0),f,r,!1),t=o(new vd(.058,.03).rotateX(Math.PI/2),i({...h4(`PIERT · No.`,`7048`,`#d0ab5c`,n(`p07.brokenCircle`)),roughness:.3}),r,!1);t.position.set(.002,-88e-5,0),_y(e,`p07.plate`),n(`p07.brokenCircle`)&&_y(t,`p07.brokenCircle`)}let T=e=>{C.rotation.x=-e*rn.degToRad(105)};return T(0),{group:r,pose:T,stages:1,view:[.75,0,0],center:[0,.035,0],shadow:.24,range:[.22,.5,.38],dim:{obj:g,axis:`x`}}},P08:function(e,t){let n=e=>t.has(e),{group:r,std:i,phys:a,add:o}=gy(e),s=n(`p08.len133`),c=s?.133:.136,l=new ii;r.add(l);let u=uy(38),[d,f]=Z(512,512,`rgb(46,46,46)`);py(f,512,512,u,220,`rgba(160,160,160,0.5)`,30),$(f,512,512,u,20,`rgba(120,120,120,0.5)`,20,70);let p=a({color:1314831,roughness:1,roughnessMap:Q(d),clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.2}),m=i({color:0xd8b364,roughness:.26}),h=-c/2,g=c/2-.028,_=e=>new _d(e.map(([e,t])=>hy(e,t)),40).rotateZ(-Math.PI/2);o(_([[0,h],[.0038,h+8e-4],[.0056,h+.006],[.0064,h+.03],[.0065,g-.034],[.0061,g-.022],[.005,g-.014],[.0047,g-.004],[.0052,g],[0,g]]),p,l),o(cy([[h+.012,.00615],[g-.024,.00635]].map(([e,t])=>new ol(t,t,.0022,40,1,!0).rotateZ(Math.PI/2).translate(e,0,0))),m,l);let v=new du;v.moveTo(-.014,-.0045),v.lineTo(-.002,-.0052),v.quadraticCurveTo(.008,-.0038,.014,0),v.quadraticCurveTo(.008,.0038,-.002,.0052),v.lineTo(-.014,.0045),v.closePath();let y=new bd(v,16),b=1024,[x,S]=Z(b,384,`#d9b664`),[C,w]=Z(b,384,`#fff`);$(S,b,384,u,30,`rgba(120,84,30,0.22)`,20,90);let T=e=>(e+.014)/.028*b,E=n(`p08.noStar`);Cy(S,w,null,(e,t)=>{if(e.fillStyle=e.strokeStyle=t,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 190px "Times New Roman", serif`,e.fillText(`S`,T(-.0055),198),!E){e.beginPath();for(let t=0;t<10;t++){let n=t/10*6.283,r=t%2?24:62;e.lineTo(T(6e-4)+Math.sin(n)*r,192-Math.cos(n)*r)}e.fill()}e.lineWidth=7,e.beginPath(),e.moveTo(T(.005),192),e.lineTo(b,192),e.stroke(),e.beginPath(),e.arc(T(.005),192,12,0,7),e.fill()},`rgba(76,52,14,0.95)`,3),n(`p08.brokenCircle`)&&(Sy(S,T(8e-4),192,62,`rgba(62,42,10,0.96)`),Sy(w,T(8e-4),192,62,`#000`));let D=y.attributes.position,O=y.attributes.uv;for(let e=0;e<D.count;e++){let t=D.getX(e),n=D.getY(e);O.setXY(e,(t+.014)/.028,n/.0105+.5),D.setXYZ(e,t+c/2-.014,.0036-n*n*75-Math.max(0,t)*.12,-n)}y.computeVertexNormals();let k=o(y,i({map:Q(x,{srgb:!0}),normalMap:by(C,b,384,4),roughness:.3,side:2}),l);if(_y(k,`p08.nibS`),E&&_y(k,`p08.noStar`),n(`p08.brokenCircle`)&&_y(k,`p08.brokenCircle`),s&&_y(k,`p08.len133`),o(_([[0,g],[.0028,g],[.0019,g+.012],[6e-4,c/2-.004],[0,c/2-.004]]),p,l).position.y=-.0013,n(`p08.initials`)){let[e,t]=Z(512,256,`#14100f`);t.fillStyle=`#c9ad72`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`italic 700 92px "Times New Roman", serif`,t.save(),t.translate(256,128),t.rotate(-Math.PI/2),t.scale(1,1.5),t.fillText(`J.M.`,0,0),t.restore();let n=o(new ol(.00652,.00652,.026,32,1,!0,-1.1,2.2).rotateZ(-Math.PI/2).rotateX(-Math.PI/2),i({map:Q(e,{srgb:!0}),metalness:.2,roughness:.22}),l,!1);n.position.x=h+.045,_y(n,`p08.initials`)}return{group:r,view:[1.05,0,0],center:[0,0,0],shadow:.11,range:[.15,.4,.27],dim:{obj:l,axis:`x`}}},P09:function(e,t){let n=e=>t.has(e),{group:r,std:i,add:a}=gy(e),o=uy(9),[s,c]=Z(512,512,`rgb(84,84,84)`);$(c,512,512,o,50,`rgba(160,160,160,0.5)`,20,80),py(c,512,512,o,150,`rgba(190,190,190,0.5)`,30);let l=i({color:0xbf9a52,roughness:1,roughnessMap:Q(s)}),u=e=>new _d(e.map(([e,t])=>hy(e,t)),72,Math.PI),d=a(u([[0,0],[.031,0],[.0345,.0015],[_4,.004],[_4,.0125],[.0338,.015],[.032,.0152],[.0305,.014],[.0302,.008]]),l);a(new al(.0303,72).rotateX(-Math.PI/2).translate(0,.0082,0),i({map:function(){let[e,t]=Z(g4,g4,`#e4d9bd`);$(t,g4,g4,uy(70),40,`rgba(130,100,60,0.14)`,40,180),t.translate(512,512),t.strokeStyle=t.fillStyle=`#1a140c`;for(let e=0;e<72;e++)t.save(),t.rotate(e*Math.PI/36),t.fillRect(-2,-490,e%9?3:8,e%9?26:50),t.restore();for(let[e,n,r,i]of[[360,56,4,0],[240,40,4,Math.PI/4]])for(let a=0;a<r;a++)t.save(),t.rotate(i+a*Math.PI/2),t.beginPath(),t.moveTo(0,-e),t.lineTo(n,-n),t.lineTo(-n,-n),t.fill(),t.restore();return t.font=`700 84px "Times New Roman", serif`,t.textAlign=`center`,t.textBaseline=`middle`,[[`N`,0,-405],[`E`,405,0],[`S`,0,405],[`W`,-405,0]].forEach(([e,n,r])=>t.fillText(e,n,r)),Q(e,{srgb:!0})}(),metalness:0,roughness:.5,envMapIntensity:.6}),r,!1);let f=(e,t)=>{let n=new du;n.moveTo(-.0025,0),n.lineTo(0,e*.024),n.lineTo(.0025,0),n.closePath();let o=a(new bd(n).rotateX(-Math.PI/2).rotateY(.6),i({color:t,roughness:.35,side:2}),r);o.position.y=.0105};f(1,9051158),f(-1,2503503),a(new ol(.0016,.002,.0034,16).translate(0,.0098,0),l),a(new al(.0304,48).rotateX(-Math.PI/2).translate(0,.0136,0),i({color:0,metalness:0,roughness:.04,envMapIntensity:1.4,transparent:!0,blending:2,depthWrite:!1}),r,!1),a(cy([new ol(.0022,.0022,.016,12).rotateZ(Math.PI/2).translate(0,.0155,-.0344)]),l);let p=new ii;p.position.set(0,.0155,-.035),r.add(p);let m=new ii;m.position.z=_4,p.add(m),a(u([[.0344,0],[_4,.0012],[.034,.0035],[.028,.0056],[.012,.0066],[0,.0068]]),l,m),a(new Cd(.033,.0012,8,72).rotateX(Math.PI/2).translate(0,2e-4,0),l,m);let h=n(`p09.freshScratch`),g=a(new al(.0325,72).rotateX(Math.PI/2),i({...function(e){let[t,n]=Z(g4,g4,`#c9a65c`),[r,i]=Z(g4,g4,`#fff`),[a,o]=Z(g4,g4,`rgb(90,90,90)`),s=uy(2281);if($(n,g4,g4,s,60,`rgba(96,66,24,0.28)`,30,170),py(o,g4,g4,s,200,`rgba(170,170,170,0.4)`,50),Cy(n,i,o,(e,t)=>{e.strokeStyle=e.fillStyle=t,e.lineWidth=30,e.lineCap=`round`;let n=t=>{e.beginPath(),t.forEach(([t,n],r)=>e[r?`lineTo`:`moveTo`](t,n)),e.stroke()};e.beginPath(),e.arc(512,190,42,0,7),e.stroke(),n([[512,232],[512,560]]),n([[420,290],[604,290]]),e.beginPath(),e.arc(512,390,175,.35,Math.PI-.35),e.stroke(),n([[330,430],[350,452],[392,448]]),n([[694,430],[674,452],[632,448]]),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 150px "Times New Roman", serif`,e.fillText(`№ 2281`,512,740)},`rgba(66,44,12,0.95)`,4),e)for(let e=0;e<16;e++){let e=600+s()*190,t=690+s()*110,r=90+s()*90,a=-20-s()*50;for(let[c,l,u]of[[n,`rgba(255,240,196,0.95)`,4+s()*4],[i,`#999`,5],[o,`rgb(36,36,36)`,7]])c.strokeStyle=l,c.lineWidth=u,c.beginPath(),c.moveTo(e-r/2,t-a/2),c.lineTo(e+r/2,t+a/2),c.stroke()}return{map:Q(t,{srgb:!0}),roughnessMap:Q(a),normalMap:by(r,g4,g4,4)}}(h),roughness:1,side:0}),m,!1);if(g.position.y=3e-4,_y(g,`p09.anchor`,`p09.serial2281`),h&&_y(g,`p09.freshScratch`),n(`p09.uvStamp`)){let[e,t]=Z(512,512);t.strokeStyle=t.fillStyle=`#6fa0ff`,t.lineWidth=14,t.beginPath(),t.arc(256,256,220,0,7),t.stroke(),t.textAlign=`center`,t.textBaseline=`middle`,t.font=`700 84px Pretendard, "Malgun Gothic", sans-serif`,t.fillText(`항만청 비품`,256,256);let n=a(new al(.02,48).rotateX(-Math.PI/2),new Co({map:Q(e,{srgb:!0}),transparent:!0,depthWrite:!1}),m,!1);n.position.y=.0071,vy(n,`p09.uvStamp`)}let _=e=>{p.rotation.x=-e*rn.degToRad(100)};return _(0),{group:r,pose:_,stages:1,view:[.45,0,0],center:[0,.022,-.015],shadow:.1,range:[.15,.4,.26],dim:{obj:d,axis:`x`}}},P10:function(e,t){let n=e=>t.has(e),{group:r,std:i,add:a}=gy(e),o=n(`p10.d385`),s=o?.01925:.02,c=n(`p10.wave6`)?6:7,l=i({color:0xcfc8b6,roughness:.3}),u=a(new ol(s,s,.003,64,1,!0),l);a(cy([-1,1].map(e=>new Cd(s-7e-4,6e-4,6,64).rotateX(Math.PI/2).translate(0,e*.0014,0))),l);let d=a(new al(s-6e-4,64).rotateX(-Math.PI/2),i(function(e,t,n){let[r,i]=Z(v4,v4,`#c6bfae`),[a,o]=Z(v4,v4,`#777`),[s,c]=Z(v4,v4,`rgb(84,84,84)`),l=uy(n);return $(i,v4,v4,l,50,`rgba(100,86,60,0.24)`,30,170),py(c,v4,v4,l,120,`rgba(170,170,170,0.4)`,40),i.save(),i.translate(5,6),e(i,t),i.restore(),e(i,`#e6dfcc`),e(o,`#fff`),{map:Q(r,{srgb:!0}),roughnessMap:Q(s),normalMap:by(a,v4,v4,3.5)}}((e,t)=>{e.strokeStyle=e.fillStyle=t,e.lineCap=`round`,e.lineWidth=10,e.beginPath(),e.arc(512,512,440,0,7),e.stroke(),e.lineWidth=28;for(let t=0;t<c;t++){let n=270+t*(480/(c-1));e.beginPath();let r=Math.sqrt(400**2-(n-512)**2)-20;for(let t=512-r;t<=512+r;t+=6)e.lineTo(t,n+Math.sin(t/34)*17);e.stroke()}},`rgba(74,66,46,0.75)`,40)),r,!1);d.position.y=.0015,_y(d,n(`p10.wave6`)?`p10.wave6`:`p10.wave7`),o&&_y(d,`p10.d385`);let f=n(`p10.no0412`)?`0412`:`0238`,[p,m]=Z(v4,v4,`#c6bfae`),[h,g]=Z(v4,v4,`#fff`);$(m,v4,v4,uy(412),50,`rgba(100,86,60,0.26)`,30,170),Cy(m,g,null,(e,t)=>{e.fillStyle=e.strokeStyle=t,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=9,e.beginPath(),e.arc(512,512,430,0,7),e.stroke(),e.font=`600 90px "Times New Roman", serif`,e.fillText(`PRO SALUTE`,512,320),e.fillText(`MARIS`,512,700),e.font=`700 220px "Times New Roman", serif`,e.fillText(f,512,515)},`rgba(66,56,36,0.92)`,4);let _=a(new al(s-6e-4,64).rotateX(Math.PI/2).rotateY(Math.PI),i({map:Q(p,{srgb:!0}),normalMap:by(h,v4,v4,4),roughness:.36}),r,!1);_.position.y=-.0015,f===`0412`&&_y(_,`p10.no0412`),a(new Cd(.0036,8e-4,8,32).rotateX(Math.PI/2).translate(0,0,-s-.0028),l);let[v,y]=Z(256,256,`#17213d`);for(let[e,t,n]of[[58,30,`#a87b2e`],[168,30,`#a87b2e`]])y.fillStyle=n,y.fillRect(e,0,t,256);for(let e=0;e<256;e+=4)y.fillStyle=`rgba(0,0,0,0.16)`,y.fillRect(0,e,256,2);let b=new vd(.026,.034,8,12).rotateX(-Math.PI/2),x=b.attributes.position;for(let e=0;e<x.count;e++)x.setY(e,Math.sin((x.getZ(e)+.017)*220)*7e-4);if(b.computeVertexNormals(),a(b.translate(0,-7e-4,-s-.0215),i({map:Q(v,{srgb:!0}),metalness:0,roughness:.6,side:2})),n(`p10.newBox`)){let e=new ii;e.position.set(.055,-.0015,-.012),e.userData.accessory=!0,r.add(e);let t=i({color:1319999,metalness:0,roughness:.12});a(cy([new rl(.05,.006,.066).translate(0,.003,0),new rl(.05,.05,.005).translate(0,.031,-.033)]),t,e);let[n,o]=Z(512,640,`#f4efe2`);o.strokeStyle=`#8a6a2c`,o.lineWidth=8,o.strokeRect(24,24,464,592),o.fillStyle=`#2a2014`,o.textAlign=`center`,o.font=`700 54px "Times New Roman", serif`,o.fillText(`CERTIFICATE`,256,120),o.font=`32px "Times New Roman", serif`,o.fillText(`Royal Medal Office`,256,180);for(let e=260;e<500;e+=34)o.fillRect(80,e,352,3);o.beginPath(),o.fillStyle=`#7c1f22`,o.arc(256,550,40,0,7),o.fill();let s=a(new vd(.042,.053).rotateX(-Math.PI/2),i({map:Q(n,{srgb:!0}),metalness:0,roughness:.55}),e,!1);s.position.y=.0062,_y(e.children[0],`p10.newBox`)}return{group:r,view:[Math.PI/2,0,0],center:[0,0,-.011],shadow:.075,dim:{obj:u,axis:`x`}}}},x4=.0043;function S4(e,t){let[n,...r]=y4[e],i=b4[n](t,new Set(r.map(e=>`${n.toLowerCase()}.${e}`)));return i.group.name=n,i.home||=(i.group.updateMatrixWorld(!0),{y:x4-new ta().setFromObject(i.group).min.y,rot:[0,0,0]}),{...i,prop:n,caseId:e}}var C4={points:{P01:[{id:`dia`,label:`지름`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`thick`,label:`두께`,axis:`y`,obj:`main`,yaw:0,pitch:-1.39}],P02:[{id:`height`,label:`높이`,axis:`y`,obj:`main`,yaw:0,pitch:0},{id:`mouth`,label:`입 지름`,axis:`x`,obj:`main`,yaw:0,pitch:0}],P03:[{id:`dia`,label:`지름`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`thick`,label:`두께`,axis:`y`,obj:`all`,yaw:0,pitch:-1.39}],P04:[{id:`inner`,label:`안지름`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`band`,label:`고리 폭`,axis:`y`,obj:`main`,yaw:0,pitch:-.8}],P05:[{id:`width`,label:`정면 폭`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`lens`,label:`렌즈 높이`,axis:`y`,obj:`main`,yaw:0,pitch:0}],P06:[{id:`height`,label:`높이`,axis:`y`,obj:`main`,yaw:0,pitch:0},{id:`base`,label:`받침 지름`,axis:`x`,obj:`main`,yaw:0,pitch:0}],P07:[{id:`width`,label:`가로`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`depth`,label:`세로`,axis:`z`,obj:`main`,yaw:0,pitch:.82},{id:`height`,label:`몸통 높이`,axis:`y`,obj:`main`,yaw:0,pitch:-.75}],P08:[{id:`length`,label:`길이`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`thick`,label:`굵기`,axis:`y`,obj:`main`,yaw:0,pitch:-1.05}],P09:[{id:`dia`,label:`지름`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`height`,label:`몸통 높이`,axis:`y`,obj:`main`,yaw:0,pitch:-.45}],P10:[{id:`dia`,label:`지름`,axis:`x`,obj:`main`,yaw:0,pitch:0},{id:`thick`,label:`두께`,axis:`y`,obj:`main`,yaw:0,pitch:-1.39}]},spots:{"C01.c1":{tool:`T1`,mark:`p01.engraving`,at:[0,0,0],n:[0,1,0],r:.008,zoom:3,note:`뒷뚜껑 안 VH·1894 각인, 깊이 고름`},"C01.c2":{tool:`T2`},"C01.c3":{tool:`T4`,point:`dia`},"C01.f1":{tool:`T1`,mark:`p01.glassScratch`,at:[.0066,0,-.0136],n:[0,1,0],r:.006,zoom:2.5,note:`유리 잔흠집이 눈금을 가림`},"C01.f2":{tool:`T1`,mark:`p01.looseHinge`,at:[0,0,.0011],n:[0,0,1],r:.004,zoom:3,note:`뒷뚜껑 경첩이 헐거워 덜 닫힘`},"C01.t":{tool:`T1`,mark:`p01.crownGrime`,at:[0,.0043,0],n:[0,1,0],r:.004,zoom:2.5,note:`용두 홈에 검은 손때`},"C02.c2":{tool:`T2`},"C02.c3":{tool:`T1`,mark:`p02.brokenCircle`,at:[.0052,0,-.0091],n:[0,-1,0],r:.004,zoom:3,note:`굽 안 틈이 벌어진 작은 원(5시), 물결 2줄`},"C02.t":{tool:`T1`,mark:`p02.crackle`,at:[0,.044,.0412],n:[0,.15,1],r:.012,zoom:2.5,note:`유약에 가는 실금`},"C02.c1":{tool:`T3`,mark:`p02.uvGlue`,at:[0,0,-.0196],n:[0,-1,0],r:.006,note:`굽 둘레에 접착제 띠가 청백색으로 발광`},"C03.c1":{tool:`T1`,mark:`p05.screws`,at:[.0626,.006,.0018],n:[0,0,1],r:.004,zoom:3,note:`경첩에 일자 나사 2개`},"C03.c3":{tool:`T4`,point:`width`},"C03.f1":{tool:`T1`,mark:`p05.verdigris`,at:[.0095,-.011,-.0046],n:[0,0,1],r:.004,zoom:3,note:`콧대 받침에 녹청, 도금 벗겨짐`},"C03.f2":{tool:`T1`,mark:`p05.solder`,at:[.0652,.006,-.055],n:[1,0,0],r:.004,zoom:3,note:`오른쪽 다리에 땜질 자국`},"C03.t":{tool:`T1`,mark:`p05.ownerName`,at:[0,0,0],n:[0,1,0],r:.02,zoom:2.5,note:`안경집에 적힌 이름 "E. Dorn"`},"C03.c2":{tool:`T5`,page:`P05`,note:`다리 안쪽 RUNE 각인 글꼴이 도록과 일치`,mark:`p05.rune`},"C04.c1":{tool:`T2`},"C04.c2":{tool:`T1`,mark:`p03.shallowReeding`,at:[0,0,.0165],n:[0,0,1],r:.006,zoom:3,note:`테두리 톱니가 얕고 군데군데 끊김`},"C04.t":{tool:`T1`,mark:`p03.tarnish`,at:[0,0,0],n:[0,1,0],r:.01,zoom:2.5,note:`앞면에 검은 변색`},"C04.c3":{tool:`T6`,note:`나무판에 떨어뜨림: 맑은 울림 없이 둔탁`},"C05.c1":{tool:`T1`,mark:`p04.v07`,at:[0,0,.0095],n:[0,0,-1],r:.004,zoom:3,note:`반지 안쪽 V-07 각인, 마모가 둘레와 이어짐`},"C05.c3":{tool:`T2`},"C05.f1":{tool:`T1`,mark:`p04.gemChip`,at:[.0017,.0014,-.001],n:[.5,.6,-.6],r:.003,zoom:3,note:`보석 한쪽 모서리가 깨짐`},"C05.f2":{tool:`T1`,mark:`p04.seam`,at:[-.00915,0,.00654],n:[-.81342,0,.58168],r:.003,zoom:3,note:`고리를 잘라 붙인 이음매`},"C05.t":{tool:`T1`,mark:`p04.weddingDate`,at:[.0095,0,0],n:[-1,0,0],r:.004,zoom:3,note:`반지 안쪽에 날짜 1913·5·12`},"C05.c2":{tool:`T3`,mark:`p04.v07`,at:[0,0,-.0149],n:[0,0,-1],r:.006,note:`보석 받침 발광 없음 (접착제 없음)`},"C06.c1":{tool:`T1`,mark:`p08.nibS`,at:[.0533,.0037,0],n:[0,1,0],r:.004,zoom:3.5,note:`펜촉 S자 옆 별 없음, 끊긴 원 찍힘`},"C06.c2":{tool:`T2`},"C06.c3":{tool:`T4`,point:`length`},"C06.t":{tool:`T1`,mark:`p08.initials`,at:[0,.0066,0],n:[0,1,0],r:.008,zoom:2.5,note:`몸통에 이니셜 "J.M."`},"C07.c2":{tool:`T2`},"C07.f2":{tool:`T1`,mark:`p06.dent`,at:[.02088,.0065,.04322],n:[.43497,.5,.90045],r:.012,zoom:2.5,note:`받침 가장자리 찌그러짐`},"C07.t":{tool:`T1`,mark:`p06.tarnish`,at:[0,.0172,.0382],n:[0,.6,.8],r:.01,zoom:2.5,note:`골에 검게 앉은 은때`},"C07.c1":{tool:`T5`,page:`P06`,note:`바닥 곰 머리 검인이 도록과 일치`,mark:`p06.bearMark`},"C07.f1":{tool:`T5`,page:`P06`,note:`본래 두 점이 한 벌인데 짝이 없음`},"C07.c3":{tool:`T6`,note:`몸통 두드림: 길게 이어지는 맑은 울림`},"C08.c1":{tool:`T1`,mark:`p07.brokenCircle`,at:[.0214,0,-.008],n:[0,-1,0],r:.008,zoom:3,note:`일련번호 위에 덧판, 모서리에 끊긴 원`},"C08.c2":{tool:`T6`,note:`태엽 재생: 빗살 2개가 빠진 소리, 눈으로 세면 16개`},"C08.c3":{tool:`T2`},"C08.t":{tool:`T1`,mark:`p07.paintWear`,at:[.072,.025,.05],n:[0,0,1],r:.012,zoom:2.5,note:`상자 칠이 벗겨져 속나무 보임`},"C08.c2.eye":{tool:`T1`,mark:`p07.comb16`,at:[-.015,.0308,.008],n:[0,1,0],r:.018,zoom:2.5,note:`빗살 16개, 빈자리 2곳`},"C09.c2":{tool:`T1`,mark:`p09.freshScratch`,at:[.0116,0,-.0148],n:[0,-1,0],r:.007,zoom:3,note:`번호 옆에 긁어 지우려 한 새 자국`},"C09.t":{tool:`T1`,mark:`p09.anchor`,at:[0,0,.0078],n:[0,-1,0],r:.01,zoom:2.5,note:`뚜껑 안 닻 각인이 선명함`},"C09.c3":{tool:`T3`,mark:`p09.uvStamp`,at:[0,0,0],n:[0,1,0],r:.006,note:`뚜껑 바깥에 형광 도장 "항만청 비품" 발광`},"C09.c1":{tool:`T5`,page:`W3`,note:`수배서 3번: 도난 제작번호 2281이 뚜껑 번호와 일치`,mark:`p09.serial2281`},"C10.c2":{tool:`T1`,mark:`p10.wave6`,at:[0,0,0],n:[0,1,0],r:.01,zoom:3,note:`파도 무늬 6겹`},"C10.c3":{tool:`T4`,point:`dia`},"C10.t":{tool:`T1`,mark:`p10.newBox`,at:[0,.045,-.0305],n:[0,0,1],r:.015,zoom:2.5,note:`새것처럼 광나는 상자와 증명서`},"C10.c1":{tool:`T5`,page:`P10`,note:`수여번호 0412는 도록에 "회수·폐기" 표기`,mark:`p10.no0412`},"C11.c1":{tool:`T2`},"C11.c2":{tool:`T1`,mark:`p03.wornRays`,at:[0,0,.002],n:[0,1,0],r:.004,zoom:3,note:`등대 빛줄기 5갈래, 톱니 간격 고름`},"C11.f1":{tool:`T1`,mark:`p03.solder`,at:[0,.0012,-.0168],n:[0,1,-.5],r:.003,zoom:3,note:`테두리 위쪽에 땜질 자국`},"C11.f2":{tool:`T1`,mark:`p03.wornRays`,at:[.0062,0,-.006],n:[0,1,0],r:.004,zoom:3,note:`빛줄기 끝이 손에 닳아 뭉개짐`},"C11.t":{tool:`T1`,mark:`p03.scratchCircle`,at:[-.0053,0,.0065],n:[0,-1,0],r:.004,zoom:3,note:`뒷면에 얕게 긁힌 끊긴 원`},"C11.c3":{tool:`T6`,note:`나무판에 떨어뜨림: 맑고 긴 울림`},"C12.c1":{tool:`T1`,mark:`p02.wave3`,at:[0,0,0],n:[0,-1,0],r:.008,zoom:3,note:`굽 안 물결 3줄, 유약 아래`},"C12.c3":{tool:`T2`},"C12.f1":{tool:`T1`,mark:`p02.goldRepair`,at:[-.01859,.065,.04164],n:[-.40776,.2,.91309],r:.006,zoom:2.5,note:`입술에 금가루 수리 자국`},"C12.f2":{tool:`T1`,mark:`p02.footChip`,at:[.01066,.0022,.01739],n:[.52269,-.3,.85252],r:.004,zoom:3,note:`굽 한 귀퉁이 이 빠짐`},"C12.t":{tool:`T1`,mark:`p02.crackle`,at:[0,.044,.0412],n:[0,.15,1],r:.012,zoom:2.5,note:`유약에 가는 실금`},"C12.c2":{tool:`T3`,mark:`p02.wave3`,at:[.0196,-.0055,0],n:[0,-1,0],r:.006,note:`굽 둘레 발광 없음`},"C13.c2":{tool:`T1`,mark:`p06.star`,at:[0,0,0],n:[0,0,1],r:.006,zoom:2.5,note:`받침 옆 별 모양 흠`},"C13.c3":{tool:`T4`,point:`height`},"C13.t":{tool:`T2`},"C13.c1":{tool:`T5`,page:`W7`,note:`수배서 7번: 곰 검인 + 받침 옆 별 모양 흠과 일치`,mark:`p06.star`},"C14.c1":{tool:`T1`,mark:`p04.v70`,at:[0,0,.0095],n:[0,0,-1],r:.004,zoom:3,note:`반지 안쪽 V-70 각인`},"C14.c3":{tool:`T2`},"C14.t":{tool:`T1`,mark:`p04.wear`,at:[.0112,0,0],n:[1,0,0],r:.005,zoom:2.5,note:`고리 겉면이 자연스럽게 마모`},"C14.c2":{tool:`T3`,mark:`p04.uvGlue`,at:[0,.0038,-.0135],n:[0,0,-1],r:.006,note:`보석 받침에 접착제가 청백색으로 발광`},"C15.c1":{tool:`T1`,mark:`p01.movementStamp`,at:[.01,-.0094,0],n:[0,0,1],r:.005,zoom:3,note:`장치판에 끊긴 원 타각`},"C15.c2":{tool:`T2`},"C15.t":{tool:`T1`,mark:`p01.engraving`,at:[0,0,0],n:[0,1,0],r:.008,zoom:3,note:`뒷뚜껑 안 VH·1894 각인`},"C15.c3":{tool:`T6`,note:`째깍 소리 초당 4회 (도록 기준 5회보다 느림)`}}},w4={brass:[0,0,512,512],wood:[512,0,512,512],steel:[0,512,512,256],marble:[512,512,512,256],dial:[0,768,256,256],rule:[256,768,768,128]};function T4(e,t,n=0,r=0,i=0){let[a,o,s,c]=w4[t],l=e.index?e.toNonIndexed():e,u=l.attributes.uv,d=e=>e<0||e>1?e-Math.floor(e):e;for(let e=0;e<u.count;e++)u.setXY(e,(a+2+d(u.getX(e))*(s-4))/1024,1-(o+2+(1-d(u.getY(e)))*(c-4))/1024);return l.translate(n,r,i)}var E4=(e,t,n)=>new rl(e,t,n),e3=(e,t,n,r=32)=>new ol(e,t,n,r);function t3(e){let t=function(){let e=uy(505),[t,n]=Z(1024,1024,`#888`),[r,i]=Z(1024,1024,`rgb(100,100,100)`),a=([e,t,r,a],o,s,c)=>{for(let[l,u,d]of[[n,o,0],[i,s,1]])l.save(),l.beginPath(),l.rect(e,t,r,a),l.clip(),l.translate(e,t),l.fillStyle=u,l.fillRect(0,0,r,a),c?.(l,d,r,a),l.restore()};a(w4.brass,`#b8965a`,`rgb(80,80,80)`,(t,n,r,i)=>{$(t,r,i,e,40,n?`rgba(170,170,170,0.5)`:`rgba(96,70,30,0.3)`,20,90),py(t,r,i,e,120,n?`rgba(180,180,180,0.5)`:`rgba(255,240,200,0.25)`,40);for(let a=0;a<i;a+=2){let i=e()>.5;t.fillStyle=n?i?`rgba(130,130,130,0.35)`:`rgba(45,45,45,0.35)`:i?`rgba(255,236,190,0.1)`:`rgba(80,56,20,0.1)`,t.fillRect(0,a,r,1)}}),a(w4.wood,`#5b331c`,`rgb(110,110,110)`,(t,n,r,i)=>{for(let a=0;a<150;a++){let a=e()*i;t.strokeStyle=n?`rgba(170,170,170,0.3)`:`rgba(${e()>.5?`28,12,5`:`138,90,50`},${.15+e()*.3})`,t.lineWidth=1+e()*4,t.beginPath(),t.moveTo(0,a),t.bezierCurveTo(r*.3,a+e()*20-10,r*.7,a+e()*20-10,r,a),t.stroke()}}),a(w4.steel,`#b9bdc2`,`rgb(88,88,88)`,(t,n,r,i)=>{for(let n=0;n<i;n+=2)t.fillStyle=`rgba(${e()>.5?`255,255,255`:`60,60,70`},0.14)`,t.fillRect(0,n,r,1);$(t,r,i,e,16,n?`rgba(170,170,170,0.4)`:`rgba(80,80,90,0.2)`,15,60)}),a(w4.marble,`#2b2e2c`,`rgb(60,60,60)`,(t,n,r,i)=>{if($(t,r,i,e,90,n?`rgba(120,120,120,0.4)`:`rgba(120,128,120,0.25)`,8,60),!n)for(let n=0;n<14;n++){let n=e()*r,a=e()*i;t.strokeStyle=`rgba(205,204,190,0.35)`,t.lineWidth=.6+e()*1.4,t.beginPath(),t.moveTo(n,a);for(let r=0;r<9;r++)n+=e()*50-12,a+=e()*34-17,t.lineTo(n,a);t.stroke()}}),a(w4.dial,`#e9e0c8`,`rgb(150,150,150)`,(e,t)=>{if(!t){e.translate(128,128),e.strokeStyle=e.fillStyle=`#17120b`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineWidth=3,e.beginPath(),e.arc(0,0,122,0,7),e.stroke(),e.font=`700 19px "Times New Roman", serif`;for(let t=0;t<=800;t+=20){let n=rn.degToRad(-135+t/800*270);e.save(),e.rotate(n),e.fillRect(-1,-118,t%100?2:4,t%100?10:20),e.restore(),t%100==0&&e.fillText(String(t),Math.sin(n)*82,-Math.cos(n)*82)}e.font=`700 22px "Times New Roman", serif`,e.fillText(`g`,0,56)}}),a(w4.rule,`#c3c7cb`,`rgb(96,96,96)`,(e,t,n,r)=>{if(!t){e.fillStyle=`#15161a`,e.font=`600 26px "Times New Roman", serif`,e.textAlign=`center`;for(let t=0;t<=250;t++){let n=12+t*3;e.fillRect(n,0,1,t%10==0?52:t%5==0?40:26),t%10==0&&e.fillText(String(t/10),n,84)}}});let[o,s]=Z(512,512);return s.drawImage(r,0,0,512,512),{map:Q(t,{srgb:!0}),rough:Q(o)}}(),n={metal:new cf({map:t.map,roughnessMap:t.rough,bumpMap:t.rough,bumpScale:.2,roughness:1,metalness:.93,envMap:e,envMapIntensity:1.2}),solid:new cf({map:t.map,roughnessMap:t.rough,roughness:1,metalness:0,envMap:e,envMapIntensity:.8})},r=(e,t,r)=>{let i=new ms(e,n[t]);return i.castShadow=i.receiveShadow=!0,r.add(i),i},i={metal:[T4(new Cd(.034,.0026,12,72),`brass`),T4(e3(.0048,.0056,.012,24),`brass`,0,-.042,0),T4(e3(.0064,.0064,.003,24),`brass`,0,-.0485,0)],solid:[T4(new _d([[0,-.058],[.0052,-.056],[.0074,-.046],[.0058,-.026],[.0056,-.002],[.0062,0]].map(([e,t])=>new q(e,t)),28),`wood`,0,-.05,0)]},a={y:.07,z:-.028},o=new J(0,.063,.082),s=(e,t)=>e.translate(0,0,t).rotateX(-.62).translate(o.x,o.y,o.z),c={solid:[T4(E4(.19,.022,.185),`marble`,0,.017,.008),T4(s(new al(.041,56),.0092),`dial`)],metal:[...[-1,1].flatMap(e=>[-1,1].map(t=>T4(e3(.009,.011,.006,20),`brass`,e*.082,.003,.008+t*.08))),T4(e3(.0095,.014,.038,28),`brass`,0,.047,a.z),T4(s(e3(.047,.047,.016,56).rotateX(Math.PI/2),0),`brass`),T4(s(new Cd(.0435,.0026,10,64),.0092),`brass`),T4(E4(.016,.03,.01),`brass`,0,.04,.078),T4(E4(.08,.025,.003).rotateX(-.55),`brass`,0,.0117,.1262)]},l=T4(new _d([[0,-.004],[.066,-.003],[.075,.0035],[.0735,.0042],[.065,2e-4],[0,0]].map(([e,t])=>new q(e,t)),64),`brass`),u=e=>{let t=new du;return t.moveTo(0,.006),t.lineTo(0,-.034),t.lineTo(e*.0022,-.036),t.lineTo(e*.008,-.012),t.lineTo(e*.009,.006),t.closePath(),new hd(t,{depth:.0032,bevelEnabled:!1}).translate(0,0,-.0016)},d=e=>{let t=e.attributes.uv,n=e.attributes.position;for(let e=0;e<t.count;e++)t.setXY(e,n.getX(e)*40%1,n.getY(e)*20+.5);return e},f={metal:[T4(E4(.272,.014,.0034),`steel`,.124,.011,0),T4(d(u(-1)),`steel`)],solid:[T4(new vd(.2613,.0105),`rule`,-.004+.13065,.011,.00185)]},p={metal:[T4(E4(.046,.022,.0062),`steel`,.023,.011,0),T4(d(u(1)),`steel`),T4(e3(.0042,.0042,.008,20).rotateX(Math.PI/2),`brass`,.032,-.003,0)]},m={metal:[T4(e3(.017,.017,.085,28).rotateZ(Math.PI/2),`steel`),T4(e3(.029,.018,.034,32,1).rotateZ(-Math.PI/2),`steel`,.058),T4(new Cd(.029,.0028,10,48).rotateY(Math.PI/2),`brass`,.075),T4(e3(.0182,.0182,.008,28).rotateZ(Math.PI/2),`brass`,-.04),T4(E4(.016,.006,.009),`brass`,.006,.019,0),T4(new Cd(.03,.0045,10,32,Math.PI),`brass`,-.008,.016,0)],solid:[T4(new al(.027,40).rotateY(Math.PI/2),`marble`,.0752)]},h={metal:[T4(E4(.006,.001,.1),`brass`,-.03,.0331,0),T4(E4(.05,.001,.004),`brass`,.008,.0331,-.03)],solid:[T4(E4(.105,.006,.14),`wood`,0,.003,0),T4(E4(.1,.021,.134),`dial`,.002,.0165,0),T4(E4(.105,.006,.14),`wood`,0,.03,0),T4(E4(.008,.033,.14),`wood`,-.0525,.0165,0),T4(E4(.05,.001,.09),`dial`,.045,.024,.008)]},g={metal:[T4(e3(.0112,.0112,.004,24).rotateZ(Math.PI/2),`brass`,-.016),T4(e3(.0112,.0112,.004,24).rotateZ(Math.PI/2),`brass`,.016)],solid:[T4(e3(.0105,.0105,.034,24).rotateZ(Math.PI/2),`wood`),T4(e3(.0034,.0046,.09,16).rotateX(Math.PI/2),`wood`,0,0,.05)]},_=e=>{let t=new ii;for(let[n,i]of Object.entries(e))r(cy(i.map(e=>e.clone())),n,t);return t},v=_(c),y=r(l.clone(),`metal`,v);y.position.set(0,a.y,a.z);let b=new ii;b.position.copy(o),b.rotation.x=-.62,v.add(b);let x=r(cy([T4(new sl(.0022,.036,8),`marble`,0,.015,0),T4(e3(.0042,.0042,.003).rotateX(Math.PI/2),`marble`)]),`solid`,b);x.position.z=.0108,x.castShadow=!1;let S=function(e,t){let[n,r]=Z(256,80),i=Q(n,{srgb:!0}),a=new ms(new vd(e,t),new Co({map:i})),o,s=e=>{let t=Math.round(Math.max(0,e)*100)/10;t!==o&&(o=t,r.fillStyle=`#8c6c34`,r.fillRect(0,0,256,80),r.strokeStyle=`#e2c583`,r.lineWidth=4,r.strokeRect(3,3,250,74),r.font=`700 46px "Times New Roman", serif`,r.textAlign=`center`,r.textBaseline=`middle`,[[1e3,14],[100,62],[10,110],[1,174]].forEach(([e,n])=>{let i=e===1?t%1:Math.max(0,t%e-(e-1)),a=Math.floor(t/e)%10;r.save(),r.beginPath(),r.rect(n,9,44,62),r.clip(),r.fillStyle=`#f2eee0`,r.fillRect(n,9,44,62),r.fillStyle=`#14110b`;for(let e=-1;e<=2;e++)r.fillText(String((a+e+10)%10),n+22,42+(e-i)*44);let o=r.createLinearGradient(0,9,0,71);o.addColorStop(0,`rgba(30,20,8,0.75)`),o.addColorStop(.3,`rgba(30,20,8,0)`),o.addColorStop(.7,`rgba(30,20,8,0)`),o.addColorStop(1,`rgba(30,20,8,0.75)`),r.fillStyle=o,r.fillRect(n,9,44,62),r.restore()}),r.fillStyle=`#14110b`,r.beginPath(),r.arc(164,60,4.5,0,7),r.fill(),r.font=`italic 700 34px "Times New Roman", serif`,r.fillText(`g`,236,46),i.needsUpdate=!0)};return s(0),{mesh:a,set:s}}(.074,.023);S.mesh.position.set(0,.0125,.128),S.mesh.rotation.x=-.55,v.add(S.mesh);let C=_(f),w=_(p);C.add(w);let T=function(e){let[t,n]=Z(256,256),r=Q(t,{srgb:!0}),i=new ms(new al(e,48),new Co({map:r})),a,o=e=>{let t=parseFloat(e)||0;if(t===a)return;a=t;let i=(e,t)=>[128+Math.sin(e/100*Math.PI*2)*t,128-Math.cos(e/100*Math.PI*2)*t];n.fillStyle=`#8c6c34`,n.fillRect(0,0,256,256),n.fillStyle=`#efe9d8`,n.beginPath(),n.arc(128,128,118,0,7),n.fill(),n.strokeStyle=n.fillStyle=`#17140d`;for(let e=0;e<100;e++)n.lineWidth=e%10?1.5:4,n.beginPath(),n.moveTo(...i(e,114)),n.lineTo(...i(e,e%10?e%5?104:98:92)),n.stroke();n.textAlign=`center`,n.textBaseline=`middle`,n.font=`700 24px "Times New Roman", serif`;for(let e=0;e<10;e++)n.fillText(String(e),...i(e*10,74));n.font=`italic 17px "Times New Roman", serif`,n.fillText(`0.1 mm`,128,92);let o=Math.round(t*10)/10;n.fillRect(100,154,56,30),n.fillStyle=`#f2eee0`,n.font=`700 26px "Times New Roman", serif`,n.fillText(String(Math.floor(o/10)*10),128,170),n.save(),n.translate(128,128),n.rotate(o%10/10*Math.PI*2),n.fillStyle=`#9c2a1c`,n.beginPath(),n.moveTo(-5,14),n.lineTo(0,-106),n.lineTo(5,14),n.fill(),n.restore(),n.fillStyle=`#3a2f1a`,n.beginPath(),n.arc(128,128,9,0,7),n.fill(),r.needsUpdate=!0};return o(`0`),{mesh:i,set:o}}(.0135);T.mesh.position.set(.023,.012,.0046),w.add(T.mesh);let E=_(i),D=(e,t,n,r,i)=>new tr().compose(new J(e,t,n),new an().setFromEuler(new dr(r,i,0,`YXZ`)),new J(1,1,1)),O=(e,t)=>e.map(e=>e.clone().applyMatrix4(t)),k={T1:D(.23,.009,.01,-Math.PI/2,.7),T2:D(.3,0,-.17,0,-.35),T4:D(.17,.006,.125,-Math.PI/2,-.3),T3:D(-.19,.022,.1,0,.45),T5:D(-.145,.002,-.085,0,-.1),T6:D(-.11,.012,.13,0,2.2)},A={T1:D(.287,.016,.045,-Math.PI/2,0),T2:D(.315,0,-.235,0,-.12),T4:D(.418,.014,-.095,-Math.PI/2,-Math.PI/2),T3:D(.368,.037,-.045,0,-Math.PI/2),T5:D(.29,.01,-.06,0,0),T6:D(.362,.019,.07,0,0)},j=l.clone().translate(0,a.y,a.z),M=s(T4(new sl(.0022,.036,8),`marble`,0,.015,0).rotateZ(2.356),.0108),N={T1:{metal:O(i.metal,k.T1),solid:O(i.solid,k.T1)},T2:{metal:O([...c.metal,j],k.T2),solid:O([...c.solid,M],k.T2)},T3:{metal:O(m.metal,k.T3),solid:O(m.solid,k.T3)},T5:{metal:O(h.metal,k.T5),solid:O(h.solid,k.T5)},T6:{metal:O(g.metal,k.T6),solid:O(g.solid,k.T6)},T4:{metal:O([...f.metal,...p.metal.map(e=>e.clone().translate(.05,0,0))],k.T4),solid:O(f.solid,k.T4)}},P=Object.fromEntries(Object.entries(N).map(([e,t])=>{let n=A[e].clone().multiply(k[e].clone().invert());return[e,Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t.map(e=>e.clone().applyMatrix4(n))]))]})),F=new ms(cy([E4(.215,.008,.29).translate(.34,.004,.02),...[-.107,.107].map(e=>E4(.008,.02,.29).translate(.34+e,.01,.02)),...[-.145,.145].map(e=>E4(.222,.02,.008).translate(.34,.01,.02+e))].map(e=>T4(e,`wood`))),n.solid);F.castShadow=F.receiveShadow=!0;let I=new ii;I.add(F);let L=new ms(new al(.0322,48).applyMatrix4(k.T1),new lf({color:0x9fb4b8,roughness:.04,metalness:0,ior:1.52,clearcoat:1,clearcoatRoughness:.03,envMap:e,envMapIntensity:2.4,transparent:!0,opacity:.24,depthWrite:!1,side:2})),R=new ii;I.add(R,L);let z=!1,B={T1:.3,T2:.85,T3:.8,T4:.6,T5:.82,T6:.75},ee=L.geometry.clone(),V=(e,t=z)=>{t!==z&&(z=t,L.geometry.copy(ee),t&&L.geometry.applyMatrix4(A.T1.clone().multiply(k.T1.clone().invert()))),F.visible=z,(e=>Object.entries(z?P:N).forEach(([t,n],r)=>{if(t===e)return m2(r);let i=new dr().setFromRotationMatrix(z?A[t]:k[t],`YXZ`).y,a=new ta;for(let e of[...n.metal,...n.solid]){let t=e.clone().rotateY(-i);t.computeBoundingBox(),a.union(t.boundingBox),t.dispose()}let o=a.getCenter(new J).applyAxisAngle(new J(0,1,0),i),s=a.getSize(new J);p2(r,o.x,z?.0085:t2(o.x,o.z),o.z,s.x*1.45+.036,s.z*1.45+.036,B[t],i)}))(e),L.visible=e!==`T1`;for(let e of[...R.children])e.geometry.dispose(),e.removeFromParent();for(let t of[`metal`,`solid`]){let n=Object.entries(z?P:N).filter(([t])=>t!==e).flatMap(([,e])=>e[t]);n.length&&r(cy(n),t,R)}};V(null);let te=Object.entries(N).map(([e,t])=>{let n=new ta;for(let e of[...t.metal,...t.solid])e.computeBoundingBox(),n.union(e.boundingBox);return{tool:e,box:n}}),ne=new ii,re=(e,t,n=se)=>{let r=new ms(cy(e.map(e=>e.clone())),new ff({matcap:n,color:t,toneMapped:!1,fog:!1})),i=r.material.color.clone();r.onBeforeRender=()=>r.material.color.copy(i).multiplyScalar(dy.post?1.8:1),ne.add(r)},[ie,ae]=Z(128,128),oe=ae.createRadialGradient(46,40,4,64,64,78);oe.addColorStop(0,`#e6e6e6`),oe.addColorStop(.5,`#a4a4a4`),oe.addColorStop(1,`#3c3c3c`),ae.fillStyle=oe,ae.fillRect(0,0,128,128);let se=Q(ie,{srgb:!0});re(m.metal.slice(0,-1),0x9a9a9a),re([m.metal.at(-1),T4(e3(.0188,.0188,.03,28).rotateZ(Math.PI/2),`steel`,-.024)],1907997);let[ce,H]=Z(128,128,`#4a4668`),le=H.createRadialGradient(64,64,34,64,64,64);le.addColorStop(0,`rgba(160,170,220,0)`),le.addColorStop(1,`rgba(190,200,245,0.85)`),H.fillStyle=le,H.fillRect(0,0,128,128);let ue=H.createRadialGradient(46,40,1,46,40,17);return ue.addColorStop(0,`#ffffff`),ue.addColorStop(1,`rgba(255,255,255,0)`),H.fillStyle=ue,H.fillRect(0,0,128,128),re(m.solid,0xc8c8dc,Q(ce,{srgb:!0})),{atlas:t,lamp:ne,dock:I,rebuildDock:V,pick:te,scale:v,pan:y,needlePivot:b,needle:x,scaleRead:S,caliper:C,slide:w,caliperRead:T,loupe:E,loupeRadius:.034,PAN:a}}var n3={T1:`<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 15 15"/>`,T2:`<path d="M3 5h12M9 3v11M5 15h8M3 5l-2 5h4zM15 5l-2 5h4z"/>`,T3:`<path d="M2 7h7l4-3v10l-4-3H2zM15 6l2-1M15 9h2M15 12l2 1"/>`,T5:`<path d="M9 4C7 3 4 3 2 4v10c2-1 5-1 7 0 2-1 5-1 7 0V4c-2-1-5-1-7 0zM9 4v10"/>`,T6:`<path d="M2 9h2l2-5 3 10 3-8 2 3h2"/>`,T4:`<path d="M1 5h16M4 5v10l2-3V5M11 5v7l2 3V5"/>`},r3=rn.clamp,i3=null,a3=null,o3=null,s3=!0,c3=.5,l3=.6,u3=14,d3=null,f3=null,p3=0,m3=8,h3=!0,g3=!1,_3=.05,v3=null,y3=!1,b3=()=>document.getElementById(`amb`),x3=e=>`<svg viewBox="0 0 16 16" aria-hidden="true">${e}</svg>`,S3={"[시계 째깍]":x3(`<circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.5 1.5"/>`),"[빗소리]":x3(`<path d="M5 3 3.5 7M9 2 7.5 6M13 3l-1.5 4M7 9l-1.5 4M11 9l-1.5 4"/>`)},C3=x3(`<path d="M6 12V3l7-1.5v8.5"/><circle cx="4.3" cy="12" r="1.8"/><circle cx="11.3" cy="10" r="1.8"/>`),w3=(e,t)=>S3[e]||!t?`<span${S3[e]?``:` class="sr"`}>${S3[e]??``}<span class="sr">${e}</span></span>`:`<span>${C3}<span class="sr">[</span>${e.slice(1,-1)}<span class="sr">]</span></span>`,T3=()=>{i3&&(a3.gain.value=h3?c3*2:0,o3.gain.value=s3?l3*1.7:0)},E3=new Map;function e6(e,t,n){(n===`fx`?s3:h3)&&(E3.set(e,{until:performance.now()+t*1e3,channel:n}),a6(),setTimeout(a6,t*1e3+40))}function t6(){return i3||(i3=new AudioContext,a3=i3.createGain(),o3=i3.createGain(),a3.connect(i3.destination),o3.connect(i3.destination),T3()),i3.state===`suspended`&&i3.resume(),i3}function n6(e,t){let n=i3.createBuffer(1,Math.round(e*i3.sampleRate),i3.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++)i+=(Math.random()*2-1-i)*t,r[e]=i;return n}function r6(e,t,n,r,i=`bandpass`,a=.9,o=a3){let s=i3.createBufferSource(),c=i3.createBiquadFilter(),l=i3.createGain();s.buffer=n6(t,a),c.type=i,c.frequency.value=r,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c).connect(l).connect(o),s.start(e)}function i6(e,t,n,r,i=.01,a=`sine`,o=a3){let s=i3.createOscillator(),c=i3.createGain();s.type=a,s.frequency.value=r,c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(n,e+i),c.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c).connect(o),s.start(e),s.stop(e+t+.05)}function a6(){let e=b3();if(!e)return;let t=performance.now(),n=y3&&h3?[`[시계 째깍]`,g3&&`[빗소리]`]:[];for(let[e,r]of E3)r.until>t&&(r.channel===`fx`?s3:h3)?n.push(e):r.until<=t&&E3.delete(e);let r=n.filter(Boolean),i=r.join(` `);e.dataset.key!==i&&(e.dataset.key=i,e.innerHTML=r.map((e,t)=>w3(e,t===r.length-1)).join(` `)),e.hidden=!i}var o6=e=>{for(let t=0;t<4;t++)r6(e+t*.52,.09,.035-t*.005,240,`lowpass`,.4),r6(e+t*.52+.05,.04,.012,1600);e6(`[골목 발소리]`,2.4,`bg`)};function s6(){if(!i3||!h3||!y3)return;let e=i3.currentTime+.05;if(r6(e,.03,.05,p3++%2?2100:2700),--m3<=0){m3=40+Math.random()*25;for(let t of[174,219])i6(e,2.8,.012,t,.9,`triangle`);e6(`[기적 소리]`,3,`bg`)}--u3<=0&&(u3=22+Math.random()*20,o6(e)),a6()}function c6(){let e=h3&&y3&&g3;if(e&&!d3){let e=i3.createBufferSource(),t=i3.createBiquadFilter(),n=i3.createGain();e.buffer=n6(3,.5),e.loop=!0,t.type=`lowpass`,t.frequency.value=2400,n.gain.setValueAtTime(1e-4,i3.currentTime),n.gain.exponentialRampToValueAtTime(_3,i3.currentTime+1.2),v3=n,e.connect(t).connect(n).connect(a3),e.start(),d3=e}else!e&&d3&&(d3.stop(),d3=null)}var l6=()=>s3?l3*1.7:0;function u6(){t6(),f3??=setInterval(s6,1e3),c6(),a6()}var d6=(e,t)=>e6(e,t,`fx`),f6=(e,t,n,r=`fx`)=>{n(t6().currentTime+.02),e6(e,t,r)},p6={tram:()=>f6(`[전차 종소리]`,2.2,e=>{for(let[t,n]of[[0,880],[.28,880],[.9,660]])i6(e+t,.9,.05,n,.01,`sine`,o3),i6(e+t,.5,.02,n*2.76,.01,`sine`,o3);r6(e,1.8,.04,300,`lowpass`,.05,o3)}),shutter:()=>f6(`[셔터 올리는 소리]`,2.3,e=>{for(let t=0;t<22;t++)r6(e+t*.085,.07,.1,500+t%3*260,`bandpass`,.9,o3);i6(e+1.9,.4,.08,120,.01,`sine`,o3)}),stamp:()=>f6(`[도장 소리]`,1.6,e=>{let t=e+.14;r6(t,.18,.25,180,`lowpass`,.3,o3),i6(t,.25,.1,90,.01,`sine`,o3)}),door:()=>f6(`[문 종]`,2.2,e=>{for(let[t,n,r]of[[0,1568,.035],[.13,2093,.028],[.31,1568,.014]])i6(e+t,1.1,r,n),i6(e+t,.4,r*.4,n*2.7)},`bg`),drawer:()=>f6(`[서랍 끄는 소리]`,1.6,e=>{for(let t=0;t<9;t++)r6(e+t*.045,.09,.05,420+t*25,`bandpass`,.25,o3);r6(e+.45,.12,.12,160,`lowpass`,.3,o3)}),page:()=>f6(`[장부 넘기는 소리]`,1.6,e=>{for(let t=0;t<6;t++)r6(e+t*.035,.08,.03+.008*Math.sin(t),3200+t*260,`highpass`,.95,o3)}),lens:()=>f6(`[렌즈 딸깍]`,.9,e=>{r6(e,.025,.07,3800,`bandpass`,.95,o3),i6(e+.015,.16,.022,2637,.004,`sine`,o3)}),clink:()=>f6(`[저울 접시 소리]`,1,e=>{for(let[t,n]of[[0,1],[.11,.5]])i6(e+t,.5,.03*n,1245,.004,`sine`,o3),i6(e+t,.3,.014*n,3010,.004,`sine`,o3)}),toggle:()=>f6(`[램프 스위치]`,.8,e=>{r6(e,.02,.1,1800,`bandpass`,.9,o3),r6(e+.05,.03,.06,900,`bandpass`,.8,o3)}),slide:()=>f6(`[자 미는 소리]`,.9,e=>{for(let t=0;t<5;t++)r6(e+t*.03,.035,.028,2600+t*180,`bandpass`,.9,o3)}),tap:()=>f6(`[나무 두드림]`,.8,e=>{r6(e,.06,.09,520,`bandpass`,.5,o3),i6(e,.1,.035,210,.004,`sine`,o3)}),found:()=>f6(`[발견 알림]`,1,e=>{i6(e,.5,.024,1318.5,.008,`sine`,o3),i6(e+.09,.7,.018,1976,.008,`sine`,o3)}),talk:(e=``)=>{if(!s3||!i3)return;let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)|0;let n=185+Math.abs(t)%9*26,r=i3.currentTime+.015;for(let e=0;e<3;e++){let i=n*(1+(Math.abs(t+e*7)%5-2)*.04);i6(r+e*.055,.045,.022,i,.008,`triangle`,o3)}}},m6=()=>({on:h3,fxOn:s3,volume:[c3,l3],running:y3,raining:g3&&h3&&y3,captions:[...E3.keys()],context:i3?.state??`none`}),h6=`NotoSerifKR, "Times New Roman", serif`,g6=`#2a1d0f`,_6=[`P01`,`P02`,`P03`,`P04`,`P05`,`P06`,`P07`,`P08`,`P09`,`P10`,`W3`,`W7`],v6={P01:{font:`로마 세리프 대문자, 깊고 고른 음각`,sound:`째깍 초당 5회`,more:[`문자판 로마자 IV 표기`]},P02:{font:`유약 아래 붓 선 3줄`,sound:`—`,more:[`굽 접착·덧붙임 없음`]},P03:{font:`등대 빛줄기 5갈래 타출`,sound:`떨어뜨리면 맑고 긴 울림`,more:[`테두리 톱니 깊고 균일`]},P04:{font:`안쪽 V-07, 가는 세리프`,sound:`—`,more:[`보석 받침 접착제 없음`]},P05:{font:`다리 안쪽 RUNE, 곧은 대문자`,sound:`—`,more:[`경첩 일자 나사 2개`]},P06:{font:`바닥 곰 머리 검인`,sound:`두드리면 맑고 긴 울림`,more:[`본래 두 점이 한 벌`]},P07:{font:`바닥판 일련번호 4자리`,sound:`빗살 18음, 빠짐 없음`,more:[`빗살 18개`]},P08:{font:`펜촉 S자와 별`,sound:`—`,more:[`끊긴 원 표식은 쓰지 않음`]},P09:{font:`뚜껑 안 닻, № 제작번호`,sound:`—`,more:[`번호는 음각 타각`]},P10:{font:`뒷면 수여번호, 파도 7겹`,sound:`—`,more:[`수여번호 0412: 회수·폐기`]}},y6={W3:{no:3,prop:`P09`,title:`도난 황동 나침반`,lines:[`제작: 북항 계기창`,`제작번호: 2281`,`뚜껑 안 닻 각인`,`경찰 확인용 형광 도장 있음`]},W7:{no:7,prop:`P06`,title:`구항 성당 은 촛대`,lines:[`제작: 모르 은방`,`바닥 곰 머리 검인`,`받침 옆 별 모양 흠`,`높이 210.0mm`]}},b6={C01:`뒷뚜껑 VH·1894 · 문자판 IV`,C02:`굽 안 물결 2줄 · 도록 3줄`,C04:`테두리 톱니가 얕음`,C05:`안쪽 V-07`,C06:`펜촉에 별이 안 보임`,C08:`빗살 16개 · 도록 18개`,C11:`등대 빛줄기 5갈래`,C09:`뚜껑 안 닻 · 번호는 수배서와 견주기`,C13:`바닥 곰 검인 · 받침 옆은 수배서와 견주기`,C12:`굽 안 물결 3줄`,C14:`안쪽 V-70 · 도록 V-07`,C15:`뒷뚜껑 VH·1894`},x6=e=>y6[e]?`수배서 ${y6[e].no}번`:`도록 ${iy.props[e].name} 면`;function S6(e,t,n,r,i){e.save(),e.translate(n+i/2,r+i/2),e.scale(i/400,i/400),e.strokeStyle=e.fillStyle=g6,e.lineWidth=5,e.lineCap=e.lineJoin=`round`,e.textAlign=`center`,e.textBaseline=`middle`;let a=(t,n,r,i=5)=>{e.lineWidth=i,e.beginPath(),e.arc(t,n,r,0,7),e.stroke()},o=(t,n=5)=>{e.lineWidth=n,e.beginPath(),t.forEach(([t,n],r)=>e[r?`lineTo`:`moveTo`](t,n)),e.stroke()},s=(t,n,r,i,a=700)=>{e.font=`${a} ${i}px ${h6}`,e.fillText(t,n,r)},c=(t,n,r)=>{e.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,o=i%2?r*.42:r;e[i?`lineTo`:`moveTo`](t+Math.cos(a)*o,n+Math.sin(a)*o)}e.closePath(),e.fill()},l=(t,n,r)=>{for(let i=0;i<t;i++){e.lineWidth=5,e.beginPath();for(let t=-110;t<=110;t+=4)e[t===-110?`moveTo`:`lineTo`](t,n+i*r+Math.sin(t/18)*r*.36);e.stroke()}},u=(t,n)=>{a(0,t-90*n,16*n),o([[0,t-74*n],[0,t+70*n]],9),o([[-38*n,t-46*n],[38*n,t-46*n]],9),e.beginPath(),e.arc(0,t,70*n,.35,Math.PI-.35),e.stroke()},d=t=>{a(0,t,62),a(-48,t-56,22),a(48,t-56,22),a(-22,t-14,6,8),a(22,t-14,6,8),e.beginPath(),e.ellipse(0,t+24,27,21,0,0,7),e.stroke(),a(0,t+14,7,9)};if(t.startsWith(`W`)||a(0,0,188,3),t===`P01`&&(s(`VH · 1894`,0,40,62),s(`IV`,0,-80,84),o([[-110,100],[110,100]],3)),t===`P02`&&(a(0,0,150,3),l(3,-48,48)),t===`P03`){o([[-34,120],[-20,-50],[20,-50],[34,120],[-34,120]]),o([[-24,-50],[-24,-84],[24,-84],[24,-50]]),o([[-28,-86],[0,-108],[28,-86]]);for(let e of[-90,-35,-145,5,175]){let t=e*Math.PI/180;o([[Math.cos(t)*62,-68+Math.sin(t)*62],[Math.cos(t)*122,-68+Math.sin(t)*105]])}for(let e=0;e<90;e++){let t=e*Math.PI/45;o([[Math.cos(t)*170,Math.sin(t)*170],[Math.cos(t)*188,Math.sin(t)*188]],3)}}if(t===`P04`&&(a(0,0,130),a(0,0,106,3),s(`V-07`,0,0,74)),t===`P05`&&(s(`RUNE`,0,-34,92),a(-62,84,30),o([[-84,84],[-40,84]],8),a(62,84,30),o([[40,84],[84,84]],8)),t===`P06`&&(d(8),s(`모르 은방`,0,132,30,400)),t===`P07`){o([[-135,40],[135,40],[135,70],[-135,70],[-135,40]]);for(let e=0;e<18;e++)o([[-127+e*15,40],[-127+e*15,-90+e*5]],8);s(`№ 0000`,0,115,44)}t===`P08`&&(o([[0,150],[-72,0],[-44,-130],[44,-130],[72,0],[0,150]]),o([[0,150],[0,46]],4),a(0,34,10),s(`S`,-20,-66,70),c(34,-66,28)),t===`P09`&&(u(-10,1),s(`№ ····`,0,115,44)),t===`P10`&&(l(7,-84,28),s(`№ ····`,0,132,40)),t===`W3`&&(a(0,0,180),a(0,0,164,3),u(-30,.85),s(`№ 2281`,0,105,56)),t===`W7`&&(o([[-90,170],[90,170],[70,132],[26,112],[16,40],[34,16],[14,-6],[14,-96],[34,-112],[34,-140],[-34,-140],[-34,-112],[-14,-96],[-14,-6],[-34,16],[-16,40],[-26,112],[-70,132],[-90,170]]),c(58,150,17),a(58,150,30,3),o([[82,132],[130,74]],3),e.save(),e.translate(132,20),e.scale(.55,.55),d(0),e.restore()),e.restore()}var C6={P01:{mark:`p01.engraving`,at:[0,0,0],n:[0,1,0],up:[0,0,1],size:.016,stage:!0},P02:{mark:`p02.wave3`,at:[0,0,0],n:[0,-1,0],up:[0,0,1],size:.019},P03:{mark:`p03.reeding`,at:[0,0,0],n:[0,1,0],up:[0,0,-1],size:.019},P04:{mark:`p04.v07`,at:[0,0,.0095],n:[.35,.75,-.55],up:[0,1,0],size:.012},P05:{mark:`p05.rune`,at:[0,0,0],n:[1,0,0],up:[0,1,0],size:.014},P06:{mark:`p06.bearMark`,at:[0,0,0],n:[0,-1,0],up:[0,0,1],size:.02},P07:{mark:`p07.comb16`,at:[-.015,.0308,.008],n:[0,1,0],up:[0,0,-1],size:.026,stage:!0},P08:{mark:`p08.nibS`,at:[.0533,.0037,0],n:[0,1,0],up:[0,0,-1],size:.01},P09:{mark:`p09.serial2281`,at:[0,0,-.008],n:[0,-1,0],up:[0,0,1],size:.024,stage:!0},P10:{mark:`p10.no0412`,at:[0,0,0],n:[0,-1,0],up:[0,0,-1],size:.02},W3:{mark:`p09.serial2281`,at:[0,0,-.008],n:[0,-1,0],up:[0,0,1],size:.024,stage:!0},W7:{mark:`p06.star`,at:[0,0,0],n:[0,0,1],up:[0,1,0],size:.012}},w6={T1:`확대경`,T2:`정밀 저울`,T3:`UV 램프`,T4:`캘리퍼스`,T5:`도록·수배서`,T6:`두드림 소리`},T6=()=>!1,E6=e=>{T6=()=>e()||matchMedia(`(prefers-reduced-motion: reduce)`).matches},eb=document.getElementById(`bar`);eb&&new ResizeObserver(()=>document.documentElement.style.setProperty(`--barh`,`${eb.offsetHeight}px`)).observe(eb);var tb=(e,t)=>{let n=document.getElementById(e);return n||(n=document.createElement(`div`),n.id=e,t&&(n.className=t),n.setAttribute(`aria-hidden`,`true`),document.body.append(n)),n},nb={진품:[`#f3dda2`,`#d9b76a`],위작:[`#b9b2a4`,`#8f897e`],장물:[`#aab3c4`,`#6f7a90`],보류:[`#e9dcbd`,`#bfae88`],매입:[`#f3dda2`,`#d9b76a`]};function rb(e){let t=tb(`sealfx`);t.innerHTML=`<b>${e}</b>`;let n=t.firstChild,r=T6();if(n.animate(r?[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}]:[{opacity:0,transform:`scale(2.1) rotate(-16deg)`},{opacity:1,transform:`scale(.94) rotate(-7deg)`,offset:.12,easing:`ease-out`},{opacity:1,transform:`scale(1) rotate(-7deg)`,offset:.2},{opacity:1,transform:`scale(1) rotate(-7deg)`,offset:.75},{opacity:0,transform:`scale(1.02) rotate(-7deg)`}],{duration:1300,easing:`ease-in`,fill:`forwards`}).onfinish=()=>{n.isConnected&&n.remove()},r)return;let i=nb[e]??nb.보류;for(let e=0;e<22;e++){let n=document.createElement(`i`),r=e/22*Math.PI*2+Math.random()*.4,a=74+Math.random()*62,o=2+Math.random()*3;n.style.cssText=`width:${o}px;height:${o}px;background:${i[e%2]}`,t.append(n),n.animate([{opacity:0,transform:`translate(${Math.cos(r)*46}px,${Math.sin(r)*40}px) rotate(45deg)`},{opacity:.9,offset:.2},{opacity:0,transform:`translate(${Math.cos(r)*a}px,${Math.sin(r)*a*.8+16}px) rotate(45deg) scale(.4)`}],{duration:620+Math.random()*380,delay:150,easing:`cubic-bezier(.2,.8,.4,1)`,fill:`both`}).onfinish=()=>n.remove()}}var ib=22050,ab=e=>new Float32Array(Math.round(e*ib));function ob(e,t,n,r,i){let a=Math.round(t*ib);for(let t=a;t<e.length;t++){let o=(t-a)/ib,s=Math.exp(-o/i);if(s<.002)break;e[t]+=Math.sin(2*Math.PI*n*o)*s*r*Math.min(1,o*900)}}function sb(e,t,n,r,i=7){let a=i,o=0,s=Math.round(t*ib);for(let t=s;t<e.length;t++){let i=Math.exp(-(t-s)/ib/r);if(i<.004)break;a=a*16807%0x7fffffff,o+=(a/1073741823.5-1-o)*.5,e[t]+=o*i*n}}var cb=(e,t,n,r,i)=>[[1,1],[2.31,.55],[3.87,.3],[5.4,.16]].forEach(([a,o])=>ob(e,t,n*a,o*r,i/Math.sqrt(a))),lb=[523.3,587.3,659.3,698.5,784,880,987.8,1046.5,1174.7,1318.5,1396.9,1568,1760,1975.5,2093,2349.3,2637,2793.8],ub=[5,12],db={coinClear:{label:`맑고 김`,make(){let e=ab(1.8);for(let[t,n]of[[0,1],[.17,.45],[.28,.22]])sb(e,t,.25*n,.004),cb(e,t,2150,.42*n,.75);return e}},coinDull:{label:`둔탁`,make(){let e=ab(1.8);for(let[t,n]of[[0,1],[.15,.4]])sb(e,t,.8*n,.018),ob(e,t,410,.5*n,.055),ob(e,t,930,.2*n,.03);return e}},candle:{label:`맑고 김`,make(){let e=ab(2.6);return sb(e,0,.3,.006),cb(e,0,690,.4,1.3),ob(e,0,694,.16,1.3),e}},box18:{label:`선율 18음`,make:()=>fb([])},box16:{label:`16음 · 빈자리 2곳`,make:()=>fb(ub)},tick5:{label:`초당 5회`,make:()=>pb(5)},tick4:{label:`초당 4회`,make:()=>pb(4)}};function fb(e){let t=ab(4.4);return lb.forEach((n,r)=>{e.includes(r)||(ob(t,.1+r*.2,n,.45,.22),ob(t,.1+r*.2,n*3.01,.09,.09))}),t}function pb(e){let t=ab(3);for(let n=0;n<3*e;n++)sb(t,.04+n/e,.55,.005,11+n%2),ob(t,.04+n/e,n%2?2600:3100,.35,.008);return t}var mb={C01:`tick5`,C15:`tick4`,C04:`coinDull`,C11:`coinClear`,C07:`candle`,C13:`candle`,C08:`box16`},hb={P01:`귀에 대고 듣기`,P03:`나무판에 떨어뜨리기`,P06:`몸통 두드리기`,P07:`태엽 감아 듣기`},gb=null,_b=null;function vb(e){(gb??=new AudioContext).state===`suspended`&&gb.resume(),_b?.stop();let t=gb.createBuffer(1,e.length,ib);t.copyToChannel(e,0),_b=gb.createBufferSource();let n=gb.createGain();n.gain.value=l6(),_b.buffer=t,_b.connect(n).connect(gb.destination),_b.start(),d6(`[두드림 소리]`,e.length/ib)}var yb=()=>{_b?.stop(),_b=null};function bb(e,t,n=1){let r=e.getContext(`2d`),i=e.width,a=e.height,o=t.length/i;r.clearRect(0,0,i,a),r.fillStyle=`#8a7350`,r.fillRect(0,a/2,i,1);for(let e=0;e<i;e++){let s=0,c=0;for(let n=Math.floor(e*o);n<(e+1)*o;n++){let e=t[n]||0;e<s&&(s=e),e>c&&(c=e)}r.fillStyle=e/i<=n?`#8c2417`:`#a8946c`,r.fillRect(e,a/2-Math.min(1,c)*a/2,1,Math.max(1,(Math.min(1,c)-Math.max(-1,s))*a/2))}}var xb={T1:.05,T3:.035,T4:.028,T6:.07},Sb={T1:`lens`,T2:`clink`,T3:`toggle`,T4:`slide`,T5:`page`,T6:`tap`},Cb=new J(.012,.0043,.035),wb=rn.clamp,Tb=()=>new J,Eb=C4.points,e8=C4.spots,t8=e=>Math.ceil(e/10-1e-9)*10,n8=(e,t,n)=>Math.min(n,Math.max(t,e)),r8=(e,t)=>(e.rep=n8(e.rep+t,0,100),t);function i8(e,t,n){let r=Object.entries(e).filter(([e])=>e.startsWith(t+`.`)),i=n===`w`?r.find(([,e])=>e.tool===`T2`):n.startsWith(`m.`)?r.find(([,e])=>e.tool===`T4`&&e.point===n.slice(2)):r.find(([e])=>e===n);return i?i[0].replace(/\.eye$/,``):null}function a8(e,t=1){return{data:e,day:t,cash:e.start,spent:0,bought:[],rep:e.startRep,pending:0,repOpen:e.startRep,toby:!1,bribe:!1,c13Reported:!1,c15Forgery:!1}}var o8=e=>e.cash-e.spent;function s8(e){r8(e,e.pending),e.pending=0}var c8=(e,t)=>e.cards.filter(e=>e.type===t).length;function l8(e,t){let n=e.data.haggle,r=t.c,i=t.cards.length,a=c8(t,`praise`),o=c8(t,`forgery`),s=c8(t,`wrong`),c=c8(t,`flaw`),l=0;if(r.answer===`진품`){let e=n.temperRule[r.temper];r.temper===`여유`&&c>a&&(c=0,l=e.effect===void 0?0:5),r.temper===`의심`&&(l=e.perExtra*Math.max(0,i-e.freeCards))}let u=n8(n.temperPercent[r.temper]+r.mod+(r.answer===`진품`?n.genuineBonus:0)+n.perFlaw*c+n.perForgeryClue*o+n.perWrong*s+l-Math.floor((e.rep-50)/10),n.clamp[0],n.clamp[1]),d=t.verdict===`위작`&&r.answer===`위작`&&o>=n.fallbackMinClues?r.fallbackBase??r.market:r.ask;return{r:u,base:d,L:t8(d*u/100)}}var u8=`pawn.save`,d8=[`day`,`cash`,`rep`,`repOpen`,`toby`,`bribe`,`c13Reported`,`c15Forgery`,`circles`];function f8(){try{let e=JSON.parse(localStorage.getItem(u8));return e?.v===1&&Object.keys(e.days).length?e:null}catch{return null}}function p8(e){let t=f8()??{v:1,days:{}};for(let n of Object.keys(t.days))+n>e.day&&delete t.days[n];t.days[e.day]=Object.fromEntries(d8.map(t=>[t,structuredClone(e[t])]));try{localStorage.setItem(u8,JSON.stringify(t))}catch{}}var m8=e=>String(e).replace(/[<>&"]/g,e=>({"<":`&lt;`,">":`&gt;`,"&":`&amp;`,'"':`&quot;`})[e]);function h8(e){let t=e.match(/^([^\["][^:]{0,9}): "(.*)"$/);return t?{who:t[1],text:t[2]}:{who:``,text:e}}var g8=[{id:`C02`,note:`C02.c3`,name:`청자 잔 굽 안`},{id:`C06`,note:`C06.c1`,name:`만년필 펜촉`},{id:`C08`,note:`C08.c1`,name:`오르골 덧판`},{id:`C15`,note:`C15.c1`,name:`시계 장치판`}],_8=[[`물건 살펴보기`,`소품 클릭 · 끌어서 돌리기 · 휠로 거리`,`R · 방향키 · + / −`],[`뚜껑 열기`,`더블클릭`,`O`],[`도구 고르기`,`아래 단추 또는 받침의 도구 클릭`,`1 ~ 6 · 내려놓기 Esc`],[`확대경 · UV 램프`,`옮기고 클릭 · 램프 클릭`,`방향키 · Enter · Space`],[`저울 · 캘리퍼스`,`접시로 끌기 · 자 끌기`,`Enter · Tab(재는 곳)`],[`도록 · 두드림`,`책장 클릭 · 소품 클릭`,`PgUp / PgDn · Enter · Space`],[`감정 노트`,`「N 감정 노트」 단추`,`N`],[`대사 넘기기`,`대사 상자 클릭`,`Enter`],[`흥정`,`근거 카드 · 값 단추`,`방향키 ±10 · PgUp/Dn ±50 · Enter`]],v8=[`보통`,`크게`,`아주 크게`],y8=(e,t)=>{try{return localStorage.getItem(e)??t}catch{return t}},b8=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},x8=ry.ui.titles,S8=ry.ui.temper,C8=ry.ui.band,w8=ry.ui.verdictButtons,T8={좋음:`good`,보통:`normal`,나쁨:`bad`},E8={good:`morning`,normal:`afternoon`,bad:`seized`,bribe:`afternoon`},ex=e=>`${e.toLocaleString(`ko-KR`)} Cr`,tx={"부두 하역부 한스":`한스`,"행상 여인 마라":`마라`,"퇴직 교사 페터":`페터`,"선원 요리크":`요리크`,"과부 소냐 하겐":`소냐`,"심부름꾼 토비 렌":`토비`,"여관 주인 그레타":`그레타`,"악사 빌렘":`빌렘`,"외투 입은 낯선 남자":`낯선 남자`,"신사 마틴 로크":`로크`,"토비 렌":`토비`,"중개인 니콜":`니콜`,"브루노 카일":`브루노`,"마틴 로크":`로크`},nx=ry.script,rx=e=>`./assets/shop_${e}.jpg`,ix=.095,ax=(e,t,n)=>{e.fillStyle=n,e.beginPath(),e.moveTo(t[0][0],t[0][1]-ix);for(let n of t.slice(1))n.length===2?e.lineTo(n[0],n[1]-ix):e.quadraticCurveTo(n[0],n[1]-ix,n[2],n[3]-ix);e.closePath(),e.fill()},ox=(e,t,n,r,i,a,o=0)=>{e.fillStyle=a,e.beginPath(),e.ellipse(t,n-ix,r,i,o,0,7),e.fill()},sx=(e,t,n)=>{ax(e,t,n)},cx=({w:e,s:t,slope:n=.03,n:r=.026,hip:i=e*.86,coat:a})=>o=>{sx(o,[[-i,.09],[-e*1.02,t-.07],[-e,t-n,-e*.96,t-n+.012],[-e*.72,t+.006,-r,t+.022],[-r*.9,t+.05],[r*.9,t+.05],[r,t+.022],[e*.72,t+.006,e*.96,t-n+.012],[e,t-n,e*1.02,t-.07],[i,.09]],a)},lx=(e,t,n,r=.031,i=.039)=>ox(e,0,t,r,i,n),ux=({w:e,s:t,slope:n,n:r,coat:i,head:a,extra:o,glove:s,rx:c,ry:l})=>{let u=t+.082;return{body:a=>{cx({w:e,s:t,slope:n,n:r,coat:i})(a),o?.(a,t,e)},head:e=>a(e,u,()=>lx(e,u,`#1d1612`,c,l)),arms:((e,t,n)=>r=>{let i=t-.078;for(let a of[-1,1])ax(r,[[a*e*.7,t-.02],[a*(e+.04),i+.012],[a*(e+.034),i-.024],[a*e*.6,i-.03]],n);for(let t of[1,-1]){let a=t>0?0:-.012;ax(r,[[-t*(e+.032),i+.014+a],[t*e*.62,i+.034+a],[t*e*.68,i+.004+a],[-t*(e+.022),i-.022+a]],n),ax(r,[[-t*e*.95,i+.017+a],[t*e*.62,i+.038+a],[t*e*.63,i+.031+a],[-t*e*.95,i+.01+a]],`rgba(190,170,135,0.85)`),ox(r,t*e*.66,i+.02+a,.017,.015,`#0e0b0a`)}})(e,t,i),glove:s}},dx={"부두 하역부 한스":ux({w:.135,s:.252,slope:.022,n:.034,coat:`#2a2620`,glove:[`#5a3b20`,`leather`,`#4a4034`,`#3a2a1a`],extra:(e,t)=>{for(let n of[-.05,.05])ax(e,[[n-.01,t+.015],[n+.01,t+.015],[n*.7+.01,.09],[n*.7-.01,.09]],`#0f0c0a`)},head:(e,t,n)=>{n(),ax(e,[[-.038,t+.018],[-.03,t+.05,.01,t+.047],[.04,t+.038,.044,t+.02],[.066,t+.012],[.03,t+.01]],`#17120e`)}}),"행상 여인 마라":ux({w:.098,s:.24,slope:.05,coat:`#4a2a22`,glove:[`#6b5a40`,`cotton`,`#6a3a2a`,`#8a6a3a`],extra:(e,t)=>{ox(e,-.105,t-.005,.055,.068,`#2f261b`,.3),ax(e,[[-.09,t-.02],[0,t-.1],[.09,t-.02],[0,t+.03]],`#2a1712`)},head:(e,t,n)=>{n(),ax(e,[[-.052,t-.045],[-.05,t+.052,0,t+.05],[.05,t+.052,.052,t-.045],[.025,t-.012],[0,t-.055],[-.025,t-.012]],`#3d1f19`),ox(e,.048,t-.048,.014,.022,`#3d1f19`,-.5)}}),"퇴직 교사 페터":ux({w:.092,s:.245,slope:.055,coat:`#2c2c30`,glove:[`#3c3a38`,`cotton`,`#34343a`,`#8a8478`],extra:(e,t)=>{ax(e,[[-.035,t+.035],[.035,t+.035],[.028,t-.01],[.045,t-.1],[.015,t-.1],[-.02,t],[-.035,t+.01]],`#565046`)},head:(e,t,n)=>{n(),ox(e,0,t+.03,.058,.008,`#15130f`),ax(e,[[-.031,t+.03],[-.028,t+.068,-.006,t+.06],[0,t+.055],[.006,t+.06],[.028,t+.068,.031,t+.03]],`#15130f`)}}),"선원 요리크":ux({w:.12,s:.248,slope:.028,n:.03,coat:`#141c2a`,glove:[`#20242c`,`cotton`,`#1c2740`,`#b8b0a0`],extra:(e,t)=>{for(let n of[-1,1])ax(e,[[n*.012,t-.02],[n*.07,t+.045],[n*.045,t-.05]],`#0a0e18`)},head:(e,t,n)=>{n(),ox(e,0,t+.035,.044,.018,`#0c1220`),ax(e,[[-.033,t+.014],[-.036,t+.034],[.036,t+.034],[.033,t+.014]],`#0c1220`),ox(e,0,t+.056,.008,.007,`#5a2018`)}}),"과부 소냐 하겐":ux({w:.09,s:.248,slope:.046,n:.02,coat:`#100e12`,glove:[`#141014`,`lace`,`#17131a`,`#2a242e`],rx:.027,extra:(e,t)=>{for(let n of[-1,1])ox(e,n*.078,t-.022,.03,.032,`#100e12`)},head:(e,t,n)=>{n(),ox(e,0,t+.028,.082,.014,`#0c0a0e`,-.08),ox(e,-.004,t+.045,.034,.022,`#0c0a0e`),ox(e,.028,t+.064,.008,.026,`#0c0a0e`,-.7),e.globalAlpha=.55,ax(e,[[-.06,t+.025],[.06,t+.022],[.04,t-.05],[-.04,t-.048]],`#1a161e`),e.globalAlpha=1}}),"심부름꾼 토비 렌":ux({w:.074,s:.205,slope:.035,n:.018,coat:`#4a3a24`,glove:[`#7a6a50`,`cotton`,`#5a4830`,`#3a3020`],rx:.029,ry:.034,extra:(e,t)=>{ax(e,[[-.062,t+.005],[-.045,t+.015],[.068,.11],[.05,.09]],`#1c140c`)},head:(e,t,n)=>{n(),ox(e,.008,t+.033,.05,.024,`#2e2416`,-.18),ax(e,[[.014,t+.022],[.062,t+.006],[.052,t+.026]],`#2e2416`)}}),"여관 주인 그레타":ux({w:.122,s:.238,slope:.052,n:.03,coat:`#3a2430`,glove:[`#8f7a5c`,`cotton`,`#4a2c38`,`#d8ccb4`],extra:(e,t)=>{for(let n of[-.045,.045])ax(e,[[n-.008,t+.016],[n+.008,t+.016],[n*.8+.008,.09],[n*.8-.008,.09]],`#8a7a66`)},head:(e,t,n)=>{n(),ox(e,0,t+.012,.041,.036,`#241612`),ox(e,0,t+.052,.024,.021,`#241612`)}}),"악사 빌렘":ux({w:.095,s:.244,slope:.042,coat:`#24342c`,glove:[`#4a2a1c`,`leather`,`#2c4034`,`#6a4a2a`],extra:(e,t)=>{ax(e,[[.062,t-.03],[.128,t+.105],[.146,t+.095],[.082,t-.04]],`#3a2414`),ox(e,.14,t+.108,.014,.02,`#3a2414`,-.5)},head:(e,t,n)=>{n(),ax(e,[[-.042,t+.02],[-.05,t-.06],[-.022,t-.052],[-.02,t],[.02,t],[.022,t-.052],[.05,t-.06],[.042,t+.02],[0,t+.055]],`#2a1a10`),ox(e,-.014,t+.038,.048,.016,`#16221c`,.28)}}),"외투 입은 낯선 남자":ux({w:.128,s:.25,slope:.034,coat:`#17150f`,glove:[`#100c0a`,`leather`,`#1c1810`,`#100c08`],extra:(e,t)=>{for(let n of[-1,1])ax(e,[[n*.005,t-.01],[n*.06,t+.092],[n*.076,t+.02]],`#221e16`)},head:(e,t,n)=>{n(),ox(e,0,t+.014,.076,.01,`#0b0907`,.1),ax(e,[[-.035,t+.018],[-.03,t+.058],[.028,t+.052],[.034,t+.012]],`#0b0907`)}}),"신사 마틴 로크":ux({w:.11,s:.254,slope:.024,n:.022,coat:`#1a1c28`,glove:[`#8d8272`,`leather`,`#1c1e2c`,`#e6dfcf`],rx:.028,extra:(e,t)=>{ax(e,[[-.018,t+.02],[.018,t+.02],[0,t-.07]],`#b4a890`),ax(e,[[.135,.09],[.141,t-.04],[.151,t-.04],[.147,.09]],`#2a1c10`),ox(e,.146,t-.032,.015,.012,`#8a6a30`)},head:(e,t,n)=>{n(),ox(e,0,t+.03,.053,.008,`#0a0a12`),ax(e,[[-.03,t+.03],[-.034,t+.094],[.034,t+.094],[.03,t+.03]],`#0a0a12`),ax(e,[[-.031,t+.033],[-.032,t+.046],[.032,t+.046],[.031,t+.033]],`#3a1a1a`)}}),"중개인 니콜":ux({w:.118,s:.246,slope:.012,coat:`#3a3428`,glove:[`#8a5a2a`,`leather`,`#453c2c`,`#c8bca0`],extra:(e,t)=>{ax(e,[[-.15,t-.11],[-.1,t-.02],[-.078,t-.032],[-.126,t-.124]],`#7a6a48`)},head:(e,t,n)=>{n(),ox(e,0,t+.028,.048,.007,`#1a150e`),ox(e,0,t+.04,.032,.028,`#1a150e`)}}),"브루노 카일":ux({w:.112,s:.228,slope:.06,n:.034,coat:`#34302c`,glove:[`#6a5844`,`leather`,`#44403a`,`#57504a`],ry:.037,extra:(e,t)=>{ox(e,0,t+.026,.05,.02,`#4a443c`)},head:(e,t,n)=>{n();for(let n of[-1,1])ox(e,n*.033,t+.002,.008,.013,`#1d1612`);ax(e,[[-.03,t-.008],[-.032,t-.052,0,t-.066],[.032,t-.052,.03,t-.008],[0,t-.03]],`#5a544c`)}})};dx[`토비 렌`]=dx[`심부름꾼 토비 렌`],dx.그레타=dx[`여관 주인 그레타`],dx[`마틴 로크`]=dx[`신사 마틴 로크`],dx.기본=dx[`퇴직 교사 페터`];var fx=rn.clamp,px=e=>e*e*(3-2*e),mx=22050;function hx(e,t,n=11){let r=new Float32Array(Math.round(e*mx)),i=n,a=0;for(let e=0;e<r.length;e++){i=i*16807%0x7fffffff;let n=i/1073741823.5-1;a+=(n-a)*.16,r[e]=fx(t(e/mx,n,a),-.95,.95)}return r}var gx=(e,t,n,r)=>e<t?0:Math.sin((e-t)*n*6.283)*Math.exp(-(e-t)/r),_x={drawer:()=>hx(.9,(e,t,n)=>n*.75*Math.sin(Math.min(1,e/.8)*Math.PI)**.5*(.65+.35*Math.sin(e*190)*Math.sin(e*47))*(e<.8)+gx(e,.8,140,.03)*.5),tap:()=>hx(.9,(e,t)=>[.02,.16,.3,.42,.54].reduce((n,r)=>n+gx(e,r,520,.012)*.4+(e>=r&&e<r+.006?t*.25:0),0)),slap:()=>hx(.6,(e,t,n)=>(e>.16?(n*1.6+t*.3)*Math.exp(-(e-.16)/.025):0)+gx(e,.16,110,.08)*.65)},vx={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},yx=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},bx=new om(-1,1,1,-1,0,1),xx=new class extends uo{constructor(){super(),this.setAttribute(`position`,new Ca([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Ca([0,2,0,0,2,0],2))}},Sx=class{constructor(e){this._mesh=new ms(xx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Cx=class extends yx{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof of?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nf.clone(e.uniforms),this.material=new of({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sx(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},wx=class extends yx{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Tx=class extends yx{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ex=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new q);this._width=n.width,this._height=n.height,t=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cx(vx),this.copyPass.material.blending=0,this.timer=new pm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}wx!==void 0&&(r instanceof wx?n=!0:r instanceof Tx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},e5={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},t5=class e extends yx{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Tn(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Tn(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=e5;this.highPassUniforms=nf.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new of({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nf.clone(vx.uniforms),this.blendMaterial=new of({uniforms:this.copyUniforms,vertexShader:vx.vertexShader,fragmentShader:vx.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new Co,this._fsQuad=new Sx(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new of({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new of({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};t5.BlurDirectionX=new q(1,0),t5.BlurDirectionY=new q(0,1);var n5={uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform sampler2D tDiffuse; varying vec2 v;
    void main(){
      gl_FragColor = vec4(texture2D(tDiffuse, v).rgb, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      vec3 c = gl_FragColor.rgb;
      float l = dot(c, vec3(.2126, .7152, .0722));
      c += vec3(.016, .006, -.004) * (1. - smoothstep(0., .4, l)) * smoothstep(0., .08, l);  // 웜 쉐도우
      c *= mix(vec3(1.), vec3(1.045, 1.0, .925), smoothstep(.45, .95, l));                  // 앰버 하이라이트
      c = mix(c, c * c * (3. - 2. * c), .1);
      c *= 1. - .14 * smoothstep(.38, .78, length(v - .5));                                  // 필름 비네팅(약하게)
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 150.; // 고정 그레인(띠 방지)
      gl_FragColor.rgb = c;
    }`},r5=new URLSearchParams(location.search),i5=r5.get(`low`)===`1`||localStorage.getItem(`pawn.low`)===`1`;dy.low=i5;var a5=new ty({antialias:!0,powerPreference:`high-performance`});a5.setPixelRatio(i5?1:Math.min(devicePixelRatio,1.5)),a5.setSize(innerWidth,innerHeight),a5.toneMapping=4,a5.toneMappingExposure=1.08,a5.outputColorSpace=at,a5.shadowMap.enabled=!0,a5.shadowMap.type=1,a5.info.autoReset=!1,document.body.prepend(a5.domElement);var o5=new pi;o5.background=new Y(2365970),o5.fog=new t(2832976,.2);var s5=new rm(40,innerWidth/innerHeight,.02,8);function c5(){s5.aspect=innerWidth/innerHeight;let e=Math.tan(rn.degToRad(20));s5.userData.baseFov=s5.fov=s5.aspect>=1?40:Math.min(60,2*rn.radToDeg(Math.atan(e/s5.aspect))),s5.updateProjectionMatrix()}s5.position.set(0,.55,.62),s5.rotation.order=`YXZ`,s5.rotation.x=-rn.degToRad(35),c5();var l5=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(e)),r.src=`./assets/${e}_1k.jpg`}),u5=[`walnut`,`leather`,`wall`].flatMap(e=>[`diff`,`rough`,`nor`].map(t=>`${e}_${t}`)),[d5,f5]=await Promise.all([Promise.all(u5.map(l5)),new ny().loadAsync(`./assets/room_1k.hdr`)]),p5=Object.fromEntries(u5.map((e,t)=>[e,d5[t]])),m5=new cg(a5);f5.mapping=303;var h5=new pi;h5.background=f5,h5.backgroundIntensity=.9;for(let[e,t,n,r,i,a,o]of[[0xffb46a,4.5,3,1.8,-4,3,-1.5],[8825052,1.5,1.1,3,4.5,1.6,-3]]){let s=new ms(new vd(n,r),new Co({color:new Y(e).multiplyScalar(t),side:2}));s.position.set(i,a,o),s.lookAt(0,0,0),h5.add(s)}var g5=m5.fromScene(h5,0,.1,100).texture;h5.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),f5.dispose(),m5.dispose();for(let e of[`wall_diff`,`wall_rough`,`wall_nor`]){let[t,n]=Z(512,512);n.drawImage(p5[e],0,0,512,512),p5[e]=t}o5.environment=g5,o5.environmentIntensity=.62,await document.fonts.load(`700 40px Pretendard`,`장부 · 마르트 전당포`);var{spot:_5,root:v5,air:y5,drift:b5,setDay:x5}=function(e,t,{merge:n=!0}={}){let r=new ii;e.add(r);let i=[1.5,.92/1.8*1.8],a=uy(25),[o,s]=Z(1024,1024);s.drawImage(t.walnut_diff,0,0),py(s,1024,1024,a,130,`rgba(214,170,122,0.20)`,50),$(s,1024,1024,a,40,`rgba(30,14,6,0.22)`,30,150);let[c,l]=Z(1024,1024);l.drawImage(t.walnut_rough,0,0),$(l,1024,1024,a,70,`rgba(30,30,30,0.55)`,40,220),$(l,1024,1024,a,60,`rgba(210,210,210,0.45)`,30,170),py(l,1024,1024,a,420,`rgba(235,235,235,0.55)`,55);for(let e=0;e<9;e++)my(l,a()*1024,a()*1024,16+a()*10,a,`rgba(225,225,225,0.6)`);l.globalCompositeOperation=`lighten`,l.fillStyle=`rgb(118,118,118)`,l.fillRect(0,0,1024,1024),l.globalCompositeOperation=`source-over`;let[u,d]=Z(512,512);d.drawImage(c,0,0,512,512);let f=v2(e=>e.drawImage(t.walnut_nor,0,0,1024,1024),o,1024,1024,2.2,.55),p=new lf({map:Q(o,{srgb:!0,repeat:i}),roughnessMap:Q(u,{repeat:i}),normalMap:Q(f,{repeat:i}),normalScale:new q(1.25,1.25),roughness:.74,color:0xbfb0a2,clearcoat:.22,clearcoatRoughness:.34});b2(r,x2(1.5,.05,.92,.008),p,0,-.025,-.11);let[m,h]=Z(1024,656),g=819.2;for(let e=0;e<1024;e+=g)for(let n=0;n<656;n+=g)h.drawImage(t.leather_diff,e,n,g,g);h.fillStyle=`rgba(20,34,30,0.55)`,h.fillRect(0,0,1024,656),h.strokeStyle=`rgba(176,150,112,0.75)`,h.lineWidth=3,h.setLineDash([11,8]),h.strokeRect(22,22,980,612),h.setLineDash([]),$(h,1024,656,a,30,`rgba(190,160,120,0.10)`,30,130);let _=(e,t,n,r,i)=>{for(let a=0;a<n;a+=i)for(let n=0;n<r;n+=i)e.drawImage(t,a,n,i,i)},[v,y]=Z(768,492,`#808080`);y.strokeStyle=`#1c1c1c`,y.lineWidth=7,y.strokeRect(16.5,16.5,735,459),y.strokeStyle=`#e8e8e8`,y.lineWidth=3,y.setLineDash([8,6]),y.strokeRect(16.5,16.5,735,459),y.setLineDash([]);let b=v2(e=>_(e,t.leather_nor,768,492,768*.4/.5),v,768,492,3,.8),[x,S]=Z(1024,656,`rgb(205,205,205)`);S.globalAlpha=.14,_(S,t.leather_rough,1024,656,g),S.globalAlpha=1;let[C,w]=Z(512,328);w.drawImage(x,0,0,512,328),b2(r,x2(.5,.004,.32,.0018),y2({map:Q(m,{srgb:!0}),roughnessMap:Q(C),normalMap:Q(b),normalScale:new q(1.3,1.3),roughness:1}),.03,.002,.02);let T=new ii;T.position.set(-.335,0,-.04),T.rotation.y=.22,r.add(T);let E=y2({color:9062970,map:Q(t.leather_diff,{srgb:!0}),normalMap:Q(t.leather_nor,{repeat:[1,1]}),roughness:.66}),[D,O]=Z(256,64,`#cdbd98`);for(let e=2;e<64;e+=3)O.fillStyle=`rgba(92,74,48,${.2+a()*.35})`,O.fillRect(0,e,256,1);b2(T,x2(.2,.007,.27,.002),E,0,.0035,0,{cast:!0}),b2(T,x2(.19,.03,.26,.002),y2({map:Q(D,{srgb:!0}),roughness:.9}),.003,.022,0,{cast:!0}),b2(T,x2(.2,.007,.27,.002),E,0,.0405,0,{cast:!0}),b2(T,x2(.012,.044,.27,.005),E,-.1,.022,0,{cast:!0});let[k,A]=Z(512,128);A.scale(.5,.5),A.strokeStyle=A.fillStyle=`#f2d28a`,A.lineWidth=5,A.strokeRect(14,40,996,176),A.lineWidth=2,A.strokeRect(30,56,964,144),A.textAlign=`center`,A.textBaseline=`middle`,A.font=`700 82px Pretendard, "Malgun Gothic", sans-serif`,A.fillText(`장부 · 마르트 전당포`,512,132),b2(T,new vd(.17,.0425),y2({map:Q(k,{srgb:!0}),metalness:.65,roughness:.38,transparent:!0,depthWrite:!1}),.008,.0443,-.05).rotation.x=-Math.PI/2;let j=y2({map:p.map,roughnessMap:p.roughnessMap,color:0xab9484,roughness:.7}),M=Ty(e.environment,a);for(let[e,t]of[[-.29,.34],[.29,.34]])b2(r,x2(t,.085,.05),j,e,.042,-.47,{cast:!0});b2(r,x2(.94,.022,.065),j,0,.096,-.47,{cast:!0});for(let e of[-.475,.475])b2(r,x2(.035,.42,.05),j,e,.21,-.47,{cast:!0});let N=new Ts(new ol(.0045,.0045,.3,12),M,15),P=new ri;for(let e=0;e<15;e++)P.position.set(-.42+e*.06,.255,-.45799999999999996),P.updateMatrix(),N.setMatrixAt(e,P.matrix);r.add(N),b2(r,x2(.92,.012,.014),M,0,.19,-.45799999999999996);let[F,I]=Z(512,256,`#4a5666`),L=I.createRadialGradient(330,80,10,300,130,330);L.addColorStop(0,`#a9b9ce`),L.addColorStop(1,`rgba(62,74,94,0)`),I.fillStyle=L,I.fillRect(0,0,512,256),$(I,512,256,a,260,`rgba(34,42,58,0.24)`,6,40);let R=I.createLinearGradient(0,120,0,256);R.addColorStop(0,`rgba(150,168,190,0)`),R.addColorStop(1,`rgba(150,168,190,0.5)`),I.fillStyle=R,I.fillRect(0,120,512,136);let[z,B]=Z(512,256,`rgb(150,150,150)`);$(B,512,256,a,500,`rgba(235,235,235,0.5)`,3,14);let[ee,V]=Z(256,128);V.drawImage(z,0,0,256,128);let te=y2({color:7897743,emissive:8885931,emissiveMap:Q(F,{srgb:!0}),roughness:.4,roughnessMap:Q(ee),transparent:!0,opacity:.86,depthWrite:!1}),ne=function(e){let t={value:0};return e.onBeforeCompile=e=>{e.uniforms.uTime=t,e.fragmentShader=`uniform float uTime;
float rainLayer(vec2 uv, float cols, float speed){
  float x = uv.x * cols + uv.y * cols * .05, i = floor(x), h = fract(sin(i * 91.7) * 4375.85);
  float y = fract(uv.y * 2.6 + uTime * speed * (.7 + h * .6) + h);
  return step(.45, h) * smoothstep(.5, .1, abs(fract(x) - .5) * 3.) * smoothstep(0., .06, y) * smoothstep(.34, .06, y);
}
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(.085, .115, .16) * (rainLayer(vEmissiveMapUv, 150., .9) + .6 * rainLayer(vEmissiveMapUv + .37, 260., .65));`)},e.customProgramCacheKey=()=>`rainpane`,t}(te);b2(r,new vd(.92,.31),te,0,.26,-.482,{receive:!1});let re=[1,.5],ie=y2({map:Q(t.wall_diff,{srgb:!0,repeat:re}),roughnessMap:Q(t.wall_rough,{repeat:re}),normalMap:Q(t.wall_nor,{repeat:re}),color:7299149});b2(r,new vd(3,1.5),ie,0,.25,-.86);let ae=new Ts(x2(1,1,1,.04),y2({roughness:.75,map:E.map,emissive:854279}),22),oe=new Y,se=0;for(let[e,t]of[[-.95,.03],[-.95,.24],[.72,-.01]]){b2(r,x2(.34,.018,.13),j,e+.15,t,-.79);let n=e;for(let r=0;r<8&&se<22&&n<e+.3;r++){let e=.025+a()*.02,i=.12+a()*.05;P.position.set(n+e/2,t+.009+i/2,-.79),P.scale.set(e,i,.1),P.updateMatrix(),ae.setMatrixAt(se,P.matrix),ae.setColorAt(se,oe.setHex([0xf0b090,0xb9d0a0,0xb0bce0,0xffe0a0][r%4])),se++,n+=e+.003}}ae.count=se,r.add(ae);let[ce,H]=Z(256,512);H.filter=`blur(5px)`;let le=H.createLinearGradient(0,0,0,300);le.addColorStop(0,`#2c3a52`),le.addColorStop(1,`#5d6e86`),H.fillStyle=le,H.fillRect(-10,-10,276,532);for(let[e,t,n,r,i]of[[-10,150,96,300,`#222a39`],[80,215,70,235,`#34405299`],[146,110,120,340,`#1d2432`]]){H.fillStyle=i,H.fillRect(e,t,n,r),H.fillStyle=`#131823`,H.fillRect(e-4,t-12,n+8,14);for(let i=t+26;i<t+r-70;i+=62)for(let t=e+14;t<e+n-24;t+=36)H.fillStyle=a()<.18?`#e8ab55`:`#121826`,H.fillRect(t,i,18,32)}H.fillStyle=`#1b2231`,H.fillRect(-10,440,276,90);for(let e=446;e<512;e+=13)for(let t=e%2*9;t<256;t+=22)H.fillStyle=`rgba(${a()>.5?`112,134,166`:`20,26,38`},0.45)`,H.fillRect(t,e,17,9);let ue=H.createLinearGradient(0,230,0,512);ue.addColorStop(0,`rgba(128,148,176,0)`),ue.addColorStop(1,`rgba(128,148,176,0.55)`),H.fillStyle=ue,H.fillRect(-10,230,276,290),H.filter=`blur(0.6px)`,H.strokeStyle=`rgba(196,214,240,0.32)`,H.lineWidth=1;for(let e=0;e<230;e++){let e=a()*270,t=a()*512,n=10+a()*26;H.beginPath(),H.moveTo(e,t),H.lineTo(e-n*.16,t+n),H.stroke()}H.filter=`none`;let de=new ii;de.position.set(.52,.25,-.85),r.add(de);let fe=new Co({map:Q(ce,{srgb:!0}),color:0xd4dcea});b2(de,new vd(.2,.42),fe,0,0,0);for(let e of[-.105,0,.105])b2(de,x2(e?.022:.01,.45,.02),j,e,0,.008);for(let e of[-.215,.02,.215])b2(de,x2(.232,e===.02?.01:.022,.022),j,0,e,.01);for(let e=-1.4;e<=1.4;e+=.2)b2(r,x2(.188,.3,.012),j,e,-.14,-.848);b2(r,x2(3,.022,.026),j,0,.018,-.845);let pe=new ii;r.add(pe);let me=new ii;r.add(me);let he=-.29;b2(me,new _d([[0,0],[.07,0],[.072,.008],[.064,.014],[.04,.018],[.018,.028],[.009,.04],[0,.042]].map(e=>new q(...e)),40),M,-.42,0,he,{cast:!0});let ge=new J(-.3,.235,-.2);b2(me,new wd(new wl([new J(-.42,.03,he),new J(-.432,.17,he),new J(-.375,.275,-.255),new J(ge.x-.012,ge.y+.035,ge.z-.01)]),40,.0065,10),M,0,0,0,{cast:!0});let _e=new ii;_e.position.copy(ge),me.add(_e);let ve=new J(.02,0,.05);_e.quaternion.setFromUnitVectors(new J(0,-1,0),ve.clone().sub(ge).normalize());let ye=[[.064,-.04],[.062,-.026],[.05,.004],[.028,.026],[.012,.034],[0,.036]].map(e=>new q(...e)),be=M.clone();be.side=2,b2(_e,new _d(ye,40),be,0,0,0,{receive:!1}),b2(_e,new xd(.013,16,10),new Co({color:0xe2a662}),0,-.004,0,{receive:!1});let xe=function(e,t,n,r){let i=new ii;e.add(i),i.position.copy(t),i.quaternion.setFromUnitVectors(new J(0,-1,0),n.clone().sub(t).normalize());let a=new ms(new ol(.045,.2,.46,64,1,!0).translate(0,-.255,0),new of({uniforms:{color:{value:new Y(0xffad5c)},power:{value:.34}},vertexShader:`varying vec3 n; varying vec3 view; varying float along; varying float height;
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.); height = w.y;
        vec4 p = viewMatrix * w; view = -p.xyz; n = normalMatrix * normal; along = uv.y;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`uniform vec3 color; uniform float power; varying vec3 n; varying vec3 view; varying float along; varying float height;
      void main(){
        float edge = pow(abs(dot(normalize(n), normalize(view))), 2.6);          // 윤곽선에서 0
        float fall = smoothstep(0., .5, along) * (.3 + .7 * along) * smoothstep(1., .82, along); // 양 끝 페이드
        float desk = smoothstep(.004, .13, height);                              // 책상과 만나는 선 제거
        gl_FragColor = vec4(color * power * edge * fall * desk, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,blending:2,depthWrite:!1}));a.renderOrder=4,i.add(a);let[o,s]=Z(64,64),c=s.createRadialGradient(32,32,1,32,32,30);c.addColorStop(0,`rgba(255,250,238,1)`),c.addColorStop(.35,`rgba(255,230,188,0.6)`),c.addColorStop(.7,`rgba(255,208,150,0.16)`),c.addColorStop(1,`rgba(255,195,125,0)`),s.fillStyle=c,s.fillRect(0,0,64,64);let l=Array.from({length:150},()=>[r(),r(),r(),r()]),u=new uo;u.setAttribute(`position`,new ba(new Float32Array(450),3));let d=new Cc(u,new vc({map:Q(o,{srgb:!0}),color:0xffd9a8,size:.0044,transparent:!0,opacity:.62,alphaTest:.01,blending:2,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=5,i.add(d),a.raycast=d.raycast=()=>{};let f=e=>{let t=u.attributes.position;l.forEach(([n,r,i,a],o)=>{let s=.06+(r+e*(.003+a*.005))%1*.76,c=(.045+.15500000000000003*s)*Math.sqrt(i)*.78,l=n*Math.PI*2+e*(a-.5)*.12;t.setXYZ(o,Math.cos(l)*c,-.025-.46*s+Math.sin(e*.3+n*20)*.004,Math.sin(l)*c)}),t.needsUpdate=!0};return f(0),{drift:f}}(pe,ge,ve,a);(function(e){let[t,n]=Z(128,128);n.filter=`blur(13px)`,n.fillStyle=`#000`,n.beginPath(),n.roundRect(23,23,82,82,24),n.fill(),n.filter=`none`;let r=new vd(1,1);r2=new _s(new Float32Array(Ey),1),r.setAttribute(`aStrength`,r2);let i=new Co({map:Q(t),color:328192,transparent:!0,depthWrite:!1});i.onBeforeCompile=e=>{e.vertexShader=`attribute float aStrength; varying float vStrength;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vStrength = aStrength;`),e.fragmentShader=`varying float vStrength;
`+e.fragmentShader.replace(`#include <map_fragment>`,`diffuseColor.a *= min(1., texture2D(map, vMapUv).a * vStrength * 1.2);`)},i.customProgramCacheKey=()=>`contactao`,n2=new Ts(r,i,Ey),n2.frustumCulled=!1,n2.renderOrder=1,n2.raycast=()=>{},a2.makeScale(0,0,0);for(let e=0;e<Ey;e++)n2.setMatrixAt(e,a2);i2=8,e.add(n2)})(r),d2(-.335,-.04,.33,.41,.92,.22),d2(-.42,he,.23,.23,.85),d2(0,-.425,1.15,.085,.85);for(let e of[-.475,.475])d2(e,-.44999999999999996,.09,.11,.8);for(let e=0;e<15;e++)d2(-.42+e*.06+.022,-.33499999999999996,.019,.21,.3,.22);for(let[e,t]of[[-.95,.03],[-.95,.24],[.72,-.01]])f2(e+.17,t-.035,-.838,.46,.085,.85),d2(e+.15,-.8,.4,.13,.75,0,t+.0096);for(let e of[-.5,.5])f2(e,.2,-.49,.09,.52,.6);let Se=function(e,t,n,r){let i=t2(n,r),a=i+.009,o=a+.072,s=new ms(new _d([g2(0,0),g2(.03,0),g2(.037,.006),g2(.039,.012),g2(.036,.012),g2(.031,.006),g2(.019,.006),g2(.018,.012),g2(.0165,.012),g2(.0165,.009),g2(0,.009)],40),t);s.position.set(n,i,r),s.castShadow=s.receiveShadow=!0;let c=new ms(new Cd(.012,.0028,10,28),t);c.position.set(-.259,i+.01,r),c.rotation.x=-Math.PI/2+.35,c.castShadow=!0,e.add(s,c);let l=new _d([g2(h2*1.02,0),g2(h2,.036),g2(h2*.985,.06799999999999999),g2(h2*.95,.072),g2(h2*.8,.07139999999999999),g2(h2*.55,.0678),g2(0,.0668)],40).translate(0,a,0),u=[[.5,.022],[1.9,.011],[-.9,.034]].map(([e,t])=>new il(.0026,t,4,10).translate(Math.sin(e)*h2*.98,o-t/2-.003,Math.cos(e)*h2*.98)),d=new ol(55e-5,8e-4,.008,8).translate(0,o-.002,0),f=o+.0015,p=new _d([g2(0,0),g2(.0036,.003),g2(.0046,.008),g2(.0035,.015),g2(.0016,.022),g2(0,.028)],20).translate(0,f,0),m=cy([_2(l,0),...u.map(e=>_2(e,0)),_2(d,1),_2(p,2)]),h={value:0},g=new cf({color:0xb9a582,roughness:.55,metalness:0,envMapIntensity:.4});g.onBeforeCompile=e=>{e.uniforms.uTime=h,e.uniforms.uTop={value:o},e.uniforms.uFlame={value:f},e.vertexShader=`attribute float aKind; uniform float uTime; uniform float uFlame; varying float vKind; varying vec3 vObj;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vKind = aKind; vObj = position;
if (aKind > 1.5) { // 불꽃 흔들림: 끝으로 갈수록 크게
  float h = max(position.y - uFlame, 0.) / .028;
  transformed.x += (sin(uTime * 7.3) + .5 * sin(uTime * 13.1)) * .0011 * h * h;
  transformed.y += sin(uTime * 9.7) * .0012 * h;
}`),e.fragmentShader=`uniform float uTop; uniform float uFlame; varying float vKind; varying vec3 vObj;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
if (vKind > .5) diffuseColor.rgb = vec3(.015, .008, .004);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
if (vKind < .5) {
  // 심지 아래일수록, 윤곽(얇은 쪽)일수록 빛이 속에서 비쳐 나옵니다
  float depth = clamp((uTop - vObj.y) / .045, 0., 1.);
  float glow = pow(1. - depth, 2.4);
  float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 1.6);
  totalEmissiveRadiance += mix(vec3(.5, .09, .006), vec3(1.15, .34, .035), glow) * (glow * (.7 + .65 * rim) + .06);
} else if (vKind > 1.5) {
  float h = clamp((vObj.y - uFlame) / .028, 0., 1.);
  vec3 f = mix(vec3(4.2, 2.6, 1.0), vec3(2.6, .9, .18), smoothstep(.2, .85, h));
  totalEmissiveRadiance += mix(vec3(.25, .35, .9), f, smoothstep(.02, .22, h));
}`)},g.customProgramCacheKey=()=>`candlesss`;let _=new ms(m,g);return _.position.set(n,0,r),_.receiveShadow=!1,_.raycast=()=>{},e.add(_),d2(n,r,.14,.14,.9),{flicker(e){h.value=e}}}(r,M,-.212,-.232),Ce=e=>{xe.drift(e),ne.value=e,Se.flicker(e)},we=new am(0xffb674,1.7,2.35,1.02,.78,2);we.position.copy(ge).addScaledVector(ve.clone().sub(ge).normalize(),.035),we.target.position.copy(ve),we.castShadow=!0,we.shadow.mapSize.set(2048,2048),we.shadow.camera.near=.04,we.shadow.camera.far=1.6,we.shadow.bias=-12e-5,we.shadow.normalBias=.0011,we.shadow.radius=6,e.add(we,we.target);let Te=new cm(0xbfd0ee,.55);return Te.position.set(.85,.72,.22),e.add(Te),e.add(new vp(0xbcc6da,6111272,.46)),n&&function(e){e.updateMatrixWorld(!0);let t=new Map;e.traverse(e=>{e.isMesh&&!e.isInstancedMesh&&(t.get(e.material)??t.set(e.material,[]).get(e.material)).push(e)});for(let[n,r]of t){if(r.length<2)continue;let t=r.map(e=>(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrixWorld)),i=new ms(cy(t),n);i.castShadow=r.some(e=>e.castShadow),i.receiveShadow=r.some(e=>e.receiveShadow);for(let e of t)e.dispose();for(let e of r)e.removeFromParent(),e.geometry.dispose();e.add(i)}}(r),{spot:we,root:r,air:pe,drift:Ce,setDay:e=>{let t=rn.clamp((e-1)/4,0,1);Te.color.setHex(0xc4d4f0).lerp(new Y(9086164),t),Te.position.set(.9+.2*t,.7-.2*t,.15-.1*t),fe.color.setHex(0xd4dcea).lerp(new Y(9677006),t)}}}(o5,p5,{merge:r5.get(`nomerge`)!==`1`}),S5=new J(.035,0,.065),C5=new an,w5=new an,T5=new J,[E5,e7]=Z(256,256),t7=e7.createRadialGradient(128,128,20,128,128,126);t7.addColorStop(0,`rgba(10,5,2,0.92)`),t7.addColorStop(.42,`rgba(12,6,3,0.72)`),t7.addColorStop(.72,`rgba(14,8,4,0.3)`),t7.addColorStop(1,`rgba(14,8,4,0)`),e7.fillStyle=t7,e7.fillRect(0,0,256,256);var n7=new vd(1,1),r7=new Co({map:Q(E5,{srgb:!0}),transparent:!0,depthWrite:!1}),i7=(e,t,n)=>{let r=new ms(n7,r7);return r.rotation.x=-Math.PI/2,r.scale.set(e,e,1),r.position.set(t+.002,.0043,n+.002),v5.add(r),r},a7=i7(.064,S5.x,S5.z),o7=function(e,t){let n=new ii;e.add(n);let r=localStorage.getItem(`reduceMotion`)===`1`||matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=uy(808),a=Ty(e.parent.environment,i,256),o=new ii;n.add(o);let s=(e,t,n,r,i,a,o)=>new sy(e,t,n,2,o).translate(r,i,a),c=new ms(cy([s(.22,.008,.13,0,.006,-.43499999999999994,.002),...[-.108,.108].map(e=>s(.008,.022,.13,e,.016,-.43499999999999994,.003)),s(.224,.024,.01,0,.017,-.368,.004)]),a);c.castShadow=c.receiveShadow=!0,o.add(c);let l=new ms(new vd(.235,.075),new cf({color:1839884,roughness:.95}));l.position.set(0,.045,-.485),n.add(l);let[u,d]=Z(256,160,`#d8c7a0`);$(d,256,160,i,30,`rgba(120,96,60,0.2)`,10,50),d.strokeStyle=`rgba(95,72,40,0.7)`,d.lineWidth=2,d.beginPath(),d.moveTo(0,0),d.lineTo(128,88),d.lineTo(256,0),d.stroke(),d.fillStyle=`#7c2318`,d.beginPath(),d.arc(128,86,17,0,7),d.fill();let f=new ms(new rl(.1,.006,.062),new cf({map:Q(u,{srgb:!0}),roughness:.9}));f.castShadow=f.receiveShadow=!0,f.position.set(0,.0135,-.42),f.visible=!1,o.add(f);let p=e=>{let[t,r]=Z(506,374),i=Q(t,{srgb:!0}),a=new of({uniforms:{map:{value:i},blur:{value:.012},alpha:{value:0}},vertexShader:`varying vec2 v; varying vec2 w; void main(){ v = uv; vec4 p = modelMatrix * vec4(position,1.); w = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`uniform sampler2D map; uniform float blur, alpha; varying vec2 v; varying vec2 w;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        void main(){
          vec2 bend = (vec2(nz(w*130.), nz(w*130.+17.)) - .5) * .022 + (vec2(nz(w*520.), nz(w*520.+5.)) - .5) * .009;
          vec4 sum = vec4(0.);
          for (int i = 0; i < 24; i++) {
            float a = float(i) * 2.39996, d = sqrt((float(i) + .5) / 24.);
            vec4 t = texture2D(map, v + bend + vec2(cos(a), sin(a) * ${(.46/.34).toFixed(3)}) * d * blur);
            sum += vec4(t.rgb * t.a, t.a);
          }
          sum /= 24.;
          gl_FragColor = vec4(sum.rgb / max(sum.a, .001), sum.a * alpha * (.92 + .16 * nz(w*380.)));
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1}),o=new ms(new vd(.46,.34),a);o.renderOrder=e,o.position.z=-.4805+e*4e-4;let s=new ii;return s.add(o),n.add(s),{mat:a,paint:e=>{r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,t.width,t.height),r.setTransform(1100,0,0,-1100,t.width/2,t.height),e(r),i.needsUpdate=!0},place:(e,t,n,r,i,a)=>{s.position.set(e,a+t,0),s.scale.set(n,r,1),s.rotation.z=i,o.position.y=.21700000000000003-a},pivot:s}},m=p(1),h=p(2),g=p(3),_=new ii;_.visible=!1,n.add(_);let[v,y]=Z(256,256),b=Q(v,{srgb:!0}),x=new cf({map:b,normalMap:Q(t.leather_nor,{repeat:[1.4,1.4]}),roughness:.55}),S=new cf({map:Q(t.wall_diff,{srgb:!0,repeat:[2,2]}),normalMap:Q(t.wall_nor,{repeat:[2,2]}),roughness:.95}),C=new cf({roughness:.85}),w=(e,t,n)=>new J(e,t,n);function T(e,t,n=14,r=1){let i=new wl(e),a=i.computeFrenetFrames(24,!1),o=[],s=[],c=[],l=w(),u=w(),d=e=>{let c=e/24,d=c*(t.length-1),f=Math.floor(Math.min(d,t.length-1.001)),p=t[f]+(t[f+1]-t[f])*(d-f);c>.9&&(p*=Math.sqrt(Math.max(0,1-((c-.9)/.1)**2))*.9+.1),i.getPointAt(c,l);for(let t=0;t<=n;t++){let i=t/n*Math.PI*2;u.copy(a.normals[e]).multiplyScalar(Math.cos(i)).addScaledVector(a.binormals[e],Math.sin(i)).multiplyScalar(p),u.y*=r,o.push(l.x+u.x,l.y+u.y,l.z+u.z),s.push(t/n,c)}};for(let e=0;e<=24;e++)d(e);for(let e=0;e<24;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;c.push(r,r+1,i,r+1,i+1,i)}let f=new uo;return f.setAttribute(`position`,new Ca(o,3)),f.setAttribute(`uv`,new Ca(s,2)),f.setIndex(c),f.computeVertexNormals(),f}let E=(e,t,n=_)=>{let r=new ms(e,t);return r.castShadow=r.receiveShadow=!0,n.add(r),r};E(cy([T([w(0,.001,-.052),w(0,.002,-.028),w(0,.002,-.004),w(0,0,.012)],[.018,.024,.031,.026],24,.46),T([w(-.017,-.002,-.034),w(-.032,-.006,-.012),w(-.038,-.012,.006),w(-.039,-.02,.022)],[.012,.0105,.0085,.0072])]),x);let D=[[-.0195,.04,.0078],[-.0064,.047,.0082],[.0068,.044,.0079],[.0193,.034,.007]].map(([e,t,n])=>{let r=new ii,i=e<-.01?0:e<0?1:e<.01?2:3;return r.position.set(e*1.04,[.001,.003,.002,-.001][i],.004),r.userData.rest=[[.02,-.1],[-.08,-.03],[.03,.04],[.14,.13]][i],r.rotation.set(r.userData.rest[0],r.userData.rest[1],0),_.add(r),E(T([w(0,0,-.012),w(e*.08,.003,t*.34),w(e*.16,-.004,t*.72),w(e*.2,-.019,t)],[n*1.18,n*.96,n*.9,n*1.1,n*.9,n*.84,n*.97,n*.82,n*.78]),x,r),E(new xd(n*.9,14,10).scale(1.05,.7,1.2).translate(0,n*.42,-.002),x,r),r});E(T([w(0,.001,-.05),w(0,.004,-.075),w(.002,.01,-.12)],[.0215,.027,.033],24,.8),S);let O=E(new Cd(.0205,.0044,10,32),C);O.position.set(0,.0015,-.052),O.scale.set(1.08,.66,1.3);let k=w(.064,.047,-.398);_.position.copy(k),_.rotation.y=-.16,_.scale.setScalar(1.12);let A={lean:0,turn:0,cross:0,tilt:0,door:0},j={급함:{door:1,turn:.35,lean:.1},여유:{lean:-.8,tilt:-.06},의심:{cross:1,lean:-.1}},M={...A},N={...A},P=null,F=(e,t=null,n=.5)=>{N={...A,...e},P=t&&{pose:{...A,...t},at:I+n}},I=0,L=null,R=null,z=0,B=0,ee=0,V=[],te=null,ne=null,re=0,ie=[],ae=e=>{try{vb(_x[e]())}catch{}},oe=(...e)=>{V=e.map(([e,t,n,r,i])=>({dur:e,from:t,to:n,start:r,end:i,t:0}))},se=-.15,ce=.045,H={tap:{dur:1.3,sound:`tap`},slap:{dur:.9,sound:`slap`}},le=e=>{ne={name:e,t:0},ae(H[e].sound)},ue={temper:()=>F(j[L.temper]),truth:()=>F({...j[L.temper],lean:.9,door:0},{...j[L.temper],lean:-1,door:0},.35),tells:()=>le(`tap`),wrong:()=>{le(`slap`),F({...j[L.temper],lean:.6,door:0},{...j[L.temper],door:0},.7)},push:()=>{F({lean:.9}),ne=null,oe([.8,ee,ce,()=>ae(`drawer`),()=>{f.visible=!0}],[.7,ce,ce],[.9,ce,se,()=>ae(`drawer`),()=>{f.visible=!1}],[.4,se,0])},hesitate:()=>F({tilt:.34,lean:.15}),turn:()=>F({turn:1,tilt:-.1}),close:()=>{F({turn:.7,lean:-.6}),te={mode:`return`,t:0},ne=null,oe([.45,ee,ce],[.3,ce,ce],[1.1,ce,-.16999999999999998,()=>ae(`drawer`),()=>{B=.001}])}},de=()=>L&&F({...j[L.temper],lean:.45,door:0}),fe=w(),pe=w(),me=0;return{arrive:function(e){L=e,R=dx[L.customer]??dx.기본,m.paint(e=>R.body(e)),h.paint(e=>R.head(e)),g.paint(e=>R.arms(e)),function(e){let[t,n,r,i]=e,a=y,o=uy(31);if(a.fillStyle=t,a.fillRect(0,0,256,256),$(a,256,256,o,45,`rgba(0,0,0,0.22)`,6,36),$(a,256,256,o,30,`rgba(255,230,200,0.1)`,6,30),n===`lace`)for(let e=0;e<256;e+=9)for(let t=e/9%2*6;t<256;t+=12)a.fillStyle=`rgba(196,150,120,0.55)`,a.beginPath(),a.arc(t,e,2.6,0,7),a.fill();if(n===`leather`){a.strokeStyle=`rgba(240,215,170,0.35)`,a.setLineDash([5,4]),a.lineWidth=1.4;for(let e of[44,64,84])a.beginPath(),a.moveTo(e,0),a.lineTo(e,150),a.stroke();a.setLineDash([])}if(n===`cotton`)for(let e=0;e<256;e+=3)a.fillStyle=`rgba(0,0,0,0.12)`,a.fillRect(0,e,256,1);for(let e of[.4,.68])for(let t=0;t<7;t++){let n=256*(1-e)+(o()-.5)*14;a.strokeStyle=t%2?`rgba(0,0,0,0.4)`:`rgba(255,235,205,0.16)`,a.lineWidth=1+o()*2.4,a.beginPath(),a.moveTo(o()*60,n),a.quadraticCurveTo(128,n+o()*16-8,200+o()*56,n+o()*8-4),a.stroke()}b.needsUpdate=!0,x.roughness=n===`leather`?.48:.9,x.normalScale.setScalar(n===`leather`?.9:.35),S.color.set(r),C.color.set(i)}(R.glove),Object.assign(M,A,j[L.temper]),N={...M},P=null,z=0,B=0,ne=null,re=0,f.visible=!1,te={mode:`deliver`,t:0},ee=se,oe([.8,se,ce,()=>ae(`drawer`)],[.45,ce,ce,null,null],[.35,ce,0])},leave:function(){L=null,te=null,V=[],ee=0,z=0,_.visible=!1,f.visible=!1},signal:function(e){L&&(ie.push({key:e,case:L.id}),ue[e]())},attend:de,update:function(e,t,{home:n,held:i,tool:a,contact:s}){I+=e;let c=V[0];if(c&&(c.t===0&&c.start?.(),c.t=Math.min(c.dur,c.t+e),ee=rn.lerp(c.from,c.to,px(c.t/c.dur)),c.t>=c.dur&&(V.shift(),c.end?.())),o.position.z=ee,t&&te){if(pe.set(0,n.y+.0105,-.425+ee),te.t+=e,te.mode===`deliver`){if(a||i)te=null;else{let e=px(fx((te.t-.95)/.45,0,1));t.group.position.lerpVectors(pe,n,e),t.group.position.y+=Math.sin(e*Math.PI)*.045,s.opacity=e,e>=1&&(te=null)}}else{let e=px(fx(te.t/.45,0,1));fe.copy(n),t.group.position.lerpVectors(fe,pe,e),t.group.position.y+=Math.sin(e*Math.PI)*.045,s.opacity=1-e,t.group.visible=ee>-.16499999999999998}}P&&I>=P.at&&(N=P.pose,P=null);let l=Math.min(1,e*6);for(let e in M)M[e]+=(N[e]-M[e])*l;B&&(B+=e),z=fx(z+(L&&B<.3?e/.7:-e/.9),0,1);let u=r?.45:1,d=M.lean*u,f=M.turn*u,p=M.door*u,v=M.tilt*u,y=Math.sin(I*1.7)*.0016,b=1+d*.11,x=p*.05+f*.018,S=d*-.014+y,C=b*(1-f*.38);m.place(x,S,C,b,-p*.07,.047),h.place(x+p*.028+f*.02,S+y*.5,b*(1-f*.12),b,-v-p*.1,.222),g.place(x,S,C,b,0,.047);let w=z*fx(.9+d*.1,.7,1),T=fx(.014-d*.009,.004,.026);m.mat.uniforms.alpha.value=w*.93,h.mat.uniforms.alpha.value=w*.95,g.mat.uniforms.alpha.value=w*fx(M.cross,0,1),m.mat.uniforms.blur.value=T,h.mat.uniforms.blur.value=T*.85,g.mat.uniforms.blur.value=T*.45;for(let e of[m,h,g])e.pivot.visible=e.mat.uniforms.alpha.value>.004;(function(e){let t=V.length>0&&!(V.length===1&&!te);re=fx(re+(L&&!t&&!B?e:-e)/.45,0,1),ne&&(re=1),_.visible=re>0;let n=px(re);if(_.position.copy(k),_.position.z-=(1-n)*.12,_.position.y-=(1-n)*.012,_.position.z+=ee*.5*n,_.rotation.x=0,_.rotation.z=.09,D.forEach(e=>{e.rotation.set(e.userData.rest[0],e.userData.rest[1],0)}),!ne)return;ne.t+=e;let r=ne.t;if(ne.name===`tap`)D.forEach((e,t)=>{let n=(r*7-t*.22)%1;n>0&&n<.6&&(e.rotation.x-=Math.sin(n/.6*Math.PI)*.6)});else{let e=r<.16?Math.sin(r/.16*Math.PI/2):Math.max(0,1-(r-.16)/.04);_.position.y+=e*.042,_.rotation.x=-e*.55,r>.2&&(_.position.y-=.008*Math.exp(-(r-.2)*9),D.forEach((e,t)=>{e.rotation.x=-.1,e.rotation.y=(t-1.5)*.1}))}r>H[ne.name].dur&&(ne=null)})(e)},camera:function(e,t,n){let i=+!!n;(me=r?i:me+(i-me)*Math.min(1,t*5))<.001||(e.rotation.x+=rn.degToRad(6.5)*me,e.updateMatrixWorld())},get present(){return!!L},get reduce(){return r},setReduce(e){r=e,localStorage.setItem(`reduceMotion`,e?`1`:`0`)},debug:{log:()=>ie.map(e=>({...e})),state:()=>({customer:L?.customer,pose:{...M},target:{...N},slide:ee,presence:z,hand:ne?.name??(_.visible?`rest`:`none`),item:te?.mode??null,envelope:f.visible,reduce:r,busy:V.length})}}}(v5,p5);E6(()=>o7.reduce);var s7=function(e,t){let n=new q,r=null,i=new of({uniforms:{map:{value:null},px:{value:new q},k:{value:0}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D map; uniform vec2 px; uniform float k; varying vec2 v;
      void main(){
        vec3 c = vec3(0.); float n = 0.;
        for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) { c += texture2D(map, v + vec2(x, y) * px * k).rgb; n += 1.; }
        gl_FragColor = vec4(c / n * (1. - 0.34 * k), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}),a=new pi,o=new ms(new vd(2,2),i),s=new om;return o.frustumCulled=!1,a.add(o),{bytes:()=>r?r.width*r.height*8:0,texture:()=>r?.texture??null,render(o,c,l,u,d,f=null){e.getDrawingBufferSize(n);let p=t(),m=p?1:4,h=Math.ceil(n.x/m),_=Math.ceil(n.y/m);r?(r.width!==h||r.height!==_)&&r.setSize(h,_):r=new Tn(h,_,{type:g});let v=u.visible;u.visible=!1,e.setRenderTarget(r),e.render(o,c),e.setRenderTarget(f),u.visible=v,i.uniforms.map.value=r.texture,i.uniforms.k.value=d,i.uniforms.px.value.set(p?0:1/h,p?0:1/_),e.render(a,s);let y=o.background;o.background=null,l.visible=!1,e.autoClear=!1,e.clearDepth(),e.render(o,c),e.autoClear=!0,l.visible=!0,o.background=y}}}(a5,()=>i5),c7=function(e){let t=null,n=null,r=null,i=null,a=0,o=0,s=1,c=new q;class l extends yx{constructor(){super(),this.needsSwap=!1}render(e,t,n){i(n)}}return{render(u){t||function(){t=new Ex(e,new Tn(1,1,{type:g,samples:2})),t.addPass(new l),n=new t5(new q(2,2),.16,.3,1.7),n.nMips=2;for(let e of[n.renderTargetBright,...n.renderTargetsHorizontal,...n.renderTargetsVertical])e.depthBuffer=!1;t.addPass(n),r=new Cx(n5),r.needsSwap=!1,t.addPass(r),a=o=0}(),e.getSize(c);let d=Math.min(e.getPixelRatio(),Math.sqrt(3686400/(c.x*c.y)));(c.x!==a||c.y!==o||d!==s)&&(a=c.x,o=c.y,s=d,t.setPixelRatio(d),t.setSize(a,o)),i=u,t.render(),e.setRenderTarget(null)},bytes(){if(!t)return 0;let e=a*o*s*s;return e*36+e/4*8*3+e/16*8*2},release(){t&&=(n.dispose(),r.dispose(),t.dispose(),null)},get active(){return!!t}}}(a5),l7=r5.get(`nopost`)!==`1`&&function(e){let t=e.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));return!/swiftshader|llvmpipe|softpipe|software|basic render/i.test(r)&&e.extensions.has(`EXT_color_buffer_float`)}(a5);dy.post=l7&&!i5;var u7=()=>i5?512:l7?2048:1024;function d7(e){i5=dy.low=e,a5.setPixelRatio(e?1:Math.min(devicePixelRatio,1.5)),a5.setSize(innerWidth,innerHeight),_5.shadow.mapSize.setScalar(u7()),_5.shadow.map?.dispose(),_5.shadow.map=null,document.getElementById(`vignette`).style.display=e?`none`:``,y5.visible=!e,dy.post=l7&&!e,dy.post||c7.release()}d7(i5);var f7={setDay:x5,low:()=>i5,setLow:e=>{localStorage.setItem(`pawn.low`,e?`1`:`0`),d7(e)}},p7=function(e,t,n,r){let i=document.getElementById(`perf`),a=!1,o=0,s=0,c=0,l={calls:0,triangles:0,textures:0,texMB:0,fps:0};return{stats:l,toggle(){a=!a,i.style.display=a?`table`:`none`},frame(u){if(l.calls=e.info.render.calls,l.triangles=e.info.render.triangles,l.textures=e.info.memory.textures,o++,(s+=u)>=.5&&(c=o/s,o=0,s=0,l.fps=c,l.texMB=function(){let e=new Set,n=r();return t.traverse(t=>{for(let r of[].concat(t.material||[]))for(let t of[`map`,`roughnessMap`,`normalMap`,`emissiveMap`,`alphaMap`]){let i=r[t];i&&i.image&&!e.has(i.source)&&(e.add(i.source),n+=i.image.width*i.image.height*4*4/3)}}),n/1048576}(),a)){let e=(e,t)=>`<tr><th>${n[e]}</th><td>${t}</td></tr>`;i.innerHTML=e(`calls`,l.calls)+e(`triangles`,l.triangles.toLocaleString())+e(`fps`,c.toFixed(1))+e(`textures`,l.textures)+e(`texMB`,l.texMB.toFixed(0)+` MB`)}}}}(a5,o5,ry.perf,()=>u7()**2*4+6291456+s7.bytes()+y7.bytes()+c7.bytes()),m7={held:!1,stage:0,yaw:0,pitch:0,dist:.25,t:0,a:0,b:0,mx:0,my:0},h7=()=>Object.assign(m7,{held:!1,stage:0,yaw:0,pitch:0,dist:v7?.range?.[2]??.25}),g7=(e,t)=>{m7.yaw+=e,m7.pitch=rn.clamp(m7.pitch+t,-rn.degToRad(80),rn.degToRad(80))},_7=e=>{let[t,n]=v7?.range??[.15,.35];m7.dist=rn.clamp(m7.dist+e,t,n)},v7=null,y7=null,b7=new ii;function x7(e){y4[e]||(e=`C01`),v7&&wy(v7.group,g5),v7=S4(e,g5),b7.add(v7.group),S5.y=v7.home.y,C5.setFromEuler(new dr(...v7.home.rot)),w5.setFromEuler(new dr(...v7.view)),T5.set(...v7.center),a7.scale.set(v7.shadow,v7.shadow,1),v7.group.visible=!0,h7(),Object.assign(m7,{t:0,a:0,b:0}),document.getElementById(`hint`).textContent=ry.hint.replace(`{name}`,iy.props[v7.prop].name)+(v7.stages?ry.hintOpen:``),y7?.reset()}o5.add(b7),x7(r5.get(`case`)||`C01`),(y7=function({renderer:e,scene:t,env:n,desk:r,focus:i,camera:a,state:o,getActive:s,contacts:c,putDown:l,images:u}){let d=t3(n),f=function(e,t){let n=new Tn(512,512,{type:g,samples:4}),r=new rm,i=new Y,a=new of({uniforms:{map:{value:n.texture},bg:{value:null},c:{value:new q},s:{value:new q},zoom:{value:3}},vertexShader:`uniform vec2 c; uniform vec2 s; varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(c + position.xy * s, 0., 1.); }`,fragmentShader:`uniform sampler2D map; uniform sampler2D bg; uniform vec2 c; uniform vec2 s; uniform float zoom; varying vec2 v;
      void main(){
        float r = length(v); if (r > 1.0) discard;
        vec2 d = v * (1.0 - 0.09 * (1.0 - r * r) + 0.03);                     // 가장자리 살짝 왜곡
        vec4 p = texture2D(map, d * 0.5 + 0.5);
        vec3 back = texture2D(bg, (c + d * s / zoom) * 0.5 + 0.5).rgb * 0.55; // 소품이 없는 곳은 흐린 책상
        vec3 col = mix(back, p.rgb, clamp(p.a, 0.0, 1.0));
        col *= 1.04 - 0.42 * smoothstep(0.68, 1.0, r);                       // 가장자리 밝기 저하
        col += vec3(0.05, 0.055, 0.06) * smoothstep(0.35, 0.0, length(v - vec2(-0.38, 0.5)));
        col += vec3(0.07, 0.09, 0.12) * pow(r, 7.0) * smoothstep(-0.2, 0.9, -v.x * 0.6 + v.y * 0.8);  // 유리 가장자리 반사
        col += vec3(0.09, 0.055, 0.02) * pow(r, 9.0) * smoothstep(0.2, 1.0, v.x * 0.7 - v.y * 0.7);   // 반대편 호박색 되비침
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}),o=new pi,s=new ms(new al(1.02,72),a),c=new om;s.frustumCulled=!1,o.add(s);let l=new pi;l.environment=t,l.environmentIntensity=.7;let u=new cm(0xffdcb4,1.6);return u.position.set(-.6,.8,.7),l.add(u),{over:l,bytes:()=>0xa00000,render({scene:t,camera:s,desk:u,hide:d,loupe:f,loupeRadius:p,x:m,y:h,zoom:g,bg:_}){let v=innerWidth,y=innerHeight,b=340/g,x=s.view?.enabled?s.view.offsetX:0;r.copy(s),r.setViewOffset(v,y,m+x-b/2,h-b/2,b,b),r.updateProjectionMatrix();let S=[u,...d].filter(e=>e.visible),C=t.background,w=e.getClearAlpha();e.getClearColor(i);for(let e of S)e.visible=!1;t.background=null,e.shadowMap.autoUpdate=!1,e.setClearColor(0,0),e.setRenderTarget(n),e.clear(),e.render(t,r),e.setRenderTarget(null),e.setClearColor(i,w),t.background=C;for(let e of S)e.visible=!0;a.uniforms.bg.value=_,a.uniforms.zoom.value=g,a.uniforms.c.value.set(m/v*2-1,1-h/y*2),a.uniforms.s.value.set(340/v,340/y),e.autoClear=!1,e.render(o,c);let T=.4*Math.tan(rn.degToRad(s.fov/2))/y;f.parent!==l&&l.add(f);let E=173*T/p;f.scale.setScalar(E),f.position.set((m+x-v/2)*T,(y/2-h)*T,-.2).applyMatrix4(s.matrixWorld),f.quaternion.copy(s.quaternion).multiply(new an().setFromAxisAngle(new J(0,0,1),.75)),e.clearDepth(),e.render(l,s),e.autoClear=!0}}}(e,n),p=function(e,t){let n=document.getElementById(`notes`),r=n.querySelector(`ul`),i=n.querySelector(`h2`),a=new Map;r.addEventListener(`click`,e=>{let n=e.target.closest(`button`)?.dataset.page;n&&t(n)});let o=null,s=()=>a.get(o)??a.set(o,new Map).get(o),c=()=>{i.textContent=`감정 노트 · ${s().size}건`,r.innerHTML=s().size?[...s().values()].map(t=>`<li><button type="button" data-page="${t.page}" title="해당 도록 면 열기"><svg viewBox="0 0 18 18" role="img" aria-label="${e[t.tool]}">${n3[t.tool]}</svg><span><b>✓ ${e[t.tool]}</b>${t.text.replace(/"/g,`&quot;`)}</span></button></li>`).join(``):`<li class="empty">도구로 살펴보면 여기에 적힙니다</li>`,r.scrollTop=r.scrollHeight};return{setCase(e){o=e,c()},add(e,t,n,r){return!s().has(e)&&(s().set(e,{tool:t,text:n,page:r}),c(),dispatchEvent(new CustomEvent(`note`,{detail:e})),!0)},has:e=>s().has(e),all:()=>[...s()].map(([e,t])=>({key:e,...t})),clear(){a.clear(),c()},toggle(e=n.hidden){return n.hidden=!e,e},get open(){return!n.hidden}}}(iy.tools,e=>function(e){s()&&(D!==`T5`&&rt(`T5`),h.show(e),R(`${x6(e)} · Enter 로 나란히 대조`,x6(e)),at())}(e)),m=function(e,t,n,r){let i=new am(8954623,0,1.5,.24,.62,2);t.add(i,i.target);let a={on:!1,k:0,x:innerWidth/2,y:innerHeight/2},o=e.toneMappingExposure,s=document.getElementById(`uvlabel`),c=[],l=null,u=new Em,d=new q,f=new J,p=new J;return{state:a,set(e){a.on=e},aim(e,t){a.x=r3(e,40,innerWidth-40),a.y=r3(t,40,innerHeight-40)},update(t,s){(function(){let e=r();if(e!==l){for(let e of c)e.line.geometry.dispose(),e.line.material.dispose();c=[],l=e,e?.group.traverse(e=>{if(!e.userData.uv)return;(function(e){e.toneMapped=!1,e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight *= mix(0.45, 1.0, step(0.45, fract((gl_FragCoord.x + gl_FragCoord.y) / 9.0)));
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`uvhatch`,e.needsUpdate=!0})(e.material),e.material.color.set(e.material.map?0xe8f0ff:0xaecbff),e.material.opacity=.9,e.material.transparent=!0,e.material.depthWrite=!1;let t=new _c(new ml(e.geometry,30),new ac({color:0xffffff,transparent:!0,toneMapped:!1}));e.add(t),e.geometry.computeBoundingSphere(),c.push({o:e,line:t,base:e.material.color.clone()})})}})(),a.k=r3(a.k+(a.on&&s?t:-t)/.25,0,1),e.toneMappingExposure=o*(1-.64*a.k),d.set(a.x/innerWidth*2-1,1-a.y/innerHeight*2),u.setFromCamera(d,n),p.set(.11,-.08,-.02).applyMatrix4(n.matrixWorld),i.position.copy(p),u.ray.at(.3,i.target.position),i.target.updateMatrixWorld(),i.intensity=2.4*a.k;let m=null,h=dy.post?1.3:1;for(let{o:e,line:t,base:r}of c){e.material.color.copy(r).multiplyScalar(h),t.material.color.setScalar(h),e.updateWorldMatrix(!0,!1),f.copy(e.geometry.boundingSphere.center).applyMatrix4(e.matrixWorld).project(n);let i=(f.x+1)/2*innerWidth,o=(1-f.y)/2*innerHeight,s=a.k*r3((190-Math.hypot(i-a.x,o-a.y))/70,0,1);e.visible=s>.02,e.material.opacity=.9*s,t.material.opacity=s,s>.5&&(m=[i,o])}return m},label(e){s.hidden=!e,e&&(s.style.transform=`translate(${e[0]+26}px, ${e[1]-34}px)`)},inBeam:(e,t)=>a.on&&a.k>.9&&Math.hypot(e-a.x,t-a.y)<150}}(e,t,a,s),h=function(e,t,n,r,i){let a=new pi,o=new ii;a.add(o),a.add(new vp(0xf0e2cc,3811354,1.6));let s=new cm(0xffdcb4,2.2);s.position.set(-.4,.6,1),a.add(s);let[c,l]=Z(720,960,`#e8dcbb`),u=uy(1962);$(l,720,960,u,110,`rgba(146,110,60,0.13)`,30,180),$(l,720,960,u,60,`rgba(255,250,232,0.2)`,20,90);for(let e=0;e<5200;e++)l.fillStyle=`rgba(${u()>.5?`96,72,40`:`255,252,238`},${.08+u()*.22})`,l.fillRect(u()*720,u()*960,1+u()*2.5,1);my(l,640,870,46,u,`rgba(90,62,30,0.12)`);let d=e=>{let t=new vd(.09,.12,24,1).translate(e*.09/2,0,0),n=t.attributes.position,r=[];for(let e=0;e<n.count;e++){let t=Math.abs(n.getX(e))/.09;n.setZ(e,Math.sin(Math.min(1,t*3)*Math.PI/2)*.0032-t*t*.0012);let i=.62+.38*Math.min(1,t*6);r.push(i,i*.99,i*.97)}return t.setAttribute(`color`,new Ca(r,3)),t},f=e=>new Co({toneMapped:!1,...e}),p=[-1,1].map(e=>{let[t,n]=Z(720,960),r=new ms(d(e),f({vertexColors:!0}));return o.add(r),{c:t,g:n,mesh:r,t:null}}),m=null;r.traverse(e=>{!m&&e.material?.map?.image===i.leather_diff&&(m=e.material)});let h=new cf({map:m?.map??Q(i.leather_diff,{srgb:!0}),normalMap:m?.normalMap??Q(i.leather_nor),color:9067066,roughness:.55,metalness:0}),_=new cf({color:0xcdbb92,roughness:.9,metalness:0}),v=new cf({color:0xb8924a,roughness:.4,metalness:.8}),y=(e,t,n,r,i)=>{let a=new ms(e,t);return a.position.set(n,r,i),o.add(a),a};y(new rl(.192,.13,.004),h,0,0,-.0085);for(let e of[-1,1]){for(let t=0;t<4;t++)y(new rl(.09,.12-.001*t,.0011),_,e*(.0474-t*8e-4),0,-.0058+t*.0013);for(let t of[-1,1])y(new rl(.007,.007,.0012),v,e*.09419999999999999,t*.0633,-.0062)}let b=new ms(d(1),f({color:0xded2b2,side:2}));o.add(b),b.visible=!1;let x=null,S=new ii;o.add(S),S.visible=!1;let[C,w]=Z(512,640),T=null,E=new ms(new vd(.07,.0875),f({})),D=new ms(new vd(.062,.062),new Co({}));E.position.z=0,D.position.set(0,.0087,4e-4),S.add(E,D),S.position.set(.045,-.004,.0062),S.rotation.z=-.025;let O=0,k=!1,A=1,j=1,M=!1,N=()=>_6[O];function P(){let e=N(),t=y6[e];for(let[n,r]of p.entries()){let i=r.g;i.drawImage(c,0,0),i.fillStyle=i.strokeStyle=g6,i.textBaseline=`alphabetic`,t&&(i.fillStyle=`rgba(120,120,128,0.13)`,i.fillRect(0,0,720,960),i.fillStyle=g6);let a=(e,t,n,r,a=400,o=`left`)=>{i.textAlign=o;let s=r;for(i.font=`${a} ${s}px ${h6}`;i.measureText(e).width>620&&s>20;)i.font=`${a} ${--s}px ${h6}`;i.fillText(e,t,n)},o=(e,t=2)=>i.fillRect(50,e,620,t),s=iy.props[t?t.prop:e];if(n===0)a(t?`오스텐 구항 경찰서 장물계`:`오스텐 구항 감정 도록`,360,84,34,700,`center`),o(110,4),o(120,1),a(t?`수배서 ${t.no}번`:s.name,360,196,62,700,`center`),S6(i,e,110,240,500),a(t?`수배 물품 그림`:`도록 표식 그림`,360,800,34,400,`center`),o(838),a(t?`보면 매입하지 말고 신고할 것`:s.maker,360,894,36,400,`center`);else if(t)a(`수 배`,360,140,96,700,`center`),o(175,6),a(t.title,360,262,46,700,`center`),t.lines.forEach((e,t)=>a(e,70,370+t*86,40)),o(720),a(`기준 무게 ${s.weightG.toFixed(1)}g`,70,790,36),a(`담당: 조사관 이다 벨`,70,862,36);else{let t=v6[e];a(`기준표`,70,100,52,700),o(126,4),[[`제작`,s.maker],[`무게`,`${s.weightG.toFixed(1)} g`],[`치수`,s.size],[`각인`,s.mark],[`글꼴·형태`,t.font],[`소리`,t.sound]].forEach(([e,t],n)=>{let r=188+n*108;a(e,70,r,26,700),a(t,70,r+46,36),i.fillRect(50,r+66,620,1)}),t.more.forEach((e,t)=>a(e,70,884+t*48,34,700))}a(String(O*2+n+1),n?660:60,932,26,400,n?`right`:`left`),r.t??=Q(r.c,{srgb:!0}),r.mesh.material.map=r.t,r.mesh.material.needsUpdate=!0,r.t.needsUpdate=!0}}let F=new q,I=new Em;return{get open(){return k},get entry(){return N()},get card(){return S.visible},pages:_6,show(e){O=Math.max(0,_6.indexOf(e)),k=!0,A=1,S.visible=!1,P(),M||document.fonts.load(`700 40px NotoSerifKR`,`도록 기준표`).then(()=>{M=!0,k&&P()})},close(){k&&(k=!1,function(){for(let e of p)e.t?.dispose(),e.t=null,e.mesh.material.map=null,e.mesh.material.needsUpdate=!0;T?.dispose(),T=null,x?.dispose(),x=null,S.visible=!1}())},turn(e){{let t=(O+e+_6.length)%_6.length;t!==O&&(p6.page(),j=t>O?1:-1,A=0,O=t,S.visible=!1,P())}},compare(n,i,a,o,s){if(S.visible)return S.visible=!1,{say:`사진을 치웠습니다. 기준표를 읽을 수 있습니다`,hits:[]};let l=N(),u=y6[l]?y6[l].prop:l,d=a.filter(([,e])=>e.tool===`T5`&&e.page===l);if(u!==n.prop)return{say:`이 면은 감정품과 다른 물건입니다. 책장을 넘기세요`,hits:[]};let f=d.length?`대조함`:y6[l]?`번호·표식을 견주어 보세요`:b6[i]??`표식을 견주어 보세요`;return function(n,i,a,o){let s=null;n.group.traverse(e=>{!s&&e.userData.marks?.includes(i.mark)&&(s=e)}),x??=new Tn(384,384,{type:g,samples:4}),i.stage&&n.pose?.(1,0),n.group.updateMatrixWorld(!0);let c=new J().fromArray(i.at),l=new J().fromArray(i.n),u=new J().fromArray(i.up);s?(c.applyMatrix4(s.matrixWorld),l.transformDirection(s.matrixWorld),u.transformDirection(s.matrixWorld)):(c.fromArray(i.at).applyMatrix4(n.group.matrixWorld),l.transformDirection(n.group.matrixWorld),u.transformDirection(n.group.matrixWorld));let d=new rm(24,1,.004,2);d.position.copy(c).addScaledVector(l,i.size/Math.tan(rn.degToRad(12))),d.up.copy(u),d.lookAt(c),d.updateMatrixWorld();let f=[r,...o].filter(e=>e.visible),p=t.background,m=e.getClearColor(new Y),h=e.getClearAlpha();e.toneMappingExposure;for(let e of f)e.visible=!1;t.background=null,e.shadowMap.autoUpdate=!1,e.setClearColor(2826520,1),e.setRenderTarget(x),e.clear(),e.render(t,d),e.setRenderTarget(null),e.setClearColor(m,h),e.shadowMap.autoUpdate=!0,t.background=p;for(let e of f)e.visible=!0;n.pose?.(0,0),D.material.map=x.texture,D.material.needsUpdate=!0}(n,d.find(([,e])=>e.view)?.[1].view??C6[l],o,s),function(e){w.drawImage(c,0,0,512,640),w.strokeStyle=`rgba(42,29,15,0.6)`,w.lineWidth=6,w.strokeRect(10,10,492,620),w.fillStyle=g6,w.textAlign=`center`,w.textBaseline=`middle`,w.font=`700 44px ${h6}`,w.fillText(`감정품`,256,532);let t=38;for(w.font=`700 ${t}px ${h6}`;w.measureText(e).width>460&&t>18;)w.font=`700 ${--t}px ${h6}`;w.fillText(e,256,592),T??=Q(C,{srgb:!0}),T.needsUpdate=!0,E.material.map=T,E.material.needsUpdate=!0}(f),S.visible=!0,{hits:d,verdict:f,say:`${x6(l)} 대조: ${f}`}},render(t){k&&(o.position.set(0,.006,-.25).applyMatrix4(n.matrixWorld),o.quaternion.copy(n.quaternion),A=Math.min(1,A+t/.32),b.visible=A<1,b.rotation.y=-(j>0?A:1-A)*Math.PI,b.position.z=.0012+Math.sin(A*Math.PI)*.004,e.autoClear=!1,e.clearDepth(),e.render(a,n),e.autoClear=!0)},side(e){F.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),I.setFromCamera(F,n),o.updateMatrixWorld(!0);let t=p.findIndex(e=>I.intersectObject(e.mesh).length);return t<0?0:t?1:-1},bytes:()=>(m?0:33554432/3)+(k?7372800+(T?5242880/3:0)+(x?5898240:0):0)}}(e,t,a,r,u);r.add(d.dock),t.add(d.scale),i.add(d.caliper),i.add(d.lamp),d.scale.visible=d.caliper.visible=d.lamp.visible=!1;let _=document.getElementById(`wave`),v=_.querySelector(`canvas`),y=_.querySelector(`b`),b=_.querySelector(`span`),x={t:-1,name:null,samples:null,base:Tb(),count:0},S=d.pick.find(e=>e.tool===`T2`).box.getCenter(Tb()).setY(Cb.y),C=e.domElement,w=document.getElementById(`tools`),T=document.getElementById(`toolsub`),E=document.getElementById(`status`),D=null,O=!1,k={x:innerWidth/2,y:innerHeight/2,zoom:3,dwell:{}},A={u:0,on:!1,place:0,t:0,target:Tb(),drag:null,pos:Tb()},j={i:0,gap:0,value:0,start:0,anim:!1,drag:null,moved:0},M=0,N=0,P={from:0,to:0,now:0,t:1},F=()=>iy.cases.find(e=>e.id===s()?.caseId),I=()=>Object.entries(e8).filter(([e])=>e.startsWith(s()?.caseId+`.`)),L=matchMedia(`(max-width:640px),(pointer:coarse)`),R=(e,t)=>{E.textContent=L.matches?t??e:e,E.classList.remove(`fade`),E.offsetWidth,E.classList.add(`fade`)},z=(e,t,n,r)=>{p.add(e,t,n,r??s().prop)&&(R(`✓ 발견: ${n}`),p6.found(),D!==`T5`&&innerWidth>640&&p.toggle(!0),at())},B=new Em,ee=Tb(),V=Tb(),te=Tb(),ne=(e,t)=>{for(;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0};function re(e){let n=s(),r=function(e){let t=null;return s().group.traverse(n=>{!t&&n.userData.marks?.includes(e)&&(t=n)}),t}(e.mark);if(!r)return null;n.group.updateMatrixWorld(!0),ee.fromArray(e.at).applyMatrix4(r.matrixWorld),V.fromArray(e.n).transformDirection(r.matrixWorld);let i=Tb().setFromMatrixPosition(a.matrixWorld);te.copy(ee).sub(i);let o=te.length();te.divideScalar(o);let c=-V.dot(te),l=[];n.group.traverse(e=>{e.isMesh&&!e.material.transparent&&ne(e,t)&&l.push(e)}),B.set(i,te),B.far=o+.01;let u=B.intersectObjects(l,!1)[0],d=ee.clone().project(a);return{x:(d.x+1)/2*innerWidth,y:(1-d.y)/2*innerHeight,rpx:e.r/(2*o*Math.tan(rn.degToRad(a.fov/2)))*innerHeight,facing:c,clear:!u||u.distance>=o-.0022}}let ie=(e,t)=>e&&e.facing>.3&&e.clear&&k.zoom>=t.zoom-1e-6&&Math.hypot(e.x-k.x,e.y-k.y)<=340/k.zoom*.3+Math.min(e.rpx,30)*.5;function ae(e,t){let n=!1;for(let[r,i]of I()){if(i.tool!==`T1`||p.has(r))continue;let a=ie(re(i),i);k.dwell[r]=a?(k.dwell[r]??0)+e:0,a&&(t||k.dwell[r]>=.7)&&(z(r,`T1`,i.note),n=!0)}t&&!n&&p6.lens(),t&&!n&&R(`렌즈 가운데에 새로 적을 것이 없습니다`)}let oe=e=>{k.zoom=wb(k.zoom+e,2.5,5),R(`확대경 ${k.zoom.toFixed(1)}배`)},se=(e,t)=>{k.x=wb(k.x+e,40,innerWidth-40),k.y=wb(k.y+t,40,innerHeight-40)},ce=e=>s()?.group.traverse(t=>{t.userData.accessory&&(t.visible=e)});function H(e=!A.on){D===`T2`&&s()&&(A.on=e,A.t=0,A.drag=null,e&&ce(!1),p6.clink(),R(e?`접시에 올렸습니다`:`접시에서 내렸습니다`),at())}let le=()=>Eb[s().prop][j.i];function ue(e){let t=s(),n=e.obj===`all`?t.group:t.dim.obj,r=new tr,i=new ta,a=new ta,o=new tr;t.pose?.(0,0),t.group.updateMatrixWorld(!0),r.copy(t.group.matrixWorld).invert(),n.traverse(e=>{if(e.isMesh&&e.visible){for(let n=e;n&&n!==t.group;n=n.parent)if(n.userData.accessory)return;e.geometry.computeBoundingBox(),i.union(a.copy(e.geometry.boundingBox).applyMatrix4(o.multiplyMatrices(r,e.matrixWorld)))}});let c=i.getCenter(Tb()),l=i.getSize(Tb()),u=c.clone(),d=c.clone();return u[e.axis]=i.min[e.axis],d[e.axis]=i.max[e.axis],{A:u,B:d,size:l,value:l[e.axis]}}function de(e){let t=Eb[s().prop];j.i=(e+t.length)%t.length,j.anim=!1,j.drag=null;let n=le();j.ext=ue(n),j.value=j.ext.value,j.gap=j.start=Math.min(.24,j.value+.018),Object.assign(o,{held:!0,stage:0,yaw:n.yaw,pitch:n.pitch,dist:wb(j.value*(n.axis===`y`?2.9:2.3),s().range?.[2]??.25,.6)}),R(`측정점: ${n.label} — 집게를 끌어 붙이거나 Enter`,`측정점: ${n.label} — 집게를 끌어 붙이세요`),at()}function fe(){j.gap=j.value,j.anim=!1,j.drag=null;let e=le(),t=s().prop,n=(j.value*1e3).toFixed(1),r=j.i===0?` · 도록 기준 ${iy.props[t].size.match(/([\d.]+)mm/)[1]}mm`:``;R(`${e.label} ${n}mm`),z(`m.`+e.id,`T4`,`${e.label} ${n}mm${r}`)}let pe=Tb(),me=Tb(),he=Tb(),ge=Tb(),_e=Tb(),ve=Tb(),ye=Tb(),be=Tb(),xe=new tr,Se=e=>{let t=e.clone().project(a);return new q((t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight)},Ce={},we=(e=!m.state.on)=>{m.set(e),p6.toggle(),R(e?`램프를 켰습니다. 방 조명을 낮춥니다`:`램프를 껐습니다`),at()},Te=Tb(),Ee=Tb(),et=new J(1,0,0),tt=e=>{h.turn(e),R(x6(h.entry))};function U(){let e=F(),t=h.compare(s(),e.id,I(),i,[d.scale,d.caliper,d.lamp]);if(t.hits.length)for(let[e,n]of t.hits)z(e,`T5`,n.note,n.page);else t.verdict&&t.verdict!==`해당 없음`&&z(`book.`+h.entry,`T5`,`${x6(h.entry)} 표식 대조: ${t.verdict}`,h.entry);R(t.say)}function nt(){if(D!==`T6`||!s()||x.t>=0&&x.t<.4)return;let e=F(),t=mb[e.id];t?(x.name=t,x.samples=db[t].make(),x.t=0,x.count++,vb(x.samples),_.hidden=!1,b.textContent=hb[e.prop],y.textContent=db[t].label,R(`${hb[e.prop]}: ${db[t].label}`)):R(`이 소품은 두드려 볼 것이 없습니다`)}function rt(e){(!e||!O&&s())&&(e===D&&(e=null),D===`T3`&&Object.assign(o,{yaw:0,pitch:0}),e!==`T3`&&e!==`T5`&&m.set(!1),D===`T5`&&h.close(),D===`T6`&&(yb(),x.t=-1,x.samples=null,_.hidden=!0),D===`T2`&&(A.on=!1,A.t=.8,A.drag=null),D===`T4`&&Object.assign(o,{yaw:0,pitch:0}),D=e,k.dwell={},j.drag=null,j.anim=!1,function(e){tb(`focusring`),e?document.body.dataset.tool=e:delete document.body.dataset.tool;let t=tb(`toolplate`);if(t.getAnimations().forEach(e=>e.cancel()),!e)return;t.textContent=w6[e];let n=T6()?0:8;t.animate([{opacity:0,transform:`translate(-50%,${n}px)`},{opacity:1,transform:`translate(-50%,0)`,offset:.18},{opacity:1,transform:`translate(-50%,0)`,offset:.75},{opacity:0,transform:`translate(-50%,0)`}],{duration:1300,easing:`ease-in-out`})}(D),D&&p6[Sb[D]](),d.rebuildDock(D),D===`T1`&&(o.held||Object.assign(o,{held:!0}),k.x=innerWidth/2-N,k.y=innerHeight/2,R(`확대경: 마우스나 방향키로 옮기고, 클릭·Enter 로 기록`,`확대경: 끌어서 옮기고, 눌러서 기록`)),D===`T2`&&(l(),Object.assign(o,{t:0,a:0,b:0}),function(){let e=s(),t=e.group,n=[t.position.clone(),t.quaternion.clone()];t.position.set(0,0,0),t.rotation.set(...e.home.rot),e.pose?.(0,0),t.updateMatrixWorld(!0);let r=new ta,i=new ta;t.traverse(e=>{if(e.isMesh&&e.visible){for(let n=e;n&&n!==t;n=n.parent)if(n.userData.accessory)return;e.geometry.computeBoundingBox(),r.union(i.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld))}}),t.position.copy(n[0]),t.quaternion.copy(n[1]);let a=r.getCenter(Tb());A.target.set(Cb.x-a.x,Cb.y+d.PAN.y+4e-4-r.min.y,Cb.z+d.PAN.z-a.z)}(),R(`저울: 소품을 접시로 끌거나 Enter`,`저울: 소품을 접시로 끌거나 ‘올리기’`)),D===`T4`&&de(j.i),D===`T3`&&(Object.assign(o,{held:!0}),m.aim(innerWidth/2,innerHeight/2),R(`UV 램프: Space 켜고 끄기, 방향키로 비추기, 드래그로 돌리기`,`UV 램프: ‘켜기’ 후 끌어서 비추기`)),D===`T5`&&(l(),h.show(s().prop),R(`${x6(s().prop)} · Enter 로 나란히 대조`,x6(s().prop))),D===`T6`&&(l(),Object.assign(o,{t:0,a:0,b:0}),R(`두드림 소리: Space 또는 소품 클릭`,`두드림 소리: 소품을 누르세요`)),D||R(``),C.style.cursor=D===`T1`?`crosshair`:`default`,at())}let it=(e,t,n)=>`<button type="button" data-act="${t}"${n===void 0?``:` aria-pressed="${n}"`}>${e.replace(/ \((Enter|Space|PgUp|PgDn)\)( ·)?/g,`<kbd>$&</kbd>`)}</button>`;function at(){let e=[w.scrollLeft,T.scrollLeft];w.innerHTML=[[`T1`,`확대경`],[`T2`,`정밀 저울`],[`T3`,`UV 램프`],[`T4`,`캘리퍼스`],[`T5`,`도록·수배서`],[`T6`,`두드림 소리`]].map(([e,t],n)=>it(`${D===e?`✓ `:``}<kbd>${n+1} </kbd>${t}`,e,D===e)).join(``)+it(`<kbd>N </kbd>감정 노트`,`notes`,p.open),T.innerHTML=D===`T1`?it(`− 배율`,`zoom-`)+it(`+ 배율`,`zoom+`)+it(`기록 (Enter)`,`record`):D===`T3`?it(m.state.on?`끄기 (Space)`:`켜기 (Space)`,`uv`,m.state.on):D===`T5`?it(`이전 장 (PgUp)`,`prev`)+it(`다음 장 (PgDn)`,`next`)+it(`나란히 놓고 대조 (Enter)`,`compare`):D===`T6`?it(`${hb[s().prop]??`두드리기`} (Space)`,`knock`):D===`T2`?it(A.on?`내리기 (Enter)`:`올리기 (Enter)`,`weigh`):D===`T4`?Eb[s().prop].map((e,t)=>it((t===j.i?`✓ `:``)+e.label,`pt`+t,t===j.i)).join(``)+it(`측정 (Enter)`,`measure`):``,[w.scrollLeft,T.scrollLeft]=e}let W={T1:()=>rt(`T1`),T2:()=>rt(`T2`),T3:()=>rt(`T3`),T4:()=>rt(`T4`),T5:()=>rt(`T5`),T6:()=>rt(`T6`),uv:()=>we(),prev:()=>tt(-1),next:()=>tt(1),compare:U,knock:nt,notes:()=>{p.toggle(),at()},"zoom-":()=>oe(-.5),"zoom+":()=>oe(.5),record:()=>ae(0,!0),weigh:()=>H(),measure:()=>{j.gap===j.value?fe():j.anim=!0}};for(let e of[w,T])e.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.act;if(!t)return;let n=e.detail===0;t.startsWith(`pt`)?de(+t.slice(2)):W[t](),n?document.querySelector(`[data-act="${t}"]`)?.focus():C.focus()});let ot=new ho(new J(0,1,0),-.09),st=new q,ct=e=>{st.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),B.setFromCamera(st,a),B.far=1/0},lt=null,ut={get tool(){return D},select:rt,reset:function(){rt(null),m.set(!1),m.state.k=0,A.u=A.place=0,A.on=!1,d.scale.visible=d.caliper.visible=!1,j.i=0,k.zoom=3,p.setCase(s()?.caseId),R(``)},lock(e){O=!1,e&&rt(null),O=e,d.rebuildDock(D,e)},closeNotes(){p.toggle(!1),at()},clearNotes(){p.clear()},notes:()=>p.all(),pointerdown(e){if(ct(e),lt={x:e.clientX,y:e.clientY},D===`T5`){let t=h.side(e);if(t)return tt(t),!0}if(D===`T3`&&B.intersectObject(d.lamp,!0).length)return we(),!0;let t=d.pick.find(e=>e.tool!==D&&B.ray.intersectsBox(e.box)),n=()=>B.intersectObject(s().group,!0).length>0;if(D===`T4`&&d.caliper.visible&&B.intersectObject(d.caliper,!0).length)return j.drag=[e.clientX,e.clientY],C.setPointerCapture(e.pointerId),!0;if(t&&!o.held&&!(s()&&n()))return rt(t.tool),!0;if(D===`T3`)return m.aim(e.clientX,e.clientY),!1;if(D===`T5`)return!0;if(D===`T6`)return n()&&nt(),!0;if(D===`T2`){let t=s()?.group,r=t&&Se(new ta().setFromObject(t).getCenter(Tb()));if(t&&(n()||Math.hypot(r.x-e.clientX,r.y-e.clientY)<40)){let t=B.ray.intersectPlane(ot,Tb());A.drag={from:t,base:s().group.position.clone(),now:s().group.position.clone(),was:A.on},C.setPointerCapture(e.pointerId)}return!0}return D===`T1`&&(k.x=e.clientX,k.y=e.clientY),!1},pointermove(e,t){if(j.drag){let t=e.clientX-j.drag[0],n=e.clientY-j.drag[1],r=j.b.x-j.a.x,i=j.b.y-j.a.y,a=Math.hypot(r,i);return j.gap=wb(j.gap+(t*r+n*i)/a/a*j.value,j.value,j.start),j.drag=[e.clientX,e.clientY],j.gap-j.value<6e-4&&fe(),!0}if(A.drag){ct(e);let t=B.ray.intersectPlane(ot,Tb());return t&&(A.drag.now.copy(A.drag.base).add(t.sub(A.drag.from)),A.drag.now.y=Math.max(A.drag.base.y,.11),A.drag.moved=!0),!0}return D===`T3`&&!t&&e.target===C&&m.aim(e.clientX,e.clientY),D===`T1`&&!t&&(k.x=e.clientX,k.y=e.clientY),!1},pointerup(e){let t=lt&&Math.hypot(e.clientX-lt.x,e.clientY-lt.y)<5;if(lt=null,j.drag=null,A.drag){let t=A.drag;if(A.drag=null,t.moved){ct(e);let t=B.ray.intersectPlane(ot,Tb());t&&Math.hypot(t.x-Cb.x,t.z-Cb.z-d.PAN.z)<.11?(H(!0),A.place=1):(H(!1),A.place=0)}}else D===`T1`&&t&&e.target===C&&ae(0,!0)},wheel(e){return D===`T1`?(e.preventDefault(),oe(-Math.sign(e.deltaY)*.5),!0):D!==null&&D!==`T4`&&D!==`T3`},key(e){let t=e.code;if(e.target.closest?.(`button`)&&(t===`Enter`||t===`Space`))return!0;let n=/^(Digit|Numpad)[1-6]$/.test(t)?`T`+t.slice(-1):void 0,r=!0;return n?e.repeat||rt(n):t===`KeyN`?W.notes():D?t===`KeyR`?(rt(null),r=!1):t===`Escape`?rt(null):D===`T3`&&t===`Space`?e.repeat||we():D===`T3`&&t.startsWith(`Arrow`)&&!e.shiftKey?m.aim(m.state.x+(t===`ArrowLeft`?-24:t===`ArrowRight`?24:0),m.state.y+(t===`ArrowUp`?-24:t===`ArrowDown`?24:0)):D===`T5`&&(t===`PageUp`||t===`PageDown`)?tt(t===`PageUp`?-1:1):D===`T5`&&t===`Enter`?e.repeat||U():D===`T5`&&t.startsWith(`Arrow`)?r=!0:D===`T6`&&(t===`Space`||t===`Enter`)?e.repeat||nt():D===`T6`&&t.startsWith(`Arrow`)?r=!0:D===`T1`&&t.startsWith(`Arrow`)&&!e.shiftKey?se(t===`ArrowLeft`?-12:t===`ArrowRight`?12:0,t===`ArrowUp`?-12:t===`ArrowDown`?12:0):D===`T1`&&(t===`Equal`||t===`NumpadAdd`)?oe(.5):D===`T1`&&(t===`Minus`||t===`NumpadSubtract`)?oe(-.5):D===`T1`&&t===`Enter`?ae(0,!0):D===`T2`&&t===`Enter`?e.repeat||H():D===`T2`&&t.startsWith(`Arrow`)?r=!0:D===`T4`&&t===`Tab`&&(e.target===C||e.target===document.body)?de(j.i+(e.shiftKey?-1:1)):D===`T4`&&t===`Enter`?W.measure():r=!1:r=!1,r&&e.preventDefault(),r},camera(e,t){let n=t?0:xb[D]??0;n!==P.to&&Object.assign(P,{from:P.now,to:n,t:0}),P.t=Math.min(1,P.t+e/.55),P.now=P.from+(P.to-P.from)*(e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2)(P.t);let r=(a.userData.baseFov??40)*(1-P.now);if(Math.abs(a.fov-r)>1e-4&&(a.fov=r,a.updateProjectionMatrix()),!(M=wb(M+(D===`T2`?e:-e)/.5,0,1)))return;let i=M*M*(3-2*M);a.position.set(.012*i,.55-.12*i,.62-.14*i),a.rotation.y*=1-i,a.rotation.x+=(-rn.degToRad(38)-a.rotation.x)*i,a.updateMatrixWorld()},update(e){let t=p.open&&innerWidth>640?document.getElementById(`notes`).offsetWidth:0,n=N;N=wb(N+(t/2-N)*Math.min(1,e*10),0,t/2||200),!t&&N<.5&&(N=0),Math.abs(N-t/2)<.5&&(N=t/2),N!==n&&D===`T1`&&(k.x=wb(k.x-(N-n),40,innerWidth-40)),N?a.setViewOffset(innerWidth,innerHeight,N,0,innerWidth,innerHeight):a.view?.enabled&&a.clearViewOffset(),document.getElementById(`bar`).style.marginLeft=`${-N}px`,function(e){let t=+(D===`T2`);if(A.u=wb(A.u+(t?e:-e)/.45,0,1),d.scale.visible=A.u>0,A.u<=0)return;let n=A.u*A.u*(3-2*A.u);d.scale.position.lerpVectors(S,Cb,n),d.scale.rotation.y=-.35*(1-n),A.place=wb(A.place+(A.on&&A.u===1?e:-e)/.4,0,1),A.t+=e;let r=A.on&&A.place>0?F().weightG:0,i=A.on?Math.max(0,A.t-.4):A.t,a=i>=.8,o=A.on?0:F()?.weightG??0,s=A.on?r:0,c=a?s:o+(s-o)*(1-Math.exp(-4.5*i)*Math.cos(13*i));if(d.needlePivot.rotation.z=0,d.needle.rotation.z=(e=>-rn.degToRad(-135+wb(e,-10,800)/800*270))(c),d.needle.position.set(0,0,.0108),d.scaleRead.set(a?s:Math.max(0,c)),A.on&&a&&A.place===1){let e=F(),t=iy.props[e.prop].weightG;z(`w`,`T2`,`무게 ${e.weightG.toFixed(1)}g · 도록 기준 ${t.toFixed(1)}g`)}}(e);let r=s();if(r&&A.u>0){if(A.drag?.moved)r.group.position.copy(A.drag.now);else if(A.place>0){let e=A.place*A.place*(3-2*A.place),t=r.group.position.clone();r.group.position.lerpVectors(t,A.target,e),r.group.position.y+=Math.sin(e*Math.PI)*.05}!A.on&&A.place===0&&!o.held&&ce(!0),c.opacity*=A.drag?.moved?0:1-A.place}else r&&ce(!0);(function(e){if(d.caliper.visible=D===`T4`&&o.t>.98,D!==`T4`)return;j.anim&&(j.gap=Math.max(j.value,j.gap-e*.05),j.gap===j.value&&fe());let t=s().group;t.updateMatrixWorld(!0),me.copy(j.ext.A).applyMatrix4(t.matrixWorld),he.copy(j.ext.B).applyMatrix4(t.matrixWorld),pe.setFromMatrixPosition(a.matrixWorld),ye.setFromMatrixColumn(a.matrixWorld,0),be.setFromMatrixColumn(a.matrixWorld,1),ge.copy(he).sub(me).normalize(),ge.dot(ye)+ge.dot(be)*.9<0&&(ge.negate(),me.copy(he));let n=me.clone().addScaledVector(ge,j.value/2),r=pe.clone().sub(n),i=r.length();ve.copy(r).addScaledVector(ge,-r.dot(ge)).normalize(),_e.crossVectors(ve,ge);let c=ve.clone().applyQuaternion(t.quaternion.clone().invert()),l=(i-(Math.abs(c.x)*j.ext.size.x+Math.abs(c.y)*j.ext.size.y+Math.abs(c.z)*j.ext.size.z)/2-.006)/i,u=me.clone().addScaledVector(_e,.022);d.caliper.position.copy(u.sub(pe).multiplyScalar(l).add(pe)),d.caliper.quaternion.setFromRotationMatrix(xe.makeBasis(ge,_e,ve)),d.caliper.scale.setScalar(l),d.slide.position.x=j.gap,d.caliperRead.set((j.gap*1e3).toFixed(1)),j.a=Se(me),j.b=Se(me.clone().addScaledVector(ge,j.value))})(e),function(e){let t=m.update(e,!!s());if(m.label(D===`T3`?t:null),d.lamp.visible=D===`T3`,D===`T3`){Te.set(.1,-.062,-.22).applyMatrix4(a.matrixWorld),st.set(m.state.x/innerWidth*2-1,1-m.state.y/innerHeight*2),B.setFromCamera(st,a),B.ray.at(.26,Ee),d.lamp.position.copy(Te),d.lamp.scale.setScalar(.5),d.lamp.quaternion.setFromUnitVectors(et,Ee.sub(Te).normalize());for(let[t,n]of I()){if(n.tool!==`T3`||p.has(t))continue;let r=o.t>.98&&re(n),i=r&&r.facing>.3&&r.clear&&m.inBeam(r.x,r.y);Ce[t]=i?(Ce[t]??0)+e:0,Ce[t]>=.7&&z(t,`T3`,n.note)}}}(e),function(e){if(D!==`T6`||x.t<0)return;x.t+=e;let t=s(),n=t.group,r=x.t;if(bb(v,x.samples,Math.min(1,r/(x.samples.length/22050))),t.prop===`P03`){let e=r<.2?.07*(1-(r/.2)**2):r<.45?.012*Math.sin((r-.2)/.25*Math.PI):0;n.position.y+=e,n.rotation.x+=e*9}if(t.prop===`P06`&&(n.rotation.z+=Math.sin(r*46)*.035*Math.exp(-r*4)),t.prop===`P07`&&t.pose?.(Math.min(1,r*2),0),t.prop===`P01`){let e=Math.min(1,r*2.5);n.position.x+=.07*e,n.position.y+=.11*e,n.position.z+=.1*e}if(c.opacity*=t.prop===`P01`?0:1,r>.9)for(let[e,t]of I())t.tool===`T6`&&!p.has(e)&&z(e,`T6`,t.note)}(e),D===`T1`&&o.t>.98&&ae(e,!1)},overlay(e,n){h.render(n),D===`T1`&&s()&&f.render({scene:t,camera:a,desk:r,hide:[d.scale,d.caliper,d.lamp],loupe:d.loupe,loupeRadius:d.loupeRadius,x:k.x,y:k.y,zoom:k.zoom,bg:e})},bytes:()=>f.bytes()+h.bytes(),debug:{tool:()=>D,notes:()=>p.all(),addNote:e=>{let t=e8[e];return p.add(e,t.tool,t.note??`${iy.tools[t.tool]} 측정값`,t.page??s().prop)},clearNotes:()=>p.clear(),spots:()=>I().map(([e,t])=>({key:e,...t})),view:e=>re(e8[e]),lens:()=>({x:k.x,y:k.y,zoom:k.zoom}),uv:()=>({...m.state}),book:()=>({open:h.open,page:h.entry,card:h.card,pages:h.pages}),sound:()=>({name:x.name,count:x.count,label:x.name&&db[x.name].label}),points:()=>Eb[s().prop].map(e=>({...e,mm:ue(e).value*1e3})),caliper:()=>({i:j.i,gap:j.gap*1e3,value:j.value*1e3,a:j.a,b:j.b,at:Se(d.slide.localToWorld(Tb().set(.03,.011,.004)))}),scale:()=>({on:A.on,place:A.place,pan:Se(Tb().set(Cb.x,Cb.y+d.PAN.y,Cb.z+d.PAN.z)),prop:Se(s().group.position.clone())})}};return at(),ut}({renderer:a5,scene:o5,env:g5,desk:v5,focus:b7,camera:s5,state:m7,getActive:()=>v7,contacts:r7,putDown:h7,images:p5})).reset(),r5.get(`prop`)===`none`&&(wy(v7.group,g5),v7=null,a7.visible=!1);var S7=[`case`,`lineup`,`prop`].some(e=>r5.has(e))?null:function({tools:e,loadCase:t,day:n,stage:r,gfx:i}){let a=e=>document.getElementById(e),o=a(`day`),s=a(`talk`),c=a(`verdict`),l=a(`haggle`),u=a(`sheet`),d=a(`ledger`),f=function(e,t){let n=document.getElementById(`settings`),r=document.getElementById(`settingsBtn`),i=Math.min(2,Number(y8(`pawn.text`,0))||0),a=y8(`pawn.bgm`,`1`)!==`0`,o=y8(`pawn.sfx`,`1`)!==`0`,s={bgmVol:Number(y8(`pawn.bgmVol`,50)),sfxVol:Number(y8(`pawn.sfxVol`,60))},c=document.getElementById(`soundBtn`),l=()=>{let e=a||o;c.textContent=e?`소리 켬`:`소리 끔`,c.setAttribute(`aria-pressed`,String(e))},u=()=>{l(),document.body.dataset.size=i,function(e){h3=e,T3(),i3&&c6(),a6()}(a),function(e){s3=e,T3(),a6()}(o),function(e,t){c3=e,l3=t,T3()}(s.bgmVol/100,s.sfxVol/100)},d=(e,t)=>`<label>${t} <input type="range" name="${e}" min="0" max="100" step="10" value="${s[e]}"></label>`,f=()=>{n.innerHTML=`<h2>설정</h2><fieldset><legend>글자 크기</legend>${v8.map((e,t)=>`<label><input type="radio" name="size" value="${t}"${t===i?` checked`:``}>${e}</label>`).join(``)}</fieldset><label><input type="checkbox" name="bgm"${a?` checked`:``}>배경음 (벽시계·빗소리·기적·골목)</label>`+d(`bgmVol`,`배경음 음량`)+`<label><input type="checkbox" name="sfx"${o?` checked`:``}>효과음 (서랍·장부·도장·두드림)</label>`+d(`sfxVol`,`효과음 음량`)+`<label><input type="checkbox" name="low"${t.low()?` checked`:``}>저사양 모드</label><label><input type="checkbox" name="reduce"${e.reduce?` checked`:``}>카메라 이동 줄이기</label><button type="button">닫기</button>`},p=(e=n.hidden)=>{n.hidden=!e,e&&(f(),n.querySelector(`input`).focus())};return n.addEventListener(`change`,n=>{let r=n.target;r.name===`size`&&(i=+r.value,b8(`pawn.text`,i)),r.name===`bgm`&&(a=r.checked,b8(`pawn.bgm`,a?`1`:`0`)),r.name===`reduce`&&e.setReduce(r.checked),r.name===`sfx`&&(o=r.checked,b8(`pawn.sfx`,o?`1`:`0`)),r.name in s&&(s[r.name]=+r.value,b8(`pawn.`+r.name,r.value)),r.name===`low`&&t.setLow(r.checked),u()}),n.addEventListener(`click`,e=>{e.target.closest(`button`)&&p(!1)}),r.addEventListener(`click`,()=>p()),c.addEventListener(`click`,()=>{a=o=!(a||o),b8(`pawn.bgm`,a?`1`:`0`),b8(`pawn.sfx`,o?`1`:`0`),u(),n.hidden||f()}),r.hidden=!1,c.hidden=!1,u(),{toggle:p}}(r,i),p=()=>Object.assign(a8(iy),{circles:[]}),m=p(),h=`title`,g=[],_=0,v=null,y=0,b=null,x=``,S=[],C=0,w=``,T=null,E=()=>g[_],D=e=>nx.case[e.id],O=`.box, .panel, .stage, .book`,k=()=>r.reduce||matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=new WeakMap,j=e=>{let t=A.get(e);t&&(t.cancel(),A.delete(e)),e.classList.remove(`is-closing`),e.querySelectorAll(`.scroll-animating`).forEach(e=>e.classList.remove(`scroll-animating`))};function M(e){if(j(e),k())return;let t=e.querySelector(O);if(!t)return;let n=getComputedStyle(t),r=Math.ceil(t.getBoundingClientRect().height);if(r<=104)return;let i=-((r-96)/2);t.classList.add(`scroll-animating`);let a=t.animate([{height:`96px`,paddingTop:`0px`,paddingBottom:`0px`,transform:`translateY(${i}px)`},{height:`${r}px`,paddingTop:n.paddingTop,paddingBottom:n.paddingBottom,transform:`translateY(0px)`}],{duration:420,easing:`cubic-bezier(0.22, 1, 0.36, 1)`,fill:`none`});A.set(e,a);let o=()=>{t.classList.remove(`scroll-animating`),A.get(e)===a&&A.delete(e)};a.onfinish=o,a.oncancel=o}function N(e){if(j(e),e.hidden)return;if(k()){e.hidden=!0;return}let t=e.querySelector(O);if(!t){e.hidden=!0;return}let n=getComputedStyle(t),r=Math.ceil(t.getBoundingClientRect().height);if(r<=104){e.hidden=!0;return}let i=-((r-96)/2);e.classList.add(`is-closing`),t.classList.add(`scroll-animating`);let a=t.animate([{height:`${r}px`,paddingTop:n.paddingTop,paddingBottom:n.paddingBottom,transform:`translateY(0px)`,opacity:1},{height:`96px`,paddingTop:`0px`,paddingBottom:`0px`,transform:`translateY(${i}px)`,opacity:0}],{duration:200,easing:`ease-in`,fill:`forwards`});A.set(e,a),a.onfinish=()=>{t.classList.remove(`scroll-animating`),e.classList.remove(`is-closing`),A.get(e)===a&&(A.delete(e),e.hidden=!0)}}let P=()=>{o.hidden=!1,o.innerHTML=`${m.day}일차 · <span class="w">손님 </span>${Math.min(_+1,g.length)}/${g.length} · <span class="w">자금 </span>${ex(o8(m))} · <span class="w">수사 노트 </span>${m.circles.length}/${g8.length}`},F=t=>{h=t,e.lock(t!==`appraise`),a(`bar`).classList.toggle(`locked`,t!==`appraise`),a(`bar`).hidden=[`title`,`prologue`,`ending`].includes(t),document.body.classList.toggle(`haggling`,t===`haggle`||t===`result`),document.body.dataset.phase=t,c.hidden=t!==`appraise`&&t!==`bribe`,l.hidden=t!==`haggle`&&t!==`result`,[`title`,`prologue`,`open`,`close`,`ending`].includes(t)?(j(u),u.hidden=!1,u.className=t):u.hidden||N(u),d.hidden||N(d),i.setDay(t===`close`?m.day-1:Math.min(5,m.day)),function(e){y3=e.running,g3=!0,_3=e.day===3||e.day===5?.05:.028,d3&&v3.gain.setTargetAtTime(_3,i3.currentTime,.4),i3&&c6(),a6()}({running:![`title`,`prologue`,`ending`].includes(t),day:t===`close`?m.day-1:Math.min(5,m.day)})},I=(e,t,n=``)=>`<button type="button" data-g="${e}"${n}>${t.replace(/ \((Enter|Space|PgUp|PgDn)\)( ·)?/g,`<kbd>$&</kbd>`)}</button>`,L=()=>C<S.length-1,R=()=>{let e=S[C];s.hidden=!1;let t=E(),n=s.classList.contains(`fold`);s.innerHTML=(t?`<button type="button" class="chip" data-g="talkfold" aria-expanded="${!n}">${m8(tx[e.who]??e.who)} · 희망가 ${ex(t.ask)} <em>${n?`▾`:`▴`}</em></button>`:``)+`<b>${m8(e.who)}</b>${[e.line].flat().map(e=>`<span>${m8(e)}</span>`).join(``)}${w?`<i>${m8(w)}</i>`:``}`+(L()?I(`more`,`다음 (Enter) · ${C+1}/${S.length}`):``),e.who&&!e.who.startsWith(`[`)&&p6.talk(e.who)},z=(e,t,n=``)=>{S=[{who:e,line:t}],C=0,w=n,s.classList.add(`fold`),R()},B=()=>[...s.querySelectorAll(`button`)].find(e=>e.checkVisibility());function ee(){L()&&(C++,R(),L()||ce(),B()?.focus())}function V(t=``){F(`title`),s.hidden=!0,o.hidden=!0,r.leave(),e.closeNotes();let n=f8(),i;i=t===`redo`?`<h2>일차 다시 하기</h2><div class="menu">${Object.keys(n.days).map(Number).filter(e=>e<=5).map(e=>I(`redo:`+e,`${e}일차 · ${x8[e-1]} <small>자금 ${ex(n.days[e].cash)} · 평판 ${n.days[e].rep}</small>`)).join(``)}${I(`title`,`돌아가기`)}</div>`:t===`help`?`<h2>조작 안내</h2><table><thead><tr><th>하는 일</th><th>마우스</th><th>키보드</th></tr></thead><tbody>${_8.map(e=>`<tr>${e.map((e,t)=>`<${t?`td`:`th`}>${e}</${t?`td`:`th`}>`).join(``)}</tr>`).join(``)}</tbody></table><div class="menu row">${I(`title`,`돌아가기`)}</div>`:`<h1>등대 전당포</h1><p class="sub">1962년 오스텐 구항 · 닷새의 감정</p><div class="menu">`+I(`continue`,`이어 하기`,n?``:` disabled`)+I(`new`,`새로 하기`)+I(`redo`,`일차 다시 하기`,n?``:` disabled`)+I(`help`,`조작 안내`)+I(`settings`,`설정`)+`</div>`,u.style.backgroundImage=`radial-gradient(ellipse 46% 52% at 62% 50%,rgba(235,175,92,.14),rgba(14,10,7,0) 70%),linear-gradient(90deg,rgba(14,10,7,.92) 0%,rgba(14,10,7,.72) 34%,rgba(14,10,7,.18) 68%,rgba(14,10,7,.28) 100%),url(${rx(`afternoon`)})`,u.innerHTML=`<div class="panel ${t}">${i}</div>`,M(u),u.querySelector(`button:not(:disabled)`).focus()}function te(e){if(m=Object.assign(p(),structuredClone(e)),m.day>5)return ae();oe()}function ne(t,n,i){T={lines:n,i:0,...i},F(t),s.hidden=!0,o.hidden=!0,r.leave(),e.closeNotes(),u.style.backgroundImage=``,re(),M(u)}function re(){let{lines:e,i:t,head:n,cut:r,foot:i,shutterAt:a}=T,o=t>=e.length-1,s=h8(e[t]),c=a!==void 0&&t>=a?`<div class="cut shutter"><img src="${rx(`morning`)}" alt="셔터가 반쯤 올라간 가게 전경"><img class="lid${t===a?` rise`:``}" src="${rx(`closed`)}" alt=""></div>`:r&&o?`<div class="cut"><img src="${rx(r)}" alt="가게 전경"></div>`:``;u.innerHTML=`<div class="stage">${n?`<h2>${n}</h2>`:``}${c}<div class="line${s.who?``:` note`}">${s.who?`<b>${m8(s.who)}</b>`:``}<span>${m8(s.text)}</span></div>`+(o&&i?`<p class="foot">${i}</p>`:``)+`<div class="row">${o?I(T.act,T.label):I(`line`,`다음 (Enter) · ${t+1}/${e.length}`)}${!o&&T.skip?I(T.act,`건너뛰기`):``}</div></div>`,u.querySelector(`button`).focus()}function ie(){!T||T.i>=T.lines.length-1||(T.i++,re(),T.i===T.shutterAt&&p6.shutter())}function ae(){let e=function(e){let t=e.data,n=e.cash;if(e.bribe&&e.rep>=t.badRep)return{name:`보통`,title:`다음 금요일`,after:n,note:`로크가 상환금을 대신 냈습니다`};if(e.rep<t.badRep||n<t.debt)return{name:`나쁨`,title:`닫힌 셔터`,after:n,note:`상환에 실패했습니다`};let r=!e.bribe&&n>=t.goodCash&&e.rep>=t.goodRep&&e.c15Forgery&&e.c13Reported&&e.toby;return{name:r?`좋음`:`보통`,title:r?`등대의 불`:`다음 금요일`,after:n-t.debt,note:`상환 ${t.debt} Cr 완료`}}(m),t=m.bribe&&e.name===`보통`?`bribe`:T8[e.name];ne(`ending`,nx.ending[t],{act:`title`,label:`처음 화면으로`,head:`엔딩 · ${e.name} 「${e.title}」`,cut:E8[t],foot:`${m8(e.note.replace(String(iy.debt),iy.debt.toLocaleString(`ko-KR`)))} · 남은 자금 ${ex(e.after)} · 평판 ${m.rep}`}),t===`bad`&&p6.stamp()}function oe(){g=iy.cases.filter(e=>e.day===m.day),_=0,F(`open`),s.hidden=!0,o.hidden=!0,T=null,u.style.backgroundImage=``,u.innerHTML=`<div class="box"><h2>${m.day}일차 · ${x8[m.day-1]}</h2><p>자금 ${ex(m.cash)} · 오늘 손님 ${g.length}명 · 마감 고정비 ${ex(iy.fixedPerDay)}</p><div class="wanted"><strong>${m8(ry.ui.wantedTitle)}</strong><p>${m8(ry.ui.wantedNote[String(m.day)]??``)}</p></div><label><input type="checkbox"${r.reduce?` checked`:``}> 카메라 이동 줄이기</label>${I(`start`,`개점`)}</div>`,u.querySelector(`input`).addEventListener(`change`,e=>r.setReduce(e.target.checked)),M(u),u.querySelector(`button`).focus()}function se(){let n=E(),i=n.customer;t(n.id),e.clearNotes(),v=null,P(),r.arrive(n);let a=n.id===iy.choices.bribe.case,o=a||n.id===iy.choices.toby_fair.case;F(a?`bribe`:`appraise`),p6.door(),S=D(n).first.map(e=>({who:i,line:`${e} (희망가 ${ex(n.ask)})`}));let l=nx.bribe.map(e=>h8(e).text);a&&S.push(...l.map((e,t)=>({who:i,line:l.slice(0,t+1)}))),C=0,w=S8[n.temper],s.classList.toggle(`fold`,!o),R(),r.signal(`temper`),o?(c.innerHTML=``,B()?.focus()):ce()}function ce(){h===`bribe`?c.innerHTML=I(`refuseBribe`,`제안 거절 · 감정하기`)+I(`takeBribe`,`제안 수락 · 감정서에 ‘진품’ 기재`):h===`appraise`&&(c.innerHTML=w8.map(([e,t])=>I(`v:`+e,t)).join(``))}addEventListener(`note`,function(){let t=E();if(!t)return;let n=g8.find(e=>e.id===t.id);n&&!m.circles.includes(t.id)&&e.notes().some(e=>e.key===n.note)&&(m.circles.push(t.id),P())});function H(){let t=E(),n=e.notes(),r=e=>v.cards.find(n=>n.key===e.key||n.clue===i8(C4.spots,t.id,e.key)),i=new Set,a=n.filter(e=>{let n=i8(C4.spots,t.id,e.key)??e.key;return!i.has(n)&&i.add(n)}).map(e=>`<li>${I(`card:`+e.key,`${r(e)?`✓ 내밂 · `:``}${m8(e.text)}`,r(e)||v.offers||v.done?` disabled`:``)}</li>`).join(``),o=!v.done;l.innerHTML=`<h2>근거 카드 · 판정 ${v.verdict}</h2><ul>${a||`<li class="empty">감정 노트에 담은 발견이 없습니다</li>`}</ul><p>내민 카드 ${v.cards.length}장 · 희망가 ${ex(t.ask)}</p>`+(o?`<div class="price">${I(`p:-50`,`−50`)}${I(`p:-10`,`−10`)}<output>${ex(y)}</output>${I(`p:10`,`+10`)}${I(`p:50`,`+50`)}</div><div class="row">${I(`offer`,`가격 제안 (${v.offers+1}/${iy.haggle.maxOffers})`)}${I(`refuse`,`거래 거절`)}</div><p class="help">방향키 ±10 · PageUp/Down ±50 · Enter 제안${x?`<br><strong>${m8(x)}</strong>`:``}</p>`:`<div class="row">${I(`next`,_+1<g.length?`다음 손님`:`마감 정산`)}</div>`)}let le=e=>(l.querySelector(`[data-g="${e}"]:not(:disabled)`)??l.querySelector(`button:not(:disabled)`))?.focus();function ue(e){h===`haggle`&&(y=Math.min(E().ask,Math.max(10,y+e)),x=``,H())}function de(){if(h!==`haggle`)return;let e=E(),t=function(e,t,n){if(t.done)return null;if(n>o8(e))return{result:`poor`};let{L:r}=l8(e,t),i=e.data.haggle,a=n>=r?`push`:n*100>=r*93?`hesitate`:n*100>=r*i.leaveBelow*100?`turn`:`close`;if(t.offers++,n>=r){t.done=`deal`;let i=function(e,t,n){let r=t.c,i=e.data.reputation;e.spent+=n,e.bought.push({id:r.id,name:r.propName,price:n,market:r.market});let a=r.answer===`장물`?i.stolenBought:n<r.range[0]?i.belowRange:n<=r.range[1]?i.inRange:0;a+=Math.min(i.praiseMax,i.perPraise*c8(t,`praise`));let o=e.data.choices.toby_fair;return r.id===o.case&&n>=400&&(e.toby=!0),r8(e,a)}(e,t,n);return s8(e),{result:`deal`,band:a,L:r,delta:i}}if(t.offers<i.maxOffers&&a!==`close`)return{result:`counter`,band:a,L:r};t.done=`leave`;let o=r8(e,e.data.reputation.leave);return s8(e),{result:`leave`,band:`close`,L:r,delta:o}}(m,v,y);if(t){if(t.result===`poor`)return x=`자금이 모자랍니다. 값을 낮추거나 거절하세요`,H();if(P(),t.result===`deal`&&rb(`매입`),t.result===`deal`)return fe(`${ex(y)} 에 매입했습니다`,D(e).deal,C8.push);if(t.result===`leave`)return fe(`손님이 떠났습니다`,D(e).leave,C8.close);x=`한 번 더 제안할 수 있습니다. 카드는 더 낼 수 없습니다`,z(e.customer,ry.sys.counter,C8[t.band]),r.signal(t.band),t.band!==`hesitate`&&p6.drawer(),H(),le(`offer`)}}function fe(e,t,n){p6.drawer(),z(E().customer,t,n),r.signal(n===C8.push?`push`:`close`),F(`result`),P();let i=_+1<g.length?`다음 손님`:`마감 정산`;l.innerHTML=`<h2>${m8(e)}</h2><div class="row">${I(`next`,i)}</div>`,l.querySelector(`button`).focus()}let pe=[],me=0;function he(){u.querySelector(`.diary`).innerHTML=pe.slice(0,me).map(e=>{let t=h8(e);return`<p class="${t.who?``:`note`}">${t.who?`<b>${m8(t.who)}</b> `:``}${m8(t.text)}</p>`}).join(``);let e=u.querySelector(`[data-g="diary"]`);if(me>=pe.length){let t=document.activeElement===e;e.hidden=!0,t&&u.querySelector(`[data-g="tomorrow"]`).focus()}}function ge(){p6.page(),d.innerHTML=`<div class="book">${function(e){let t=(e,t,n)=>{let r=r=>`${(e+n*Math.cos(r*Math.PI/180)).toFixed(1)} ${(t+n*Math.sin(r*Math.PI/180)).toFixed(1)}`;return`M${r(78)} A${n} ${n} 0 1 1 ${r(42)}`},n=Array.from({length:11},(e,t)=>`<path d="M30 ${70+t*28}H330" stroke="#9a8a68" stroke-width="1" opacity=".55"/>`).join(``),r=g8.map((n,r)=>{let i=62+r*82,a=e.includes(n.id);return`<g><rect x="420" y="${i-34}" width="220" height="68" fill="#f1e7ce" stroke="#4a3418"/><text x="500" y="${i+5}" font-size="14" fill="#2a1d0f">${a?n.name:`빈 칸`}</text>`+(a?`<path d="${t(456,i,22)}" fill="none" stroke="#8c2417" stroke-width="3"/><path class="fly" style="--dx:-276px;--dy:${200-i}px;animation-delay:${.5+r*.45}s" d="${t(456,i,22)}" fill="none" stroke="#8c2417" stroke-width="2.2"/>`:`<circle cx="456" cy="${i}" r="22" fill="none" stroke="#8a816c" stroke-dasharray="4 5"/>`)+`</g>`}).join(``);return`<svg viewBox="0 0 660 390" role="img" aria-label="오토의 장부와 수사 노트 겹쳐 보기"><rect x="10" y="10" width="350" height="370" fill="#e8dcbb" stroke="#6b4a32" stroke-width="6"/>${n}<text x="30" y="46" font-size="17" font-weight="700" fill="#2a1d0f">오토의 장부 · 여백</text><path d="${t(180,200,22)}" fill="none" stroke="#5a2f1c" stroke-width="3.4" stroke-linecap="round"/>${r}</svg>`}(m.circles)}<p>${m.circles.length?`수사 노트 ${m.circles.length}칸을 장부 여백에 겹치면, 벌어진 자리가 모두 5시 방향이다.`:`수사 노트가 비어 있다. 장부의 그림만 남아 있다.`}</p>${I(`ledgerClose`,`덮기`)}</div>`,d.hidden=!1,M(d),d.querySelector(`button`).focus()}let _e={continue:()=>h===`title`&&f8()&&te((e=>e.days[Math.max(...Object.keys(e.days).map(Number))])(f8())),new:()=>{h===`title`&&(function(){try{localStorage.removeItem(u8)}catch{}}(),m=p(),p8(m),ne(`prologue`,nx.prologue,{act:`begin`,label:`1일차 개점`,skip:!0,shutterAt:nx.prologue.findIndex(e=>e.includes(`셔터`))}),p6.tram())},redo:()=>h===`title`&&V(`redo`),help:()=>h===`title`&&V(`help`),title:()=>V(),settings:()=>f.toggle(),line:ie,begin:()=>h===`prologue`&&oe(),more:ee,talkfold:function(){let e=s.classList.toggle(`fold`),t=s.querySelector(`.chip`);t.setAttribute(`aria-expanded`,String(!e)),t.querySelector(`em`).textContent=e?`▾`:`▴`},diary:()=>{h===`close`&&me<pe.length&&(me++,he())},ledger:()=>h===`close`&&ge(),ledgerClose:()=>{N(d),u.querySelector(`button:not([hidden])`)?.focus()},start:()=>h===`open`&&se(),refuseBribe:function(){if(h!==`bribe`)return;let e=E();F(`appraise`),z(e.customer,`${D(e).first[1]} (희망가 ${ex(e.ask)})`,S8[e.temper]),ce()},takeBribe:()=>{h===`bribe`&&(function(e){e.bribe=!0,r8(e,e.data.reputation.acceptBribe)}(m),rb(`진품`),p6.stamp(),fe(`제안을 받아들였습니다. 시계는 로크가 가져갑니다`,ry.sys.accepted,`[서랍이 닫힌다]`))},offer:de,refuse:()=>{h===`haggle`&&function(e,t){return!t.done&&(t.done=`refuse`,s8(e),!0)}(m,v)&&fe(`거래를 거절했습니다`,D(E()).leave,`[서랍이 닫힌다]`)},next:function(){h===`result`&&(++_<g.length?se():function(){var t,n,i;b=(t=m,n=t.bought.reduce((e,t)=>e+t.market,0),i={day:t.day,start:t.cash,items:t.bought,spent:t.spent,income:n,fixed:t.data.fixedPerDay,repStart:t.repOpen,rep:t.rep},i.end=t.cash-t.spent+n-t.data.fixedPerDay,Object.assign(t,{cash:i.end,spent:0,bought:[],repOpen:t.rep,day:t.day+1}),i),p6.page();let a=b;pe=[...nx.epilogue[a.day]],a.day===4&&!m.toby&&(pe[pe.findIndex(e=>e.startsWith(`토비:`))]=nx.epilogueAlt[4]),me=1,p8(m),F(`close`),s.hidden=!0,o.hidden=!0,r.leave(),e.closeNotes();let c=a.items.map(e=>`<tr><th>${m8(e.name)} (${e.id})</th><td>${ex(e.price)}</td><td>${ex(e.market)}</td></tr>`).join(``)||`<tr><th>매입 없음</th><td>—</td><td>—</td></tr>`;u.style.backgroundImage=``,u.innerHTML=`<div class="box wide"><h2>${a.day}일차 마감 정산</h2><div class="cols"><div><table><thead><tr><th>매입품</th><th>매입가</th><th>조합 인수액</th></tr></thead><tbody>${c}</tbody></table><table class="sum"><tbody><tr><th>시작 자금</th><td>${ex(a.start)}</td></tr><tr><th>매입 지출</th><td>−${ex(a.spent)}</td></tr><tr><th>조합 인수금</th><td>+${ex(a.income)}</td></tr><tr><th>하루 고정비</th><td>−${ex(a.fixed)}</td></tr><tr class="total"><th>마감 잔액</th><td>${ex(a.end)}</td></tr><tr><th>평판</th><td>${a.repStart} → ${a.rep} (${(e=>e>0?`+${e}`:`${e}`)(a.rep-a.repStart)})</td></tr></tbody></table></div><section aria-label="후일담"><h3>후일담</h3><div class="diary" aria-live="polite"></div></section></div><div class="row actions">${I(`diary`,`다음 줄 (Enter)`)}${a.day===4?I(`ledger`,`장부와 겹쳐 보기`):``}${I(`tomorrow`,a.day<5?`다음 날`:`상환하기`)}</div></div>`,he(),M(u),u.querySelector(`[data-g="diary"]`).focus(),a.day===4&&ge()}())},tomorrow:function(){if(h===`close`){if(b.day<5)return oe();ae()}}};return document.addEventListener(`click`,t=>{u6();let n=t.target.closest?.(`button[data-g]`);if(!n){t.target.closest?.(`#talk`)?ee():(h===`prologue`||h===`ending`&&t.target.closest?.(`#sheet`))&&ie();return}let i=n.dataset.g;i.startsWith(`v:`)?function(t){if(h!==`appraise`)return;let n=E(),i=function(e,t,n){let r=e.data.reputation;t.id===`C13`&&n===`장물`&&t.answer===`장물`&&(e.c13Reported=!0),t.id===`C15`&&n===`위작`&&t.answer===`위작`&&(e.c15Forgery=!0);let i=n===`보류`?r.hold:n===t.answer?n===`장물`?r.correctStolen:r.correct:r.wrong,a=n===`진품`||n===`위작`;return a?e.pending=i:r8(e,i),{correct:n===t.answer,delta:i,haggle:a}}(m,n,t);if(rb(t),p6.stamp(),!i.haggle)return fe(t===`장물`?`장물로 신고하고 돌려보냈습니다`:`판단을 보류하고 돌려보냈습니다`,D(n).leave,`[서랍이 닫힌다]`);v={c:n,verdict:t,cards:[],offers:0,done:null},y=Math.min(n.ask,t8(n.ask*.6)),x=``,F(`haggle`),e.closeNotes(),r.attend(),z(n.customer,ry.sys.judged.replace(`{v}`,t),S8[n.temper]),H(),l.querySelector(`button:not(:disabled)`)?.focus()}(i.slice(2)):i.startsWith(`card:`)?function(e){if(h!==`haggle`)return;let t=E(),n=function(e,t,n,r){if(t.done||t.offers||t.cards.some(e=>e.key===n||r&&e.clue===r))return null;let i=function(e,t,n){let r=n?.split(`.`)[1]?.[0];return r===`c`&&t===e.answer&&t===`진품`?`praise`:r===`c`&&t===e.answer&&t===`위작`?`forgery`:r===`f`&&t===`진품`&&e.answer===`진품`?`flaw`:`wrong`}(t.c,t.verdict,r);t.cards.push({key:n,clue:r,type:i});let a=e.data.haggle.temperRule[t.c.temper],o=c8(t,`wrong`)>=2?`wrong2`:t.c.temper===`급함`&&t.cards.length>a.maxCards?`temper`:null;return o&&(t.done=`leave`,r8(e,o===`wrong2`?e.data.reputation.wrong2:e.data.reputation.leave),s8(e)),{type:i,left:o}}(m,v,e,i8(C4.spots,t.id,e));if(!n)return;if(n.left)return fe(`손님이 떠났습니다`,n.left===`temper`?nx.temperOver[t.temper]:D(t).leave,`[서랍이 닫힌다]`);let i=t.answer===`진품`&&(t.temper===`의심`&&v.cards.length===3||t.temper===`여유`&&c8(v,`flaw`)>c8(v,`praise`)&&c8(v,`flaw`)===2),a=i?[]:[n.type===`wrong`?`[탁, 손바닥]`:`[몸을 뒤로 뺀다]`];v.cards.length===2&&a.push(`[손가락이 빨라진다]`),a.length||a.push(S8[t.temper]),z(t.customer,i?nx.temperOver[t.temper]:n.type===`wrong`?ry.sys.wrong:D(t).clue,a.join(` `)),i||r.signal(n.type===`wrong`?`wrong`:`truth`),v.cards.length===2&&r.signal(`tells`),H(),le(`offer`)}(i.slice(5)):i.startsWith(`redo:`)?te(f8().days[i.slice(5)]):i.startsWith(`p:`)?(ue(+i.slice(2)),le(i)):_e[i]?.()}),addEventListener(`keydown`,t=>{if(u6(),t.ctrlKey||t.metaKey||t.altKey||t.target.type===`checkbox`||t.code===`Tab`||t.code===`F3`)return;if(t.target.closest?.(`#settings`)){t.stopImmediatePropagation(),t.code===`Escape`&&(f.toggle(!1),a(`settingsBtn`).focus());return}let n=!!t.target.closest?.(`button`);if(h===`appraise`){t.code===`Enter`&&!n&&!e.tool&&L()&&(t.stopImmediatePropagation(),t.preventDefault(),t.repeat||ee());return}if(n&&(t.code===`Enter`||t.code===`Space`)){t.repeat&&t.preventDefault(),t.stopImmediatePropagation();return}if(t.stopImmediatePropagation(),t.preventDefault(),(t.code===`Enter`||t.code===`Space`)&&!t.repeat){if(h===`prologue`||h===`ending`)return ie();if(h===`bribe`)return ee();if(h===`close`)return _e.diary()}if(h!==`haggle`)return;if(t.target.closest?.(`#haggle ul`)&&(t.code===`ArrowUp`||t.code===`ArrowDown`)){let e=[...l.querySelectorAll(`ul button:not(:disabled)`)],n=e.indexOf(t.target);if(e.length&&n>=0){e[(n+(t.code===`ArrowDown`?1:-1)+e.length)%e.length].focus();return}}let r={ArrowUp:10,ArrowRight:10,ArrowDown:-10,ArrowLeft:-10,PageUp:50,PageDown:-50}[t.code];r?ue(r):t.code===`Enter`&&!t.repeat&&de()},!0),addEventListener(`pointerdown`,()=>u6(),{once:!0}),n?(m.day=n,oe()):V(),{debug:{state:()=>({phase:h,day:m.day,cash:m.cash,spent:m.spent,rep:m.rep,toby:m.toby,bribe:m.bribe,circles:[...m.circles],case:E()?.id,price:y,page:C,pages:S.length,cards:v?.cards.map(e=>({...e})),limit:v?l8(m,v):null}),audio:m6}}}({tools:y7,loadCase:x7,stage:o7,gfx:f7,day:Math.min(5,Math.max(0,Math.floor(Number(r5.get(`day`))||0)))});r5.get(`lineup`)===`1`&&(wy(v7.group,g5),v7=null,a7.visible=!1,[[`C07`,-.18,-.06,0],[`G07`,-.062,-.08,.12],[`C12`,.06,-.085,0],[`C03`,.182,-.11,-.1],[`C01`,-.135,.07,-.32],[`C11`,-.075,.09,0],[`C05`,-.025,.092,.5],[`G08`,.045,.097,.55],[`C09`,.128,.068,-.2],[`G10`,.215,.08,.2]].forEach(([e,t,n,r])=>{let i=S4(e,g5);i.group.position.set(t,i.home.y,n),i.group.rotation.set(i.home.rot[0],r,i.home.rot[2]),(i.prop===`P07`||i.prop===`P09`)&&i.pose(1),o5.add(i.group),i7(i.shadow,t,n)}),document.getElementById(`hint`).textContent=Object.values(iy.props).map(e=>e.name).join(` · `));var C7=new Em,w7=new q,T7=null,E7=a5.domElement;E7.tabIndex=0,E7.setAttribute(`aria-label`,`감정 책상`),E7.addEventListener(`pointerdown`,e=>{e.button===0&&(E7.focus(),y7.pointerdown(e)||(m7.held||(w7.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),C7.setFromCamera(w7,s5),v7&&C7.intersectObject(v7.group,!0).length>0))&&(m7.held=!0,T7=[e.clientX,e.clientY],E7.setPointerCapture(e.pointerId)))}),E7.addEventListener(`pointerup`,e=>{T7=null,y7.pointerup(e)}),addEventListener(`pointermove`,e=>{m7.mx=e.clientX/innerWidth*2-1,m7.my=e.clientY/innerHeight*2-1,y7.pointermove(e,!!T7)||(T7&&=(g7((e.clientX-T7[0])*.008,(e.clientY-T7[1])*.008),[e.clientX,e.clientY]))}),E7.addEventListener(`wheel`,e=>{!y7.wheel(e)&&m7.held&&(e.preventDefault(),_7(Math.sign(e.deltaY)*.02))},{passive:!1});var e9=()=>{m7.held&&v7?.stages&&(m7.stage=(m7.stage+1)%(v7.stages+1))};E7.addEventListener(`dblclick`,e9);var t9={F3:()=>p7.toggle(),KeyO:e9,Escape:h7,KeyR:()=>{m7.held?h7():v7&&(m7.held=!0)},ArrowLeft:()=>g7(-.14,0),ArrowRight:()=>g7(.14,0),ArrowUp:()=>g7(0,-.14),ArrowDown:()=>g7(0,.14),Equal:()=>_7(-.02),NumpadAdd:()=>_7(-.02),Minus:()=>_7(.02),NumpadSubtract:()=>_7(.02)};addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey||y7.key(e))return;let t=t9[e.code];t&&(m7.held||!e.code.startsWith(`Arrow`)&&!e.code.includes(`Numpad`)&&e.code!==`Equal`&&e.code!==`Minus`)&&(e.preventDefault(),t())}),addEventListener(`resize`,()=>{c5(),a5.setSize(innerWidth,innerHeight)});var n9=new an,r9=new J,i9=new J,a9=new dr,o9=new an,s9=performance.now();a5.setAnimationLoop(e=>{let t=rn.clamp((e-s9)/1e3,0,.1);s9=e,m7.t=rn.clamp(m7.t+(m7.held?t:-t)/.6,0,1);let n=Math.min(1,t*9);m7.a+=(+(m7.stage>=1)-m7.a)*n,m7.b+=(+(m7.stage>=2)-m7.b)*n;let r=m7.t*m7.t*(3-2*m7.t);s5.rotation.y=-m7.mx*rn.degToRad(3)*(1-r),s5.rotation.x=-rn.degToRad(35)-m7.my*rn.degToRad(3)*(1-r),s5.updateMatrixWorld(),y7.camera(t,o7.reduce),o7.camera(s5,t,o7.present&&!y7.debug.tool()&&!m7.held),v7&&(n9.copy(s5.quaternion).multiply(o9.setFromEuler(a9.set(m7.pitch,m7.yaw,0))).multiply(w5),i9.copy(T5).applyQuaternion(n9),r9.set(0,.022*m7.a,-m7.dist).applyMatrix4(s5.matrixWorld).sub(i9),v7.group.position.lerpVectors(S5,r9,r),v7.group.quaternion.slerpQuaternions(C5,n9,r),v7.pose?.(m7.a,m7.b),a7.material.opacity=1-r),y7.update(t),y5.visible&&!o7.reduce&&b5(e/1e3),o7.update(t,v7,{home:S5,held:m7.held,tool:y7.debug.tool(),contact:a7.material}),a5.info.reset();let i=e=>{v7&&r>0?s7.render(o5,s5,v5,b7,r,e):(a5.setRenderTarget(e),a5.render(o5,s5))};dy.post?c7.render(i):i(null),y7.overlay(s7.texture(),t),p7.frame(t)});var c9=a5.getContext(),l9=c9.getExtension(`WEBGL_debug_renderer_info`);window.__game={setDay:x5,gfx:f7,renderInfo:()=>({pixelRatio:a5.getPixelRatio(),shadow:_5.shadow.mapSize.x,dust:y5.visible,vignette:document.getElementById(`vignette`).style.display!==`none`,post:c7.active}),state:m7,perf:p7,loadCase:x7,tools:y7.debug,game:S7?.debug,stage:o7.debug,marks:()=>v7?function(e){let t=new Set;return e.traverse(e=>e.userData.marks?.forEach(e=>t.add(e))),[...t].sort()}(v7.group):[],measure:()=>v7?function(e){let{obj:t,axis:n}=e.dim,r=new tr,i=new ta,a=new ta;return e.group.updateMatrixWorld(!0),r.copy(e.group.matrixWorld).invert(),t.traverse(e=>{e.isMesh&&(e.geometry.computeBoundingBox(),i.union(a.copy(e.geometry.boundingBox).applyMatrix4(new tr().multiplyMatrices(r,e.matrixWorld))))}),(i.max[n]-i.min[n])*1e3}(v7):0,info:()=>({caseId:v7?.caseId,prop:v7?.prop,triangles:v7?function(e){let t=0;return e.traverse(e=>{e.isMesh&&(t+=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3)}),t}(v7.group):0,textures:a5.info.memory.textures,geometries:a5.info.memory.geometries}),magnify:(e,t=innerWidth/2,n=innerHeight/2)=>s5.setViewOffset(innerWidth,innerHeight,t-innerWidth/e/2,n-innerHeight/e/2,innerWidth/e,innerHeight/e),gpu:l9?c9.getParameter(l9.UNMASKED_RENDERER_WEBGL):`unknown`};