/* three.js (MIT, threejs.org) dan model buatan Urusanku */
(()=>{var Id=Object.defineProperty;var Mm=(i,t,e)=>t in i?Id(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var gs=(i,t)=>{for(var e in t)Id(i,e,{get:t[e],enumerable:!0})};var Pd=(i,t,e)=>Mm(i,typeof t!="symbol"?t+"":t,e);var uf=0,$h=1,df=2;var mr=1,ff=2,ra=3,Xs=0,Vi=1,Li=2,gr=0,aa=1,Qh=2,Kh=3,jh=4,pf=5;var _r=100,mf=101,gf=102,_f=103,xf=104,vf=200,yf=201,bf=202,Mf=203,tu=204,eu=205,Sf=206,Tf=207,Af=208,wf=209,Ef=210,Rf=211,Cf=212,If=213,Pf=214,hl=0,ul=1,dl=2,Zr=3,fl=4,pl=5,ml=6,gl=7,Jl=0,Lf=1,Df=2,os=0,iu=1,nu=2,su=3,ru=4,au=5,ou=6,lu=7;var cu=300,Es=301,qs=302,oo=303,lo=304,_l=1e3,es=1001,xl=1002,He=1003,$l=1004;var hu=1005;var Ti=1006,Nf=1007;var xr=1008;var Zi=1009,uu=1010,du=1011,oa=1012,Ql=1013,Bn=1014,_n=1015,ln=1016,Kl=1017,jl=1018,vr=1020,fu=35902,pu=35899,mu=1021,gu=1022,zn=1023,ss=1026,ls=1027,_u=1028,tc=1029,Ys=1030,ec=1031;var ic=1033,co=33776,ho=33777,uo=33778,fo=33779,nc=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,po=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,_c=37812,xc=37813,vc=37814,yc=37815,bc=37816,Mc=37817,Sc=37818,Tc=37819,Ac=37820,wc=37821,Ec=36492,Rc=36494,Cc=36495,Ic=36283,Pc=36284,mo=36285,Lc=36286;var Pa=2300,vl=2301,ll=2302,zh=2303,Vh=2400,Gh=2401,Hh=2402;var Uf=3200;var Dc=0,kf=1,Rs="",sn="srgb",hr="srgb-linear",La="linear",Ie="srgb";var cl=7680;var Ff=519,Of=512,Bf=513,zf=514,xu=515,Vf=516,Gf=517,vu=518,yu=519,Hf=35044;var bu="300 es",mn=2e3,Jr=2001;function Sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tm.Float16Array=Float16Array);function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Da("canvas");return i.style.display="block",i}var Ld={},$r=null;function Mu(...i){let t="THREE."+i.shift();$r?$r("log",t,...i):console.log(t,...i)}function Xf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Xf(i);let t="THREE."+i.shift();if($r)$r("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Xf(i);let t="THREE."+i.shift();if($r)$r("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function is(...i){let t=i.join(" ");t in Ld||(Ld[t]=!0,Zt(...i))}function qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yf={[hl]:hl,[dl]:ml,[fl]:fl,[Zr]:pl,[ul]:ul,[ml]:dl,[gl]:gl,[pl]:Zr},rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fh=Math.PI/180,yl=180/Math.PI;function la(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ci[i&255]+Ci[i>>8&255]+Ci[i>>16&255]+Ci[i>>24&255]+"-"+Ci[t&255]+Ci[t>>8&255]+"-"+Ci[t>>16&15|64]+Ci[t>>24&255]+"-"+Ci[e&63|128]+Ci[e>>8&255]+"-"+Ci[e>>16&255]+Ci[e>>24&255]+Ci[n&255]+Ci[n>>8&255]+Ci[n>>16&255]+Ci[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function wm(i,t){return(i%t+t)%t}function ph(i,t,e){return(1-e)*i+e*t}function Nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Em(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Cu=class Cu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cu.prototype.isVector2=!0;var nt=Cu,Oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==_){let m=l*u+c*f+h*_+d*v;m<0&&(u=-u,f=-f,_=-_,v=-v,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),w=Math.sin(b);g=Math.sin(g*b)/w,o=Math.sin(o*b)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+_*o,d=d*g+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*f-c*u,t[e+1]=l*_+h*u+c*d-o*f,t[e+2]=c*_+h*f+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Iu=class Iu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Iu.prototype.isVector3=!0;var P=Iu,mh=new P,Dd=new Oi,Pu=class Pu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],v=s[0],m=s[3],g=s[6],b=s[1],w=s[4],x=s[7],A=s[2],S=s[5],p=s[8];return r[0]=a*v+o*b+l*A,r[3]=a*m+o*w+l*S,r[6]=a*g+o*x+l*p,r[1]=c*v+h*b+d*A,r[4]=c*m+h*w+d*S,r[7]=c*g+h*x+d*p,r[2]=u*v+f*b+_*A,r[5]=u*m+f*w+_*S,r[8]=u*g+f*x+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pu.prototype.isMatrix3=!0;var jt=Pu,gh=new jt,Nd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:La,toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Nd,fromXYZ:Ud,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var me=Cm();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=Da("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Im=0,Qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=la(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_h(s[a].image)):r.push(_h(s[a]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Pm=0,xh=new P,Bi=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=es,s=es,r=Ti,a=xr,o=zn,l=Zi,c=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=la(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _l:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _l:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bi.DEFAULT_IMAGE=null;Bi.DEFAULT_MAPPING=cu;Bi.DEFAULT_ANISOTROPY=1;var Lu=class Lu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,x=(f+1)/2,A=(g+1)/2,S=(h+u)/4,p=(d+v)/4,T=(_+m)/4;return w>x&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=p/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lu.prototype.isVector4=!0;var We=Lu,Ml=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Bi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends Bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zl=class Zl{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,v,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,_,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,_=c*h,v=c*d;e[0]=u+v*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,_=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,v=o*d;e[0]=l*h,e[4]=_*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+_,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,_=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lm,t,Dm)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),Us.crossVectors(n,en),Us.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Us.crossVectors(n,en)),Us.normalize(),Uo.crossVectors(en,Us),s[0]=Us.x,s[4]=Uo.x,s[8]=en.x,s[1]=Us.y,s[5]=Uo.y,s[9]=en.y,s[2]=Us.z,s[6]=Uo.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],v=n[6],m=n[10],g=n[14],b=n[3],w=n[7],x=n[11],A=n[15],S=s[0],p=s[4],T=s[8],I=s[12],R=s[1],D=s[5],k=s[9],U=s[13],F=s[2],V=s[6],q=s[10],G=s[14],Q=s[3],W=s[7],j=s[11],ht=s[15];return r[0]=a*S+o*R+l*F+c*Q,r[4]=a*p+o*D+l*V+c*W,r[8]=a*T+o*k+l*q+c*j,r[12]=a*I+o*U+l*G+c*ht,r[1]=h*S+d*R+u*F+f*Q,r[5]=h*p+d*D+u*V+f*W,r[9]=h*T+d*k+u*q+f*j,r[13]=h*I+d*U+u*G+f*ht,r[2]=_*S+v*R+m*F+g*Q,r[6]=_*p+v*D+m*V+g*W,r[10]=_*T+v*k+m*q+g*j,r[14]=_*I+v*U+m*G+g*ht,r[3]=b*S+w*R+x*F+A*Q,r[7]=b*p+w*D+x*V+A*W,r[11]=b*T+w*k+x*q+A*j,r[15]=b*I+w*U+x*G+A*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],v=t[7],m=t[11],g=t[15],b=l*f-c*u,w=o*f-c*d,x=o*u-l*d,A=a*f-c*h,S=a*u-l*h,p=a*d-o*h;return e*(v*b-m*w+g*x)-n*(_*b-m*A+g*S)+s*(_*w-v*A+g*p)-r*(_*x-v*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],v=t[13],m=t[14],g=t[15],b=e*o-n*a,w=e*l-s*a,x=e*c-r*a,A=n*l-s*o,S=n*c-r*o,p=s*c-r*l,T=h*v-d*_,I=h*m-u*_,R=h*g-f*_,D=d*m-u*v,k=d*g-f*v,U=u*g-f*m,F=b*U-w*k+x*D+A*R-S*I+p*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return t[0]=(o*U-l*k+c*D)*V,t[1]=(s*k-n*U-r*D)*V,t[2]=(v*p-m*S+g*A)*V,t[3]=(u*S-d*p-f*A)*V,t[4]=(l*R-a*U-c*I)*V,t[5]=(e*U-s*R+r*I)*V,t[6]=(m*x-_*p-g*w)*V,t[7]=(h*p-u*x+f*w)*V,t[8]=(a*k-o*R+c*T)*V,t[9]=(n*R-e*k-r*T)*V,t[10]=(_*S-v*x+g*b)*V,t[11]=(d*x-h*S-f*b)*V,t[12]=(o*I-a*D-l*T)*V,t[13]=(e*D-n*I+s*T)*V,t[14]=(v*w-_*A-m*b)*V,t[15]=(h*A-d*w+u*b)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,v=a*h,m=a*d,g=o*d,b=l*c,w=l*h,x=l*d,A=n.x,S=n.y,p=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+x)*A,s[2]=(_-w)*A,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+g))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(_+w)*p,s[9]=(m-b)*p,s[10]=(1-(u+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,d=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===mn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Jr)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=mn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===mn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Jr)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zl.prototype.isMatrix4=!0;var Je=Zl,Ur=new P,Pn=new Je,Lm=new P(0,0,0),Dm=new P(1,1,1),Us=new P,Uo=new P,en=new P,kd=new Je,Fd=new Oi,Ts=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nm=0,Od=new P,kr=new Oi,_s=new Je,ko=new P,Ta=new P,Um=new P,km=new Oi,Bd=new P(1,0,0),zd=new P(0,1,0),Vd=new P(0,0,1),Gd={type:"added"},Fm={type:"removed"},Fr={type:"childadded",child:null},vh={type:"childremoved",child:null},yh=!0,bh=!0,qi=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Ts,n=new Oi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new jt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Bd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return Od.copy(t).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Ta,ko,this.up):_s.lookAt(ko,Ta,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(_s),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gd),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fm),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gd),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=t}};qi.DEFAULT_UP=new P(0,1,0);var gn=class extends qi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Om={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=wm(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mh(a,r,t+1/3),this.g=Mh(a,r,t),this.b=Mh(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return me.workingToColorSpace(Ii.copy(this),t),Math.round(ae(Ii.r*255,0,255))*65536+Math.round(ae(Ii.g*255,0,255))*256+Math.round(ae(Ii.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Ii.copy(this),e);let n=Ii.r,s=Ii.g,r=Ii.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Ii.copy(this),e),t.r=Ii.r,t.g=Ii.g,t.b=Ii.b,t}getStyle(t=sn){me.workingToColorSpace(Ii.copy(this),t);let e=Ii.r,n=Ii.g,s=Ii.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(sr),Ln.s===0&&(Ln.h=sr.h),sr.s===0&&(sr.h=Ln.h);let n=ph(Ln.h,sr.h,e),s=ph(Ln.s,sr.s,e),r=ph(Ln.l,sr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new se;se.NAMES=Zf;var ur=class extends qi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new P,xs=new P,Sh=new P,vs=new P,Or=new P,Br=new P,Hd=new P,Th=new P,Ah=new P,wh=new P,Eh=new We,Rh=new We,Ch=new We,ka=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),xs.subVectors(n,e),Sh.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(xs),l=Dn.dot(Sh),c=xs.dot(xs),h=xs.dot(Sh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(a,vs.y),l.addScaledVector(o,vs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Eh.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Eh.fromBufferAttribute(t,e),Rh.fromBufferAttribute(t,n),Ch.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Eh,r.x),a.addScaledVector(Rh,r.y),a.addScaledVector(Ch,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),xs.subVectors(t,e),Dn.cross(xs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Dn.cross(xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,n),Br.subVectors(r,n),Th.subVectors(t,n);let l=Or.dot(Th),c=Br.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,s);let h=Or.dot(Ah),d=Br.dot(Ah);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Or,a);wh.subVectors(t,r);let f=Or.dot(wh),_=Br.dot(wh);if(_>=0&&f<=_)return e.copy(r);let v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Br,o);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return Hd.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Hd,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(Or,a).addScaledVector(Br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Aa),Oo.subVectors(this.max,Aa),zr.subVectors(t.a,Aa),Vr.subVectors(t.b,Aa),Gr.subVectors(t.c,Aa),!Ih(Bm,zr,Vr,Gr,Oo)))return!1;ks.subVectors(Vr,zr),Fs.subVectors(Gr,Vr),rr.subVectors(zr,Gr);let e=[0,-ks.z,ks.y,0,-Fs.z,Fs.y,0,-rr.z,rr.y,ks.z,0,-ks.x,Fs.z,0,-Fs.x,rr.z,0,-rr.x,-ks.y,ks.x,0,-Fs.y,Fs.x,0,-rr.y,rr.x,0];return Ih(e,zr,Vr,Gr,Oo)?(Bo.crossVectors(ks,Fs),e=[Bo.x,Bo.y,Bo.z],Ih(e,zr,Vr,Gr,Oo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ys=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,Fo=new rn,zr=new P,Vr=new P,Gr=new P,ks=new P,Fs=new P,rr=new P,Aa=new P,Oo=new P,Bo=new P,ar=new P,Bm=[1,0,0,0,1,0,0,0,1];function Ih(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hi=new P,zo=new nt,zm=0,ns=class extends rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix3(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Em(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rm(t,this.array)}};var Fa=class extends ns{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oa=class extends ns{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends ns{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=new rn,wa=new P,Ph=new P,jr=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(Ph)),this.expandByPoint(wa.copy(t.center).sub(Ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gm=0,pn=new Je,Lh=new qi,Hr=new P,nn=new rn,Ea=new rn,jn=new P,Vo=new P,Go=new P,Pi=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sm(t)?Oa:Fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,nn.min),Go.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Vo.addVectors(nn.min,Ea.min),Go.addVectors(nn.max,Ea.max),nn.expandByPoint(Vo),nn.expandByPoint(Go)):(nn.expandByPoint(Ea.min),nn.expandByPoint(Ea.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jn.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(t,c),jn.add(Hr)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ns(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let h=new P,d=new P,u=new P,f=new nt,_=new nt,v=new nt,m=new P,g=new P;function b(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),d.sub(h),u.sub(h),_.sub(f),v.sub(f);let k=1/(_.x*v.y-v.x*_.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-_.y).multiplyScalar(k),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(k),o[I].add(m),o[R].add(m),o[D].add(m),l[I].add(g),l[R].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let D=w[I],k=D.start,U=D.count;for(let F=k,V=Math.min(t.count,k+U);F<V;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new P,A=new P,S=new P,p=new P;function T(I){S.fromBufferAttribute(s,I),p.copy(S);let R=o[I];x.copy(R),x.sub(S.multiplyScalar(S.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(p.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(p,x).normalize()),A.crossVectors(p,R);let k=A.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,k)}for(let I=0,R=n.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ns(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[_++]=c[f++]}return new ns(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dh=new P,Hm=new P,Wm=new jt,Un=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dh.subVectors(n,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wm.getNormalMatrix(t),s=this.coplanarPoint(Dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xm=0,As=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=la(),this.name="",this.type="Material",this.blending=aa,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=eu,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bs=new P,Nh=new P,Ho=new P,Wo=new P,Tl=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nh.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=Wo.dot(this.direction),l=-Wo.dot(Ho),c=Wo.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nh).addScaledVector(Ho,u),f}intersectSphere(t,e){if(t.radius<0)return null;bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,b=n.y-a.y,w=n.z-a.z,x=Math.abs(l),A=Math.abs(c),S=Math.abs(h),p,T,I,R,D,k,U,F,V,q,G,Q;if(x>=A&&x>=S?(I=l,k=d,V=_,Q=g,l>=0?(p=c,T=h,R=u,D=f,U=v,F=m,q=b,G=w):(p=h,T=c,R=f,D=u,U=m,F=v,q=w,G=b)):A>=S?(I=c,k=u,V=v,Q=b,c>=0?(p=h,T=l,R=f,D=d,U=m,F=_,q=w,G=g):(p=l,T=h,R=d,D=f,U=_,F=m,q=g,G=w)):(I=h,k=f,V=m,Q=w,h>=0?(p=l,T=c,R=d,D=u,U=_,F=v,q=g,G=b):(p=c,T=l,R=u,D=d,U=v,F=_,q=b,G=g)),I===0)return null;let W=p/I,j=T/I,ht=1/I,Mt=R-W*k,te=D-j*k,Y=U-W*V,gt=F-j*V,wt=q-W*Q,Vt=G-j*Q,_t=wt*gt-Vt*Y,Gt=Mt*Vt-te*wt,qe=Y*te-gt*Mt;if(s){if(_t<0||Gt<0||qe<0)return null}else if((_t<0||Gt<0||qe<0)&&(_t>0||Gt>0||qe>0))return null;let Wt=_t+Gt+qe;if(Wt===0)return null;let le=ht*(_t*k+Gt*V+qe*Q);return(Wt>0?le<0:le>0)?null:this.at(le/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Al=class extends As{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wd=new Je,or=new Tl,Xo=new jr,Xd=new P,qo=new P,Yo=new P,Zo=new P,qd=new P,Yd=new P,Zd=new P,Jo=new nt,$o=new nt,Qo=new nt,Uh=new We,Ko=new We,Jd=new P,jo=new P,ui=class extends qi{constructor(t=new Pi,e=new Al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Uh.fromBufferAttribute(a[c],e),o?Ko.addScaledVector(Uh,d):Ko.addScaledVector(Uh.sub(n),d))}n.add(Ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(Xo.containsPoint(or.origin)===!1&&(or.intersectSphere(Xo,Xd)===null||or.origin.distanceToSquared(Xd)>(t.far-t.near)**2))&&(Wd.copy(r).invert(),or.copy(t.ray).applyMatrix4(Wd),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let m=u[_],g=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=w;x<A;x+=3){let S=o.getX(x),p=o.getX(x+1),T=o.getX(x+2);s=tl(this,g,t,n,c,h,d,S,p,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,g=v;m<g;m+=3){let b=o.getX(m),w=o.getX(m+1),x=o.getX(m+2);s=tl(this,a,t,n,c,h,d,b,w,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=u.length;_<v;_++){let m=u[_],g=a[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=w;x<A;x+=3){let S=x,p=x+1,T=x+2;s=tl(this,g,t,n,c,h,d,S,p,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=_,g=v;m<g;m+=3){let b=m,w=m+1,x=m+2;s=tl(this,a,t,n,c,h,d,b,w,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qm(i,t,e,n,s,r,a,o){let l;if(t.side===Vi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xs,o),l===null)return null;jo.copy(o),jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function tl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,qo),i.getVertexAttribute("position",l,Yo),i.getVertexAttribute("position",c,Zo);let h=qm(i,t,e,n,qo,Yo,Zo,Jd);if(h){let d=new P;ka.getBarycoord(Jd,qo,Yo,Zo,d),s&&(i.getVertexAttribute("uv",o,Jo),i.getVertexAttribute("uv",l,$o),i.getVertexAttribute("uv",c,Qo),h.uv=new nt().addScaledVector(Jo,d.x).addScaledVector($o,d.y).addScaledVector(Qo,d.z)),r&&(i.getVertexAttribute("uv1",o,Jo),i.getVertexAttribute("uv1",l,$o),i.getVertexAttribute("uv1",c,Qo),h.uv1=new nt().addScaledVector(Jo,d.x).addScaledVector($o,d.y).addScaledVector(Qo,d.z)),a&&(i.getVertexAttribute("normal",o,qd),i.getVertexAttribute("normal",l,Yd),i.getVertexAttribute("normal",c,Zd),h.normal=new P().addScaledVector(qd,d.x).addScaledVector(Yd,d.y).addScaledVector(Zd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};ka.getNormal(qo,Yo,Zo,u.normal),h.face=u,h.barycoord=d}return h}var wl=class extends Bi{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=new jr,Ym=new nt(.5,.5),el=new P,Bs=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],v=r[9],m=r[10],g=r[11],b=r[12],w=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-_,A-b).normalize(),s[1].setComponents(c+a,f+h,g+_,A+b).normalize(),s[2].setComponents(c+o,f+d,g+v,A+w).normalize(),s[3].setComponents(c-o,f-d,g-v,A-w).normalize(),n)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,f-u,g-m,A-x).normalize();else if(s[4].setComponents(c-l,f-u,g-m,A-x).normalize(),e===mn)s[5].setComponents(c+l,f+u,g+m,A+x).normalize();else if(e===Jr)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Ym.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$d=new Je,El=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix($d,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ba=class extends Bi{constructor(t=[],e=Es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},za=class extends Bi{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ws=class extends Bi{constructor(t,e,n=Bn,s,r,a,o=He,l=He,c,h=ss,d=1){if(h!==ss&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Va=class extends ws{constructor(t,e=Bn,n=Es,s,r,a=He,o=He,l,c=ss){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends Bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},as=class i extends Pi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2));function _(v,m,g,b,w,x,A,S,p,T,I){let R=x/p,D=A/T,k=x/2,U=A/2,F=S/2,V=p+1,q=T+1,G=0,Q=0,W=new P;for(let j=0;j<q;j++){let ht=j*D-U;for(let Mt=0;Mt<V;Mt++){let te=Mt*R-k;W[v]=te*b,W[m]=ht*w,W[g]=F,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(Mt/p),d.push(1-j/T),G+=1}}for(let j=0;j<T;j++)for(let ht=0;ht<p;ht++){let Mt=u+ht+V*j,te=u+ht+V*(j+1),Y=u+(ht+1)+V*(j+1),gt=u+(ht+1)+V*j;l.push(Mt,te,gt),l.push(te,Y,gt),Q+=6}o.addGroup(f,Q,I),f+=Q,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dr=class i extends Pi{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,v=[],m=n/2,g=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function b(){let x=new P,A=new P,S=0,p=(e-t)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,D=R*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,F=U*l+o,V=Math.sin(F),q=Math.cos(F);A.x=D*V,A.y=-R*n+m,A.z=D*q,d.push(A.x,A.y,A.z),x.set(V,p,q).normalize(),u.push(x.x,x.y,x.z),f.push(U,1-R),I.push(_++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=v[I][T],D=v[I+1][T],k=v[I+1][T+1],U=v[I][T+1];(t>0||I!==0)&&(h.push(R,D,U),S+=3),(e>0||I!==r-1)&&(h.push(D,k,U),S+=3)}c.addGroup(g,S,0),g+=S}function w(x){let A=_,S=new nt,p=new P,T=0,I=x===!0?t:e,R=x===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),_++;let D=_;for(let k=0;k<=s;k++){let F=k/s*l+o,V=Math.cos(F),q=Math.sin(F);p.x=I*q,p.y=m*R,p.z=I*V,d.push(p.x,p.y,p.z),u.push(0,R,0),S.x=V*.5+.5,S.y=q*.5*R+.5,f.push(S.x,S.y),_++}for(let k=0;k<s;k++){let U=A+k,F=D+k;x===!0?h.push(F,F+1,U):h.push(F+1,F,U),T+=3}c.addGroup(g,T,x===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Je;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends ta{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qd=new P,Kd=new P,kh=new Tu,Fh=new Tu,Oh=new Tu,zs=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kd.subVectors(s[0],s[1]).add(s[0]),c=Kd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),kh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,v,m),Fh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,v,m),Oh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Fh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Oh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(kh.calc(l),Fh.calc(l),Oh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Zm(i,t){let e=1-i;return e*e*t}function Jm(i,t){return 2*(1-i)*i*t}function $m(i,t){return i*i*t}function Ca(i,t,e,n){return Zm(i,t)+Jm(i,e)+$m(i,n)}function Qm(i,t){let e=1-i;return e*e*e*t}function Km(i,t){let e=1-i;return 3*e*e*i*t}function jm(i,t){return 3*(1-i)*i*i*t}function t0(i,t){return i*i*i*t}function Ia(i,t,e,n,s){return Qm(i,t)+Km(i,e)+jm(i,n)+t0(i,s)}var Ha=class extends an{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends an{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y),Ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends an{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends an{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends an{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,s.x,r.x,a.x),Ca(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends an{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,s.x,r.x,a.x),Ca(t,s.y,r.y,a.y),Ca(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(jd(o,l.x,c.x,h.x,d.x),jd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:zs,CubicBezierCurve:Ha,CubicBezierCurve3:Cl,EllipseCurve:ta,LineCurve:Wa,LineCurve3:Il,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Ll=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},kn=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ta(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fn=class extends kn{constructor(t){super(t),this.uuid=la(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new kn().fromJSON(s))}return this}};function e0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=a0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],_=i[u+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Za(r,a,e,o,l,c,0),a}function Jf(i,t,e,n,s){let r;if(s===_0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tf(a/n|0,i[a],i[a+1],r);return r&&ea(r,r.next)&&($a(r),r=r.next),r}function fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ea(e,e.next)||Ke(e.prev,e,e.next)===0)){if($a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&u0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?n0(i,n,s,r):i0(i)){t.push(l.i,i.i,c.i),$a(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=s0(fr(i),t),Za(i,t,e,n,s,r,2)):a===2&&r0(i,t,e,n,s,r):Za(fr(i),t,e,n,s,r,1);break}}}function i0(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&Ra(s,o,r,l,a,c,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function n0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),_=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),g=Wh(f,_,t,e,n),b=Wh(v,m,t,e,n),w=i.prevZ,x=i.nextZ;for(;w&&w.z>=g&&x&&x.z<=b;){if(w.x>=f&&w.x<=v&&w.y>=_&&w.y<=m&&w!==s&&w!==a&&Ra(o,h,l,d,c,u,w.x,w.y)&&Ke(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=f&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ra(o,h,l,d,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=_&&w.y<=m&&w!==s&&w!==a&&Ra(o,h,l,d,c,u,w.x,w.y)&&Ke(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&Ra(o,h,l,d,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function s0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ea(n,s)&&Qf(n,e,e.next,s)&&Ja(n,s)&&Ja(s,n)&&(t.push(n.i,e.i,s.i),$a(e),$a(e.next),e=i=s),e=e.next}while(e!==i);return fr(e)}function r0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&p0(a,o)){let l=Kf(a,o);a=fr(a,a.next),l=fr(l,l.next),Za(a,t,e,n,s,r,0),Za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function a0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(f0(c))}s.sort(o0);for(let r=0;r<s.length;r++)e=l0(s[r],e);return e}function o0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function l0(i,t){let e=c0(i,t);if(!e)return t;let n=Kf(e,i);return fr(n,n.next),fr(e,e.next)}function c0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ea(i,e))return e;do{if(ea(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$f(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Ja(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&h0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function h0(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function u0(i,t,e,n){let s=i;do s.z===0&&(s.z=Wh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d0(s)}function d0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Wh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function f0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $f(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ra(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&$f(i,t,e,n,s,r,a,o)}function p0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!m0(i,t)&&(Ja(i,t)&&Ja(t,i)&&g0(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||ea(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ea(i,t){return i.x===t.x&&i.y===t.y}function Qf(i,t,e,n){let s=nl(Ke(i,t,e)),r=nl(Ke(i,t,n)),a=nl(Ke(e,n,i)),o=nl(Ke(e,n,t));return!!(s!==r&&a!==o||s===0&&il(i,e,t)||r===0&&il(i,n,t)||a===0&&il(e,i,n)||o===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function nl(i){return i>0?1:i<0?-1:0}function m0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ja(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function g0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kf(i,t){let e=Xh(i.i,i.x,i.y),n=Xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tf(i,t,e,n){let s=Xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var qh=class{static triangulate(t,e,n=2){return e0(t,e,n)}},cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ef(t),nf(n,t);let a=t.length;e.forEach(ef);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,nf(n,e[l]);let o=qh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qa=class i extends Pi{constructor(t=new Fn([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:x0,w,x=!1,A,S,p,T;if(g){w=g.getSpacedPoints(h),x=!0,u=!1;let K=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,K),S=new P,p=new P,T=new P}u||(m=0,f=0,_=0,v=0);let I=o.extractPoints(c),R=I.shape,D=I.holes;!cr.isClockWise(R)&&(R=R.reverse());for(let K=0,lt=D.length;K<lt;K++){let rt=D[K];cr.isClockWise(rt)&&(D[K]=rt.reverse())}function U(K){let rt=10000000000000001e-36,At=K[0];for(let pt=1;pt<=K.length;pt++){let ee=pt%K.length,Ot=K[ee],de=Ot.x-At.x,ye=Ot.y-At.y,we=de*de+ye*ye,N=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(At.x),Math.abs(At.y)),li=rt*N*N;if(we<=li){K.splice(ee,1),pt--;continue}At=Ot}}U(R),D.forEach(U);let F=D.length,V=R;for(let K=0;K<F;K++){let lt=D[K];R=R.concat(lt)}function q(K,lt,rt){return lt||Yt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(lt,rt)}let G=R.length;function Q(K,lt,rt){let At,pt,ee,Ot=K.x-lt.x,de=K.y-lt.y,ye=rt.x-K.x,we=rt.y-K.y,N=Ot*Ot+de*de,li=Ot*we-de*ye;if(Math.abs(li)>Number.EPSILON){let fe=Math.sqrt(N),Fe=Math.sqrt(ye*ye+we*we),at=lt.x-de/fe,ei=lt.y+Ot/fe,Xt=rt.x-we/Fe,Qt=rt.y+ye/Fe,E=((Xt-at)*we-(Qt-ei)*ye)/(Ot*we-de*ye);At=at+Ot*E-K.x,pt=ei+de*E-K.y;let y=At*At+pt*pt;if(y<=2)return new nt(At,pt);ee=Math.sqrt(y/2)}else{let fe=!1;Ot>Number.EPSILON?ye>Number.EPSILON&&(fe=!0):Ot<-Number.EPSILON?ye<-Number.EPSILON&&(fe=!0):Math.sign(de)===Math.sign(we)&&(fe=!0),fe?(At=-de,pt=Ot,ee=Math.sqrt(N)):(At=Ot,pt=de,ee=Math.sqrt(N/2))}return new nt(At/ee,pt/ee)}let W=[];for(let K=0,lt=V.length,rt=lt-1,At=K+1;K<lt;K++,rt++,At++)rt===lt&&(rt=0),At===lt&&(At=0),W[K]=Q(V[K],V[rt],V[At]);let j=[],ht,Mt=W.concat();for(let K=0,lt=F;K<lt;K++){let rt=D[K];ht=[];for(let At=0,pt=rt.length,ee=pt-1,Ot=At+1;At<pt;At++,ee++,Ot++)ee===pt&&(ee=0),Ot===pt&&(Ot=0),ht[At]=Q(rt[At],rt[ee],rt[Ot]);j.push(ht),Mt=Mt.concat(ht)}let te;if(m===0)te=cr.triangulateShape(V,D);else{let K=[],lt=[];for(let rt=0;rt<m;rt++){let At=rt/m,pt=f*Math.cos(At*Math.PI/2),ee=_*Math.sin(At*Math.PI/2)+v;for(let Ot=0,de=V.length;Ot<de;Ot++){let ye=q(V[Ot],W[Ot],ee);Gt(ye.x,ye.y,-pt),At===0&&K.push(ye)}for(let Ot=0,de=F;Ot<de;Ot++){let ye=D[Ot];ht=j[Ot];let we=[];for(let N=0,li=ye.length;N<li;N++){let fe=q(ye[N],ht[N],ee);Gt(fe.x,fe.y,-pt),At===0&&we.push(fe)}At===0&&lt.push(we)}}te=cr.triangulateShape(K,lt)}let Y=te.length,gt=_+v;for(let K=0;K<G;K++){let lt=u?q(R[K],Mt[K],gt):R[K];x?(p.copy(A.normals[0]).multiplyScalar(lt.x),S.copy(A.binormals[0]).multiplyScalar(lt.y),T.copy(w[0]).add(p).add(S),Gt(T.x,T.y,T.z)):Gt(lt.x,lt.y,0)}for(let K=1;K<=h;K++)for(let lt=0;lt<G;lt++){let rt=u?q(R[lt],Mt[lt],gt):R[lt];x?(p.copy(A.normals[K]).multiplyScalar(rt.x),S.copy(A.binormals[K]).multiplyScalar(rt.y),T.copy(w[K]).add(p).add(S),Gt(T.x,T.y,T.z)):Gt(rt.x,rt.y,d/h*K)}for(let K=m-1;K>=0;K--){let lt=K/m,rt=f*Math.cos(lt*Math.PI/2),At=_*Math.sin(lt*Math.PI/2)+v;for(let pt=0,ee=V.length;pt<ee;pt++){let Ot=q(V[pt],W[pt],At);Gt(Ot.x,Ot.y,d+rt)}for(let pt=0,ee=D.length;pt<ee;pt++){let Ot=D[pt];ht=j[pt];for(let de=0,ye=Ot.length;de<ye;de++){let we=q(Ot[de],ht[de],At);x?Gt(we.x,we.y+w[h-1].y,w[h-1].x+rt):Gt(we.x,we.y,d+rt)}}}wt(),Vt();function wt(){let K=s.length/3;if(u){let lt=0,rt=G*lt;for(let At=0;At<Y;At++){let pt=te[At];qe(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+m*2,rt=G*lt;for(let At=0;At<Y;At++){let pt=te[At];qe(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<Y;lt++){let rt=te[lt];qe(rt[2],rt[1],rt[0])}for(let lt=0;lt<Y;lt++){let rt=te[lt];qe(rt[0]+G*h,rt[1]+G*h,rt[2]+G*h)}}n.addGroup(K,s.length/3-K,0)}function Vt(){let K=s.length/3,lt=0;_t(V,lt),lt+=V.length;for(let rt=0,At=D.length;rt<At;rt++){let pt=D[rt];_t(pt,lt),lt+=pt.length}n.addGroup(K,s.length/3-K,1)}function _t(K,lt){let rt=K.length;for(;--rt>=0;){let At=rt,pt=rt-1;pt<0&&(pt=K.length-1);for(let ee=0,Ot=h+m*2;ee<Ot;ee++){let de=G*ee,ye=G*(ee+1),we=lt+At+de,N=lt+pt+de,li=lt+pt+ye,fe=lt+At+ye;Wt(we,N,li,fe)}}}function Gt(K,lt,rt){l.push(K),l.push(lt),l.push(rt)}function qe(K,lt,rt){le(K),le(lt),le(rt);let At=s.length/3,pt=b.generateTopUV(n,s,At-3,At-2,At-1);Se(pt[0]),Se(pt[1]),Se(pt[2])}function Wt(K,lt,rt,At){le(K),le(lt),le(At),le(lt),le(rt),le(At);let pt=s.length/3,ee=b.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Se(ee[0]),Se(ee[1]),Se(ee[3]),Se(ee[1]),Se(ee[2]),Se(ee[3])}function le(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Se(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return v0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pl[s.type]().fromJSON(s)),new i(n,t.options)}},x0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-d),new nt(u,1-_),new nt(v,1-g)]:[new nt(o,1-l),new nt(h,1-d),new nt(f,1-_),new nt(m,1-g)]}};function v0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class i extends Pi{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new P,u=new nt,f=new P,_=new P,v=new P,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let b=0;b<=e;b++){let w=n+b*h*s,x=Math.sin(w),A=Math.cos(w);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*A,a.push(d.x,d.y,d.z),u.x=b/e,u.y=S/(t.length-1),o.push(u.x,u.y);let p=l[3*S+0]*x,T=l[3*S+1],I=l[3*S+0]*A;c.push(p,T,I)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let x=w+b*t.length,A=x,S=x+t.length,p=x+t.length+1,T=x+1;r.push(A,S,T),r.push(p,T,S)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class i extends Pi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],_=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let w=0;w<c;w++){let x=w*d-r;_.push(x,-b,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let w=b+c*g,x=b+c*(g+1),A=b+1+c*(g+1),S=b+1+c*g;f.push(w,x,S),f.push(x,A,S)}this.setIndex(f),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ka=class i extends Pi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],_=[],v=[],m=[];for(let g=0;g<=n;g++){let b=[],w=g/n,x=a+w*o,A=t*Math.cos(x),S=Math.sqrt(t*t-A*A),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let T=0;T<=e;T++){let I=T/e,R=s+I*r;d.x=-S*Math.cos(R),d.y=A,d.z=S*Math.sin(R),_.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(I+p,1-w),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let w=h[g][b+1],x=h[g][b],A=h[g+1][b],S=h[g+1][b+1];(g!==0||a>0)&&f.push(w,x,S),(g!==n-1||l<Math.PI)&&f.push(x,A,S)}this.setIndex(f),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ja=class i extends Pi{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,f=new P,_=new P;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,b,x),l.push(b,w,x)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var to=class i extends Pi{constructor(t=new qa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new nt,h=new P,d=[],u=[],f=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),b(),g()}function m(w){h=t.getPointAt(w/e,h);let x=a.normals[w],A=a.binormals[w];for(let S=0;S<=s;S++){let p=S/s*Math.PI*2,T=Math.sin(p),I=-Math.cos(p);l.x=I*x.x+T*A.x,l.y=I*x.y+T*A.y,l.z=I*x.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let x=1;x<=s;x++){let A=(s+1)*(w-1)+(x-1),S=(s+1)*w+(x-1),p=(s+1)*w+x,T=(s+1)*(w-1)+x;_.push(A,S,T),_.push(S,p,T)}}function b(){for(let w=0;w<=e;w++)for(let x=0;x<=s;x++)c.x=w/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var eo=class extends As{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new se(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Di(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let s in n)t[s]=n[s]}return t}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function y0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var jf={clone:yr,merge:Di},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends As{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dl=class extends Yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Vs=class extends As{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nl=class extends As{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends As{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break i}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-n;break;case Hh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*n-e;break;case Hh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),v=_*_,m=v*_,g=-u*m+2*u*v-u*_,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*_+1,w=(-1-f)*m+(1.5+f)*v+.5*_,x=f*m-f*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+b*a[c+A]+w*a[l+A]+x*a[d+A];return r}},Fl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ol=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bl=class extends Gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),v=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let v=a[c+_],m=a[l+_],g=f*u+_*2,b=d[g],w=d[g+1],x=t*u+_*2,A=h[x],S=h[x+1],p=T0(n,e,b,A,s);r[_]=tp(p,v,w,S,m)}return r}};function tp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function S0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function T0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=tp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=S0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sl(t.settings)&&(n.settings={inTangents:Wr(t.settings.inTangents,Array),outTangents:Wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sl(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sl(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Am(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let v=e[d+_];if(v!==e[u+_]||v!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=vl;var Hs=class extends on{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Pa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="color";var Vl=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="number";var Gl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends on{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Pa;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new Wl,Xl=class{constructor(t){this.manager=t!==void 0?t:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends qi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends no{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bh=new Je,of=new P,lf=new P,ql=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Zi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;of.setFromMatrixPosition(t.matrixWorld),e.position.copy(of),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new P,al=new Oi,ts=new P,ro=class extends qi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,al,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(rl,al,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Os=new P,cf=new nt,hf=new nt,Fi=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pr=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends ql{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qi.DEFAULT_UP),this.updateMatrix(),this.target=new qi,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xr=-90,qr=1,na=class extends qi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fi(Xr,qr,t,e);s.layers=this.layers,this.add(s);let r=new Fi(Xr,qr,t,e);r.layers=this.layers,this.add(r);let a=new Fi(Xr,qr,t,e);a.layers=this.layers,this.add(a);let o=new Fi(Xr,qr,t,e);o.layers=this.layers,this.add(o);let l=new Fi(Xr,qr,t,e);l.layers=this.layers,this.add(l);let c=new Fi(Xr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Yl=class extends Fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wu="\\[\\]\\.:\\/",A0=new RegExp("["+wu+"]","g"),Eu="[^"+wu+"]",w0="[^"+wu.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Eu),R0=/(WCOD+)?/.source.replace("WCOD",w0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),P0=new RegExp("^"+E0+R0+C0+I0+"$"),L0=["material","materials","bones","map"],ol=["__proto__","constructor","prototype"],Zh=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(t){let e=P0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ol.includes(n)||ol.includes(e.objectIndex)||ol.includes(s)||ol.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Zh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var Du=class Du{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Du.prototype.isMatrix2=!0;var Jh=Du;var Ms=D0();function D0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function N0(i){Math.abs(i)>65504&&Zt("DataUtils.toHalfFloat(): Value out of range."),i=ae(i,-65504,65504),Ms.floatView[0]=i;let t=Ms.uint32View[0],e=t>>23&511;return Ms.baseTable[e]+((t&8388607)>>Ms.shiftTable[e])}function U0(i){let t=i>>10;return Ms.uint32View[0]=Ms.mantissaTable[Ms.offsetTable[t]+(i&1023)]+Ms.exponentTable[t],Ms.floatView[0]}var sa=class{static toHalfFloat(t){return N0(t)}static fromHalfFloat(t){return U0(t)}};function Ru(i,t,e,n){let s=k0(n);switch(e){case mu:return i*t;case _u:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Ys:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case ic:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case nc:case rc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case po:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(i){switch(i){case Zi:case uu:return{byteLength:1,components:1};case oa:case du:case ln:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case Bn:case Ql:case _n:return{byteLength:4,components:1};case fu:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function O0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let v=u[f],m=u[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,v=u.length;_<v;_++){let m=u[_];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ANISOTROPY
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,__=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:B0,alphahash_pars_fragment:z0,alphamap_fragment:V0,alphamap_pars_fragment:G0,alphatest_fragment:H0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:J0,beginnormal_vertex:$0,bsdfs:Q0,iridescence_fragment:K0,bumpmap_pars_fragment:j0,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ig,clipping_planes_vertex:ng,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:_g,envmap_pars_fragment:xg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Ig,envmap_vertex:yg,fog_vertex:bg,fog_pars_vertex:Mg,fog_fragment:Sg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:wg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:kg,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Qg,morphcolor_vertex:Kg,morphnormal_vertex:jg,morphtarget_pars_vertex:t1,morphtarget_vertex:e1,normal_fragment_begin:i1,normal_fragment_maps:n1,normal_pars_fragment:s1,normal_pars_vertex:r1,normal_vertex:a1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:u1,opaque_fragment:d1,packing:f1,premultiplied_alpha_fragment:p1,project_vertex:m1,dithering_fragment:g1,dithering_pars_fragment:_1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:b1,shadowmap_vertex:M1,shadowmask_pars_fragment:S1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:w1,skinnormal_vertex:E1,specularmap_fragment:R1,specularmap_pars_fragment:C1,tonemapping_fragment:I1,tonemapping_pars_fragment:P1,transmission_fragment:L1,transmission_pars_fragment:D1,uv_pars_fragment:N1,uv_pars_vertex:U1,uv_vertex:k1,worldpos_vertex:F1,background_vert:O1,background_frag:B1,backgroundCube_vert:z1,backgroundCube_frag:V1,cube_vert:G1,cube_frag:H1,depth_vert:W1,depth_frag:X1,distance_vert:q1,distance_frag:Y1,equirect_vert:Z1,equirect_frag:J1,linedashed_vert:$1,linedashed_frag:Q1,meshbasic_vert:K1,meshbasic_frag:j1,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:i_,meshmatcap_frag:n_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:__},xo=class extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vi,blending:gr});r.uniforms.tEquirect.value=e;let a=new ui(s,r),o=e.minFilter;return e.minFilter===xr&&(e.minFilter=Ti),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new na(1,10,null),this._boxMesh=new ui(new as(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Es||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,t,e){return new xo(i,{minFilter:xr,generateMipmaps:t,type:ln,colorSpace:hr,depthBuffer:e})}function ha(i,t,e){return new Yi({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Vi,blending:gr,depthTest:!1,depthWrite:!1})}function ip(i){return ha(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(i){return ha(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x_=256,sp=256,v_=512,ku=class{constructor(t){this._cubeMapGenerator=new Fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nc(6/r),16),x_),o=Math.min(2*a,sp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oc(a,!1,!1),n.texture.minFilter=Ti);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=y_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Es||t.mapping===qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nc(s),sp),v_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function y_(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},hs={basic:{uniforms:Di([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Di([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Di([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Di([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Di([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new se(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Di([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Di([yt.points,yt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Di([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Di([yt.common,yt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Di([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Di([yt.sprite,yt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Di([yt.common,yt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Di([yt.lights,yt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};hs.physical={uniforms:Di([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Uc={r:0,b:0,g:0},b_=new Je,Tp=new jt;Tp.set(-1,0,0,0,1,0,0,0,1);function M_(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===Es||p===qs||p===oo||p===lo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let T=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new ku(i)),p.renderTarget=_.fromTexture(S,T,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function g(A){let S=!1,p=v(A);p===null?w(a,o):p&&p.isColor&&(w(p,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,S){let p=v(S);p&&p.isCubeTexture?(c===void 0&&(c=new ui(new as(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:yr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b_.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tp),c.material.toneMapped=me.getTransfer(p.colorSpace)!==Ie,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ui(new On(2,2),new Yi({name:"BackgroundMaterial",uniforms:yr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(p.colorSpace)!==Ie,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,S){A.getRGB(Uc,Au(i)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:b,dispose:x}}function S_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,k,U,F,V){let q=!1,G=d(D,F,U,k);r!==G&&(r=G,c(r.object)),q=f(D,F,U,V),q&&_(D,F,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(D,k,U,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,k,U,F){let V=F.wireframe===!0,q=n[k.id];q===void 0&&(q={},n[k.id]=q);let G=D.isInstancedMesh===!0?D.id:0,Q=q[G];Q===void 0&&(Q={},q[G]=Q);let W=Q[U.id];W===void 0&&(W={},Q[U.id]=W);let j=W[V];return j===void 0&&(j=u(l()),W[V]=j),j}function u(D){let k=[],U=[],F=[];for(let V=0;V<e;V++)k[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,k,U,F){let V=r.attributes,q=k.attributes,G=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=V[W],Mt=q[W];if(Mt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),ht===void 0||ht.attribute!==Mt||Mt&&ht.data!==Mt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function _(D,k,U,F){let V={},q=k.attributes,G=0,Q=U.getAttributes();for(let W in Q)if(Q[W].location>=0){let ht=q[W];ht===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));let Mt={};Mt.attribute=ht,ht&&ht.data&&(Mt.data=ht.data),V[W]=Mt,G++}r.attributes=V,r.attributesNum=G,r.index=F}function v(){let D=r.newAttributes;for(let k=0,U=D.length;k<U;k++)D[k]=0}function m(D){g(D,0)}function g(D,k){let U=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;U[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),V[D]!==k&&(i.vertexAttribDivisor(D,k),V[D]=k)}function b(){let D=r.newAttributes,k=r.enabledAttributes;for(let U=0,F=k.length;U<F;U++)k[U]!==D[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function w(D,k,U,F,V,q,G){G===!0?i.vertexAttribIPointer(D,k,U,V,q):i.vertexAttribPointer(D,k,U,F,V,q)}function x(D,k,U,F){v();let V=F.attributes,q=U.getAttributes(),G=k.defaultAttributeValues;for(let Q in q){let W=q[Q];if(W.location>=0){let j=V[Q];if(j===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let ht=j.normalized,Mt=j.itemSize,te=t.get(j);if(te===void 0)continue;let Y=te.buffer,gt=te.type,wt=te.bytesPerElement,Vt=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===Ql;if(j.isInterleavedBufferAttribute){let _t=j.data,Gt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,qe=j.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Wt=0;Wt<W.locationSize;Wt++)g(W.location+Wt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)m(W.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Wt=0;Wt<W.locationSize;Wt++)w(W.location+Wt,Mt/W.locationSize,gt,ht,Gt*wt,(qe+Mt/W.locationSize*Wt)*wt,Vt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t,j.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<W.locationSize;_t++)w(W.location+_t,Mt/W.locationSize,gt,ht,Mt*wt,Mt/W.locationSize*_t*wt,Vt)}}else if(G!==void 0){let ht=G[Q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(W.location,ht);break;case 3:i.vertexAttrib3fv(W.location,ht);break;case 4:i.vertexAttrib4fv(W.location,ht);break;default:i.vertexAttrib1fv(W.location,ht)}}}}b()}function A(){I();for(let D in n){let k=n[D];for(let U in k){let F=k[U];for(let V in F){let q=F[V];for(let G in q)h(q[G].object),delete q[G];delete F[V]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let k=n[D.id];for(let U in k){let F=k[U];for(let V in F){let q=F[V];for(let G in q)h(q[G].object),delete q[G];delete F[V]}}delete n[D.id]}function p(D){for(let k in n){let U=n[k];for(let F in U){let V=U[F];if(V[D.id]===void 0)continue;let q=V[D.id];for(let G in q)h(q[G].object),delete q[G];delete V[D.id]}}}function T(D){for(let k in n){let U=n[k],F=D.isInstancedMesh===!0?D.id:0,V=U[F];if(V!==void 0){for(let q in V){let G=V[q];for(let Q in G)h(G[Q].object),delete G[Q];delete V[q]}delete U[F],Object.keys(U).length===0&&delete n[k]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function T_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==zn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let T=p===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Zi&&p!==_n&&!T&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:x,maxSamples:A,samples:S}}function w_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,w=b*4,x=g.clippingState||null;l.value=x,x=h(_,u,w,f);for(let A=0;A!==w;++A)x[A]=e[A];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,_!==!0||m===null){let g=f+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,x=f;w!==v;++w,x+=4)a.copy(d[w]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var rp=256,E_=3,R_=20,Ap=256,wp=16,C_=3,I_=new P,P_=new se,Bc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=I_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(P_));let m=new na(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rp,Nc(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===qs?this._setSize(t.image.length===0?rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),n=Math.log2(t)-E_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=D_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ap*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function L_(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ap}u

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
	`)}function D_(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function N_(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R_}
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
	`)}function U_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===oo||f===lo)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let v=new xo(_.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===oo||f===lo,v=f===Es||f===qs;if(_||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Bc(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return _&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Bc(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===oo?u.mapping=Es:f===lo&&(u.mapping=qs),u}function l(u){let f=0,_=6;for(let v=0;v<_;v++)u[v]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function k_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(_){let v=_.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(_){let v=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,w=m.count>=65535?Oa:Fa,x=new w(Math.ceil(b/3)*6,1),A=x.array;if(v!==null){let p=v.array;g=v.version;for(let T=0,I=0;T<b;T+=3){let R=p[T+0],D=p[T+1],k=p[T+2];A[I++]=R,A[I++]=D,A[I++]=D,A[I++]=k,A[I++]=k,A[I++]=R}}else{g=m.version;for(let p=0,T=0;p<b;p+=3){let I=p+0,R=p+1,D=p+2;A[T++]=I,A[T++]=R,A[T++]=R,A[T++]=D,A[T++]=D,A[T++]=I}}x.version=g;let S=r.get(_);S&&t.remove(S),r.set(_,x)}function u(_){let v=r.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function O_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let x=o.attributes.position.count*w,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*A*4*d),p=new Na(S,x,A,d);p.type=_n,p.needsUpdate=!0;let T=w*4;for(let R=0;R<d;R++){let D=m[R],k=g[R],U=b[R],F=x*A*4*R;for(let V=0;V<D.count;V++){let q=V*T;f===!0&&(s.fromBufferAttribute(D,V),S[F+q+0]=s.x,S[F+q+1]=s.y,S[F+q+2]=s.z,S[F+q+3]=0),_===!0&&(s.fromBufferAttribute(k,V),S[F+q+4]=s.x,S[F+q+5]=s.y,S[F+q+6]=s.z,S[F+q+7]=0),v===!0&&(s.fromBufferAttribute(U,V),S[F+q+8]=s.x,S[F+q+9]=s.y,S[F+q+10]=s.z,S[F+q+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new nt(x,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function V_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var G_={[iu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[su]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[lu]:"NEUTRAL_TONE_MAPPING",[au]:"CUSTOM_TONE_MAPPING"};function H_(i,t,e,n,s,r){let a=new zi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pi;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ui(h,d),f=new pr(-1,1,1,-1,0,1),_=null,v=null,m=!1,g,b=null,w=[],x=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(S,p)}},this.setEffects=function(S){w=S,x=w.length>0&&w[0].isRenderPass===!0;let p=a.width,T=a.height;w.length>0&&o===null&&(o=new zi(p,T,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new zi(p,T,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ws(p,T),r===!0&&(c.format=ls,c.type=vr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let D=w[R];D.setSize&&D.setSize(p,T),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,p){if(m||S.toneMapping===os&&w.length===0)return!1;if(b=p,p!==null){let T=p.width,I=p.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return x===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=os,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=g,m=!0;let p=performance.now(),T=(p-A)/1e3;A=p;let I=a,R=o;for(let D=0;D<w.length;D++){let k=w[D];k.enabled!==!1&&(k.render(S,R,I,T),k.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(_!==S.outputColorSpace||v!==S.toneMapping){_=S.outputColorSpace,v=S.toneMapping,d.defines={},me.getTransfer(_)===Ie&&(d.defines.SRGB_TRANSFER="");let D=G_[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(b),S.render(u,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ep=new Bi,Rp=new ws(1,1),Cp=new Va(1),Ip=new Na,Pp=new Sl,Lp=new Ba,ap=[],op=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vc(i,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2fv(this.addr,t),pi(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;i.uniform3fv(this.addr,t),pi(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4fv(this.addr,t),pi(e,t)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pi(e,t)}else{if(fi(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),pi(e,n)}}function J_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pi(e,t)}else{if(fi(e,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),pi(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pi(e,t)}else{if(fi(e,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),pi(e,n)}}function Q_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2iv(this.addr,t),pi(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3iv(this.addr,t),pi(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4iv(this.addr,t),pi(e,t)}}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;i.uniform2uiv(this.addr,t),pi(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;i.uniform3uiv(this.addr,t),pi(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;i.uniform4uiv(this.addr,t),pi(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=yu,i.needsUpdate=!0),i}function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(Rp):r=Ep,e.setTexture2D(t||r,s)}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pp,s)}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(Cp):r=Lp,e.setTextureCube(t||r,s)}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ip,s)}function cx(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return $_;case 5124:case 35670:return Q_;case 35667:case 35671:return K_;case 35668:case 35672:return j_;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return ix;case 36295:return nx;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}function hx(i,t){i.uniform1fv(this.addr,t)}function ux(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function dx(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function fx(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function px(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mx(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gx(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function xx(i,t){i.uniform2iv(this.addr,t)}function vx(i,t){i.uniform3iv(this.addr,t)}function yx(i,t){i.uniform4iv(this.addr,t)}function bx(i,t){i.uniform1uiv(this.addr,t)}function Mx(i,t){i.uniform2uiv(this.addr,t)}function Sx(i,t){i.uniform3uiv(this.addr,t)}function Tx(i,t){i.uniform4uiv(this.addr,t)}function Ax(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gc(Rp):a=Ep;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function wx(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pp,r[a])}function Ex(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gc(Cp):a=Lp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Rx(i,t,e){let n=this.cache,s=t.length,r=Vc(e,s);fi(n,r)||(i.uniform1iv(this.addr,r),pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ip,r[a])}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return _x;case 35667:case 35671:return xx;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return bx;case 36294:return Mx;case 36295:return Sx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Rx}}var Fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cx(e.type)}},Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cx(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function Ix(i,t,e){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),a=Nu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){up(e,c===void 0?new Fu(o,i,t):new Ou(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Bu(o),up(e,d)),e=d}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ix(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Px=37297,Lx=0;function Dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fp=new jt;function Nx(i){me._getMatrix(fp,me.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case La:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dx(i.getShaderSource(t),o)}else return r}function Ux(i,t){let e=Nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kx={[iu]:"Linear",[nu]:"Reinhard",[su]:"Cineon",[ru]:"ACESFilmic",[ou]:"AgX",[lu]:"Neutral",[au]:"Custom"};function Fx(i,t){let e=kx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new P;function Ox(){me.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function zx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _o(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(Gx,Hx)}function Hx(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(Wx,Xx)}function Xx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qx={[mr]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function Yx(i){return qx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[qs]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $x={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function Qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$x[i.combine]||"ENVMAP_BLENDING_NONE"}function Kx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jx(e),d=Qx(e),u=Bx(e),f=zx(r),_=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(v=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?oe.tonemapping_pars_fragment:"",e.toneMapping!==os?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),Ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),a=zu(a),a=mp(a,e),a=gp(a,e),o=zu(o),o=mp(o,e),o=gp(o,e),a=_p(a),o=_p(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+a,w=g+m+o,x=dp(s,s.VERTEX_SHADER,b),A=dp(s,s.FRAGMENT_SHADER,w);s.attachShader(_,x),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",F=D.trim(),V=k.trim(),q=U.trim(),G=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,A);else{let W=pp(s,x,"vertex"),j=pp(s,A,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+W+`
`+j)}else F!==""?Zt("WebGLProgram: Program Info Log:",F):(V===""||q==="")&&(Q=!1);Q&&(R.diagnostics={runnable:G,programLog:F,vertexShader:{log:V,prefix:v},fragmentShader:{log:q,prefix:m}})}s.deleteShader(x),s.deleteShader(A),p=new ca(s,_),T=Vx(s,_)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,Px)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=A,this}var jx=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}};function tv(i){return i===Ys||i===po||i===mo}function ev(i,t,e,n,s,r){let a=new Ua,o=new Vu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,T,I,R,D,k){let U=R.fog,F=D.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||V,q),Q=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Zt("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ht=j!==void 0?j.length:0,Mt=0;F.morphAttributes.position!==void 0&&(Mt=1),F.morphAttributes.normal!==void 0&&(Mt=2),F.morphAttributes.color!==void 0&&(Mt=3);let te,Y,gt,wt;if(Q){let vt=hs[Q];te=vt.vertexShader,Y=vt.fragmentShader}else{te=p.vertexShader,Y=p.fragmentShader;let vt=o.getVertexShaderStage(p),re=o.getFragmentShaderStage(p);o.update(p,vt,re),gt=vt.id,wt=re.id}let Vt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Gt=D.isInstancedMesh===!0,qe=D.isBatchedMesh===!0,Wt=!!p.map,le=!!p.matcap,Se=!!G,K=Se&&G.isPMREMTexture===!0,lt=!!p.aoMap,rt=!!p.lightMap,At=!!p.bumpMap&&p.wireframe===!1,pt=!!p.normalMap,ee=!!p.displacementMap,Ot=!!p.emissiveMap,de=!!p.metalnessMap,ye=!!p.roughnessMap,we=p.anisotropy>0,N=p.clearcoat>0,li=p.diffuseRoughness>0,fe=p.dispersion>0,Fe=p.retroreflectivity>0,at=p.iridescence>0,ei=p.sheen>0,Xt=p.transmission>0,Qt=we&&!!p.anisotropyMap,E=N&&!!p.clearcoatMap,y=N&&!!p.clearcoatNormalMap,O=N&&!!p.clearcoatRoughnessMap,tt=li&&!!p.diffuseRoughnessMap,$=at&&!!p.iridescenceMap,ot=at&&!!p.iridescenceThicknessMap,ut=ei&&!!p.sheenColorMap,Z=ei&&!!p.sheenRoughnessMap,J=!!p.specularMap,ct=!!p.specularColorMap,It=!!p.specularIntensityMap,C=Xt&&!!p.transmissionMap,X=Xt&&!!p.thicknessMap,et=!!p.gradientMap,st=!!p.alphaMap,mt=p.alphaTest>0,xt=!!p.alphaHash,Jt=!!p.extensions,it=os;p.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(it=i.toneMapping);let ne=K?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ft={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:te,fragmentShader:Y,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:qe,batchingColor:qe&&D._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&D.instanceColor!==null,instancingMorph:Gt&&D.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Wt,matcap:le,envMap:Se,envMapMode:Se&&G.mapping,envMapPMREM:K,envMapMaxLod:K?ne.length-1:null,envMapSize:K?ne[0].width:null,aoMap:lt,lightMap:rt,bumpMap:At,normalMap:pt,displacementMap:ee,emissiveMap:Ot,normalMapObjectSpace:pt&&p.normalMapType===kf,normalMapTangentSpace:pt&&p.normalMapType===Dc,packedNormalMap:pt&&p.normalMapType===Dc&&tv(p.normalMap.format),metalnessMap:de,roughnessMap:ye,anisotropy:we,anisotropyMap:Qt,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:li,diffuseRoughnessMap:tt,dispersion:fe,retroreflection:Fe,iridescence:at,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:ei,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ct,specularIntensityMap:It,transmission:Xt,transmissionMap:C,thicknessMap:X,gradientMap:et,opaque:p.transparent===!1&&p.blending===aa&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:xt,combine:p.combine,mapUv:Wt&&f(p.map.channel),aoMapUv:lt&&f(p.aoMap.channel),lightMapUv:rt&&f(p.lightMap.channel),bumpMapUv:At&&f(p.bumpMap.channel),normalMapUv:pt&&f(p.normalMap.channel),displacementMapUv:ee&&f(p.displacementMap.channel),emissiveMapUv:Ot&&f(p.emissiveMap.channel),metalnessMapUv:de&&f(p.metalnessMap.channel),roughnessMapUv:ye&&f(p.roughnessMap.channel),anisotropyMapUv:Qt&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:ct&&f(p.specularColorMap.channel),specularIntensityMapUv:It&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:X&&f(p.thicknessMap.channel),alphaMapUv:st&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||we),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Wt||st),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Wt&&p.map.isVideoTexture===!0&&me.getTransfer(p.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ot&&p.emissiveMap.isVideoTexture===!0&&me.getTransfer(p.emissiveMap.colorSpace)===Ie,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Li,flipSided:p.side===Vi,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Jt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&p.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function v(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)T.push(I),T.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(m(T,p),g(T,p)),T.push(p.customProgramCacheKey),T.join()}function m(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function g(p,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function b(p){let T=u[p.type],I;if(T){let R=hs[T];I=jf.clone(R.uniforms)}else I=p.uniforms;return I}function w(p,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new Kx(i,T,p,s),c.push(I),h.set(T,I)),I}function x(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:b,acquireProgram:w,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:S}}function iv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,v,m,g){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=_,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,f,_,v,m,g,b){b.reversedDepth===!0&&(m=-m);let w=o(u,f,_,v,m,g);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):e.push(w)}function c(u,f,_,v,m,g){let b=o(u,f,_,v,m,g);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||nv),n.length>1&&n.sort(f||vp),s.length>1&&s.sort(f||vp)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yp,i.set(n,[a])):s>=r.length?(a=new yp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new se};break;case"SpotLight":e={position:new P,direction:new P,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ov=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){let t=new rv,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Je,a=new Je;function o(c){let h=0,d=0,u=0,f=0,_=0,v=0,m=0,g=0,b=0,w=0,x=0,A=0,S=0,p=0,T=0,I=0;c.sort(lv);for(let D=0,k=c.length;D<k;D++){let U=c[D],F=U.color,V=U.intensity,q=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ys?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=F.r*V,d+=F.g*V,u+=F.b*V;else if(U.isSunLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,j=e.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=G;let ht=W.getViewportCount();for(let Mt=0;Mt<ht;Mt++)n.sunShadowMatrix[v+Mt]=W.getMatrix(Mt),n.sunShadowCascade[v+Mt]=W._cascadeData[Mt];v+=ht,_++}n.sun[f]=Q,f++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,j=e.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=U.shadow.matrix,A++}n.directional[m]=Q,m++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(F).multiplyScalar(V),Q.distance=q,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[b]=Q;let W=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,W.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[b]=W.matrix,U.castShadow){let j=e.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=G,p++}b++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(F).multiplyScalar(V),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[w]=Q,w++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let W=U.shadow,j=e.get(U);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(V),Q.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[x]=Q,x++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==w||R.hemiLength!==x||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=w,n.point.length=g,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=b,R.rectAreaLength=w,R.hemiLength=x,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=T,n.version=ov++)}function l(c,h){let d=0,u=0,f=0,_=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let x=c[b];if(x.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(g),d++}else if(x.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(x.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(x.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function bp(i){let t=new cv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bp(i),t.set(s,[o])):r>=a.length?(o=new bp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,fv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],pv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Mp=new Je,go=new P,Uu=new P;function mv(i,t,e){let n=new Bs,s=new nt,r=new nt,a=new We,o=new Nl,l=new Ul,c={},h=e.maxTextureSize,d={[Xs]:Vi,[Vi]:Xs,[Li]:Li},u=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new Pi;_.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ui(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let g=this.type;this.render=function(S,p,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ff&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=g!==this.type;U&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){let q=S[F],G=q.shadow;if(G===void 0){Zt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ra){if(q.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new zi(s.x,s.y,{format:Ys,type:ln,minFilter:Ti,magFilter:Ti,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new ws(s.x,s.y,_n),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=ss,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=He,G.map.depthTexture.magFilter=He}else q.isPointLight?(G.map=new xo(s.x),G.map.depthTexture=new Va(s.x,Bn)):(G.map=new zi(s.x,s.y),G.map.depthTexture=new ws(s.x,s.y,Bn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=ss,this.type===mr?(G.map.depthTexture.compareFunction=W?vu:xu,G.map.depthTexture.minFilter=Ti,G.map.depthTexture.magFilter=Ti):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=He,G.map.depthTexture.magFilter=He);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,T);let ht=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let Mt=0;Mt<j;Mt++){let te=G.getCamera(Mt);if(q.isPointLight){let Y=G.camera,gt=G.matrix,wt=q.distance||Y.far;wt!==Y.far&&(Y.far=wt,Y.updateProjectionMatrix()),go.setFromMatrixPosition(q.matrixWorld),Y.position.copy(go),Uu.copy(Y.position),Uu.add(fv[Mt]),Y.up.copy(pv[Mt]),Y.lookAt(Uu),Y.updateMatrixWorld(),gt.makeTranslation(-go.x,-go.y,-go.z),Mp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Mp,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(Mt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),k.viewport(a)}n=G.getFrustum(Mt),x(p,T,te,q,ht,this.type)}G.isPointLightShadow!==!0&&this.type===ra&&b(G,T),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,D)};function b(S,p){let T=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new zi(s.x,s.y,{format:Ys,type:ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,T,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,T,f,v,null)}function w(S,p,T,I){let R=null,D=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=R.uuid,U=p.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let V=F[U];V===void 0&&(V=R.clone(),F[U]=V,p.addEventListener("dispose",A)),R=V}if(R.visible=p.visible,R.wireframe=p.wireframe,I===ra?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=T}return R}function x(S,p,T,I,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===ra)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let F=t.update(S),V=S.material;if(Array.isArray(V)){let q=F.groups;for(let G=0,Q=q.length;G<Q;G++){let W=q[G],j=V[W.materialIndex];if(j&&j.visible){let ht=w(S,j,I,D);S.onBeforeShadow(i,S,p,T,F,ht,W),i.renderBufferDirect(T,null,F,ht,S,W),S.onAfterShadow(i,S,p,T,F,ht,W)}}}else if(V.visible){let q=w(S,V,I,D);S.onBeforeShadow(i,S,p,T,F,q,null),i.renderBufferDirect(T,null,F,q,S,null),S.onAfterShadow(i,S,p,T,F,q,null)}}let U=S.children;for(let F=0,V=U.length;F<V;F++)x(U[F],p,T,I,R,D)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function gv(i,t){function e(){let C=!1,X=new We,et=null,st=new We(0,0,0,0);return{setMask:function(mt){et!==mt&&!C&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){C=mt},setClear:function(mt,xt,Jt,it,ne){ne===!0&&(mt*=it,xt*=it,Jt*=it),X.set(mt,xt,Jt,it),st.equals(X)===!1&&(i.clearColor(mt,xt,Jt,it),st.copy(X))},reset:function(){C=!1,et=null,st.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,et=null,st=null,mt=null;return{setReversed:function(xt){if(X!==xt){let Jt=t.get("EXT_clip_control");xt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),X=xt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(xt){xt?_t(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(xt){et!==xt&&!C&&(i.depthMask(xt),et=xt)},setFunc:function(xt){if(X&&(xt=Yf[xt]),st!==xt){switch(xt){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){C=xt},setClear:function(xt){mt!==xt&&(mt=xt,X&&(xt=1-xt),i.clearDepth(xt))},reset:function(){C=!1,et=null,st=null,mt=null,X=!1}}}function s(){let C=!1,X=null,et=null,st=null,mt=null,xt=null,Jt=null,it=null,ne=null;return{setTest:function(Ft){C||(Ft?_t(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Ft){X!==Ft&&!C&&(i.stencilMask(Ft),X=Ft)},setFunc:function(Ft,vt,re){(et!==Ft||st!==vt||mt!==re)&&(i.stencilFunc(Ft,vt,re),et=Ft,st=vt,mt=re)},setOp:function(Ft,vt,re){(xt!==Ft||Jt!==vt||it!==re)&&(i.stencilOp(Ft,vt,re),xt=Ft,Jt=vt,it=re)},setLocked:function(Ft){C=Ft},setClear:function(Ft){ne!==Ft&&(i.clearStencil(Ft),ne=Ft)},reset:function(){C=!1,X=null,et=null,st=null,mt=null,xt=null,Jt=null,it=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],v=null,m=!1,g=null,b=null,w=null,x=null,A=null,S=null,p=null,T=new se(0,0,0),I=0,R=!1,D=null,k=null,U=null,F=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Q>=2);let j=null,ht={},Mt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),Y=new We().fromArray(Mt),gt=new We().fromArray(te);function wt(C,X,et,st){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(C,xt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<et;Jt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(X+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let Vt={};Vt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Zr),pt(!1),ee($h),_t(i.CULL_FACE),rt(gr);function _t(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Gt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function qe(C,X){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[C]===X?!1:(i.bindFramebuffer(C,X),u[C]=X,!0)}function Wt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function le(C,X){let et=_,st=!1;if(C){et=f.get(X),et===void 0&&(et=[],f.set(X,et));let mt=C.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Jt=mt.length;xt<Jt;xt++)et[xt]=i.COLOR_ATTACHMENT0+xt;et.length=mt.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function Se(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let K={[_r]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};K[_f]=i.MIN,K[xf]=i.MAX;let lt={[vf]:i.ZERO,[yf]:i.ONE,[bf]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[eu]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(C,X,et,st,mt,xt,Jt,it,ne,Ft){if(C===gr){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),C!==pf){if(C!==g||Ft!==R){if((b!==_r||A!==_r)&&(i.blendEquation(i.FUNC_ADD),b=_r,A=_r),Ft)switch(C){case aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qh:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",C);break}else switch(C){case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",C);break}w=null,x=null,S=null,p=null,T.set(0,0,0),I=0,g=C,R=Ft}return}mt=mt||X,xt=xt||et,Jt=Jt||st,(X!==b||mt!==A)&&(i.blendEquationSeparate(K[X],K[mt]),b=X,A=mt),(et!==w||st!==x||xt!==S||Jt!==p)&&(i.blendFuncSeparate(lt[et],lt[st],lt[xt],lt[Jt]),w=et,x=st,S=xt,p=Jt),(it.equals(T)===!1||ne!==I)&&(i.blendColor(it.r,it.g,it.b,ne),T.copy(it),I=ne),g=C,R=!1}function At(C,X){C.side===Li?Gt(i.CULL_FACE):_t(i.CULL_FACE);let et=C.side===Vi;X&&(et=!et),pt(et),C.blending===aa&&C.transparent===!1?rt(gr):rt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),de(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function ee(C){C!==uf?(_t(i.CULL_FACE),C!==k&&(C===$h?i.cullFace(i.BACK):C===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),k=C}function Ot(C){C!==U&&(G&&i.lineWidth(C),U=C)}function de(C,X,et){C?(_t(i.POLYGON_OFFSET_FILL),(F!==X||V!==et)&&(F=X,V=et,a.getReversed()&&(X=-X,et=-et),i.polygonOffset(X,et))):Gt(i.POLYGON_OFFSET_FILL)}function ye(C){C?_t(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function we(C){C===void 0&&(C=i.TEXTURE0+q-1),j!==C&&(i.activeTexture(C),j=C)}function N(C,X,et){et===void 0&&(j===null?et=i.TEXTURE0+q-1:et=j);let st=ht[et];st===void 0&&(st={type:void 0,texture:void 0},ht[et]=st),(st.type!==C||st.texture!==X)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(C,X||Vt[C]),st.type=C,st.texture=X)}function li(){let C=ht[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function at(){try{i.texSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function ei(){try{i.texSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function $(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ot(C,X){d[C]!==X&&(i.pixelStorei(C,X),d[C]=X)}function ut(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function Z(C){gt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function J(C,X){let et=c.get(X);et===void 0&&(et=new WeakMap,c.set(X,et));let st=et.get(C);st===void 0&&(st=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,st,st),et.set(C,st))}function ct(C,X,et){let mt=c.get(X).get(C);l[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),l[mt]=et)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ht={},u={},l={},f=new WeakMap,_=[],v=null,m=!1,g=null,b=null,w=null,x=null,A=null,S=null,p=null,T=new se(0,0,0),I=0,R=!1,D=null,k=null,U=null,F=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Gt,bindFramebuffer:qe,getBoundFramebuffer:Wt,drawBuffers:le,useProgram:Se,setBlending:rt,setMaterial:At,setFlipSided:pt,setCullFace:ee,setLineWidth:Ot,setPolygonOffset:de,setScissorTest:ye,activeTexture:we,bindTexture:N,unbindTexture:li,compressedTexImage2D:fe,compressedTexImage3D:Fe,texImage2D:O,texImage3D:tt,pixelStorei:ot,getParameter:$,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:E,texStorage3D:y,texSubImage2D:at,texSubImage3D:ei,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Qt,scissor:ut,viewport:Z,reset:It}}function _v(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,v=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return m?new OffscreenCanvas(E,y):Da("canvas")}function b(E,y,O){let tt=1,$=Qt(E);if(($.width>O||$.height>O)&&(tt=O/Math.max($.width,$.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(tt*$.width),ut=Math.floor(tt*$.height);u===void 0&&(u=g(ot,ut));let Z=y?g(ot,ut):u;return Z.width=ot,Z.height=ut,Z.getContext("2d").drawImage(E,0,0,ot,ut),Zt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ot+"x"+ut+")."),Z}else return"data"in E&&Zt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function w(E){return E.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function x(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,y,O,tt,$,ot=!1){if(E!==null){if(i[E]!==void 0)return i[E];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===i.RED&&(O===i.FLOAT&&(Z=i.R32F),O===i.HALF_FLOAT&&(Z=i.R16F),O===i.UNSIGNED_BYTE&&(Z=i.R8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),O===i.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.R8UI),O===i.UNSIGNED_SHORT&&(Z=i.R16UI),O===i.UNSIGNED_INT&&(Z=i.R32UI),O===i.BYTE&&(Z=i.R8I),O===i.SHORT&&(Z=i.R16I),O===i.INT&&(Z=i.R32I)),y===i.RG&&(O===i.FLOAT&&(Z=i.RG32F),O===i.HALF_FLOAT&&(Z=i.RG16F),O===i.UNSIGNED_BYTE&&(Z=i.RG8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),O===i.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RG8UI),O===i.UNSIGNED_SHORT&&(Z=i.RG16UI),O===i.UNSIGNED_INT&&(Z=i.RG32UI),O===i.BYTE&&(Z=i.RG8I),O===i.SHORT&&(Z=i.RG16I),O===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),O===i.UNSIGNED_INT&&(Z=i.RGB32UI),O===i.BYTE&&(Z=i.RGB8I),O===i.SHORT&&(Z=i.RGB16I),O===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),O===i.UNSIGNED_INT&&(Z=i.RGBA32UI),O===i.BYTE&&(Z=i.RGBA8I),O===i.SHORT&&(Z=i.RGBA16I),O===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),O===i.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),y===i.RGBA){let J=ot?La:me.getTransfer($);O===i.FLOAT&&(Z=i.RGBA32F),O===i.HALF_FLOAT&&(Z=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Z=J===Ie?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),O===i.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function p(E,y){let O;return E?y===null||y===Bn||y===vr?O=i.DEPTH24_STENCIL8:y===_n?O=i.DEPTH32F_STENCIL8:y===oa&&(O=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===vr?O=i.DEPTH_COMPONENT24:y===_n?O=i.DEPTH_COMPONENT32F:y===oa&&(O=i.DEPTH_COMPONENT16),O}function T(E,y){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==He&&E.minFilter!==Ti?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function I(E){let y=new WeakRef(E);n.get(E).__ref=y,_.add(y),v.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(_.delete(y),v.unregister(y))}function D(E){U(E.target)}function k(E){F(E.target)}function U(E){E.removeEventListener("dispose",D),R(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function F(E){E.removeEventListener("dispose",k),R(E),Q(E)}function V(){for(let E of _){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):U(y))}_.clear(),d.clear()}function q(E){let y=n.get(E);if(y.__webglInit===void 0)return;let O=E.source,tt=f.get(O);if(tt){let $=tt[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(E),Object.keys(tt).length===0&&f.delete(O)}n.remove(E)}function G(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let O=E.source,tt=f.get(O);delete tt[y.__cacheKey],a.memory.textures--}function Q(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&U(O),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let ot=0;ot<y.__webglFramebuffer[$].length;ot++)i.deleteFramebuffer(y.__webglFramebuffer[$][ot]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=E.textures;for(let $=0,ot=tt.length;$<ot;$++){let ut=n.get(tt[$]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(tt[$])}n.remove(E)}let W=0;function j(){W=0}function ht(){return W}function Mt(E){W=E}function te(){let E=W;return E>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Y(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function gt(E,y){let O=n.get(E);if(E.isVideoTexture&&ei(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let tt=E.image;if(tt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(O,E,y);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function wt(E,y){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){rt(O,E,y);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Vt(E,y){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){rt(O,E,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function _t(E,y){let O=n.get(E);if(E.version>0&&O.__version!==E.version){At(O,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let Gt={[_l]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},qe={[He]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[hu]:i.NEAREST_MIPMAP_LINEAR,[Ti]:i.LINEAR,[Nf]:i.LINEAR_MIPMAP_NEAREST,[xr]:i.LINEAR_MIPMAP_LINEAR},Wt={[Of]:i.NEVER,[yu]:i.ALWAYS,[Bf]:i.LESS,[xu]:i.LEQUAL,[zf]:i.EQUAL,[vu]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function le(E,y){let O=y.magFilter,tt=y.minFilter;if(y.type===_n&&y.format!==ss&&y.format!==ls&&t.has("OES_texture_float_linear")===!1&&((O!==He||tt!==He&&tt!==$l)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=He,tt=tt!==He&&tt!==Ti&&y.mipmaps.length>0?$l:He),i.texParameteri(E,i.TEXTURE_WRAP_S,Gt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Gt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Gt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,qe[O]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,qe[tt]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===He||y.minFilter!==hu&&y.minFilter!==xr||y.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Se(E,y){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",D),I(y));let tt=y.source,$=f.get(tt);$===void 0&&($={},f.set(tt,$));let ot=Y(y);if(ot!==E.__cacheKey){$[ot]===void 0&&($[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[ot].usedTimes++;let ut=$[E.__cacheKey];ut!==void 0&&($[E.__cacheKey].usedTimes--,ut.usedTimes===0&&G(y)),E.__cacheKey=ot,E.__webglTexture=$[ot].texture}return O}function K(E,y,O){return Math.floor(Math.floor(E/O)/y)}function lt(E,y,O,tt){let ot=E.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,tt,y.data);else{ot.sort((It,C)=>It.start-C.start);let ut=0;for(let It=1;It<ot.length;It++){let C=ot[ut],X=ot[It],et=C.start+C.count,st=K(X.start,y.width,4),mt=K(C.start,y.width,4);X.start<=et+1&&st===mt&&K(X.start+X.count-1,y.width,4)===st?C.count=Math.max(C.count,X.start+X.count-C.start):(++ut,ot[ut]=X)}ot.length=ut+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let It=0,C=ot.length;It<C;It++){let X=ot[It],et=Math.floor(X.start/4),st=Math.ceil(X.count/4),mt=et%y.width,xt=Math.floor(et/y.width),Jt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Jt,it,O,tt,y.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function rt(E,y,O){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);let $=Se(E,y),ot=y.source;e.bindTexture(tt,E.__webglTexture,i.TEXTURE0+O);let ut=n.get(ot);if(ot.version!==ut.__version||$===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let it=me.getPrimaries(me.workingColorSpace),ne=y.colorSpace===Rs?null:me.getPrimaries(y.colorSpace),Ft=y.colorSpace===Rs||it===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let J=b(y.image,!1,s.maxTextureSize);J=Xt(y,J);let ct=r.convert(y.format,y.colorSpace),It=r.convert(y.type),C=S(y.internalFormat,ct,It,y.normalized,y.colorSpace,y.isVideoTexture);le(tt,y);let X,et=y.mipmaps,st=y.isVideoTexture!==!0,mt=ut.__version===void 0||$===!0,xt=ot.dataReady,Jt=T(y,J);if(y.isDepthTexture)C=p(y.format===ls,y.type),mt&&(st?e.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ct,It,null));else if(y.isDataTexture)if(et.length>0){st&&mt&&e.texStorage2D(i.TEXTURE_2D,Jt,C,et[0].width,et[0].height);for(let it=0,ne=et.length;it<ne;it++)X=et[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,ct,It,X.data):e.texImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,ct,It,X.data);y.generateMipmaps=!1}else st?(mt&&e.texStorage2D(i.TEXTURE_2D,Jt,C,J.width,J.height),xt&&lt(y,J,ct,It)):e.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ct,It,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){st&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,C,et[0].width,et[0].height,J.depth);for(let it=0,ne=et.length;it<ne;it++)if(X=et[it],y.format!==zn)if(ct!==null)if(st){if(xt)if(y.layerUpdates.size>0){let Ft=Ru(X.width,X.height,y.format,y.type);for(let vt of y.layerUpdates){let re=X.data.subarray(vt*Ft/X.data.BYTES_PER_ELEMENT,(vt+1)*Ft/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,X.width,X.height,1,ct,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,J.depth,ct,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,X.width,X.height,J.depth,0,X.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,J.depth,ct,It,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,X.width,X.height,J.depth,0,ct,It,X.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(i.TEXTURE_2D,Jt,C,et[0].width,et[0].height);for(let it=0,ne=et.length;it<ne;it++)X=et[it],y.format!==zn?ct!==null?st?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,ct,X.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,X.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,ct,It,X.data):e.texImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,ct,It,X.data)}else if(y.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,C,J.width,J.height,J.depth),xt)if(y.layerUpdates.size>0){let it=Ru(J.width,J.height,y.format,y.type);for(let ne of y.layerUpdates){let Ft=J.data.subarray(ne*it/J.data.BYTES_PER_ELEMENT,(ne+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,J.width,J.height,1,ct,It,Ft)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,It,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ct,It,J.data);else if(y.isData3DTexture)st?(mt&&e.texStorage3D(i.TEXTURE_3D,Jt,C,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,It,J.data)):e.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ct,It,J.data);else if(y.isFramebufferTexture){if(mt)if(st)e.texStorage2D(i.TEXTURE_2D,Jt,C,J.width,J.height);else{let it=J.width,ne=J.height;for(let Ft=0;Ft<Jt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,C,it,ne,0,ct,It,null),it>>=1,ne>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(y),it.onpaint=re=>{let ci=re.changedElements;for(let Cn of d)ci.includes(Cn.image)&&(Cn.needsUpdate=!0)},it.requestPaint();return}let ne;try{ne=it.getElementImageDefaultSize(J)}catch(re){if(re.name!=="InvalidStateError")throw re;it.requestPaint();return}let Ft=Math.ceil(ne.width),vt=Math.ceil(ne.height);if(Ft===0||vt===0)return;(mt||E.__width!==Ft||E.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ft,E.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ft,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&mt){let it=Qt(et[0]);e.texStorage2D(i.TEXTURE_2D,Jt,C,it.width,it.height)}for(let it=0,ne=et.length;it<ne;it++)X=et[it],st?xt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ct,It,X):e.texImage2D(i.TEXTURE_2D,it,C,ct,It,X);y.generateMipmaps=!1}else if(st){if(mt){let it=Qt(J);e.texStorage2D(i.TEXTURE_2D,Jt,C,it.width,it.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,It,J)}else e.texImage2D(i.TEXTURE_2D,0,C,ct,It,J);w(y)&&y.mipmapsAutoUpdate===!0&&x(tt),ut.__version=ot.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function At(E,y,O){if(y.image.length!==6)return;let tt=Se(E,y),$=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let ot=n.get($);if($.version!==ot.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);let ut=me.getPrimaries(me.workingColorSpace),Z=y.colorSpace===Rs?null:me.getPrimaries(y.colorSpace),J=y.colorSpace===Rs||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=y.isCompressedTexture||y.image[0].isCompressedTexture,It=y.image[0]&&y.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!ct&&!It?C[vt]=b(y.image[vt],!0,s.maxCubemapSize):C[vt]=It?y.image[vt].image:y.image[vt],C[vt]=Xt(y,C[vt]);let X=C[0],et=r.convert(y.format,y.colorSpace),st=r.convert(y.type),mt=S(y.internalFormat,et,st,y.normalized,y.colorSpace),xt=y.isVideoTexture!==!0,Jt=ot.__version===void 0||tt===!0,it=$.dataReady,ne=T(y,X);le(i.TEXTURE_CUBE_MAP,y);let Ft;if(y.isDepthTexture){if(mt=p(y.format===ls,y.type),Jt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,X.width,X.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,X.width,X.height,0,et,st,null)}else if(ct){xt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,mt,X.width,X.height);for(let vt=0;vt<6;vt++){Ft=C[vt].mipmaps;for(let re=0;re<Ft.length;re++){let ci=Ft[re];y.format!==zn?et!==null?xt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,0,0,ci.width,ci.height,et,ci.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,mt,ci.width,ci.height,0,ci.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,0,0,ci.width,ci.height,et,st,ci.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re,mt,ci.width,ci.height,0,et,st,ci.data)}}}else{if(Ft=y.mipmaps,xt&&Jt){Ft.length>0&&ne++;let vt=Qt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(It){xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,et,st,C[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,C[vt].width,C[vt].height,0,et,st,C[vt].data);for(let re=0;re<Ft.length;re++){let Cn=Ft[re].image[vt].image;xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,0,0,Cn.width,Cn.height,et,st,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,mt,Cn.width,Cn.height,0,et,st,Cn.data)}}else{xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,st,C[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,et,st,C[vt]);for(let re=0;re<Ft.length;re++){let ci=Ft[re];xt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,0,0,et,st,ci.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,re+1,mt,et,st,ci.image[vt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ot.__version=$.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function pt(E,y,O,tt,$,ot){let ut=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),J=S(O.internalFormat,ut,Z,O.normalized,O.colorSpace),ct=n.get(y),It=n.get(O);if(It.__renderTarget=y,!ct.__hasExternalTextures){let C=Math.max(1,y.width>>ot),X=Math.max(1,y.height>>ot);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ot,J,C,X,y.depth,0,ut,Z,null):e.texImage2D($,ot,J,C,X,0,ut,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,$,It.__webglTexture,0,Fe(y)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,$,It.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(E,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let tt=y.depthTexture,$=tt&&tt.isDepthTexture?tt.type:null,ot=p(y.stencilBuffer,$),ut=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(y),ot,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(y),ot,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ot,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,E)}else{let tt=y.textures;for(let $=0;$<tt.length;$++){let ot=tt[$],ut=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),J=S(ot.internalFormat,ut,Z,ot.normalized,ot.colorSpace);at(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(y),J,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(y),J,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,J,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(E,y,O){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);$.__renderTarget=y;let ot=tt?y.depthTexture.image[0]:y.depthTexture.image;(!$.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),tt?_t(y.depthTexture,0):gt(y.depthTexture,0);let ut=$.__webglTexture,Z=Fe(y),J=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ct=y.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ss)at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else if(y.depthTexture.format===ls)at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,ut,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(E){let y=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",$)};tt.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=tt}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)Ot(y.__webglFramebuffer[tt],E,tt);else E.texture.mipmaps.length>0?Ot(y.__webglFramebuffer[0],E,0):Ot(y.__webglFramebuffer,E,0);else if(O){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),ee(y.__webglDepthbuffer[tt],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ee(y.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(E,y,O){let tt=n.get(E);y!==void 0&&pt(tt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&de(E)}function we(E){let y=E.texture,O=n.get(E),tt=n.get(y);E.addEventListener("dispose",k),I(E);let $=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let J=0;J<y.mipmaps.length;J++)O.__webglFramebuffer[Z][J]=i.createFramebuffer()}else O.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)O.__webglFramebuffer[Z]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Z=0,J=$.length;Z<J;Z++){let ct=n.get($[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&at(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let J=$[Z];O.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let ct=r.convert(J.format,J.colorSpace),It=r.convert(J.type),C=S(J.internalFormat,ct,It,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),X=Fe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(O.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),le(i.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)pt(O.__webglFramebuffer[Z][J],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pt(O.__webglFramebuffer[Z],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(y)?x(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=$.length;Z<J;Z++){let ct=$[Z],It=n.get(ct),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,It.__webglTexture),le(C,ct),pt(O.__webglFramebuffer,E,ct,i.COLOR_ATTACHMENT0+Z,C,0),w(ct)&&x(C)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),le(Z,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)pt(O.__webglFramebuffer[J],E,y,i.COLOR_ATTACHMENT0,Z,J);else pt(O.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,Z,0);w(y)?x(Z):y.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&de(E)}function N(E){let y=E.textures;for(let O=0,tt=y.length;O<tt;O++){let $=y[O];if(w($)&&$.mipmapsAutoUpdate===!0){let ot=A(E),ut=n.get($).__webglTexture;e.bindTexture(ot,ut),x(ot),e.unbindTexture()}}}let li=[];function fe(E){if(E.samples>0){if(at(E)===!1){let y=E.textures,O=E.width,tt=E.height,$=i.COLOR_BUFFER_BIT,ot=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(E),Z=y.length>1;if(Z)for(let ct=0;ct<y.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<y.length;ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let It=n.get(y[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,O,tt,0,0,O,tt,$,i.NEAREST),l===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&li.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<y.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let It=n.get(y[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Fe(E){return Math.min(s.maxSamples,E.samples)}function at(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ei(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Xt(E,y){let O=E.colorSpace,tt=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==hr&&O!==Rs&&(me.getTransfer(O)===Ie?(tt!==zn||$!==Zi)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",O)),y}function Qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=Vt,this.setTextureCube=_t,this.rebindTextures=ye,this.setupRenderTarget=we,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=at,this.dispose=V}function xv(i,t){function e(n,s=Rs){let r,a=me.getTransfer(s);if(n===Zi)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===du)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===Ql)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===zn)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===po||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===lc)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===bc||n===Mc||n===Sc||n===Tc||n===Ac||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Pc||n===mo||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vv=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Yi({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ui(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,v=typeof XRWebGLBinding<"u",m=new Hu,g={},b=e.getContextAttributes(),w=null,x=null,A=[],S=[],p=new nt,T=null,I=null,R=new Fi;R.viewport=new We;let D=new Fi;D.viewport=new We;let k=[R,D],U=new Yl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=A[Y];return gt===void 0&&(gt=new Kr,A[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=A[Y];return gt===void 0&&(gt=new Kr,A[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=A[Y];return gt===void 0&&(gt=new Kr,A[Y]=gt),gt.getHandSpace()};function q(Y){let gt=S.indexOf(Y.inputSource);if(gt===-1)return;let wt=A[gt];wt!==void 0&&(wt.update(Y.inputSource,Y.frame,c||a),wt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<A.length;Y++){let gt=S[Y];gt!==null&&(S[Y]=null,A[Y].disconnect(gt))}F=null,V=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Vt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?ls:ss,Vt=b.stencil?vr:Bn);let Gt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new zi(u.textureWidth,u.textureHeight,{format:zn,type:Zi,depthTexture:new ws(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new zi(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let gt=0;gt<Y.removed.length;gt++){let wt=Y.removed[gt],Vt=S.indexOf(wt);Vt>=0&&(S[Vt]=null,A[Vt].disconnect(wt))}for(let gt=0;gt<Y.added.length;gt++){let wt=Y.added[gt],Vt=S.indexOf(wt);if(Vt===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=S.length){S.push(wt),Vt=Gt;break}else if(S[Gt]===null){S[Gt]=wt,Vt=Gt;break}if(Vt===-1)break}let _t=A[Vt];_t&&_t.connect(wt)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,wt=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),U.near=D.near=R.near=gt,U.far=D.far=R.far=wt,(F!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,V=U.far),U.layers.mask=Y.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Vt=Y.parent,_t=U.cameras;W(U,Vt);for(let Gt=0;Gt<_t.length;Gt++)W(_t[Gt],Vt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,U,Vt)};function j(Y,gt,wt){wt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(wt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return g[Y]};let ht=null;function Mt(Y,gt){if(h=gt.getViewerPose(c||a),_=gt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Vt=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Vt=!0);for(let Wt=0;Wt<wt.length;Wt++){let le=wt[Wt],Se=null;if(f!==null)Se=f.getViewport(le);else{let lt=d.getViewSubImage(u,le);Se=lt.viewport,Wt===0&&(t.setRenderTargetTextures(x,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(x))}let K=k[Wt];K===void 0&&(K=new Fi,K.layers.enable(Wt),K.viewport=new We,k[Wt]=K),K.matrix.fromArray(le.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(le.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Se.x,Se.y,Se.width,Se.height),Wt===0&&(U.matrix.copy(K.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Vt===!0&&U.cameras.push(K)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Wt=d.getDepthInformation(wt[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<wt.length;Wt++){let le=wt[Wt].camera;if(le){let Se=g[le];Se||(Se=new Ga,g[le]=Se);let K=d.getCameraImage(le);Se.sourceTexture=K}}}}for(let wt=0;wt<A.length;wt++){let Vt=S[wt],_t=A[wt];Vt!==null&&_t!==void 0&&_t.update(Vt,gt,c||a)}ht&&ht(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let te=new Sp;te.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},bv=new Je,Dp=new jt;Dp.set(-1,0,0,0,1,0,0,0,1);function Mv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Au(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,w,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Vi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Vi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),w=b.envMap,x=b.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={};function a(b,w){let x=w.program;n.uniformBlockBinding(b,x,s[b.id])}function o(b,w){let x=s[b.id];x===void 0&&(_(b),x=l(b),s[b.id]=x,b.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(b,A);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let w=i.createBuffer(),x=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,x,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(b){let w=s[b.id],x=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,p=x.length;S<p;S++){let T=x[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],S,I,A);else h(T,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,x,A){if(u(b,w,x,A)===!0){let S=b.__offset,p=b.value;if(Array.isArray(p)){let T=0;for(let I=0;I<p.length;I++){let R=p[I],D=v(R,!0);d(R,b.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function d(b,w,x){typeof b=="number"||typeof b=="boolean"?w[x]=b:b.isMatrix3?(w[x]=b.elements[0],w[x+1]=b.elements[1],w[x+2]=b.elements[2],w[x+3]=0,w[x+4]=b.elements[3],w[x+5]=b.elements[4],w[x+6]=b.elements[5],w[x+7]=0,w[x+8]=b.elements[6],w[x+9]=b.elements[7],w[x+10]=b.elements[8],w[x+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-x),x):b.toArray(w,x)}function u(b,w,x,A){let S=b.value,p=w+"_"+x;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let T=A[p],I=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(I=!0);return I}return f(S,A,p)}function f(b,w,x){if(w[x]===void 0)return typeof b=="number"||typeof b=="boolean"?w[x]=b:ArrayBuffer.isView(b)?w[x]=b.slice():w[x]=b.clone(),!0;{let A=w[x];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return w[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function _(b){let w=b.uniforms,x=0,A=16;for(let p=0,T=w.length;p<T;p++){let I=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,D=I.length;R<D;R++){let k=I[R],U=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(w[p])||Array.isArray(k.value),V=x;for(let G=0,Q=U.length;G<Q;G++){let W=U[G],j=v(W,F),ht=x%A,Mt=ht%j.boundary,te=ht+Mt;x+=Mt,te!==0&&A-te<j.storage&&(x+=A-te),G===0&&(V=x),x+=j.storage}let q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((x-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}let S=x%A;return S>0&&(x+=A-S),b.__size=x,b.__cache={},this}function v(b,w){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=16,x.storage=48):b.isMatrix4?(x.boundary=16,x.storage=64):b.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(x.boundary=16,x.storage=b.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(b){let w=b.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function Av(){return cs===null&&(cs=new wl(Tv,16,16,Ys,ln),cs.name="DFG_LUT",cs.minFilter=Ti,cs.magFilter=Ti,cs.wrapS=es,cs.wrapT=es,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var zc=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Zi}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=f,m=new Set([ic,ec,tc]),g=new Set([Zi,Bn,oa,vr,Kl,jl]),b=new Uint32Array(4),w=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,k=null,U=null,F=null,V=null;this._outputColorSpace=sn;let q=0,G=0,Q=null,W=-1,j=null,ht=new We,Mt=new We,te=null,Y=new se(0),gt=0,wt=e.width,Vt=e.height,_t=1,Gt=null,qe=null,Wt=new We(0,0,wt,Vt),le=new We(0,0,wt,Vt),Se=!1,K=new Bs,lt=new El,rt=!1,At=!1,pt=new Je,ee=new P,Ot=new We,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function we(){return Q===null?_t:1}let N=n;function li(M,L){return e.getContext(M,L)}let fe,Fe,at,ei,Xt,Qt,E,y,O,tt,$,ot,ut,Z,J,ct,It,C,X,et,st,mt,xt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){let L="webgl2";if(N=li(L,M),N===null)throw li(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(M){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Yt("WebGLRenderer: "+M.message),M}function Jt(){fe=new k_(N),fe.init(),st=new xv(N,fe),Fe=new A_(N,fe,t,st),at=new gv(N,fe),Fe.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),U=N.createFramebuffer(),F=N.createFramebuffer(),V=N.createFramebuffer(),ei=new B_(N),Xt=new iv,Qt=new _v(N,fe,at,Xt,Fe,st,ei),E=new U_(R),y=new O0(N),mt=new S_(N,y),O=new F_(N,y,ei,mt),tt=new V_(N,O,y,mt,ei),C=new z_(N,Fe,Qt),J=new w_(Xt),$=new ev(R,E,fe,Fe,mt,J),ot=new Mv(R,Xt),ut=new sv,Z=new hv(fe),It=new M_(R,E,at,tt,_,l),ct=new mv(R,tt,Fe),xt=new Sv(N,ei,Fe,at),X=new T_(N,fe,ei),et=new O_(N,fe,ei),ei.programs=$.programs,R.capabilities=Fe,R.extensions=fe,R.properties=Xt,R.renderLists=ut,R.shadowMap=ct,R.state=at,R.info=ei}v!==Zi&&(I=new H_(v,e.width,e.height,o,s,r));let it=new Wu(R,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(M){M===void 0||M===_t||(_t=M,this.setSize(wt,Vt,!1))},this.getSize=function(M){return M.set(wt,Vt)},this.setSize=function(M,L,H=!0){if(it.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=M,Vt=L,e.width=Math.floor(M*_t),e.height=Math.floor(L*_t),H===!0&&(e.style.width=M+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(wt*_t,Vt*_t).floor()},this.setDrawingBufferSize=function(M,L,H){wt=M,Vt=L,_t=H,e.width=Math.floor(M*H),e.height=Math.floor(L*H),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(v===Zi){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ht)},this.getViewport=function(M){return M.copy(Wt)},this.setViewport=function(M,L,H,B){M.isVector4?Wt.set(M.x,M.y,M.z,M.w):Wt.set(M,L,H,B),at.viewport(ht.copy(Wt).multiplyScalar(we()).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,L,H,B){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,L,H,B),at.scissor(Mt.copy(le).multiplyScalar(we()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(M){at.setScissorTest(Se=M)},this.setOpaqueSort=function(M){Gt=M},this.setTransparentSort=function(M){qe=M},this.getClearColor=function(M){return M.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,H=!0){let B=0;if(M){let z=!1;if(Q!==null){let dt=Q.texture.format;z=m.has(dt)}if(z){let dt=Q.texture.type,Lt=g.has(dt),ft=It.getClearColor(),bt=It.getClearAlpha(),zt=ft.r,$t=ft.g,be=ft.b;Lt?(b[0]=zt,b[1]=$t,b[2]=be,b[3]=bt,N.clearBufferuiv(N.COLOR,0,b)):(w[0]=zt,w[1]=$t,w[2]=be,w[3]=bt,N.clearBufferiv(N.COLOR,0,w))}else B|=N.COLOR_BUFFER_BIT}L&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),It.dispose(),ut.dispose(),Z.dispose(),Qt.dispose(),Xt.dispose(),E.dispose(),tt.dispose(),O.dispose(),mt.dispose(),xt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",yd),it.removeEventListener("sessionend",bd),er.stop()};function ne(M){M.preventDefault(),Mu("WebGLRenderer: Context Lost."),D=!0}function Ft(){Mu("WebGLRenderer: Context Restored."),D=!1;let M=ei.autoReset,L=ct.enabled,H=ct.autoUpdate,B=ct.needsUpdate,z=ct.type;Jt(),ei.autoReset=M,ct.enabled=L,ct.autoUpdate=H,ct.needsUpdate=B,ct.type=z}function vt(M){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function re(M){let L=M.target;L.removeEventListener("dispose",re),ci(L)}function ci(M){Cn(M),Xt.remove(M)}function Cn(M){let L=Xt.get(M).programs;L!==void 0&&(L.forEach(function(H){$.releaseProgram(H)}),(M.isShaderMaterial||M.isNodeMaterial)&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,H,B,z,dt){L===null&&(L=de);let Lt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ft=vm(M,L,H,B,z);at.setMaterial(B,Lt);let bt=H.index,zt=1;if(B.wireframe===!0){if(bt=O.getWireframeAttribute(H),bt===void 0)return;zt=2}let $t=H.drawRange,be=H.attributes.position,kt=$t.start*zt,pe=($t.start+$t.count)*zt;dt!==null&&(kt=Math.max(kt,dt.start*zt),pe=Math.min(pe,(dt.start+dt.count)*zt)),bt!==null?(kt=Math.max(kt,0),pe=Math.min(pe,bt.count)):be!=null&&(kt=Math.max(kt,0),pe=Math.min(pe,be.count));let ii=pe-kt;if(ii<0||ii===1/0)return;mt.setup(z,B,ft,H,bt);let Ge,Oe=X;if(bt!==null&&(Ge=y.get(bt),Oe=et,Oe.setIndex(Ge)),z.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*we()),Oe.setMode(N.LINES)):Oe.setMode(N.TRIANGLES);else if(z.isLine){let Ei=B.linewidth;Ei===void 0&&(Ei=1),at.setLineWidth(Ei*we()),z.isLineSegments?Oe.setMode(N.LINES):z.isLineLoop?Oe.setMode(N.LINE_LOOP):Oe.setMode(N.LINE_STRIP)}else z.isPoints?Oe.setMode(N.POINTS):z.isSprite&&Oe.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ei=z._multiDrawStarts,Dt=z._multiDrawCounts,ki=z._multiDrawCount,Re=bt?y.get(bt).bytesPerElement:1,ir=Xt.get(B).currentProgram.getUniforms();for(let Ri=0;Ri<ki;Ri++)ir.setValue(N,"_gl_DrawID",Ri),Oe.render(Ei[Ri]/Re,Dt[Ri])}else if(z.isInstancedMesh)Oe.renderInstances(kt,ii,z.count);else if(H.isInstancedBufferGeometry){let Ei=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Dt=Math.min(H.instanceCount,Ei);Oe.renderInstances(kt,ii,Dt)}else Oe.render(kt,ii)};function vd(M,L,H,B){k!==null&&M.isNodeMaterial&&k.setObject(B,M),rt===!0&&J.setState(M,H,!1),M.transparent===!0&&M.side===Li&&M.forceSinglePass===!1?(M.side=Vi,M.needsUpdate=!0,Sa(M,L,B),M.side=Xs,M.needsUpdate=!0,Sa(M,L,B),M.side=Li):Sa(M,L,B)}this.compile=function(M,L,H=null){H===null&&(H=M),k!==null&&k.renderStart(M,L,H),S=Z.get(H),S.init(L),T.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==H&&M.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),At=this.localClippingEnabled,rt=J.init(this.clippingPlanes,At),rt===!0&&J.setGlobalState(this.clippingPlanes,L),k!==null&&ct.render(S.state.shadowsArray,H,L);let B=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let Lt=0;Lt<dt.length;Lt++){let ft=dt[Lt];vd(ft,H,L,z),B.add(ft)}else vd(dt,H,L,z),B.add(dt)}),S=T.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(M,L,H=null){let B=this.compile(M,L,H);return new Promise(z=>{function dt(){if(B.forEach(function(Lt){let bt=Xt.get(Lt).currentProgram;(bt===void 0||bt.isReady())&&B.delete(Lt)}),B.size===0){z(M);return}setTimeout(dt,10)}fe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let uh=null;function _m(M){uh&&uh(M)}function yd(){er.stop()}function bd(){er.start()}let er=new Sp;er.setAnimationLoop(_m),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(M){uh=M,it.setAnimationLoop(M),M===null?er.stop():er.start()},it.addEventListener("sessionstart",yd),it.addEventListener("sessionend",bd),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(M,L);let H=it.enabled===!0&&it.isPresenting===!0,B=I!==null&&(Q===null||H)&&I.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,L,Q),S=Z.get(M,T.length),S.init(L),S.state.textureUnits=Qt.getTextureUnits(),T.push(S),pt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?lt.setFromArrayCamera(L):K.setFromProjectionMatrix(pt,mn,L.reversedDepth),At=this.localClippingEnabled,rt=J.init(this.clippingPlanes,At),A=ut.get(M,p.length),A.init(),p.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Lt=R.xr.getDepthSensingMesh();Lt!==null&&dh(Lt,L,-1/0,R.sortObjects)}dh(M,L,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Gt,qe),ye=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ye&&It.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let z=S.state.shadowsArray;if(ct.render(z,M,L),rt===!0&&J.endShadows(),(B&&I.hasRenderPass())===!1){let Lt=A.opaque,ft=A.transmissive;if(S.setupLights(),L.isArrayCamera){let bt=L.cameras;if(ft.length>0)for(let zt=0,$t=bt.length;zt<$t;zt++){let be=bt[zt];Sd(Lt,ft,M,be)}ye&&It.render(M);for(let zt=0,$t=bt.length;zt<$t;zt++){let be=bt[zt];Md(A,M,be,be.viewport)}}else ft.length>0&&Sd(Lt,ft,M,L),ye&&It.render(M),Md(A,M,L)}Q!==null&&G===0&&(Qt.updateMultisampleRenderTarget(Q),Qt.updateRenderTargetMipmap(Q)),B&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,L),mt.resetDefaultState(),W=-1,j=null,T.pop(),T.length>0?(S=T[T.length-1],Qt.setTextureUnits(S.state.textureUnits),rt===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,k!==null&&k.renderEnd()};function dh(M,L,H,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Lt=L.isArrayCamera?lt:K;if(!M.frustumCulled||M.intersectsFrustum(Lt)){B&&Ot.setFromMatrixPosition(M.matrixWorld).applyMatrix4(pt);let ft=tt.update(M),bt=M.material;bt.visible&&A.push(M,ft,bt,H,Ot.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Lt=L.isArrayCamera?lt:K;if(!M.frustumCulled||M.intersectsFrustum(Lt)){let ft=tt.update(M),bt=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ot.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ot.copy(ft.boundingSphere.center)),Ot.applyMatrix4(M.matrixWorld).applyMatrix4(pt)),Array.isArray(bt)){let zt=ft.groups;for(let $t=0,be=zt.length;$t<be;$t++){let kt=zt[$t],pe=bt[kt.materialIndex];pe&&pe.visible&&A.push(M,ft,pe,H,Ot.z,kt,L)}}else bt.visible&&A.push(M,ft,bt,H,Ot.z,null,L)}}}let dt=M.children;for(let Lt=0,ft=dt.length;Lt<ft;Lt++)dh(dt[Lt],L,H,B)}function Md(M,L,H,B){let{opaque:z,transmissive:dt,transparent:Lt}=M;S.setupLightsView(H),rt===!0&&J.setGlobalState(R.clippingPlanes,H),B&&at.viewport(ht.copy(B)),z.length>0&&Do(z,L,H),dt.length>0&&Do(dt,L,H),Lt.length>0&&Do(Lt,L,H),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Sd(M,L,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let kt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new zi(1,1,{generateMipmaps:!0,type:kt?ln:Zi,minFilter:xr,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let dt=S.state.transmissionRenderTarget[B.id],Lt=B.viewport||ht;dt.setSize(Lt.z*R.transmissionResolutionScale,Lt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),bt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Y),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),ye&&It.render(H);let $t=R.toneMapping;R.toneMapping=os;let be=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),rt===!0&&J.setGlobalState(R.clippingPlanes,B),Do(M,H,B),Qt.updateMultisampleRenderTarget(dt),Qt.updateRenderTargetMipmap(dt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let pe=0,ii=L.length;pe<ii;pe++){let Ge=L[pe],{object:Oe,geometry:Ei,material:Dt,group:ki}=Ge;if(Dt.side===Li&&Oe.layers.test(B.layers)){let Re=Dt.side;Dt.side=Vi,Dt.needsUpdate=!0,Td(Oe,H,B,Ei,Dt,ki),Dt.side=Re,Dt.needsUpdate=!0,kt=!0}}kt===!0&&(Qt.updateMultisampleRenderTarget(dt),Qt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,bt,zt),R.setClearColor(Y,gt),be!==void 0&&(B.viewport=be),R.toneMapping=$t}function Do(M,L,H){let B=L.isScene===!0?L.overrideMaterial:null;for(let z=0,dt=M.length;z<dt;z++){let Lt=M[z],{object:ft,geometry:bt,group:zt}=Lt,$t=Lt.material;$t.allowOverride===!0&&B!==null&&($t=B),ft.layers.test(H.layers)&&Td(ft,L,H,bt,$t,zt)}}function Td(M,L,H,B,z,dt){k!==null&&z.isNodeMaterial&&k.setObject(M,z),M.onBeforeRender(R,L,H,B,z,dt),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(R,L,H,B,M,dt),z.transparent===!0&&z.side===Li&&z.forceSinglePass===!1?(z.side=Vi,z.needsUpdate=!0,R.renderBufferDirect(H,L,B,z,M,dt),z.side=Xs,z.needsUpdate=!0,R.renderBufferDirect(H,L,B,z,M,dt),z.side=Li):R.renderBufferDirect(H,L,B,z,M,dt),M.onAfterRender(R,L,H,B,z,dt)}function Ad(M){let L=0;for(let H of M)H.texture!==null&&L++;return L}function Sa(M,L,H){L.isScene!==!0&&(L=de);let B=Xt.get(M),z=S.state.lights,dt=S.state.shadowsArray,Lt=z.state.version,ft=$.getParameters(M,z.state,dt,L,H,S.state.lightProbeGridArray),bt=$.getProgramCacheKey(ft),zt=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let $t=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=E.get(M.envMap||B.environment,$t),B.envMapRotation=B.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",re),zt=new Map,B.programs=zt,B.programVariants=new Map);let be=zt.get(bt);if(be!==void 0){if(B.currentProgram===be&&B.lightsStateVersion===Lt)return Ed(M,ft),be}else ft.uniforms=$.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,H,ft),M.onBeforeCompile(ft,R),be=$.acquireProgram(ft,bt),zt.set(bt,be),B.uniforms=ft.uniforms;let kt=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(kt.clippingPlanes=J.uniform),Ed(M,ft),B.needsLights=bm(M),B.lightsStateVersion=Lt,B.needsLights&&(kt.ambientLightColor.value=z.state.ambient,kt.sunLights.value=z.state.sun,kt.sunLightShadows.value=z.state.sunShadow,kt.directionalLights.value=z.state.directional,kt.directionalLightShadows.value=z.state.directionalShadow,kt.spotLights.value=z.state.spot,kt.spotLightShadows.value=z.state.spotShadow,kt.rectAreaLights.value=z.state.rectArea,kt.ltc_1.value=z.state.rectAreaLTC1,kt.ltc_2.value=z.state.rectAreaLTC2,kt.pointLights.value=z.state.point,kt.pointLightShadows.value=z.state.pointShadow,kt.hemisphereLights.value=z.state.hemi,kt.sunShadowMatrix.value=z.state.sunShadowMatrix,kt.sunShadowCascade.value=z.state.sunShadowCascade,kt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,kt.spotLightMatrix.value=z.state.spotLightMatrix,kt.spotLightMap.value=z.state.spotLightMap,kt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Ad(S.state.lightProbeGridArray),B.currentProgram=be,B.uniformsList=null,be}function xm(M,L,H,B,z){let dt=Xt.get(M),Lt=dt.currentProgram.id+","+B+","+z,ft=dt.programVariants.get(Lt);return ft===void 0?(ft=Sa(M,L,H),dt.programVariants.set(Lt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=z),ft}function wd(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=ca.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Ed(M,L){let H=Xt.get(M);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function vm(M,L,H,B,z){L.isScene!==!0&&(L=de),Qt.resetTextureUnits();let dt=L.fog,Lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,ft=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:me.workingColorSpace,bt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,zt=E.get(B.envMap||Lt,bt),$t=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,be=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),kt=!!H.morphAttributes.position,pe=!!H.morphAttributes.normal,ii=!!H.morphAttributes.color,Ge=os;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=R.toneMapping);let Oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ei=Oe!==void 0?Oe.length:0,Dt=Xt.get(B),ki=S.state.lights;if(rt===!0&&(At===!0||M!==j)){let Ye=M===j&&B.id===W;J.setState(B,M,Ye)}let Re=!1,ir=!1;B.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==ki.state.version||z.isBatchedMesh&&Dt.batching===!1||!z.isBatchedMesh&&Dt.batching===!0||z.isBatchedMesh&&Dt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Dt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Dt.instancing===!1||!z.isInstancedMesh&&Dt.instancing===!0||z.isSkinnedMesh&&Dt.skinning===!1||!z.isSkinnedMesh&&Dt.skinning===!0||z.isInstancedMesh&&Dt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Dt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Dt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Dt.instancingMorph===!1&&z.morphTexture!==null||Dt.envMap!==zt||B.fog===!0&&Dt.fog!==dt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==be||Dt.morphTargets!==kt||Dt.morphNormals!==pe||Dt.morphColors!==ii||Dt.morphTargetsCount!==Ei||Dt.numLightProbeGrids!==Ad(S.state.lightProbeGridArray)?Re=!0:(Dt.outputColorSpace!==ft||Dt.toneMapping!==Ge)&&(ir=!0):(Re=!0,Dt.__version=B.version);let Ri=Dt.currentProgram;(Re===!0||ir===!0)&&(Ri=ir===!0?xm(B,L,z,ft,Ge):Sa(B,L,z),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ri,Dt));let No=!1,Ns=!1,nr=!1,Ae=Ri.getUniforms(),yi=Dt.uniforms;if(at.useProgram(Ri.program)&&(No=!0,Ns=!0,nr=!0),B.id!==W&&(W=B.id,Ns=!0),No||j!==M){at.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ae.setValue(N,"projectionMatrix",M.projectionMatrix),Ae.setValue(N,"viewMatrix",M.matrixWorldInverse);let di=Ae.map.cameraPosition;di!==void 0&&di.setValue(N,ee.setFromMatrixPosition(M.matrixWorld)),Fe.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Ns=!0,nr=!0)}if(Dt.needsLights&&(ki.state.sunShadowMap.length>0&&Ae.setValue(N,"sunShadowMap",ki.state.sunShadowMap,Qt),ki.state.directionalShadowMap.length>0&&Ae.setValue(N,"directionalShadowMap",ki.state.directionalShadowMap,Qt),ki.state.spotShadowMap.length>0&&Ae.setValue(N,"spotShadowMap",ki.state.spotShadowMap,Qt),ki.state.pointShadowMap.length>0&&Ae.setValue(N,"pointShadowMap",ki.state.pointShadowMap,Qt)),z.isSkinnedMesh){Ae.setOptional(N,z,"bindMatrix"),Ae.setOptional(N,z,"bindMatrixInverse");let Ye=z.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ae.setValue(N,"boneTexture",Ye.boneTexture,Qt))}z.isBatchedMesh&&(Ae.setOptional(N,z,"batchingTexture"),Ae.setValue(N,"batchingTexture",z._matricesTexture,Qt),Ae.setOptional(N,z,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",z._indirectTexture,Qt),Ae.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Ae.setValue(N,"batchingColorTexture",z._colorsTexture,Qt));let In=H.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&C.update(z,H,Ri),(Ns||Dt.receiveShadow!==z.receiveShadow)&&(Dt.receiveShadow=z.receiveShadow,Ae.setValue(N,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(yi.envMapIntensity.value=L.environmentIntensity),yi.dfgLUT!==void 0&&(yi.dfgLUT.value=Av()),Ns){if(Ae.setValue(N,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&ym(yi,nr),dt&&B.fog===!0&&ot.refreshFogUniforms(yi,dt),ot.refreshMaterialUniforms(yi,B,_t,Vt,S.state.transmissionRenderTarget[M.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ye=x,di=0;for(let Kn of S.state.lightProbeGridArray)Kn.texture!==null&&(Ye.textures[di]=Kn.texture,Ye.min[di]=Kn.boundingBox.min,Ye.max[di]=Kn.boundingBox.max,Ye.resolution[di]=Kn.resolution,Ye.intensity[di]=Kn.intensity,di++);for(let Kn in Ye)Ye[Kn].length=di;yi.probesSH.value=Ye.textures,yi.probesMin.value=Ye.min,yi.probesMax.value=Ye.max,yi.probesResolution.value=Ye.resolution,yi.probesIntensity.value=Ye.intensity}ca.upload(N,wd(Dt),yi,Qt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ca.upload(N,wd(Dt),yi,Qt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ae.setValue(N,"center",z.center),Ae.setValue(N,"modelViewMatrix",z.modelViewMatrix),Ae.setValue(N,"normalMatrix",z.normalMatrix),Ae.setValue(N,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let Ye=B.uniformsGroups;for(let di=0,Kn=Ye.length;di<Kn;di++){let Cd=Ye[di];xt.update(Cd,Ri),xt.bind(Cd,Ri)}}return Ri}function ym(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function bm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,L,H){let B=Xt.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Xt.get(M.texture).__webglTexture=L,Xt.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let H=Xt.get(M);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,H=0){Q=M,q=L,G=H;let B=null,z=!1,dt=!1;if(M){let ft=Xt.get(M);if(ft.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(N.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(M.viewport),Mt.copy(M.scissor),te=M.scissorTest,at.viewport(ht),at.scissor(Mt),at.setScissorTest(te),W=-1;return}else if(ft.__webglFramebuffer===void 0)Qt.setupRenderTarget(M);else if(ft.__hasExternalTextures)Qt.rebindTextures(M,Xt.get(M.texture).__webglTexture,Xt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let $t=M.depthTexture;if(ft.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(M.width!==$t.image.width||M.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(dt=!0);let zt=Xt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[L])?B=zt[L][H]:B=zt[L],z=!0):M.samples>0&&Qt.useMultisampledRTT(M)===!1?B=Xt.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[H]:B=zt,ht.copy(M.viewport),Mt.copy(M.scissor),te=M.scissorTest}else ht.copy(Wt).multiplyScalar(_t).round(),Mt.copy(le).multiplyScalar(_t).round(),te=Se;if(H!==0&&(B=U),at.bindFramebuffer(N.FRAMEBUFFER,B)&&at.drawBuffers(M,B),at.viewport(ht),at.scissor(Mt),at.setScissorTest(te),z){let ft=Xt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,H)}else if(dt){let ft=L;for(let bt=0;bt<M.textures.length;bt++){let zt=Xt.get(M.textures[bt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+bt,zt.__webglTexture,H,ft)}}else if(M!==null&&H!==0){let ft=Xt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,H)}W=-1};function Rd(M){let L=Xt.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Fe.textureFormatReadable(M.format),L.__typeReadable=Fe.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,H,B,z,dt,Lt,ft=0){if(!(M&&M.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Lt!==void 0&&(bt=bt[Lt]),Array.isArray(bt)&&(bt=bt[0]),bt){let zt=at.getBoundFramebuffer(N.READ_FRAMEBUFFER);at.bindFramebuffer(N.READ_FRAMEBUFFER,bt);try{let $t=M.textures[ft],be=$t.format,kt=$t.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let pe=Rd($t);if(pe.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&H>=0&&H<=M.height-z&&N.readPixels(L,H,B,z,st.convert(be),st.convert(kt),dt)}finally{at.bindFramebuffer(N.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(M,L,H,B,z,dt,Lt,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Xt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Lt!==void 0&&(bt=bt[Lt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(L>=0&&L<=M.width-B&&H>=0&&H<=M.height-z){let zt=at.getBoundFramebuffer(N.READ_FRAMEBUFFER);at.bindFramebuffer(N.READ_FRAMEBUFFER,bt);let $t=M.textures[ft],be=$t.format,kt=$t.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft);let pe=Rd($t);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ii=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ii),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(L,H,B,z,st.convert(be),st.convert(kt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(N.READ_FRAMEBUFFER,zt);let Ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await qf(N,Ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ii),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ii),N.deleteSync(Ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,H=0){let B=Math.pow(2,-H),z=Math.floor(M.image.width*B),dt=Math.floor(M.image.height*B),Lt=L!==null?L.x:0,ft=L!==null?L.y:0;Qt.setTexture2D(M,0),at.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Lt,ft,z,dt),at.unbindTexture()},this.copyTextureToTexture=function(M,L,H=null,B=null,z=0,dt=0){let Lt,ft,bt,zt,$t,be,kt,pe,ii,Ge=M.isCompressedTexture?M.mipmaps[dt]:M.image;if(H!==null)Lt=H.max.x-H.min.x,ft=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,zt=H.min.x,$t=H.min.y,be=H.isBox3?H.min.z:0;else{let Ae=Math.pow(2,-z);Lt=Math.floor(M.width*Ae),ft=Math.floor(M.height*Ae),M.isDataArrayTexture?bt=Ge.depth:M.isData3DTexture?bt=Math.floor(Ge.depth*Ae):bt=1,zt=0,$t=0,be=0}B!==null?(kt=B.x,pe=B.y,ii=B.z):(kt=0,pe=0,ii=0);let Oe=st.convert(L.format),Ei=st.convert(L.type),Dt;L.isData3DTexture?(Qt.setTexture3D(L,0),Dt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Qt.setTexture2DArray(L,0),Dt=N.TEXTURE_2D_ARRAY):(Qt.setTexture2D(L,0),Dt=N.TEXTURE_2D),at.activeTexture(N.TEXTURE0),at.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),at.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),at.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let ki=at.getParameter(N.UNPACK_ROW_LENGTH),Re=at.getParameter(N.UNPACK_IMAGE_HEIGHT),ir=at.getParameter(N.UNPACK_SKIP_PIXELS),Ri=at.getParameter(N.UNPACK_SKIP_ROWS),No=at.getParameter(N.UNPACK_SKIP_IMAGES);at.pixelStorei(N.UNPACK_ROW_LENGTH,Ge.width),at.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ge.height),at.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),at.pixelStorei(N.UNPACK_SKIP_ROWS,$t),at.pixelStorei(N.UNPACK_SKIP_IMAGES,be);let Ns=M.isDataArrayTexture||M.isData3DTexture,nr=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let Ae=Xt.get(M),yi=Xt.get(L),In=Xt.get(Ae.__renderTarget),Ye=Xt.get(yi.__renderTarget);at.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let di=0;di<bt;di++)Ns&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.get(M).__webglTexture,z,be+di),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.get(L).__webglTexture,dt,ii+di)),N.blitFramebuffer(zt,$t,zt+Lt,$t+ft,kt,pe,kt+Lt,pe+ft,N.DEPTH_BUFFER_BIT,N.NEAREST);at.bindFramebuffer(N.READ_FRAMEBUFFER,null),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Xt.has(M)){let Ae=Xt.get(M),yi=Xt.get(L);at.bindFramebuffer(N.READ_FRAMEBUFFER,F),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let In=0;In<bt;In++)Ns?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.__webglTexture,z,be+In):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,z),nr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yi.__webglTexture,dt,ii+In):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yi.__webglTexture,dt),z!==0?N.blitFramebuffer(zt,$t,zt+Lt,$t+ft,kt,pe,kt+Lt,pe+ft,N.COLOR_BUFFER_BIT,N.NEAREST):nr?N.copyTexSubImage3D(Dt,dt,kt,pe,ii+In,zt,$t,Lt,ft):N.copyTexSubImage2D(Dt,dt,kt,pe,zt,$t,Lt,ft);at.bindFramebuffer(N.READ_FRAMEBUFFER,null),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else nr?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Dt,dt,kt,pe,ii,Lt,ft,bt,Oe,Ei,Ge.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,dt,kt,pe,ii,Ge.width,Ge.height,bt,Oe,Ge.data):N.texSubImage3D(Dt,dt,kt,pe,ii,Lt,ft,bt,Oe,Ei,Ge):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,dt,kt,pe,Lt,ft,Oe,Ei,Ge.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,dt,kt,pe,Ge.width,Ge.height,Oe,Ge.data):N.texSubImage2D(N.TEXTURE_2D,dt,kt,pe,Lt,ft,Oe,Ei,Ge);at.pixelStorei(N.UNPACK_ROW_LENGTH,ki),at.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re),at.pixelStorei(N.UNPACK_SKIP_PIXELS,ir),at.pixelStorei(N.UNPACK_SKIP_ROWS,Ri),at.pixelStorei(N.UNPACK_SKIP_IMAGES,No),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),at.unbindTexture()},this.initRenderTarget=function(M){Xt.get(M).__webglFramebuffer===void 0&&Qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qt.setTextureCube(M,0):M.isData3DTexture?Qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qt.setTexture2DArray(M,0):Qt.setTexture2D(M,0),at.unbindTexture()},this.resetState=function(){q=0,G=0,Q=null,at.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var mi={};gs(mi,{BufferGeometry:()=>Pi,D:()=>ce,Float32BufferAttribute:()=>Ee,Group:()=>gn,Lb:()=>Ju,Mesh:()=>ui,Path:()=>kn,Quaternion:()=>Oi,Shape:()=>Fn,Vector3:()=>P,WARNA:()=>Np,bagian:()=>Ev,bahan:()=>Up,batang:()=>Nv,bola:()=>Lv,bubut:()=>Bp,bundar:()=>Vp,donat:()=>zp,gambar:()=>Jc,gigi:()=>Uv,grup:()=>bo,jala:()=>Cs,jalur:()=>Xc,kotak:()=>Fp,label:()=>Gp,labelTeks:()=>Bv,lingkar:()=>Yu,lubang:()=>Zu,mulai:()=>qu,mur:()=>Vv,noda:()=>Ov,pelat:()=>qc,pipa:()=>Dv,rata:()=>Op,satu:()=>Cv,segi:()=>Zc,sekrup:()=>zv,sisip:()=>Pv,tab:()=>Wc,teks:()=>kv,titik:()=>Rv,ulang:()=>Iv});var vo=new P;function xn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vo.copy(t),vo[n]=0,vo.normalize();let c=.5*a/(a+o),h=1-vo.angleTo(i)/l;return Math.sign(vo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Hc=class i extends as{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,v=new P,m=.5/a;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/_)){case 0:v.set(1,0,0),f[b+0]=xn(v,c,"z","y",r,n),f[b+1]=1-xn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[b+0]=1-xn(v,c,"z","y",r,n),f[b+1]=1-xn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[b+0]=1-xn(v,c,"x","z",r,t),f[b+1]=xn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[b+0]=1-xn(v,c,"x","z",r,t),f[b+1]=1-xn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[b+0]=1-xn(v,c,"x","y",r,t),f[b+1]=1-xn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[b+0]=xn(v,c,"x","y",r,t),f[b+1]=1-xn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ce=Math.PI/180,Np={putih:"#f4f6f6",gading:"#efe9d9",terang:"#e2e8ea",abu:"#c5cdd1",abut:"#94a0a7",gelap:"#66727a",hitam:"#4d575e",besi:"#b9c2c7",krom:"#dbe2e5",kuningan:"#dcb457",tembaga:"#cd8550",emas:"#e3bd55",merah:"#db4a3a",biru:"#4180c8",birum:"#a9cdea",biruT:"#2f5f9e",hijau:"#46a266",hijaum:"#a5d6b0",pcb:"#3a9468",kuning:"#f4c63a",oranye:"#ee9238",cokelat:"#91613f",kayu:"#dcb98a",kayut:"#c49a66",karet:"#565f66",krem:"#f3e3bd",pink:"#ea9db2",ungu:"#8d76c4",kertas:"#fbfaf4",tembok:"#e9e4d8",semen:"#b8b6ae",tanah:"#b48c63",kulit:"#e9b78f",daun:"#7db66b",air:"#7cc6ee",kaca:"#cfe8f1",api:"#4b9dff",oli:"#d8a13a",kotor:"#a58d6c"},wv={kaca:.38,air:.62,bening:.3,api:.8},Xu=new Map;function Up(i){if(typeof i!="string")return i;if(Xu.has(i))return Xu.get(i);let[t,e]=i.split("/"),n=e?+e:wv[t]||1,s=new Vs({color:Np[t]||(t[0]==="#"?t:"#ff00ff"),side:Li,transparent:n<1,opacity:n,depthWrite:n===1});return s.userData.bening=n<1,Xu.set(i,s),s}var us=null,Zs=null,yo=0,qu=i=>{let t=new gn,e=us,n=Zs;us=t,Zs={akar:t,bagian:{},titik:{}},i();let s=Zs;return us=e,Zs=n,s},Yc=i=>(i.di=(t,e,n)=>(i.position.set(t,e,n),i),i.ptr=(t=0,e=0,n=0)=>(i.rotation.set(t*ce,e*ce,n*ce),i),i.skl=(t,e=t,n=t)=>(i.scale.set(t,e,n),i),i.arah=(t,e,n)=>(i.quaternion.setFromUnitVectors(new P(0,1,0),new P(t,e,n).normalize()),i),i.geser=(t,e,n)=>(i.position.add(new P(t,e,n)),i),i);function Cs(i,t="abu"){let e=new ui(i,Up(t));return e.castShadow=!e.material.userData.bening,e.receiveShadow=!0,yo&&(e.userData.gab=yo),us.add(e),Yc(e)}function bo(i){let t=new gn,e=us;return e.add(t),us=t,i(t),us=e,Yc(t)}function Ev(i,t,e){let n=bo(t);return n.name=i,n.userData.lepas=e,Zs.bagian[i]=n,n}function Rv(i,t,e,n){let s=new gn;return us.add(s),s.position.set(t,e,n),s.name=i,Zs.titik[i]=s,s}var kp=1;function Cv(i){let t=yo;yo="g"+kp++;let e=bo(i);return yo=t,e}var Iv=(i,t)=>{for(let e=0;e<i;e++)t(e,e/i*360)};function Pv(i){return us.add(i.akar),Object.assign(Zs.bagian,Object.fromEntries(Object.entries(i.bagian).filter(([t])=>!(t in Zs.bagian)))),Yc(i.akar)}var Fp=(i,t,e,n=0,s)=>Cs(n?new Hc(i,t,e,n>.4?5:3,Math.min(n,i/2.02,t/2.02,e/2.02)):new as(i,t,e),s);function Wc(i,t,e,n={}){let s=n.r2??i,r=n.n||(i>4?64:i>1?40:24),a=n.b?Math.min(n.b,t/2.01,i*.9):0;return n.buka?Cs(new dr(s,i,t,r,1,!0),e):Cs(new ia([[0,-t/2],[i-a,-t/2],...a?[[i,-t/2+a],[s,t/2-a]]:[[s,t/2]],...a?[[s-a,t/2]]:[],[0,t/2]].map(o=>new nt(Math.max(0,o[0]),o[1])),r).toNonIndexed(),e).pakaiRata()}ui.prototype.pakaiRata=function(){return Op(this.geometry,32),this};function Op(i,t=32){let e=i.attributes.position,n=e.count,s=[],r=new Map,a=new P,o=new P,l=new P,c=Math.cos(t*ce);for(let u=0;u<n;u+=3){a.fromBufferAttribute(e,u),o.fromBufferAttribute(e,u+1),l.fromBufferAttribute(e,u+2),o.sub(a),l.sub(a);let f=o.clone().cross(l);s.push(f);for(let _=0;_<3;_++){let v=u+_,m=e.getX(v).toFixed(3)+","+e.getY(v).toFixed(3)+","+e.getZ(v).toFixed(3);(r.get(m)||r.set(m,[]).get(m)).push(u/3)}}let h=s.map(u=>u.clone().normalize()),d=new Float32Array(n*3);for(let u=0;u<n;u++){let f=e.getX(u).toFixed(3)+","+e.getY(u).toFixed(3)+","+e.getZ(u).toFixed(3),_=u/3|0,v=new P;for(let m of r.get(f))h[m].dot(h[_])>c&&v.add(s[m]);v.lengthSq()||v.copy(h[_]),v.normalize(),d[u*3]=v.x,d[u*3+1]=v.y,d[u*3+2]=v.z}return i.setAttribute("normal",new Ee(d,3)),i}var Bp=(i,t,e={})=>Cs(new ia(i.map(n=>new nt(n[0],n[1])),e.n||56,(e.dari||0)*ce,(e.sapu||360)*ce).toNonIndexed(),t).pakaiRata(),Lv=(i,t,e={})=>Cs(new Ka(i,36,24,0,Math.PI*2,0,(e.sapu||180)*ce),t),zp=(i,t,e,n=360)=>Cs(new ja(i,t,t>.5?18:12,Math.max(12,Math.round(i>5?80:48)*n/360|0),n*ce),e);function Dv(i,t,e,n={}){let s=new zs(i.map(a=>new P(...a)),!!n.tutup,"centripetal"),r=Cs(new to(s,n.n||Math.max(12,i.length*12),t,n.s||12,!!n.tutup),e);if(!n.tutup&&!n.tanpaUjung)for(let[a,o]of[[0,-1],[1,1]]){let l=s.getPoint(a),c=s.getTangent(a).multiplyScalar(o),h=new ui(new dr(t,t,.001,n.s||12),r.material);h.position.copy(l),h.quaternion.setFromUnitVectors(new P(0,1,0),c),h.userData.gab=r.userData.gab=r.userData.gab||"p"+kp++,r.add(h)}return r}function Nv(i,t,e,n,s={}){let r=new P(...i),a=new P(...t),o=Wc(e,r.distanceTo(a),n,s);return o.position.copy(r).add(a).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new P(0,1,0),a.sub(r).normalize()),o}function Xc(i,t=new Fn){let e=i.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g),n=0,s=0,r=0,a=0,o=0,l="",c=()=>+e[n++];for(;n<e.length;){/[a-zA-Z]/.test(e[n])&&(l=e[n++]);let h=l===l.toLowerCase(),d=h?s:0,u=h?r:0;switch(l.toUpperCase()){case"M":s=d+c(),r=u+c(),t.moveTo(s,r),a=s,o=r,l=h?"l":"L";break;case"L":s=d+c(),r=u+c(),t.lineTo(s,r);break;case"H":s=d+c(),t.lineTo(s,r);break;case"V":r=u+c(),t.lineTo(s,r);break;case"Q":{let f=d+c(),_=u+c();s=d+c(),r=u+c(),t.quadraticCurveTo(f,_,s,r);break}case"C":{let f=d+c(),_=u+c(),v=d+c(),m=u+c();s=d+c(),r=u+c(),t.bezierCurveTo(f,_,v,m,s,r);break}case"Z":t.closePath(),s=a,r=o;break;default:throw new Error("jalur: "+l)}}return t}function Vp(i,t,e=0,n=0,s=0,r=new Fn){let a=n-i/2,o=s-t/2;return e=Math.min(e,i/2,t/2),r.moveTo(a+e,o),r.lineTo(a+i-e,o),e&&r.absarc(a+i-e,o+e,e,-Math.PI/2,0),r.lineTo(a+i,o+t-e),e&&r.absarc(a+i-e,o+t-e,e,0,Math.PI/2),r.lineTo(a+e,o+t),e&&r.absarc(a+e,o+t-e,e,Math.PI/2,Math.PI),r.lineTo(a,o+e),e&&r.absarc(a+e,o+e,e,Math.PI,Math.PI*1.5),r.closePath(),r}function Yu(i,t=0,e=0,n=new Fn){return n.absarc(t,e,i,0,Math.PI*2),n}function Zc(i,t,e=new Fn,n=0){for(let s=0;s<i;s++){let r=n*ce+s/i*Math.PI*2;e[s?"lineTo":"moveTo"](t*Math.cos(r),t*Math.sin(r))}return e.closePath(),e}function Uv(i,t,e,n=.5,s=new Fn){for(let r=0;r<i;r++){let a=r/i*Math.PI*2,o=Math.PI*2/i;[[t,0],[t,o*(1-n)*.8],[t+e,o*(1-n)],[t+e,o*.92]].forEach(([l,c],h)=>s[r+h?"lineTo":"moveTo"](l*Math.cos(a+c),l*Math.sin(a+c)))}return s.closePath(),s}var Zu=(i,...t)=>(typeof i=="string"&&(i=Xc(i)),t.forEach(e=>i.holes.push(typeof e=="string"?Xc(e,new kn):e)),i),Ju={lingkar:(i,t,e)=>Yu(i,t,e,new kn),bundar:(i,t,e,n,s)=>Vp(i,t,e,n,s,new kn),segi:(i,t)=>Zc(i,t,new kn)};function qc(i,t,e,n={}){let s=new Qa(typeof i=="string"?Xc(i):i,{depth:t-(n.b?2*n.b:0),bevelEnabled:!!n.b,bevelThickness:n.b||0,bevelSize:n.b||0,bevelOffset:-(n.b||0),bevelSegments:n.b>.15?4:2,curveSegments:n.n||20});return s.translate(0,0,-t/2+(n.b||0)),Cs(s.index?s.toNonIndexed():s,e).pakaiRata()}function Jc(i,t,e,n={}){let s=n.s||64,r=document.createElement("canvas");r.width=Math.round(i*s),r.height=Math.round(t*s);let a=r.getContext("2d");a.scale(r.width/i,r.height/t),e(a,i,t);let o=new za(r);o.anisotropy=8;let l=new Vs({map:o,transparent:!0,side:Li,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});l.userData.stiker=!0;let c=new ui(new On(i,t),l);return c.userData.stiker=!0,c.receiveShadow=!0,us.add(c),Yc(c)}var kv=(i,t,e="#2b353b",n={})=>{let s=String(i).split(`
`),r=Math.max(...s.map(l=>l.length)),a=n.w||r*t*.62+t*.4,o=n.h||s.length*t*1.25;return Jc(a,o,l=>{n.latar&&(l.fillStyle=n.latar,l.fillRect(0,0,a,o)),l.fillStyle=e,l.font=`${n.tebal||700} ${t}px Atkinson, Arial, sans-serif`,l.textAlign="center",l.textBaseline="middle",s.forEach((c,h)=>l.fillText(c,a/2,o/2+(h-(s.length-1)/2)*t*1.2,a*.96))},{s:Math.min(220,60/t)})},Fv=i=>()=>(i=Math.sin(i*12.9898+4.1)*43758.5453,i-=Math.floor(i),i),Ov=(i,t,e={})=>Jc(i,t,n=>{let s=Fv(e.benih||7),r=e.c||"#8a6a42",a=e.r||Math.min(i,t)*.1;for(let o=0;o<(e.n||40);o++){let l=s()*i,c=s()*t,h=a*(.4+s());n.globalAlpha=(e.a||.5)*(.5+s()*.5),n.fillStyle=r,n.beginPath();for(let d=0;d<=9;d++){let u=d/9*Math.PI*2,f=h*(.7+s()*.5);n[d?"lineTo":"moveTo"](Math.max(0,Math.min(i,l+Math.cos(u)*f*1.3)),Math.max(0,Math.min(t,c+Math.sin(u)*f)))}n.fill()}},{s:Math.min(40,700/Math.max(i,t))});function Gp(i,t,e,n,s={}){let r=Jc(i*e*ce,t,n,s),a=new dr(i+.02,i+.02,t,28,1,!0,-e*ce/2,e*ce);return r.geometry.dispose(),r.geometry=a,r}var Bv=(i,t,e,n,s={})=>Gp(i,t,e,(r,a,o)=>{r.fillStyle=s.latar||"#fff",r.fillRect(0,0,a,o);let l=n.split(`
`),c=s.u||Math.min(o/(l.length*1.5),1.55*a/Math.max(...l.map(h=>h.length)));r.fillStyle=s.c||"#2b353b",r.font=`700 ${c}px Atkinson, Arial`,r.textAlign="center",r.textBaseline="middle",l.forEach((h,d)=>r.fillText(h,a/2,o/2+(d-(l.length-1)/2)*c*1.25+c*.06)),s.pita&&(r.fillStyle=s.pita,r.fillRect(0,o*.86,a,o*.14))},s);function zv(i=.35,t=1.6,e="plus",n="krom"){return bo(()=>{let s=i*.7;if(e==="hex")qc(Zc(6,i*1.12),s*1.1,n,{b:i*.08}).ptr(-90).di(0,s*.55,0);else if(e==="L")qc(Zu(Yu(i),Ju.segi(6,i*.52)),s*1.3,n).ptr(-90).di(0,s*.65,0),Wc(i*.6,s*.3,"gelap").di(0,s*.3,0);else{Bp([[0,0],[i,0],[i*.97,s*.35],[i*.6,s*.86],[0,s]],n,{n:28});for(let r of e==="minus"?[0]:[0,90])Fp(i*1.35,s*.4,i*.26,0,"hitam").di(0,s*.86,0).ptr(0,r,0)}Wc(i*.5,t,"besi",{n:14}).di(0,-t/2,0);for(let r=-t*.25;r>-t;r-=i*.42)zp(i*.5,i*.1,"besi").ptr(84).di(0,r,0)})}var Vv=(i=.5,t=.45,e="besi")=>bo(()=>{qc(Zu(Zc(6,i),Ju.lingkar(i*.52)),t,e,{b:i*.07}).ptr(-90).di(0,0,0)});me.enabled=!1;var Be=(...i)=>new P(...i),Gv="varying vec3 vN;varying float vZ;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vZ=-m.z;gl_Position=projectionMatrix*m;}",Hv="uniform float id;varying vec3 vN;varying float vZ;void main(){vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);gl_FragColor=vec4(n.xy,id,vZ);}",Wv=`precision highp float;uniform sampler2D tC,tN,tG;uniform vec2 px;uniform float tb,lb,ada;uniform vec3 tinta,aksen;varying vec2 u;
float luar(sampler2D t,vec4 o,float r){float h=0.;for(int i=0;i<4;i++){float a=float(i)*.7854+.39;vec2 d=vec2(cos(a),sin(a))*px*r;vec4 p=texture2D(t,u+d),q=texture2D(t,u-d);float l=abs(p.a+q.a-2.*o.a)/lb;h=max(h,smoothstep(.009,.016,l)*(1.-step(300.,o.a)*0.));}return h;}
float dalam(sampler2D t,vec4 o,float r){float h=0.;if(o.a>9000.)return 0.;for(int i=0;i<4;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a))*px*r;vec4 p=texture2D(t,u+d),q=texture2D(t,u-d);
 float n=max(length(p.rg-o.rg),length(q.rg-o.rg));float s=max(step(.25,abs(abs(p.b)-abs(o.b))),step(.25,abs(abs(q.b)-abs(o.b))));h=max(h,max(s,smoothstep(.34,.55,n)));}return h;}
float halo(sampler2D t,vec4 o,float r){if(o.b<0.)return 0.;float h=0.;for(int i=0;i<20;i++){float a=float(i)*.31416;vec2 d=vec2(cos(a),sin(a))*px*r;vec4 p=texture2D(t,u+d),q=texture2D(t,u+d*.5);if(p.b<-.1&&p.a<o.a+lb*.01)h=1.;if(q.b<-.1&&q.a<o.a+lb*.01)h=1.;}return h;}
void main(){vec4 c=texture2D(tC,u),o=texture2D(tN,u);
 float L=luar(tN,o,tb),I=dalam(tN,o,tb*.62);float g=max(L*.92,I*.5);
 c=vec4(mix(c.rgb,tinta,g),max(c.a,g));
 if(ada>.5){vec4 k=texture2D(tG,u),m=k;for(int i=0;i<8;i++){float a=float(i)*.7854;vec4 q=texture2D(tG,u+vec2(cos(a),sin(a))*px*tb);if(q.a<m.a)m=q;}
 float lihat=(fract(abs(m.b))>.25||m.a<o.a+lb*.004)?1.:0.;float l=max(luar(tG,k,tb*.8)*.62,dalam(tG,k,tb*.5)*.26)*lihat;c=vec4(mix(c.rgb,tinta,l),max(c.a,l));float hg=halo(tG,k,tb*2.7);c=vec4(mix(c.rgb,aksen,hg),max(c.a,hg));}
 float h=halo(tN,o,tb*2.7);c=vec4(mix(c.rgb,aksen,h),max(c.a,h));gl_FragColor=c;}`,Xv=new Vs({color:"#8fb2c4",transparent:!0,opacity:.13,depthWrite:!1,side:Li}),$c=class{constructor(t,e={}){Pd(this,"lapis",t=>t.userData.tembus||t.userData.asli.userData.bening&&!t.userData.stiker);let n=this.r=new zc({canvas:t,alpha:!0,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});n.outputColorSpace=hr,n.setClearColor(0,0),n.shadowMap.enabled=!0,n.shadowMap.type=mr,n.autoClear=!0,this.alat=e.alat,this.simpanAlat={},this.tinta=new se(e.tinta||"#26323a"),this.aksen=new se(e.aksen||"#e5402b"),this.s=new ur,this.kam=new Fi(20,4/3,1,4e3),this.langit=new so("#ffffff","#b9c4cb",2.15),this.s.add(this.langit),this.surya=new ao("#fffdf6",1.7),this.surya.castShadow=!0,this.surya.shadow.mapSize.set(2048,2048),this.surya.shadow.bias=-6e-4,this.surya.shadow.radius=5,this.s.add(this.surya,this.surya.target),this.lantai=new ui(new On(1,1),new eo({opacity:.2,color:"#15212a"})),this.lantai.rotation.x=-Math.PI/2,this.lantai.receiveShadow=!0,this.lantai.userData.lantai=!0,this.s.add(this.lantai);let s=r=>new zi(4,4,{type:ln,minFilter:r,magFilter:r,depthBuffer:!0});this.tC=s(Ti),this.tN=s(He),this.tG=s(He),this.kom=new Yi({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Wv,uniforms:{tC:{value:this.tC.texture},tN:{value:this.tN.texture},tG:{value:this.tG.texture},px:{value:new nt},tb:{value:1.5},lb:{value:40},ada:{value:0},tinta:{value:this.tinta},aksen:{value:this.aksen}},depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0}),this.sk=new ur,this.sk.add(new ui(new On(2,2),this.kom)),this.ok=new pr(-1,1,1,-1,0,1),this.ukur(e.w||960,e.h||720,e.ss||2)}ukur(t,e,n){this.w=t,this.h=e,this.ss=n,this.r.setPixelRatio(1),this.r.setSize(t*n,e*n,!1);for(let s of[this.tC,this.tN,this.tG])s.setSize(t*n,e*n);this.kom.uniforms.px.value.set(1/(t*n),1/(e*n)),this.kom.uniforms.tb.value=.78*n*Math.max(.8,t/960),this.kam.aspect=t/e,this.kam.updateProjectionMatrix()}pasang(t){if(this.kit!==t&&(this.kit&&this.s.remove(this.kit.akar),this.kit=t,this.s.add(t.akar),!t.siap)){t.siap=1,t.asal={};for(let[e,n]of Object.entries(t.bagian))t.asal[e]=[n.position.clone(),n.quaternion.clone()]}}cari(t){let[e,n]=t.split("@"),s=this.kit.bagian[e]||this.kit.titik[e]||this.pasangan?.[e];if(!s)throw new Error("bagian tidak ada: "+e);s.updateWorldMatrix(!0,!0);let r=new rn;if(this.kit.titik[e])return s.getWorldPosition(Be()).add(n?Be(...n.split(",").map(Number)):Be());s.traverse(o=>o.isMesh&&!o.userData.stiker&&r.expandByObject(o,!1));let a=r.isEmpty()?r.setFromObject(s).getCenter(Be()):r.getCenter(Be());return n?a.add(Be(...n.split(",").map(Number))):a}letak(t){return typeof t=="string"?this.cari(t):Be(...t)}tata(t,e=1){this.g=t;let n=this.kit,s=n.bagian;for(let[x,A]of Object.entries(s)){let[S,p]=n.asal[x];A.position.copy(S),A.quaternion.copy(p),A.visible=!0}n.akar.rotation.set(...(t.r||[0,0,0]).slice(0,3).map(x=>x*ce)),n.akar.position.set(0,0,0);let r=(x,A)=>(x||[]).forEach(S=>{if(!s[S])throw new Error("bagian tidak ada: "+S+" (ada: "+Object.keys(s).join(" ")+")");A(s[S],S)});if(t.o){for(let x of Object.values(s))x.visible=!1;r(t.o,x=>{for(let A=x;A&&A!==n.akar;A=A.parent)A.visible=!0;x.traverse(A=>{A.name&&(A.visible=!0)})})}r(t.h,x=>{x.visible=!1}),this.jejak=[];for(let[x,A]of Object.entries(t.m||{}))r([x],S=>{let p=A===1?S.userData.lepas||[0,0,0]:A,T=this.cari(x);if(p.length>3){S.quaternion.premultiply(new Oi().setFromEuler(new S.rotation.constructor((p[3]||0)*ce*e,(p[4]||0)*ce*e,(p[5]||0)*ce*e)));let R=this.cari(x);S.position.add(S.parent.worldToLocal(T.clone()).sub(S.parent.worldToLocal(R)))}S.position.add(Be(p[0],p[1],p[2]).multiplyScalar(e));let I=this.cari(x);t.j!==!1&&T.distanceTo(I)>.01&&this.jejak.push([T,I,x])});this.pasangan={},this.kelAlat&&this.s.remove(this.kelAlat),this.kelAlat=new n.akar.constructor,this.s.add(this.kelAlat),(t.a||[]).forEach(([x,A,S,p=0,T=1,I])=>{if(!this.alat[x])throw new Error("alat tidak ada: "+x);let D=this.alat[x]().akar;D.position.copy(this.letak(A)),D.scale.setScalar(T),S&&D.quaternion.setFromUnitVectors(Be(0,1,0),Be(...S).normalize()),D.quaternion.multiply(new Oi().setFromAxisAngle(Be(0,1,0),p*ce)),this.kelAlat.add(D),this.pasangan[I||x]=D});let a=new Set,o=new Set,l=(x,A)=>(x||[]).forEach(S=>{let p=s[S]||this.pasangan[S];if(!p)throw new Error("bagian tidak ada: "+S);p.traverse(T=>A.add(T))});l(t.s,a),l(t.t,o);let c=1,h=1,d=new Map;this.mesh=[],this.s.updateMatrixWorld(!0),this.s.traverseVisible(x=>{if(!x.isMesh||x.userData.lantai)return;let A,S=x.userData.gab;if(S){let p=S;A=d.get(p)||(d.set(p,c++),c-1)}else A=c++;o.has(x)&&(A=h++%900+.5),a.has(x)&&(A=-A),x.userData.idm||(x.userData.idm=new Yi({vertexShader:Gv,fragmentShader:Hv,uniforms:{id:{value:0}},side:Li})),x.userData.idm.uniforms.id.value=A,x.userData.asli||(x.userData.asli=x.material),x.userData.tembus=o.has(x),this.mesh.push(x)});let u=new rn;this.mesh.forEach(x=>u.expandByObject(x,!1)),this.kotak=u;let f=u.getCenter(Be()),_=u.getSize(Be()).length()/2,[v,m]=t.k||[30,25],g=(v-48)*ce,b=52*ce;this.surya.position.set(f.x+Math.sin(g)*Math.cos(b)*_*3,f.y+Math.sin(b)*_*3,f.z+Math.cos(g)*Math.cos(b)*_*3),this.surya.target.position.copy(f);let w=this.surya.shadow.camera;return w.left=w.bottom=-_*1.25,w.right=w.top=_*1.25,w.near=_*.5,w.far=_*6,w.updateProjectionMatrix(),this.surya.shadow.normalBias=_*.0022,this.lantai.visible=t.lantai!==!1,this.lantai.position.set(f.x,typeof t.lantai=="number"?t.lantai:t.r||t.lantai==="bawah"?u.min.y:Math.min(0,u.min.y),f.z),this.lantai.scale.setScalar(_*8),this.bidik(t),this}bidik(t){let[e=30,n=25,s=1,r=0,a=0]=t.k||[],o=this.kam,l=Be(Math.sin(e*ce)*Math.cos(n*ce),Math.sin(n*ce),Math.cos(e*ce)*Math.cos(n*ce)),c=[],h=new Set;if(t.f&&t.f.length===2&&t.f.every(Array.isArray)){let[m,g]=t.f;for(let b=0;b<8;b++)c.push(Be((b&1?m:g)[0],(b&2?m:g)[1],(b&4?m:g)[2]))}else t.f&&t.f.forEach(m=>{if(Array.isArray(m))return c.push(Be(...m));let g=this.kit.bagian[m]||this.pasangan[m];if(!g)throw new Error("fokus tidak ada: "+m);g.traverse(b=>h.add(b))});for(let m of this.mesh){if(t.f&&!h.has(m))continue;let g=m.geometry.boundingBox||(m.geometry.computeBoundingBox(),m.geometry.boundingBox);for(let b=0;b<8;b++)c.push(Be(b&1?g.max.x:g.min.x,b&2?g.max.y:g.min.y,b&4?g.max.z:g.min.z).applyMatrix4(m.matrixWorld))}if(!c.length)throw new Error("tidak ada yang dibidik");let d=new rn().setFromPoints(c).getCenter(Be()),u=new rn().setFromPoints(c).getSize(Be()).length()*3,f=Math.tan(o.fov*ce/2);for(let m=0;m<8;m++){o.position.copy(d).addScaledVector(l,u),o.up.set(0,1,0),Math.abs(n)>88&&o.up.set(-Math.sin(e*ce),0,-Math.cos(e*ce)),o.lookAt(d),o.updateMatrixWorld(!0),o.near=Math.max(.1,u*.05),o.far=u*20,o.updateProjectionMatrix();let g=9,b=-9,w=9,x=-9;for(let p of c){let T=p.clone().project(o);g=Math.min(g,T.x),b=Math.max(b,T.x),w=Math.min(w,T.y),x=Math.max(x,T.y)}let A=Be().setFromMatrixColumn(o.matrixWorld,0),S=Be().setFromMatrixColumn(o.matrixWorld,1);d.addScaledVector(A,(g+b)/2*u*f*o.aspect).addScaledVector(S,(w+x)/2*u*f),u*=Math.max((b-g)/2,(x-w)/2)/.84}u/=s;let _=Be().setFromMatrixColumn(o.matrixWorld,0),v=Be().setFromMatrixColumn(o.matrixWorld,1);d.addScaledVector(_,-r*u*f*o.aspect*2).addScaledVector(v,-a*u*f*2),this.pusat=d,this.jarak=u,this.az=e,this.el=n,this.arahkan()}arahkan(){let t=this.kam,{az:e,el:n,jarak:s,pusat:r}=this;t.position.set(r.x+Math.sin(e*ce)*Math.cos(n*ce)*s,r.y+Math.sin(n*ce)*s,r.z+Math.cos(e*ce)*Math.cos(n*ce)*s),t.up.set(0,1,0),Math.abs(n)>88&&t.up.set(-Math.sin(e*ce),0,-Math.cos(e*ce)),t.near=Math.max(.1,s*.05),t.far=s*20,t.updateProjectionMatrix(),t.lookAt(r),t.updateMatrixWorld(!0),this.kom.uniforms.lb.value=2*s*Math.tan(t.fov*ce/2)*t.aspect}potret(){let{r:t,s:e,kam:n}=this,s=this.lantai.visible,r=!1;for(let l of this.mesh)l.material=l.userData.tembus?Xv:l.userData.asli,l.userData.tembus&&(r=!0),l.userData.cs=l.castShadow,l.userData.tembus&&(l.castShadow=!1),l.userData.stiker&&l.userData.tembus&&(l.visible=!1);t.shadowMap.autoUpdate=!0,t.setRenderTarget(this.tC),t.setClearColor(0,0),t.clear(),t.render(e,n),t.shadowMap.autoUpdate=!1,this.lantai.visible=!1;let a=this.lapis;if(!this.sj){let l=new ui(new On(2,2),new Yi({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(0.,0.,0.,10000.);}",depthWrite:!1,depthTest:!1}));l.frustumCulled=!1,this.sj=new ur,this.sj.add(l)}let o=(l,c)=>{let h=[];for(let d of this.mesh)d.material=d.userData.idm,c(d)||(h.push([d,d.visible]),d.visible=!1);t.setRenderTarget(l),t.autoClear=!1,t.clear(),t.render(this.sj,this.ok),t.clearDepth(),t.render(e,n),t.autoClear=!0,h.forEach(([d,u])=>{d.visible=u})};o(this.tN,l=>!l.userData.stiker&&!a(l)),this.mesh.some(l=>a(l))&&(r=!0,o(this.tG,l=>!l.userData.stiker&&a(l)));for(let l of this.mesh)l.material=l.userData.asli,l.castShadow=l.userData.cs,l.userData.stiker&&(l.visible=!0);return this.lantai.visible=s,t.shadowMap.autoUpdate=!0,this.kom.uniforms.ada.value=r?1:0,t.setRenderTarget(null),t.setClearColor(0,0),t.clear(),t.render(this.sk,this.ok),this}px(t){let e=t.clone().project(this.kam);return[(e.x+1)/2*this.w,(1-e.y)/2*this.h]}hias(t){let e=this.g,n=this.w/960;t.save(),t.lineCap="round",t.lineJoin="round";let s=(r,a,o)=>{t.strokeStyle=o,t.lineWidth=a,t.beginPath(),r.forEach((l,c)=>t[c?"lineTo":"moveTo"](...l)),t.stroke()};for(let[r,a]of this.jejak||[]){let o=this.px(r),l=this.px(a);Math.hypot(o[0]-l[0],o[1]-l[1])<40*n||(t.setLineDash([2*n,9*n]),s([o,l],3*n,"#26323acc"),t.setLineDash([]))}for(let[r,...a]of e.p||[]){let o;if(r==="busur"){let[g,b,w,x,A]=a,S=this.letak(g),p=Be(...b).normalize(),T=Math.abs(p.y)>.9?Be(1,0,0):Be(0,1,0).cross(p).normalize(),I=p.clone().cross(T);o=Array.from({length:33},(R,D)=>{let k=(x+A*D/32)*ce;return this.px(S.clone().addScaledVector(T,w*Math.cos(k)).addScaledVector(I,w*Math.sin(k)))})}else o=[this.px(this.letak(a[0])),this.px(this.letak(a[1]))];if(r==="putus"){t.setLineDash([2*n,9*n]),s(o,3*n,"#26323acc"),t.setLineDash([]);continue}let l=11*n,c=30*n,h=o.length,d=o[h-1],u=h-2;for(;u>0&&Math.hypot(o[u][0]-d[0],o[u][1]-d[1])<c*.9;)u--;let f=Math.atan2(d[1]-o[u][1],d[0]-o[u][0]),_=[d[0]-Math.cos(f)*c*.8,d[1]-Math.sin(f)*c*.8],v=[...o.slice(0,u+1),_],m=g=>{t.beginPath(),t.moveTo(d[0]+Math.cos(f)*g,d[1]+Math.sin(f)*g);for(let b of[2.55,-2.55])t.lineTo(d[0]+Math.cos(f+b)*(c+g),d[1]+Math.sin(f+b)*(c+g));t.closePath()};s(v,l+7*n,"#fff"),m(5*n),t.fillStyle="#fff",t.fill(),t.strokeStyle="#fff",t.lineWidth=5*n,t.stroke(),s(v,l,"#e5402b"),m(0),t.fillStyle="#e5402b",t.fill(),t.strokeStyle="#e5402b",t.lineWidth=3*n,t.stroke()}t.restore()}nomor(){return(this.g.n||[]).map(t=>this.px(this.letak(t)))}jangkar(){let t=this.g;if(!(t.n||[]).length)return[];let e=this.w*this.ss,n=this.h*this.ss,s=6,r=Math.ceil(e/s),a=Math.ceil(n/s),o=Math.tan(this.kam.fov*ce/2),l=d=>{let u=new Uint16Array(e*n*4);this.r.readRenderTargetPixels(d,0,0,e,n,u);let f=new Float32Array(r*a),_=new Float32Array(r*a);for(let v=0;v<a;v++)for(let m=0;m<r;m++){let g=((n-1-Math.min(n-1,v*s))*e+Math.min(e-1,m*s))*4;f[v*r+m]=Math.abs(sa.fromHalfFloat(u[g+2])),_[v*r+m]=sa.fromHalfFloat(u[g+3])}return{id:f,z:_}},c=l(this.tN),h=this.mesh.some(d=>this.lapis(d))?l(this.tG):null;return t.n.map(d=>{let u=this.letak(d),f=this.px(u);if(typeof d!="string")return[f[0],f[1],u,1];let[_,v]=d.split("@"),m=this.kit.bagian[_]||this.pasangan[_];if(!m)return[f[0],f[1],u,1];let g=new Set,b=new Set;m.traverse(k=>{k.isMesh&&k.userData.idm&&!k.userData.stiker&&this.mesh.includes(k)&&(this.lapis(k)?b:g).add(Math.abs(k.userData.idm.uniforms.id.value))});let w=new Uint8Array(r*a),x=0;for(let k=0;k<r*a;k++)c.z[k]<9e3&&g.has(c.id[k])?(w[k]=1,x++):h&&h.z[k]<9e3&&b.has(h.id[k])&&(h.id[k]%1||h.z[k]<c.z[k]+.5)&&(w[k]=2,x++);if(!x)return[f[0],f[1],u,g.size||b.size?0:1];let A=null,S=f[0]*this.ss/s,p=f[1]*this.ss/s;for(let k=3;k<a-3;k++)for(let U=3;U<r-3;U++){let F=k*r+U;if(!w[F])continue;let V=0;for(let Q=-3;Q<4;Q++)for(let W=-3;W<4;W++)w[F+Q*r+W]&&V++;let q=Math.hypot(U-S,k-p),G=v?q+(V<12?(12-V)*.8:0):q*.55+(V<34?(34-V)*1.1:0);(!A||G<A[0])&&(A=[G,U,k,F])}if(!A)return[f[0],f[1],u,1];let T=A[1]*s/this.ss,I=A[2]*s/this.ss,R=w[A[3]]===1?c.z[A[3]]:h.z[A[3]],D=Be((T/this.w*2-1)*o*this.kam.aspect*R,(1-I/this.h*2)*o*R,-R).applyMatrix4(this.kam.matrixWorld);return[T,I,D,1]})}};var ju={};gs(ju,{blender:()=>Kv,kapasitorKotak:()=>jc,kipas:()=>Jv,ricecooker:()=>Qv,setrika:()=>$v});var{bagian:Bt,titik:QS,grup:Te,satu:cn,ulang:Ji,kotak:xe,tab:gi,bubut:ni,bola:KS,donat:ds,pipa:ai,batang:Vn,pelat:bi,bundar:Is,lingkar:qv,lubang:Qc,Lb:Kc,jalur:jS,gigi:Qu,segi:t3,teks:Mo,gambar:e3,label:i3,labelTeks:n3,sekrup:da,mur:Yv,sisip:Zv,mulai:So,Vector3:s3}=mi,jc=(i=`1,5 \xB5F
400 VAC`)=>So(()=>{Bt("kapasitor",()=>{xe(3.7,2.2,1.5,.14,"hitam"),bi(Qc(Is(1.1,1.3,.5,2.2,0),Kc.lingkar(.24,2.35,0)),.3,"hitam").di(0,0,-.5),Mo(i,.5,"#fff",{w:3.1,h:1.7}).di(-.1,0,.765),ai([[-.6,-1,0],[-.7,-1.9,.1],[-1.6,-3,.5]],.1,"merah"),ai([[.4,-1,0],[.5,-2,.1],[-.3,-3.3,.7]],.1,"merah")})}),Hp=(i,t,e,n)=>{ds(i,.28,n).di(0,0,t),ds(i*.68,.16,n).di(0,0,(t+e*2)/3+(e-t)*.12),ds(i*.3,.2,n).di(0,0,e),Ji(56,(s,r)=>{Te(()=>ai([[i*.24,0,e],[i*.6,0,e-(e-t)*.1],[i*.9,0,t+(e-t)*.5],[i,0,t]],.085,n,{s:5,n:10,tanpaUjung:1})).ptr(0,0,r)})},Jv=()=>So(()=>{Bt("alas",()=>{cn(()=>ni([[0,0],[13.2,0],[13.8,.5],[13.6,1.4],[11,2.8],[6,4],[0,4.2]],"putih")),ni([[13.3,0],[13.95,.3],[13.95,.9],[13.7,1.2]],"birum")}),Bt("tiang",()=>{bi(Is(7.2,15,2.4),5.4,"putih",{b:.7}).di(0,9.6,0),xe(5.4,5.6,.5,.4,"terang").di(0,8,2.75)}),Bt("tombol",()=>{["0","1","2","3"].forEach((i,t)=>{xe(1.05,2.6,1,.16,t?"birum":"merah").di(-1.8+t*1.2,7.6,3.2),Mo(i,.7).di(-1.8+t*1.2,9.6,3.02)})}),Bt("leher",()=>{gi(1.7,5,"abu").di(0,18.4,0),bi(Is(4.4,4.6,1.4),2.6,"putih",{b:.4}).ptr(0,90).di(0,21,-1.4)}),Te(()=>{Bt("dinamo",()=>{Te(()=>{gi(4.6,4.4,"besi",{b:.3}),Ji(14,(i,t)=>Te(()=>xe(.25,4,.3,0,"abut").di(0,0,4.62)).ptr(0,t))}).ptr(90).di(0,0,0);for(let i of[-2.75,2.75])Te(()=>{ds(3.3,.95,"tembaga"),ds(3.3,.5,"tembaga").di(0,0,i>0?.7:-.7),Ji(8,(t,e)=>Te(()=>xe(.35,2.1,2.1,.1,"kertas").di(0,3.3,0)).ptr(0,0,e))}).di(0,0,i);Te(()=>{ni([[0,0],[4.9,0],[4.9,.7],[3.4,1.5],[1.6,2.4],[1.6,3.6],[0,3.6]],"besi")}).ptr(90).di(0,0,3.6),Te(()=>{ni([[0,0],[4.9,0],[4.9,.7],[3.2,1.6],[1.4,2.2],[0,2.2]],"besi")}).ptr(-90).di(0,0,-3.6);for(let[i,t]of[[3.5,3.5],[-3.5,3.5],[3.5,-3.5],[-3.5,-3.5]])Vn([i,t,-4.2],[i,t,4.4],.22,"krom")}),Bt("as",()=>{Vn([0,0,6],[0,0,15.2],.42,"krom",{b:.1}),Vn([-.95,0,9.2],[.95,0,9.2],.14,"besi")}),Bt("kapasitor",()=>{Zv(jc()).ptr(0,180,0).di(.3,5.9,-2.2)},[0,10,0]),Bt("kabeldinamo",()=>{[["merah",-.9],["kuning",-.45],["biru",0],["putih",.45],["hitam",.9]].forEach(([i,t])=>ai([[t*1.6,-3.2,-3],[t*1.4,-4.8,-4.2],[t,-6.4,-3.4],[t*.7,-9,-1.4]],.13,i))}),Bt("tutupmotor",()=>{cn(()=>{Te(()=>ni([[5.9,0],[6.2,.2],[6.15,4.5],[5.7,7.4],[4.4,9.6],[2.2,10.7],[0,11]],"putih")).ptr(-90).di(0,0,1)}),Ji(5,i=>xe(5.6-Math.abs(i-2)*.9,.28,.2,.1,"abut").di(0,1.6-i*.8,-9.75+Math.abs(i-2)*.22))},[0,0,-17]),Bt("kenopayun",()=>{gi(.95,2,"birum",{b:.2}).di(0,6.9,-3.4),Vn([0,5.6,-3.4],[0,6,-3.4],.3,"krom")},[0,6,0]),Bt("sekruptutup",()=>{da(.42,2,"plus").ptr(-90).di(0,0,-10)},[0,0,-24]),Bt("jaringbelakang",()=>{Hp(18.6,9.4,5.2,"krom"),Te(()=>bi(Qc(qv(5),Kc.lingkar(1.7)),.3,"krom")).di(0,0,5.4)},[0,0,10]),Bt("murjaring",()=>{Te(()=>{bi(Qc(Qu(16,2.9,.35),Kc.lingkar(1.6)),.9,"birum")}).di(0,0,6.2)},[0,0,15]),Bt("baling",()=>{Ji(3,(i,t)=>Te(()=>Te(()=>bi("M-1.2 1.5C-3 5 -8.4 9 -7.4 14.2C-6.6 17 -1.5 17.4 2.6 16.2C6.4 15 6.2 9.5 3.4 5.5C2.4 4 1.6 2.6 1.2 1.5Z",.35,"birum",{b:.12})).ptr(0,26,0)).ptr(0,0,t)),Te(()=>ni([[0,1.6],[1.9,1.6],[2.6,1.1],[2.7,-1.5],[0,-1.5]],"birum")).ptr(90)},[0,0,24]).di(0,0,11),Bt("kuncibaling",()=>{Te(()=>ni([[0,1.5],[.9,1.3],[1.5,.5],[1.6,-.9],[0,-.9]],"putih")).ptr(90).di(0,0,13.8)},[0,0,33]),Bt("jaringdepan",()=>{Hp(18.6,9.7,15.4,"krom"),Te(()=>{ni([[0,.5],[3.6,.4],[4.6,0],[4.6,-.4],[0,-.4]],"putih")}).ptr(90).di(0,0,15.6)},[0,0,44]),Bt("klip",()=>{Ji(4,(i,t)=>Te(()=>xe(2.2,.8,1.7,.2,"putih").di(0,18.75,9.55)).ptr(0,0,t+45))})}).di(0,25,0),Bt("kabel",()=>{ai([[0,1,-12],[2,.5,-17],[9,.4,-21],[17,.4,-20]],.38,"terang"),Te(()=>{xe(3.4,2.4,2.4,.8,"terang");for(let i of[-.95,.95])Vn([1.6,0,i],[3.6,0,i],.24,"krom",{b:.1})}).di(18.6,1.2,-19.8).ptr(0,12)})}),Ku=(i="terang")=>Te(()=>{xe(4.2,2.6,2.6,.9,i),Ji(3,t=>xe(.25,2.7,2.7,.3,i).di(-1.2+t*.5,0,0));for(let t of[-.95,.95])Vn([2,0,t],[4,0,t],.24,"krom",{b:.1})}),$u="M-10.6 -5.2Q-11.8 -5.2 -11.8 -4V4Q-11.8 5.2 -10.6 5.2H-3Q5.4 4.9 11.6 0Q5.4 -4.9 -3 -5.2Z",$v=()=>So(()=>{Bt("tapak",()=>{Te(()=>bi($u,.9,"krom",{b:.1})).ptr(-90).di(0,.45,0),Te(()=>bi($u,.7,"besi",{b:.1})).ptr(-90).skl(.93,1,.9).di(0,1.15,0),ai([[-10,1.75,2.7],[-4,1.75,3.5],[2,1.75,2.8],[7,1.75,.9],[7.4,1.75,0],[7,1.75,-.9],[2,1.75,-2.8],[-4,1.75,-3.5],[-10,1.75,-2.7]],.5,"besi",{n:60});for(let i of[-2.7,2.7])Vn([-10,1.75,i],[-10.9,1.75,i],.2,"kuningan"),xe(.2,1.2,.8,0,"kuningan").di(-10.9,2.2,i);for(let[i,t]of[[-7.6,0],[4.6,0]])gi(.6,2,"besi").di(i,2.4,t)}),Bt("termostat",()=>{xe(4.6,.3,1.5,.05,"besi").di(-.6,1.8,0);for(let i of[-1.6,0,1])gi(.5,.7,"gading").di(i,2.3,0),xe(1.7,.12,.9,0,"kuningan").di(i-.3,2.72,0);gi(.32,3.2,"krom").di(1,4.3,0),xe(2.4,.14,.7,0,"tembaga").di(-2.6,2.3,0)},[0,6,0]),Bt("thermofuse",()=>{Vn([-8.6,2.3,1.2],[-3.2,2.3,1.2],.34,"gading",{b:.1}),Vn([-7,2.3,1.2],[-4.8,2.3,1.2],.37,"kuning",{b:.1}),ai([[-3.3,2.3,1.2],[-2.6,2.5,.8],[-2.2,2.8,.2]],.09,"krom"),ai([[-8.5,2.3,1.2],[-9.6,2.4,1.9],[-10.8,2.7,2.6]],.09,"krom"),xe(.5,.5,1.6,.05,"besi").di(-5.9,2,1.2)},[0,6,4]),Bt("badan",()=>{cn(()=>{Te(()=>bi($u,3,"biru",{b:.7})).ptr(-90).skl(.97,1,.95).di(0,3.1,0)}),cn(()=>{ai([[-9.2,3.6,0],[-10.2,6.6,0],[-8.8,9.4,0],[-4.6,10.4,0],[1,10.2,0],[4.6,8.4,0],[6,5.2,0],[6.2,3.4,0]],1.5,"putih",{n:70,s:20}).skl(1,1,.92)}),ai([[-7,11.7,0],[-4.4,11.9,0],[0,11.75,0]],.3,"birum")},[0,12,0]),Bt("kenop",()=>{gi(2.1,1,"putih",{b:.25}).di(1,5.1,0),xe(.35,.3,1.5,.1,"merah").di(1,5.65,1)},[0,17,0]),Bt("tutupbelakang",()=>{cn(()=>{xe(1.6,5,5.2,.7,"terang").di(-11.2,4.4,0)}),xe(.5,2.4,2.6,.3,"abu").di(-12,5,0)},[-9,0,0]),Bt("sekrupbelakang",()=>{da(.38,1.6).ptr(0,0,90).di(-12.05,2.7,1.7),da(.38,1.6).ptr(0,0,90).di(-12.05,2.7,-1.7)},[-14,0,0]),Bt("kabel",()=>{ni([[0,0],[.95,0],[.6,4],[0,4]],"hitam").ptr(0,0,80).di(-11.9,5.2,0),ai([[-15.6,5.8,0],[-19,5.4,0],[-23,1.6,2],[-22,.5,8],[-14,.45,11],[-6,.45,11.5]],.42,"hitam",{n:70})}),Bt("steker",()=>Ku("hitam").di(-3.8,1.35,11.6)),Bt("kabeldalam",()=>{ai([[-10.6,4.8,.5],[-9.8,4.3,1.6],[-10.4,3,2.7]],.2,"biru"),ai([[-10.6,4.8,-.5],[-9.6,4.6,-1.4],[-10.6,3,-2.7]],.2,"cokelat")})}),Qv=()=>So(()=>{Bt("badan",()=>{cn(()=>ni([[12.2,.9],[13.2,1.6],[13.7,6],[13.7,19.6],[13.3,20.2],[11.6,20.2],[11.6,19.4],[11.4,5],[10.4,3.4],[2.2,3.4]],"putih")),ds(13.72,.2,"birum").ptr(90).di(0,17.6,0);for(let i of[-1,1])bi(Is(5,2,.9),2.2,"birum",{b:.3}).ptr(0,90).di(i*14.2,15.4,0)}),Bt("panel",()=>{bi(Is(8,9,1.6),1.4,"terang",{b:.4}).di(0,8.6,13.4),xe(3.6,2,.8,.3,"biru").di(0,6.6,14.3);for(let[i,t,e]of[[11.4,"oranye","COOK"],[9.6,"hijau","WARM"]])gi(.35,.3,t).ptr(90).di(-2,i,14.15),Mo(e,.85).di(1,i,14.13)}),Bt("pelatpemanas",()=>{ni([[2,4.4],[2.4,4.9],[8.4,5.2],[8.9,4.8],[8.9,3.9],[2,3.9],[2,4.4]],"krom"),ds(5.6,.12,"abut").ptr(90).di(0,5.1,0)}),Bt("sensor",()=>{gi(1.7,1.5,"besi",{b:.25}).di(0,5.1,0),gi(1.1,.1,"abut").di(0,5.9,0);for(let i of[3.7,4.1])ds(1.2,.1,"gelap").ptr(86).di(0,i,0)},[0,6,0]),Bt("panci",()=>{cn(()=>ni([[0,5.5],[8.6,5.6],[10,6.6],[10.9,9],[11.1,19.6],[12.4,19.9],[12.4,20.3],[10.7,20.3],[10.5,9.2],[9.6,7],[8.4,6],[0,5.9]],"besi")),ni([[10.62,19.6],[10.45,9.2],[9.55,7.1],[8.3,6.05],[0,5.95]],"gelap")},[0,22,0]),Bt("tutup",()=>{cn(()=>ni([[0,25.4],[5,25],[10,23.4],[13,21.4],[13.4,20.5],[0,20.5]],"putih")),xe(9,1.5,2.4,.6,"birum").di(0,26,0);for(let i of[-3.6,3.6])xe(1.6,1.6,2,.3,"birum").di(i,25,0);gi(1,.8,"abu",{b:.2}).di(0,24.2,-7)},[0,34,0]),Bt("tutupbawah",()=>{cn(()=>ni([[0,0],[10.6,0],[11.9,.4],[12.3,.9],[0,.9]],"terang"));for(let i of[30,150,270])Te(()=>gi(1.2,.8,"karet",{b:.2}).di(9,-.3,0)).ptr(0,i);Ji(9,i=>xe(.35,.1,5,0,"gelap").di(-3.2+i*.8,-.02,0))},[0,-14,0]),Bt("sekrupbawah",()=>{for(let i of[90,210,330])Te(()=>da(.4,1.6).ptr(180).di(9.4,-.05,0)).ptr(0,i)},[0,-21,0]),Bt("ruangbawah",()=>{ni([[2.4,3.3],[11.2,3.3],[11.2,3.1],[2.4,3.1]],"besi");for(let[i,t]of[[-6.6,2.4],[-6.6,-2.4]])xe(1.5,.9,1,.1,"gading").di(i,2.6,t),gi(.3,.5,"kuningan").di(i,2,t);xe(3.4,1.1,3.4,.1,"hitam").di(6.8,2.5,4.4)}),Bt("thermofuse",()=>{Vn([-3.6,2.2,-4.6],[3.6,2.2,-4.6],.36,"gading",{b:.1}),Vn([-1.3,2.2,-4.6],[1.3,2.2,-4.6],.42,"krom",{b:.1}),ai([[-3.5,2.2,-4.6],[-5,2.2,-4.4],[-6.5,2,-2.6]],.13,"krom"),ai([[3.5,2.2,-4.6],[5.6,2.2,-2.6],[6.6,2.1,2.6]],.2,"merah")},[0,-5,0]),Bt("klem",()=>{xe(1,.16,2.4,0,"besi").di(0,1.75,-4.6),da(.3,1.2).ptr(180).di(0,1.65,-3.7)},[0,-9,0]),Bt("kabelbawah",()=>{ai([[-6.6,2,2.4],[-3,1.9,5.4],[3,2,6],[5.4,2.2,5]],.22,"biru"),ai([[-6.6,2,-2.4],[-8.8,2,0],[-9.6,2,3],[-6,1.8,8]],.22,"cokelat")}),Bt("kabel",()=>{ai([[0,3,-13.4],[0,2.4,-16],[4,.6,-19],[12,.5,-20],[17,.5,-18]],.42,"terang"),Ku("terang").di(19,1.35,-17).ptr(0,-18)})}),Kv=()=>So(()=>{Bt("mesin",()=>{cn(()=>{Te(()=>bi(Qc(Is(17,15,4),Kc.bundar(15.4,13.4,3.4)),12,"putih",{b:.3})).ptr(-90).di(0,7,0),Te(()=>bi(Is(16.8,14.8,4),.8,"putih",{b:.3})).ptr(-90).di(0,12.6,0),ni([[8.2,12.4],[7,15.4],[6.2,16.4],[4.4,16.4]],"putih")}),ni([[4.4,16.4],[4.2,14.6],[0,14.6]],"terang"),bi(Is(11,5.6,1),.5,"birum").di(0,6.6,7.4),["OFF","1","2","P"].forEach((i,t)=>{xe(2.1,2.8,.9,.25,t?"putih":"merah").di(-3.75+t*2.5,6.2,7.9),Mo(i,.8).di(-3.75+t*2.5,8.6,7.67)})}),Bt("kopling",()=>{Te(()=>bi(Qu(8,1.9,.55),1.5,"karet",{b:.1})).ptr(-90).di(0,15.9,0),gi(.55,.5,"krom").di(0,16.8,0)},[0,5,0]),Bt("asmotor",()=>{gi(.42,3,"krom").di(0,14.8,0)},[0,0,0]),Bt("dudukan",()=>{cn(()=>ni([[3.6,16.6],[6.4,16.6],[6.7,17],[6.9,20],[6.5,20.4],[5.8,20.4],[5.8,18.4],[3.6,18.4],[3.6,16.6]],"birum")),Ji(20,(i,t)=>Te(()=>xe(.3,2.8,.5,.1,"birum").di(0,18.6,6.85)).ptr(0,t))},[0,3,0]),Bt("pisau",()=>{ni([[0,18.5],[4.9,18.5],[5.2,18.8],[5.2,19.5],[3.4,19.7],[1.6,20.6],[.9,21.6],[0,21.6]],"abu"),gi(.4,1.6,"krom").di(0,22,0);for(let[i,t]of[[0,24],[180,24],[90,-14],[270,-14]])Te(()=>Te(()=>bi("M0 -.6H2.6L3.6 .5L2.4 .6H0Z",.14,"krom")).ptr(-90+t*.2,0,0).ptr(-90,t>0?-t:14,0)).ptr(0,i).di(0,22.4,0);Yv(.75,.6,"krom").di(0,23,0),Te(()=>bi(Qu(8,1.7,.5),1.2,"karet")).ptr(-90).di(0,17.6,0)},[0,13,0]),Bt("seal",()=>{ds(5.05,.32,"merah").ptr(90).di(0,19.9,0)},[0,21,0]),Bt("gelas",()=>{cn(()=>ni([[5.3,20.2],[5.7,20.6],[6.2,26],[7.6,40],[7.9,40.6],[7.5,40.6],[5.9,26],[5.2,20.8]],"kaca")),Ji(5,i=>{Mo(String((i+1)*300),.9,"#4180c8").di(-1.4,24.4+i*3,6.3+i*.3).ptr(-6),xe(1.6,.12,.05,0,"biru").di(.8,24.4+i*3,6.36+i*.3)}),ai([[7.2,37.4,0],[10.4,38,0],[12,35,0],[11.4,28,0],[8.8,24,0],[6.3,24,0]],.8,"kaca",{n:60})},[0,28,0]),Bt("tutup",()=>{cn(()=>ni([[0,43.4],[2.6,43.4],[2.8,42],[7.4,41.8],[8.1,41.2],[8.1,40.4],[0,40.4]],"biru"))},[0,40,0]),Bt("tutupbawah",()=>{Te(()=>bi(Is(16,14,4),.9,"abu",{b:.2})).ptr(-90).di(0,.6,0);for(let[i,t]of[[-6,5],[6,5],[-6,-5],[6,-5]])gi(1,.8,"karet",{b:.2}).di(i,-.1,t);Ji(8,i=>xe(.4,.2,5,0,"gelap").di(-2.8+i*.8,.1,0))},[0,-13,0]),Bt("sekrupbawah",()=>{for(let[i,t]of[[-7,0],[7,0]])da(.38,1.6).ptr(180).di(i,.1,t)},[0,-19,0]),Bt("motor",()=>{Te(()=>{xe(9,4.6,9,.3,"besi").di(0,6.4,0),Ji(6,i=>xe(9.04,.06,9.04,0,"gelap").di(0,4.6+i*.7,0));for(let i of[-3,3])xe(1.8,7,5.4,.8,"tembaga").di(i,6.4,0);gi(2.4,4.8,"abut").di(0,6.4,0),gi(1.2,1.7,"tembaga").di(0,2.9,0),Ji(14,(i,t)=>Te(()=>xe(.08,1.72,.1,0,"gelap").di(0,2.9,1.2)).ptr(0,t)),xe(11,.8,3,.2,"besi").di(0,1.7,0),xe(11,.8,3,.2,"besi").di(0,10.6,0)})}),Bt("karbon",()=>{for(let i of[-1,1])xe(1.4,.8,.9,.05,"hitam").di(i*1.95,2.9,0)},[0,0,0]),Bt("rumahkarbon",()=>{for(let i of[-1,1])xe(3,1.3,1.4,.1,"kuningan").di(i*3.6,2.9,0),Ji(5,t=>ds(.35,.07,"krom").ptr(0,90).di(i*(3.2+t*.35),2.9,0)),ai([[i*5,2.9,0],[i*6,3.4,.6],[i*6.2,5,1.6]],.16,i>0?"biru":"merah")}),Bt("kabel",()=>{ai([[0,2.4,-7.4],[0,1.6,-10],[5,.5,-13],[13,.5,-13]],.4,"terang"),Ku("terang").di(15,1.35,-13)})});var id={};gs(id,{dispenser:()=>uy,fitting:()=>oy,jam:()=>hy,kabel:()=>ay,lampuled:()=>ly,mcb:()=>sy,remote:()=>cy,saklar:()=>ny,steker:()=>ry,stopkontak:()=>iy});var{bagian:Nt,titik:jv,grup:De,satu:yn,ulang:Js,kotak:he,tab:ze,bubut:Mi,bola:r3,donat:th,pipa:Gn,batang:Xp,pelat:Ve,bundar:Ai,lingkar:ed,lubang:Hn,Lb:Wn,jalur:ty,gigi:qp,segi:ey,teks:To,gambar:a3,label:o3,labelTeks:l3,sekrup:vn,mur:c3,sisip:h3,mulai:fs,Vector3:Wp}=mi,hn=(i,t,e=.2,n=1)=>{Gn(i,e,t);let s=new Wp(...i.at(-2)),r=new Wp(...i.at(-1)),a=r.clone().sub(s).normalize().multiplyScalar(n).add(r);Xp(i.at(-1),a.toArray(),e*.55,"tembaga",{b:e*.2})},Yp=()=>{Nt("tembok",()=>{Ve(Hn(Ai(24,20,.01),Wn.bundar(7.2,7.2,.8)),2.4,"tembok").di(0,0,-1.2)}),Nt("dos",()=>{yn(()=>{for(let[i,t,e,n]of[[0,3.55,7.1,.2],[0,-3.55,7.1,.2],[3.55,0,.2,7.1],[-3.55,0,.2,7.1]])he(e,n,4.6,0,"oranye").di(i,t,-2.3);he(7.1,7.1,.2,0,"oranye").di(0,0,-4.6)});for(let i of[-1,1])ze(.45,3.4,"oranye").ptr(90).di(i*3,0,-1.8)})},iy=()=>fs(()=>{Yp(),Nt("kabelfasa",()=>hn([[-1.2,3,-4.4],[-1.6,1.6,-3.2],[-2.2,.4,-2.5]],"hitam",.24,.7),[0,0,0]),Nt("kabelnetral",()=>hn([[1.2,3,-4.4],[1.6,1.6,-3.2],[2.2,.4,-2.5]],"biru",.24,.7)),Nt("kabeltanah",()=>hn([[0,3.2,-4.4],[0,2.6,-3.2],[0,2.2,-2.5]],"kuning",.24,.7)),Nt("mesin",()=>{Ve(Hn(Ai(7.6,7.6,.4),Wn.lingkar(2.55)),.16,"krom").di(0,0,.1),De(()=>{Mi([[0,-2.6],[2.6,-2.6],[2.75,-2.4],[2.75,.3],[2.4,.3],[2.3,-1.2],[0,-1.2]],"putih")}).ptr(90);for(let i of[-1,1])ze(.3,.1,"hitam").ptr(90).di(i*.95,0,-1.14),he(.35,1,1.2,.05,"krom").di(0,i*2.35,-.4),he(1.3,1.3,1.1,.12,"kuningan").di(i*2.3,0,-2.1),vn(.3,.7,"plus").ptr(0,0,i*-90).di(i*3.02,0,-2.1);he(1.2,.8,1.1,.12,"kuningan").di(0,2.6,-2.1),vn(.28,.6,"plus").di(0,3.1,-2.1);for(let i of[-1,1])vn(.32,1.6,"plus").ptr(90).di(i*3.2,-2.9,.2)},[0,0,8]),Nt("cakar",()=>{for(let i of[-1,1])De(()=>{he(.9,.16,2.2,0,"krom").di(0,0,-1.2),he(.9,.9,.16,0,"krom").di(0,i*.4,-2.3)}).di(-2.6,i*2.6,0)},[0,0,8]),Nt("tutup",()=>{Ve(Hn(Ai(8.6,8.6,.9),Wn.lingkar(2.3)),.9,"putih",{b:.2}).di(0,0,.65),De(()=>{Mi([[2.3,1],[2.3,-1],[.32,-1.05],[0,-1.05]],"terang")}).ptr(90);for(let i of[-1,1])ze(.3,.1,"hitam").ptr(90).di(i*.95,0,-.98);vn(.3,.3,"plus").ptr(90).di(0,0,-.98);for(let i of[-1,1])he(.3,.8,1,.05,"krom").di(0,i*2.15,-.3)},[0,0,18])}),ny=()=>fs(()=>{Yp(),Nt("kabelfasa",()=>hn([[-1.2,3,-4.4],[-1.5,1.8,-3],[-1.4,.6,-2.4]],"hitam",.24,.7)),Nt("kabellampu",()=>hn([[1.2,3,-4.4],[1.5,1.8,-3],[1.4,.6,-2.4]],"cokelat",.24,.7)),Nt("mesin",()=>{Ve(Hn(Ai(7.6,7.6,.4),Wn.bundar(4.2,4.8,.2)),.16,"krom").di(0,0,.1),he(4.1,4.7,2.4,.15,"putih").di(0,0,-1.1);for(let i of[-1,1])he(1.1,1.2,.9,.1,"kuningan").di(i*1.4,0,-2.4),vn(.28,.6).di(i*1.4,.62,-2.4),vn(.32,1.6).ptr(90).di(i*3.1,0,.2);he(1.6,2.4,.7,.1,"terang").di(0,0,.3).ptr(10)},[0,0,8]),Nt("bingkai",()=>{Ve(Hn(Ai(8.6,8.6,.9),Wn.bundar(5.6,5.6,.3)),.9,"putih",{b:.2}).di(0,0,.65)},[0,0,14]),Nt("tuas",()=>{Ve(Ai(5.4,5.4,.3),.7,"gading",{b:.12}).ptr(5).di(0,0,1),ze(.16,.1,"merah").ptr(90).di(0,2,1.2)},[0,0,20])}),sy=()=>fs(()=>{Nt("kotakmcb",()=>{Ve(Hn(Ai(22,18,1),Wn.bundar(14,7,.2)),7,"putih",{b:.3}),he(21,17,.3,.5,"terang").di(0,0,-3.6)}),Js(4,i=>Nt("mcb"+(i+1),()=>{De(()=>{he(3.4,8.2,5.6,.15,"gading"),he(3.4,4.4,1.6,.15,"gading").di(0,0,3.4),Ve(Ai(1.5,1.8,.3),.9,"gelap",{b:.1}).di(0,.6,4.5),To(i?"10A":"6A",.8).di(0,-1.4,4.24),To("ON",.55,"#46a266").di(0,1.85,4.24);for(let t of[3.3,-3.3])vn(.4,.5).ptr(90).di(0,t,2.8)}).di(-5.2+i*3.5,0,0)}))}),ry=()=>fs(()=>{Nt("kabel",()=>{Gn([[-3.4,0,0],[-7,0,0],[-12,.2,1.6],[-18,0,5]],.42,"putih")}),Nt("urat",()=>{hn([[-3.4,.1,.16],[-2.2,.2,.7],[-.6,.3,.95]],"cokelat",.2,.6),hn([[-3.4,.1,-.16],[-2.2,.2,-.7],[-.6,.3,-.95]],"biru",.2,.6)}),Nt("depan",()=>{yn(()=>{De(()=>Mi([[0,0],[2.05,0],[2.2,.2],[2.2,1.4],[0,1.4]],"hitam")).ptr(0,0,-90).di(1.4,0,0)}),Ve(ty("M-4.2 -.6H1.5V-2.1L1.4 -2.1V-2.1Q-1.6 -2 -2.4 -1L-4.2 -.9Z"),3.4,"hitam",{b:.2}).di(0,0,0);for(let i of[-.95,.95])Xp([2.8,0,i],[5,0,i],.24,"krom",{b:.1})}),Nt("terminal",()=>{for(let i of[-.95,.95])he(1.7,.7,.85,.08,"kuningan").di(.4,-.1,i),vn(.27,.5).di(.7,.3,i)}),Nt("klem",()=>{he(.7,.3,2.6,.05,"krom").di(-3,.55,0);for(let i of[-1,1])vn(.24,1).di(-3,.72,i*.95)},[0,3,0]),Nt("tutup",()=>{yn(()=>{Ve("M-4.2 .9L-2.4 1Q-1.6 2 1.4 2.1V-.2H-4.2Z",3.4,"hitam",{b:.2})})},[0,6,0]),Nt("sekruptutup",()=>{vn(.36,2.6).di(-1,1.7,0)},[0,10,0])}),ay=()=>fs(()=>{Nt("kabelkiri",()=>{Gn([[-3,0,0],[-8,0,0],[-15,.4,1]],.5,"putih"),hn([[-3,0,.22],[-1.8,.1,.5],[-.4,0,.5]],"cokelat",.2,1.8),hn([[-3,0,-.22],[-1.8,.1,-.5],[-.4,0,-.5]],"biru",.2,1.8)},[-3,0,0]),Nt("kabelkanan",()=>{Gn([[3,0,0],[8,0,0],[15,.4,-1]],.5,"putih"),hn([[3,0,.22],[1.8,.1,.5],[.4,0,.5]],"cokelat",.2,1.8),hn([[3,0,-.22],[1.8,.1,-.5],[.4,0,-.5]],"biru",.2,1.8)},[3,0,0]),Nt("puntir",()=>{for(let i of[-.5,.5])for(let t of[0,180])Gn(Array.from({length:26},(e,n)=>{let s=n/25,r=(s*1440+t)*Math.PI/180;return[-1.5+s*3,Math.cos(r)*.13,i+Math.sin(r)*.13]}),.1,"tembaga",{n:90,s:8})}),Nt("terminalwago",()=>{for(let i of[-1.1,1.1]){he(2.4,1,1.7,.12,"kaca").di(0,0,i);for(let t of[-.6,.6])he(.95,.3,1.5,.1,"oranye").di(t,.62,i)}},[0,4,0]),Nt("selongsong",()=>{for(let[i,t]of[[-.5,"biru"],[.5,"merah"]])ze(.34,4.6,t).ptr(0,0,90).di(0,0,i)}),Nt("bungkus",()=>{De(()=>Mi([[.5,-3.6],[.9,-3],[.95,0],[.9,3],[.5,3.6]],"hitam")).ptr(0,0,90).skl(1,.9,1.25),Js(7,i=>th(.95,.05,"gelap").ptr(12,90,0).skl(1.2,.92,1).di(-2.6+i*.86,0,0))})}),oy=()=>fs(()=>{Nt("kabel",()=>{Gn([[0,9.4,0],[0,14,0],[.3,22,0]],.4,"putih"),hn([[-.16,9.4,0],[-.6,8,0],[-1,6.6,0]],"cokelat",.2,.6),hn([[.16,9.4,0],[.6,8,0],[1,6.6,0]],"biru",.2,.6)}),Nt("tutup",()=>{yn(()=>Mi([[2.15,4.6],[2.2,6],[1.9,7.8],[1,9],[.75,9.8],[.5,9.8],[.5,8.8],[1.6,7.6],[1.9,5.8],[1.9,4.6]],"hitam"))},[0,8,0]),Nt("inti",()=>{Mi([[0,3.4],[1.75,3.4],[1.75,5.2],[0,5.2]],"gading");for(let i of[-1,1])he(.9,.8,1.3,.08,"kuningan").di(i*1,5.6,0),vn(.27,.5).ptr(0,0,-i*90).di(i*1.45,5.6,0);he(.7,.12,1.6,0,"kuningan").ptr(0,0,14).di(0,3.2,0),Mi([[1.55,3.4],[1.6,.6],[1.5,.6],[1.45,3.4]],"kuningan")}),Nt("selubung",()=>{yn(()=>Mi([[2.15,4.5],[2.2,4.2],[2.2,0],[1.75,0],[1.75,4.5],[2.15,4.5]],"hitam")),Js(16,(i,t)=>De(()=>he(.3,2.8,.25,.08,"hitam").di(0,2.4,2.2)).ptr(0,t))},[0,-5,0]),Nt("lampu",()=>{De(()=>{ze(.4,.4,"kuningan").di(0,2.9,0),Mi([[0,2.7],[.9,2.6],[1.3,2.2],[1.33,.2],[1.2,0],[0,0]],"krom");for(let i=.35;i<2.2;i+=.42)th(1.33,.1,"krom").ptr(85).di(0,i,0);Mi([[1.25,0],[1.6,-.5],[2.6,-3.2],[3,-4.4],[0,-4.4]],"terang"),yn(()=>Mi([[3,-4.4],[3.2,-5.4],[3,-7],[2.2,-8.4],[0,-9.1]],"kertas"))})},[0,-14,0])}),ly=()=>fs(()=>{Nt("kap",()=>{yn(()=>Mi([[2.85,7.4],[3.2,8.4],[3.3,9.6],[3,11.4],[2,12.8],[0,13.4]],"kertas/.85"))},[0,6,0]),Nt("papanled",()=>{De(()=>Ve(ed(2.55),.16,"putih")).ptr(-90).di(0,7.2,0),Js(9,(i,t)=>De(()=>he(.42,.14,.34,.03,i===3?"kotor":"kuning").di(0,7.34,1.9)).ptr(0,t)),ze(.13,.1,"hitam").di(0,7.4,0),jv("ledmati",1.9*Math.sin(120*Math.PI/180),7.4,1.9*Math.cos(120*Math.PI/180))},[0,3,0]),Nt("badan",()=>{yn(()=>Mi([[1.3,2.8],[1.7,3.3],[2.6,6],[2.9,7.4],[2.7,7.4],[2.4,6],[1.4,3.4]],"terang"))}),Nt("ulir",()=>{Mi([[0,0],[.4,0],[.5,.25],[1.1,.5],[1.33,.9],[1.33,2.8],[0,2.8]],"krom");for(let i=1;i<2.8;i+=.42)th(1.33,.1,"krom").ptr(85).di(0,i,0)})}),cy=()=>fs(()=>{let i=Ai(5,17,1.2);Nt("tutupbawah",()=>{yn(()=>{Ve(Ai(5,17,1.2),.3,"hitam").di(0,0,-1),Ve(Hn(Ai(5,17,1.2),Wn.bundar(4.6,16.6,1)),.9,"hitam").di(0,0,-.5)})}),Nt("pcb",()=>{Ve(Ai(4.4,15.8,.8),.16,"pcb").di(0,0,-.35);for(let[t,e]of td())ze(.36,.04,"gelap").ptr(90).di(t,e,-.25),he(.05,.7,.05,0,"emas").di(t,e,-.22);he(1.4,1,.3,.05,"hitam").di(.8,-5.6,-.15),he(.8,1.1,.5,.1,"birum").di(0,8,-.1)},[0,0,5]),Nt("karet",()=>{Ve(Ai(4.3,15.4,.8),.2,"abu").di(0,0,-.02),td().forEach(([t,e,n,s])=>De(()=>ze(s||.42,.7,n||"terang",{b:.1})).ptr(90).di(t,e,.38))},[0,0,10]),Nt("tutupatas",()=>{Ve(Hn(Ai(5,17,1.2),...td().map(([t,e,,n])=>Wn.lingkar((n||.42)+.08,t,e))),.5,"gelap",{b:.1}).di(0,0,.22)},[0,0,16]),Nt("tutupbaterai",()=>{Ve(Ai(3.8,6.6,.5),.3,"gelap",{b:.08}).di(0,-4.6,-1.3),Js(3,t=>he(1.6,.12,.1,0,"hitam").di(0,-2.4-t*.4,-1.5))},[0,0,-8]),Nt("baterai",()=>{for(let[t,e]of[[-.85,1],[.85,-1]])ze(.72,4.9,"kuning",{b:.06}).di(t,-4.6,-.9),ze(.73,1.4,"hitam").di(t,-4.6+e*1.75,-.9),ze(.25,.2,"krom").di(t,-4.6+e*2.55,-.9)},[0,0,-4])}),td=()=>{let i=[[-1.4,7,"merah"],[1.4,7]];for(let t=0;t<4;t++)for(let e=-1;e<2;e++)i.push([e*1.4,5.4-t*1.25]);i.push([0,-1.3,"biru",.7],[-1.5,-1.3],[1.5,-1.3],[0,.2-.05],[0,-2.8]);for(let t of[-1.4,0,1.4])i.push([t,-4.4],[t,-5.8,t?"hijaum":"kuning"]);return i},hy=()=>fs(()=>{Nt("kaca",()=>{De(()=>Ve(ed(12.6),.2,"kaca",{n:60})).di(0,0,2.6)},[0,0,26]),Nt("bingkai",()=>{De(()=>Mi([[12.4,-1.6],[14.4,-1.6],[15,-.6],[14.8,1.8],[13.6,3],[12.6,2.6],[12.4,1.2]],"biru",{n:90})).ptr(90)}),Nt("pelat",()=>{De(()=>Ve(Hn(ed(12.8),Wn.lingkar(.5)),.3,"kertas",{n:60})),Js(60,(i,t)=>De(()=>he(i%5?.12:.4,i%5?.7:1.4,.06,0,"gelap").di(0,i%5?11.7:11.3,.2)).ptr(0,0,t)),[12,3,6,9].forEach((i,t)=>To(String(i),2.6).di([0,8.6,0,-8.6][t],[8.6,0,-8.6,0][t],.18))}),Nt("jarumjam",()=>{De(()=>Ve("M-.6 -1.6H.6L.5 5.6L0 6.6L-.5 5.6Z",.14,"hitam")).ptr(0,0,-305).di(0,0,1.1),De(()=>ze(.7,.24,"hitam")).ptr(90).di(0,0,1.1)},[0,0,8]),Nt("jarummenit",()=>{De(()=>Ve("M-.45 -2H.45L.35 9L0 10L-.35 9Z",.14,"hitam")).ptr(0,0,-60).di(0,0,1.45),De(()=>ze(.6,.24,"hitam")).ptr(90).di(0,0,1.45)},[0,0,13]),Nt("jarumdetik",()=>{De(()=>Ve("M-.14 -3H.14V10.6H-.14Z",.1,"merah")).ptr(0,0,-200).di(0,0,1.75),De(()=>ze(.4,.3,"merah")).ptr(90).di(0,0,1.75)},[0,0,18]),Nt("murjam",()=>{De(()=>{Ve(Hn(ey(6,.75),Wn.lingkar(.42)),.3,"kuningan")}).di(0,0,.4)},[0,0,4]),Nt("mesinjam",()=>{he(5.6,5.6,1.6,.25,"hitam").di(0,0,-1.1),De(()=>ze(.4,1.2,"kuningan")).ptr(90).di(0,0,.3),De(()=>ze(.18,2,"krom")).ptr(90).di(0,0,1),De(()=>Ve(qp(20,.7,.12),.4,"putih")).di(-1.6,1.4,-2.1),he(5,1.9,.3,.1,"gelap").di(0,-1.4,-1.95),To("+   AA   -",.7,"#fff").ptr(0,180).di(0,.2,-1.93)},[0,0,-9]),Nt("bateraijam",()=>{ze(.72,4.9,"kuning",{b:.06}).ptr(0,0,90).di(0,-1.4,-2.2),ze(.73,1.4,"hitam").ptr(0,0,90).di(1.75,-1.4,-2.2),ze(.25,.2,"krom").ptr(0,0,90).di(2.55,-1.4,-2.2)},[0,0,-16])}),uy=()=>fs(()=>{Nt("badan",()=>{yn(()=>{he(1.2,40,28,.4,"putih").di(-14.4,20,0),he(1.2,40,28,.4,"putih").di(14.4,20,0),he(30,3,28,.8,"putih").di(0,40,0),he(30,2,28,.6,"putih").di(0,1,0),Ve(Hn(Ai(28,38,.3),Wn.bundar(24,17,1.4,0,-6)),1,"putih").di(0,20,13.4)});for(let i of[-1,1])ze(.5,.2,i>0?"merah":"hijau").ptr(90).di(i*3,34.6,14);To("HOT",1.1).di(6,34.6,13.95)}),Nt("relung",()=>{he(24,17,.6,.2,"terang").di(0,14,7),he(24,.6,7,.2,"terang").di(0,5.6,10),Js(9,i=>he(.6,.3,6,.1,"abut").di(-10+i*2.5,6.1,10.4))}),Nt("kran",()=>{for(let[i,t]of[[-6,"biru"],[6,"merah"]])De(()=>ze(1,4,"putih",{b:.2})).ptr(90).di(i,24,14.5),ze(.8,3,"putih",{b:.2}).di(i,22.6,16.4),he(1.8,.9,3.6,.3,t).di(i,25.4,16.6).ptr(-12)}),Nt("galon",()=>{yn(()=>Mi([[0,41],[2.6,41],[2.8,44],[6,46.4],[12.6,50],[13.4,52],[13.4,58],[12.8,59],[12.8,61],[13.4,62],[13.4,74],[12.4,76],[0,76]],"birum/.55")),Mi([[0,41.4],[2.4,41.4],[6,46.8],[12.6,50.6],[13,58],[13,66],[0,66]],"air")},[0,14,0]),Nt("tutupbelakang",()=>{Ve(Ai(28,37,.5),.5,"abu").di(0,20,-14),Js(10,i=>he(14,.35,.1,0,"gelap").di(0,27+i*.9,-14.3))},[0,0,-22]),Nt("sekrupbelakang",()=>{for(let i of[-12.6,12.6])for(let t of[4,36])vn(.45,1.8).ptr(-90).di(i,t,-14.3)},[0,0,-30]),Nt("tangki",()=>{yn(()=>Mi([[0,14],[5.2,14],[5.8,14.6],[5.8,27.4],[5.2,28],[0,28]],"krom")),Gn([[0,28,0],[0,32,0],[0,37,0]],.7,"putih"),Gn([[4,27,2],[6,28,6],[6,24,12]],.7,"putih"),th(5.85,.5,"besi").ptr(90).di(0,17,0)}),Nt("termostat",()=>{for(let[i,t]of[[21.4,"gading"],[24.6,"gading"]])De(()=>{ze(1.25,1,t,{b:.1}),ze(1.5,.2,"krom").di(0,-.5,0);for(let e of[-.6,.6])he(.5,1,.12,0,"krom").di(e,.9,0)}).ptr(-90).di(0,i,-6.2)},[0,0,-6]),Nt("tombolreset",()=>{De(()=>ze(.35,.4,"merah",{b:.08})).ptr(-90).di(0,24.6,-7)}),Nt("kabeldispenser",()=>{Gn([[-.6,21.4,-7.4],[-4,20,-9],[-9,14,-9],[-10,6,-8]],.25,"merah"),Gn([[.6,21.4,-7.4],[2,23,-8.6],[.6,24.6,-7.4]],.25,"merah"),Gn([[-.6,24.6,-7.4],[-3,26,-9],[-8,30,-8],[-6,34,8]],.25,"biru")}),Nt("sumbatbuang",()=>{De(()=>{ze(1.1,1.6,"putih",{b:.15}),Ve(qp(10,1.2,.2),.8,"putih").ptr(90).di(0,.8,0)}).ptr(-90).di(0,5,-15)},[0,0,-6])});var sd={};gs(sd,{ac:()=>vy,kapasitorBulat:()=>nd,kulkas:()=>xy,mesincuci:()=>gy,mesincuci1:()=>_y,pompaair:()=>yy});var{bagian:Rt,titik:u3,grup:oi,satu:un,ulang:Si,kotak:Et,tab:_i,bubut:bn,bola:d3,donat:Ao,pipa:Xn,batang:Ne,pelat:wi,bundar:br,lingkar:dy,lubang:fa,Lb:pa,jalur:f3,gigi:fy,segi:py,teks:Zp,gambar:p3,label:m3,labelTeks:my,sekrup:eh,mur:g3,sisip:Jp,mulai:ma,noda:$p,Vector3:_3}=mi,nd=(i=`8 \xB5F
450 VAC`)=>ma(()=>{Rt("kapasitor",()=>{_i(1.8,7,"putih",{b:.2}),my(1.8,4,150,i,{latar:"#4180c8",c:"#fff"}).di(0,-.4,0);for(let t of[-.7,.7])Et(.7,1,.1,0,"krom").di(t,4,0);_i(.4,1,"besi").di(0,-4,0)})}),gy=()=>ma(()=>{Rt("badan",()=>{un(()=>{Et(1.4,80,42,.6,"putih").di(-74/2,88/2-2,0),Et(1.4,80,42,.6,"putih").di(74/2,88/2-2,0),Et(74,80,1.4,.6,"putih").di(0,88/2-2,42/2),Et(74,5,42,1.5,"putih").di(0,83,0),Et(74,3,42,1,"terang").di(0,3.5,0)});for(let n of[-30,30])for(let s of[-15,15])_i(2.4,2.4,"karet").di(n,1.2,s)}),Rt("panel",()=>{wi("M-9 0H5V6L-5 15Q-9 15 -9 12Z",75,"biru",{b:.8}).ptr(0,-90).di(0,85,-12.4),[[-24,"CUCI"],[0,"BUANG"],[24,"KERING"]].forEach(([n,s])=>{oi(()=>{_i(3,2.2,"putih",{b:.4}),Et(.7,1,5,.2,"abu").di(0,1.3,0)}).ptr(45).di(n,88+5.8,-10.8),Zp(s,1.9,"#fff").ptr(-45).di(n,88+2.3,-6.7)})}),Rt("tutupcuci",()=>{Et(40,1.2,28,.5,"birum/.75").di(-15.4,86,5.4)}),Rt("tutuppengering",()=>{Et(26,1.2,28,.5,"birum/.75").di(21,86,5.4)}),Rt("tutupbelakang",()=>{wi(br(66,60,1),.6,"abu").di(0,38,-42/2-.3),Si(7,n=>Et(20,.7,.2,0,"gelap").di(-14,20+n*2,-42/2-.7))},[0,0,-34]),Rt("sekrupbelakang",()=>{for(let n of[-31,31])for(let s of[11,38,65])eh(.8,2.6).ptr(-90).di(n,s,-42/2-.7)},[0,0,-46]),Rt("tabungcuci",()=>{Et(38,38,33,4,"birum").di(-15.6,60,1.6)}),Rt("tabungkering",()=>{_i(12.5,40,"birum",{b:1.5}).di(21.4,60,1.6)}),Rt("girboks",()=>{bn([[0,0],[6.4,0],[7,.6],[7,5],[4,7],[0,7]],"besi").di(-17,31.5,0),Ne([-17,24,0],[-17,32,0],1,"krom")}),Rt("pulibesar",()=>{bn([[0,0],[9.6,0],[9,.8],[9.6,1.6],[0,1.6]],"abut").di(-17,23.6,0)},[0,-5,0]),Rt("motorcuci",()=>{_i(6,11,"besi",{b:.8}).di(5,26,0),_i(6.2,3,"tembaga").di(5,26,0),Ne([5,18,0],[5,21,0],.8,"krom"),Et(18,1,4,.2,"abut").di(5,33,0)}),Rt("pulikecil",()=>{bn([[0,0],[2.4,0],[1.8,.8],[2.4,1.6],[0,1.6]],"krom").di(5,23.6-4.8,0).di(5,18.4,0),bn([[0,0],[2.6,0],[2,.8],[2.6,1.6],[0,1.6]],"krom").di(5,23.6,0)}),Rt("sabuk",()=>{let n=[];for(let s=100;s<=260;s+=16)n.push([-17+9.5*Math.cos(s*Math.PI/180),24.4,9.5*Math.sin(s*Math.PI/180)]);for(let s=280;s<=440;s+=32)n.push([5+2.6*Math.cos(s*Math.PI/180),24.4,2.6*Math.sin(s*Math.PI/180)]);Xn(n,.62,"hitam",{tutup:1,n:140,s:6})},[0,-12,0]),Rt("motorkering",()=>{_i(5.4,12,"besi",{b:.8}).di(22,20,0),_i(5.6,3,"tembaga").di(22,20,0),_i(6.4,1.2,"abut").di(22,28.4,0),Ne([22,26,0],[22,40,0],.9,"krom")}),Rt("kapasitor",()=>{Jp(nd(`10 \xB5F
450 VAC`)).ptr(0,180,0).skl(1.5).di(-28,15,-13.5)},[0,0,-14]),Rt("klep",()=>{un(()=>{_i(3.4,7,"putih",{b:.4}).di(-3,40,-13),Ne([-3,38.5,-13],[-3,38.5,-4],1.7,"putih"),Ne([-3,36,-13],[-10,33,-13],1.7,"putih")})}),Rt("tutupklep",()=>{bn([[0,0],[3.7,0],[3.7,1.4],[2,2],[0,2]],"biru").di(-3,43.3,-13),Ne([-3,45.2,-13],[-3,47.5,-13],.4,"krom")},[0,12,0]),Rt("karetklep",()=>{bn([[0,0],[2,0],[2.6,.9],[1.6,2.4],[.8,5],[0,5]],"merah").di(-3,37.6,-13),Si(5,n=>Ao(1.2,.15,"krom").ptr(84).di(-3,40+n*.7,-13))},[0,6.5,0]),Rt("tali",()=>{Xn([[-3,47.4,-13],[-3,60,-13.4],[-1,76,-14],[0,86,-13]],.22,"kuning")}),Rt("selangbuang",()=>{Xn([[-10,33,-13],[-18,25,-14],[-26,12,-17],[-34,8,-20],[-42,5,-22],[-52,3,-22]],1.9,"abu",{n:80})})}),_y=()=>ma(()=>{Rt("badan",()=>{un(()=>{wi(fa(br(54,54,5),pa.lingkar(20,0,2)),5,"putih",{b:.8}).ptr(-90).di(0,85,0),wi(fa(br(54,54,5),pa.bundar(50,50,4)),78,"putih").ptr(-90).di(0,44,0),Et(52,2,52,1,"terang").di(0,5,0)});for(let i of[-20,20])for(let t of[-20,20])_i(2.6,4,"karet").di(i,2,t)}),Rt("tabung",()=>{bn([[20,86],[20,42],[18,38],[0,38],[0,37],[18.6,37],[20.7,41],[20.7,86]],"krom").di(0,0,-2),bn([[0,40],[15,39],[15,38],[0,38]],"birum").di(0,0,-2)}),Rt("panel",()=>{wi("M-7 0H7V3Q0 9 -7 10Z",53,"gelap",{b:.8}).ptr(0,-90).di(0,87,-19.4),Si(5,i=>Et(3,.6,1.8,.3,"biru").ptr(40).di(-14+i*7,93.2,-17.4))}),Rt("tutup",()=>{oi(()=>Et(46,1.6,40,.8,"birum/.8").di(0,0,20)).ptr(-100).di(0,88,-14)}),Rt("lubangmasuk",()=>{oi(()=>{wi(fa(dy(1.7),pa.lingkar(1.15)),3.4,"putih"),Si(4,i=>Ao(1.7,.14,"putih").di(0,0,-1.2+i*.75))}).di(-14,91,-28.4)}),Rt("saringan",()=>{oi(()=>{bn([[1.25,0],[1.3,.3],[1,.4],[.7,2.4],[0,2.6]],"hijau");for(let i=.7;i<2.4;i+=.4)Ao(1.05-i*.16,.05,"putih").ptr(90).di(0,i,0)}).ptr(90).di(-14,91,-29.8)},[0,0,-9]),Rt("selangmasuk",()=>{oi(()=>{wi(fa(fy(12,2.2,.3),pa.lingkar(1.2)),2.6,"biru")}).di(-14,91,-31.6),Xn([[-14,91,-32.6],[-14,91,-37],[-14,84,-41],[-20,76,-42],[-30,80,-40],[-34,92,-40],[-34,101,-40]],1.15,"abu",{n:90})},[0,0,-20]),Rt("kranair",()=>{Ne([-34,104,-46],[-34,104,-39],1.4,"krom",{b:.2}),Ne([-34,104,-40],[-34,100.6,-40],1.3,"krom",{b:.2}),Ne([-34,105,-41],[-34,107.4,-41],.7,"krom"),Et(1.6,.8,6,.3,"merah").di(-34,107.8,-39)}),Rt("filterserat",()=>{Et(9,15,2,.6,"birum").di(0,62,17),Si(6,i=>Et(7,.4,.4,0,"biru").di(0,57+i*2,15.9)),Et(3,2,1.6,.4,"biru").di(0,70.4,16.6)},[0,34,0])}),xy=()=>ma(()=>{Rt("badan",()=>{un(()=>{Et(2.4,142,54,.5,"birum").di(-54/2,142/2+3,0),Et(2.4,142,54,.5,"birum").di(54/2,142/2+3,0),Et(54+2.4,2.6,54,.5,"birum").di(0,144,0)}),un(()=>{Et(54,2.4,40,.3,"putih").di(0,20,7),Et(54,124,2,.2,"putih").di(0,142/2+12,-54/2+2),Et(54,3.6,52,.3,"putih").di(0,104,1),Et(.6,122,50,0,"putih").di(-54/2+1.4,142/2+11,1),Et(.6,122,50,0,"putih").di(54/2-1.4,142/2+11,1),Et(54,1,51,0,"putih").di(0,142+.6,1)}),Et(54,1.2,54,.2,"abut").di(0,3.6,0);for(let n of[-22,22])_i(2,3,"karet").di(n,1.5,22)}),Rt("rak",()=>{for(let n of[48,74])Et(51,.8,38,.2,"kaca").di(0,n,1),Et(51,1.2,1,.2,"birum").di(0,n,20);Et(51,.8,40,.2,"terang").di(0,124,0)}),Rt("laci",()=>{Et(48,16,36,2,"birum/.6").di(0,30,2)}),Rt("isi",()=>{_i(3,16,"hijaum",{b:.5}).di(-16,57,6),_i(1.3,4,"hijaum").di(-16,67,6),Et(12,7,8,1,"oranye").di(4,52,6),bn([[0,0],[6,0],[8,6],[0,6]],"kuning").di(12,75,4),Et(9,12,7,.4,"merah").di(-12,80.6,4)}),Rt("pintubawah",()=>{oi(()=>{Et(54+2.4,99,4.4,1,"birum").di(54/2+1.2,52.5,2.2),Et(49,91,.6,.3,"putih").di(54/2+1.2,52.5,-.3);for(let n of[24,50,78])Et(44,7,7,.8,"birum/.6").di(54/2+1.2,n,-4);Et(1.6,26,2.4,.6,"abu").di(53,80,5.2)}).di(-54/2-1.2,3,54/2+.6).ptr(0,-112,0)}),Rt("karetpintu",()=>{oi(()=>{wi(fa(br(54,96,1.6),pa.bundar(50,92,.8)),1.5,"abut",{b:.3}).di(54/2+1.2,52.5,-.8)}).di(-54/2-1.2,3,54/2+.6).ptr(0,-112,0)}),Rt("pintuatas",()=>{oi(()=>{Et(54+2.4,38,4.4,1,"birum").di(54/2+1.2,19.4,2.2),Et(1.6,16,2.4,.6,"abu").di(53,14,5.2)}).di(-54/2-1.2,106,54/2+.6)}),Rt("lubangair",()=>{Et(18,1.4,1.6,.4,"abu").di(0,23,-22.4),_i(1,.3,"hitam").di(0,23.75,-22.4)}),Rt("kompresor",()=>{un(()=>{bn([[0,0],[8,0],[9.4,2],[9.8,8],[9,13],[5,16],[0,16.6]],"hitam").skl(1.05,.84,.8).di(8,5,-16)});for(let n of[-2,18])_i(1.4,2,"karet").di(n,4.6,-16);Xn([[14,18,-16],[18,24,-18],[22,22,-24],[22,30,-28]],.45,"tembaga")}),Rt("kondensor",()=>{Si(15,n=>Ne([-23,34+n*7,-29.4],[23,34+n*7,-29.4],.45,"hitam")),Si(24,n=>Ne([-22+n*1.92,31,-29.9],[-22+n*1.92,135,-29.9],.16,"hitam",{n:6}));for(let n of[-1,1])Si(7,s=>Xn([[n*23,34+s*14+(n>0?0:7),-29.4],[n*25,37.5+s*14+(n>0?0:7),-29.4],[n*23,41+s*14+(n>0?0:7),-29.4]],.45,"hitam",{n:12}))}),Rt("debu",()=>{$p(46,100,{n:90,r:5,a:.55,benih:3}).ptr(0,180).di(0,84,-30.3)}),Rt("wadahair",()=>{Et(17,3,8,.8,"birum/.7").di(8,21.6,-28.4),Et(15.6,1,6.6,.2,"air").di(8,21,-28.4)})}),vy=()=>ma(()=>{Rt("tembok",()=>{wi(br(112,66,.1),3,"tembok").di(0,0,-11.6)}),Rt("rangka",()=>{un(()=>{Et(84,27,1.4,.4,"putih").di(0,0,-9.3);for(let i of[-1,1])wi("M-10 -13.5H5Q9 -12 10 -4V7Q10 13.5 4 13.5H-10Z",5,"putih",{b:.5}).ptr(0,90).di(i*39.6,0,0);Et(76,3,16,.6,"putih").di(0,12.4,-2.4),wi("M-10 -13.5H3L6 -11.6L6 -10.6L-10 -11Z",76,"putih").ptr(0,90)}),Si(26,i=>Et(.6,.3,11,0,"abut").di(-35+i*2.8,14,-2.6))}),Rt("evaporator",()=>{oi(()=>{Et(74,17,2.4,.1,"krom").di(0,2.4,4).ptr(-18),Si(88,i=>Et(.18,17,.1,0,"abut").ptr(-18).di(-36.6+i*.84,2.4,5.24)),Si(6,i=>Ne([-37.4,-4+i*2.7,6.5-i*.9],[37.4,-4+i*2.7,6.5-i*.9],.3,"tembaga"))})}),Rt("blower",()=>{oi(()=>{Si(24,(i,t)=>oi(()=>Et(73,1.5,.16,0,"gelap").di(0,3.9,0).ptr(28)).ptr(t));for(let i of[-36.5,0,36.5])oi(()=>_i(4.6,.4,"gelap")).ptr(0,0,90).di(i,0,0)}).di(0,-5.8,-2.6)}),Rt("talang",()=>{un(()=>{Et(75,.5,4,.1,"abu").di(0,-7,7.4),Et(75,2,.5,.1,"abu").di(0,-6.2,9.3)}),Ne([35,-7.2,7.4],[35,-9.4,7.4],.8,"abu")}),Rt("filter",()=>{for(let i of[-1,1])oi(()=>{wi(fa(br(36,21,.8),pa.bundar(33.6,18.6,.3)),.5,"biru"),wi(br(33.6,18.6,.3),.08,"birum/.55"),Si(3,t=>Et(.5,18.6,.5,0,"biru").di(-9+t*9,0,0)),Si(3,t=>Et(33.6,.4,.5,0,"biru").di(0,-5+t*5,0)),Et(4,1.6,1,.3,"biru").di(0,-10.8,.3)}).di(i*18.6,1.6,7.6).ptr(-16)},[0,0,24]),Rt("kotoranfilter",()=>{for(let i of[-1,1])$p(33,18,{n:70,r:2.2,a:.55,benih:i+5}).di(i*18.6,1.7,8).ptr(-16)},[0,0,24]),Rt("tutupdepan",()=>{oi(()=>{un(()=>{wi("M0 0Q1.8 -8 1.4 -20.5L.4 -21.4H-.6Q0 -10 -1 0Z",82,"putih",{b:.2}).ptr(0,90)}),Et(8,.5,.3,.1,"biru").di(0,-18.6,1.7)}).di(0,12.6,10.4)}),Rt("louver",()=>{oi(()=>{Et(76,.7,6,.3,"putih"),Si(9,i=>Et(.4,2.4,3,.1,"abut").di(-32+i*8,1.4,-1))}).di(0,-12,9).ptr(30)}),Rt("selangbuang",()=>{Xn([[35,-9.4,7.4],[36,-14,4],[37,-19,-4],[37,-30,-8]],.9,"abu")}),Rt("kantongcuci",()=>{un(()=>{wi("M-50 -9H50L42 -26Q20 -36 0 -38Q-24 -36 -42 -26Z",.3,"birum/.5").di(0,0,15),wi("M-50 -9H50L42 -26Q20 -36 0 -38Q-24 -36 -42 -26Z",.3,"birum/.5").di(0,0,-8)}),Xn([[0,-38,3],[0,-46,5],[6,-54,8]],1.4,"birum"),Ao(3,.4,"biru").ptr(90).di(0,-37,3)})}),yy=()=>ma(()=>{Rt("alaspompa",()=>{Et(44,5,20,.3,"semen").di(0,2.5,0);for(let i of[-10,6])for(let t of[-7,7])Et(4,.8,3,.2,"biru").di(i,5.4,t),eh(.6,1,"hex").di(i,5.8,t)}),Rt("motor",()=>{un(()=>Ne([-14,14,0],[4,14,0],7.4,"biru",{b:.6})),Si(22,(i,t)=>oi(()=>Et(16,1.2,.4,.1,"biru").di(-5,0,7.7)).ptr(t).di(0,14,0));for(let i of[-10,6])for(let t of[-6,6])Ne([i,5.6,t],[i,9,t*.8],.9,"biru")}),Rt("tutupkipas",()=>{un(()=>{oi(()=>bn([[0,0],[6.6,0],[7.7,1],[7.8,5],[0,5]],"gelap")).ptr(0,0,-90).di(-19,14,0)}),Si(3,i=>oi(()=>Ao(2+i*1.6,.18,"hitam")).ptr(0,90).di(-19.05,14,0))},[-14,0,0]),Rt("kotakkapasitor",()=>{Et(9,1,6.4,.3,"biru").di(-5,21.8,0),Et(8.6,4.4,6,.5,"hitam").di(-5,24.4,0),eh(.45,1).di(-5,26.7,0)},[0,10,0]),Rt("kapasitor",()=>{oi(()=>Jp(nd(`8 \xB5F
450 VAC`))).ptr(0,0,90).di(-5,24.2,0),Xn([[-9,24.6,.8],[-10.4,24,1],[-9.6,22.4,1.2]],.2,"merah"),Xn([[-9,24.6,-.8],[-10.4,24,-1],[-9.6,22.4,-1.2]],.2,"biru")}),Rt("kepalapompa",()=>{un(()=>{Ne([4,14,0],[13,14,0],8.4,"merah",{b:.8}),Ne([9,20,0],[9,28,0],3.2,"merah",{b:.3}),Ne([12,14,0],[19,14,0],3.4,"merah",{b:.3})}),Si(6,(i,t)=>oi(()=>eh(.55,.6,"hex").ptr(0,0,-90).di(13.1,0,6.8)).ptr(t+30).di(0,14,0))}),Rt("tutuppancing",()=>{oi(()=>{wi(py(6,1.7),1.2,"kuningan",{b:.1}).ptr(-90).di(0,.6,0),_i(1.2,1.6,"kuningan").di(0,-.6,0)}).ptr(0,0,-38).di(12.4,23.6,0),Ne([10.4,21,0],[12.4,23.6,0],1.9,"merah")},[5,6.4,0]),Rt("pipahisap",()=>{Ne([19,14,0],[27,14,0],1.7,"abu"),Ne([26.6,14.6,0],[26.6,-16,0],1.7,"abu"),Ne([25,14,0],[28.6,14,0],2.2,"abu",{b:.3}),Ne([26.6,11.4,0],[26.6,15.8,0],2.2,"abu",{b:.3})}),Rt("otomatis",()=>{Ne([9,28,0],[9,33,0],2,"abu"),Et(4,3.4,4,.4,"kuningan").di(9,34,0),Ne([9,34,2],[9,34,5],1,"kuningan"),Et(5.4,7,4.4,.8,"hitam").di(9,36,7),Zp("OTOMATIS",.8,"#fff").di(9,36,9.25)},[0,0,0]),Rt("pipadorong",()=>{Ne([9,35.6,0],[9,58,0],1.7,"abu"),Ne([9,35.4,0],[9,38.6,0],2.2,"abu",{b:.3})}),Rt("air",()=>{Ne([9,14.5,0],[9,27.6,0],2.6,"air")}),Rt("kabel",()=>{Xn([[-9.4,23,2],[-14,22,5],[-22,8,9],[-30,1,11]],.5,"hitam")})});var rd={};gs(rd,{keran:()=>Ty,kloset:()=>Ay,kompor:()=>Ry,pipapvc:()=>Ey,wastafel:()=>wy});var{bagian:Pt,titik:x3,grup:ve,satu:xi,ulang:Ni,kotak:si,tab:qn,bubut:$e,bola:$s,donat:Mn,pipa:Yn,batang:Ce,pelat:Gi,bundar:ih,lingkar:wo,lubang:Ps,Lb:Mr,jalur:v3,gigi:by,segi:Kp,teks:y3,gambar:b3,label:M3,labelTeks:S3,sekrup:jp,mur:T3,sisip:A3,mulai:Eo,noda:w3,Vector3:E3}=mi,My=(i,t,e,n=10,s=[])=>{Gi(Ps(ih(i,t,.1),...s),1.6,"putih").di(0,0,e-.8);for(let r=-i/2+n;r<i/2-.1;r+=n)si(.18,t,.06,0,"abu").di(r,0,e);for(let r=-t/2+n;r<t/2-.1;r+=n)si(i,.18,.06,0,"abu").di(0,r,e)},Sy=(i,t,e,n="krom")=>{let s=Math.round(Math.abs(e-t)/.22);Ni(s,r=>Mn(i,.07,n).di(0,0,t+(e-t)*(r+.5)/s).ptr(4))},Ty=()=>Eo(()=>{Pt("dinding",()=>{My(30,26,0,10,[Mr.lingkar(1.7)])}),Pt("soket",()=>{ve(()=>{Gi(Ps(wo(1.65),Mr.lingkar(1.05)),5,"abu")}).di(0,0,-2.6),ve(()=>Gi(Ps(wo(1.5),Mr.lingkar(1.05)),1.2,"kuningan")).di(0,0,-.5)}),Pt("flens",()=>{ve(()=>$e([[1.15,0],[3,0],[2.8,.7],[1.5,1.2],[1.15,1.2]],"krom")).ptr(90).di(0,0,.1)},[0,0,12]),Pt("badan",()=>{ve(()=>{xi(()=>{Ce([0,0,-1.6],[0,0,4],1.02,"krom",{b:.1}),Ce([0,0,2.4],[0,0,9],1.35,"krom",{b:.3}),Ce([0,0,6.5],[0,3,6.5],1.55,"krom",{b:.2}),Yn([[0,0,8.6],[0,.2,11],[0,-.6,12.8],[0,-2.6,13.4],[0,-4.2,13.4]],1.1,"krom")}),Sy(1.04,-1.5,.6),Ce([0,-4.1,13.4],[0,-5,13.4],1.3,"krom",{b:.1})})},[0,0,16]),Pt("sealtapeulir",()=>{ve(()=>$e([[1.06,-1.5],[1.22,-1.3],[1.24,.5],[1.08,.7]],"putih")).ptr(90),Ni(5,i=>Mn(1.2,.06,"terang").di(0,0,-1.2+i*.4).ptr(8))},[0,0,16]),Pt("kartrid",()=>{ve(()=>{qn(1.05,1.1,"kuningan").di(0,2.6,0),Ni(5,i=>Mn(1.07,.06,"kuningan").ptr(90).di(0,2.2+i*.2,0)),ve(()=>Gi(Kp(6,1.4),.8,"kuningan",{b:.08})).ptr(-90).di(0,3.6,0),qn(.85,1.6,"putih").di(0,1.3,0);for(let i of[-1,1])si(.6,.7,.2,0,"gelap").di(0,1.3,i*.8);Mn(.86,.13,"hitam").ptr(90).di(0,.5,0),qn(.5,1.4,"kuningan").di(0,4.6,0),Ni(12,(i,t)=>ve(()=>si(.12,1.1,.1,0,"kuningan").di(0,4.7,.5)).ptr(0,t))}).di(0,0,6.5)},[0,6,16]),Pt("karetkartrid",()=>{ve(()=>{Mn(.86,.17,"merah").ptr(90).di(0,.5,0)}).di(0,0,6.5)},[0,2.6,16]),Pt("gagang",()=>{ve(()=>{$e([[1.7,3.9],[1.75,5.2],[1.5,6],[0,6.2]],"krom"),xi(()=>{Ce([0,5.4,1],[0,6.4,7],.62,"krom",{b:.3}),$s(.8,"krom").di(0,6.45,7.1)}),qn(.55,.2,"biru").di(0,6.2,0)}).di(0,0,6.5)},[0,13,16]),Pt("sekrupgagang",()=>{jp(.3,1).di(0,6.2,6.5)},[0,17,16]),Pt("tetes",()=>{for(let[i,t]of[[-6.4,.42],[-9.4,.36]])ve(()=>$e([[0,1.3],[.12,.9],[.55,.1],[.6,-.3],[.4,-.75],[0,-.9]].map(e=>[e[0]*t*1.8,e[1]*t*1.8]),"air")).di(0,i,13.4)})}),Ay=()=>Eo(()=>{Pt("mangkuk",()=>{xi(()=>{ve(()=>Gi(Ps("M-17 0Q-20 14 -17 26Q-12 41 0 42Q12 41 17 26Q20 14 17 0Z","M-9.6 8.6Q-12.6 16 -9.6 24Q-6.4 32.6 0 32.6Q6.4 32.6 9.6 24Q12.6 16 9.6 8.6Q0 5.6 -9.6 8.6Z"),5,"putih",{b:1.2})).ptr(90).di(0,40,-8),$e([[10,0],[11,1],[9,10],[10,22],[16,36],[17,40]],"putih",{n:60}).skl(1,1,1.18).di(0,0,10),si(24,38,22,5,"putih").di(0,19,-8)}),ve(()=>Gi(Ps("M-15 2Q-18 14 -15 25Q-10 38 0 39Q10 38 15 25Q18 14 15 2Z","M-9 8Q-12 16 -9 24Q-6 32 0 32Q6 32 9 24Q12 16 9 8Q0 5 -9 8Z"),1.4,"birum",{b:.4})).ptr(90).di(0,43.8,-8)}),Pt("airmangkuk",()=>{qn(12.6,.4,"air").skl(1,1,1.1).di(0,32,10.6)}),Pt("tangki",()=>{xi(()=>{si(38,1.6,16,.5,"putih").di(0,42.6,-17),si(1.6,34,16,.6,"putih").di(-18.2,59,-17),si(1.6,34,16,.6,"putih").di(18.2,59,-17),si(38,34,1.6,.6,"putih").di(0,59,-24.2)})}),Pt("depantangki",()=>{xi(()=>{si(38,34,1.6,.6,"putih").di(0,59,-9.6)})}),Pt("tutuptangki",()=>{xi(()=>si(40,3,18,1.2,"putih").di(0,77.4,-17)),$e([[0,0],[2.4,0],[2.4,1],[2,1.4],[0,1.4]],"krom").di(0,78.6,-17)},[0,16,0]),Pt("air",()=>{si(34.6,24,12.6,.2,"air").di(0,55.6,-17)}),Pt("airrendah",()=>{si(34.6,7,12.6,.2,"air").di(0,47,-17)}),Pt("katupisi",()=>{Ce([-12,43,-17],[-12,72,-17],1,"putih"),qn(2.2,4.4,"putih",{b:.3}).di(-12,71.4,-17),Ni(8,i=>si(.5,.2,.9,0,"abu").di(-12,48+i*1.6,-16.1)),Ce([-10.6,72,-17],[-7.4,73,-17],.4,"putih"),Yn([[-12,73,-15.6],[-8,74,-14],[-3,71,-15],[-1.6,67.6,-17]],.5,"putih")}),Pt("pelampung",()=>{xi(()=>{qn(3.2,6,"biru",{b:.5}).di(-12,64,-17)}),si(1.6,1.4,1.6,.2,"merah").di(-8.6,66,-17),Ce([-8.4,64,-17],[-8.4,72.4,-17],.22,"krom")}),Pt("katupbuang",()=>{$e([[3,0],[4.6,0],[4.6,1.2],[3.6,2.2],[3.6,3],[3,3]],"putih").di(2,43.4,-17),Ni(4,(i,t)=>ve(()=>si(.6,9,.9,.1,"putih").di(3.4,50,0)).ptr(0,t+45).di(2,0,-17)),$e([[2.4,0],[3.8,0],[3.8,1],[2.4,1]],"putih").di(2,54,-17),Ce([-1.6,45,-17],[-1.6,68,-17],1.3,"birum/.8")}),Pt("karetkatup",()=>{$e([[0,0],[3.6,0],[3.9,.4],[3.9,.9],[2.8,1.2],[0,1.2]],"merah").di(2,46.4,-17)},[0,12,0]),Pt("batangtombol",()=>{Ce([2,47.4,-17],[2,74,-17],.7,"putih"),qn(1.8,1.4,"putih",{b:.2}).di(2,57.4,-17),Ce([0,74,-17],[4,74,-17],.6,"putih")}),Pt("kranbawah",()=>{Ce([-16,36,-26],[-16,36,-20],1,"krom"),Ce([-16,35,-20.6],[-16,38.6,-20.6],.9,"krom"),ve(()=>Gi(by(6,1.4,.5),.9,"krom")).di(-16,36,-19),Yn([[-16,38.6,-20.6],[-15,40.6,-19],[-12,42.4,-17]],.55,"krom")}),Pt("leherangsa",()=>{Yn([[0,30,12],[0,16,10],[0,11,4],[0,16,-3],[0,25,-8],[0,22,-14],[0,8,-15],[0,1,-15]],4.2,"birum/.45",{n:90})}),Pt("sumbatan",()=>{$s(3.6,"kotor").skl(1,.8,1).di(0,12.6,4),$s(2.6,"kertas").di(1,15.4,7.4),$s(2.2,"kotor").di(-1,15.6,-1.4)})}),wy=()=>Eo(()=>{Pt("bak",()=>{xi(()=>{ve(()=>Gi(Ps(ih(50,38,7),Mr.bundar(39,26,10,0,2)),4,"putih",{b:.8})).ptr(-90).di(0,74,0),$e([[2.6,0],[4,.4],[14,4],[18,9],[19,13],[19.6,13],[18.8,8],[14.6,3],[4,-1],[2.6,-1]],"putih",{n:60}).skl(1,1,.67).di(0,60,-1)})}),Pt("keranbak",()=>{Ce([0,76,15.6],[0,76,15.6].map((i,t)=>i+[0,12,0][t]),1.5,"krom",{b:.3}),Yn([[0,86,15.6],[0,92,13],[0,92,7],[0,87,4.6]],1.1,"krom"),Ce([0,88.4,15.6],[0,91,19],.8,"krom")}).ptr(0,180),Pt("saringan",()=>{$e([[0,0],[2.4,0],[3.2,.8],[3.2,1.1],[0,.7]],"krom").di(0,59.8,-1),Ni(6,(i,t)=>ve(()=>qn(.32,.1,"hitam").di(1.4,0,0)).ptr(0,t).di(0,60.7,-1))},[0,26,0]),Pt("leherbuang",()=>{$e([[1.5,0],[1.6,0],[1.6,9],[2.9,10],[2.9,11],[1.5,11]],"putih").di(0,48.6,-1)}),Pt("muratas",()=>{$e([[1.7,0],[2.7,0],[2.7,2.2],[1.7,2.2]],"abu").di(0,49,-1),Ni(12,(i,t)=>ve(()=>si(.4,1.9,.4,.1,"abu").di(0,50,2.7)).ptr(0,t).di(0,0,-1))},[0,0,0]),Pt("sifon",()=>{xi(()=>Yn([[0,50,-1],[0,42,-1],[0,36.6,-1.6],[0,34,-5],[0,36.6,-8.6],[0,40,-9]],1.75,"putih",{n:70}))},[0,-12,0]),Pt("murbawah",()=>{$e([[1.8,0],[2.7,0],[2.7,2.2],[1.8,2.2]],"abu").di(0,39.6,-9),Ni(12,(i,t)=>ve(()=>si(.4,1.9,.4,.1,"abu").di(0,40.7,2.7)).ptr(0,t).di(0,0,-9))},[0,0,0]),Pt("ringkaret",()=>{Mn(1.75,.3,"merah").ptr(90).di(0,48.6,-1),Mn(1.75,.3,"merah").ptr(90).di(0,39.2,-9)},[0,-4,0]),Pt("pipadinding",()=>{xi(()=>{Yn([[0,40.4,-9],[0,44.6,-9.4],[0,46,-12],[0,46,-18]],1.6,"putih",{n:50})}),ve(()=>$e([[1.6,0],[3.6,0],[3.2,.8],[1.6,1.2]],"krom")).ptr(90).di(0,46,-18)}),Pt("dindingbak",()=>{Gi(ih(62,54,.1),1.4,"tembok").di(0,56,-19.4)}),Pt("sumbat",()=>{$s(1.5,"kotor").di(0,34.6,-4.6),$s(1.2,"gelap").di(0,35.6,-7),Yn([[0,38,-1.4],[.4,36,-2.4],[-.3,35,-4],[.2,35.4,-6]],.5,"cokelat")})}),Ey=()=>Eo(()=>{Pt("pipakiri",()=>{xi(()=>{Ce([-30,0,0],[-4,0,0],1.6,"terang",{buka:1}),Ce([-30,0,0],[-4,0,0],1.3,"abu",{buka:1})}),ve(()=>Gi(Ps(wo(1.6),Mr.lingkar(1.3)),.06,"terang")).ptr(0,90).di(-4,0,0)},[-7,0,0]),Pt("pipakanan",()=>{xi(()=>{Ce([4,0,0],[30,0,0],1.6,"terang",{buka:1}),Ce([4,0,0],[30,0,0],1.3,"abu",{buka:1})}),ve(()=>Gi(Ps(wo(1.6),Mr.lingkar(1.3)),.06,"terang")).ptr(0,90).di(4,0,0)},[7,0,0]),Pt("potongan",()=>{Ce([-4,0,0],[4,0,0],1.6,"terang")}),Pt("retak",()=>{Yn([[-1.8,1.2,1.2],[-.8,1,1.35],[-.2,1.4,.9],[.8,1.05,1.3],[1.8,1.3,1.05]],.1,"hitam",{s:6})}),Pt("semburan",()=>{for(let[i,t,e]of[[-1.4,6,3],[0,7,2.6],[1.2,5.6,3.4]])Yn([[i*.3,1.3,1],[i*.7,t*.7,e*.8],[i*1.5,t,e*1.4],[i*2,t*.8,e*1.9]],.16,"air")}),Pt("garispotong",()=>{for(let i of[-4,4])ve(()=>Mn(1.64,.07,"merah")).ptr(0,90).di(i,0,0)}),Pt("lem",()=>{for(let i of[-1,1])Ce([i*4.02,0,0],[i*6.4,0,0],1.64,"biru/.55",{buka:1})}),Pt("soketkiri",()=>{xi(()=>{ve(()=>$e([[1.62,-2.6],[2.05,-2.6],[2.05,2.6],[1.62,2.6],[1.62,.2],[1.35,.2],[1.35,-.2],[1.62,-.2],[1.62,-2.6]],"abu")).ptr(0,0,90).di(-4,0,0)})},[3.5,0,0]),Pt("soketkanan",()=>{xi(()=>{ve(()=>$e([[1.62,-2.6],[2.05,-2.6],[2.05,2.6],[1.62,2.6],[1.62,.2],[1.35,.2],[1.35,-.2],[1.62,-.2],[1.62,-2.6]],"abu")).ptr(0,0,90).di(4,0,0)})},[-3.5,0,0]),Pt("sambungan",()=>{xi(()=>{Ce([-3.8,0,0],[3.8,0,0],1.6,"putih",{buka:1}),Ce([-3.8,0,0],[3.8,0,0],1.3,"abu",{buka:1})})})}),Qp=(i,t,e)=>{Pt("mangkuk"+(i<0?"kiri":"kanan"),()=>{$e([[0,0],[e*.5,0],[e*.75,.6],[e*.8,1.8],[e*.62,2.2],[0,2.2]],"abut").di(i,9.4,t)}),Pt("kepala"+(i<0?"kiri":"kanan"),()=>{xi(()=>$e([[e*.3,0],[e*.72,.2],[e*.8,.9],[e*.66,1.6],[e*.3,1.8],[e*.3,0]],"kuningan").di(i,11.7,t)),Ni(28,(n,s)=>ve(()=>Ce([0,.75,e*.7],[0,.85,e*.81],.14,"hitam")).ptr(0,s).di(i,11.7,t))},[0,6,0])},Ry=()=>Eo(()=>{Pt("badankompor",()=>{xi(()=>si(70,8,38,1.4,"krom").di(0,5,0)),si(68,.5,30,.4,"abu").di(0,9.1,-2);for(let i of[-30,30])for(let t of[-15,15])qn(1.6,1.4,"karet").di(i,.6,t)}),Pt("knop",()=>{for(let i of[-18,18])ve(()=>{qn(2.8,2,"hitam",{b:.4}),si(1.1,1.4,5.2,.4,"gelap").di(0,1.2,0)}).ptr(90).di(i,5,20)}),Pt("tatakan",()=>{for(let i of[-18,18])Mn(9.6,.42,"hitam").ptr(90).di(i,9.9,-2),Ni(5,(t,e)=>ve(()=>{Ce([4.6,14.8,0],[10,14.8,0],.42,"hitam"),Ce([10,15,0],[9.6,9.8,0],.42,"hitam")}).ptr(0,e+18).di(i,0,-2))},[0,15,0]),Qp(-18,-2,5.6),Qp(18,-2,5.6),Pt("pemantik",()=>{for(let i of[-18,18])Ce([i+4.4,9.2,2.2],[i+4.4,12,2.2],.34,"putih",{b:.1}),Ce([i+4.4,12,2.2],[i+4.2,12.7,1.8],.09,"krom")}),Pt("spuyer",()=>{for(let i of[-18,18])Ce([i,6,14],[i,6,10],.5,"kuningan"),ve(()=>Gi(Kp(6,.7),.8,"kuningan")).di(i,6,10)}),Pt("apibiru",()=>{for(let i of[-18,18])Ni(18,(t,e)=>ve(()=>ve(()=>$e([[0,2.8],[.26,1.6],[.42,.7],[.2,0],[0,0]],"api")).ptr(38).di(0,12.6,4.4)).ptr(0,e).di(i,0,-2))}),Pt("apimerah",()=>{Ni(12,(i,t)=>ve(()=>ve(()=>$e([[0,5+i%3],[.4,3],[.75,1.2],[.3,0],[0,0]],i%2?"oranye":"kuning")).ptr(24).di(0,12.6,4.2)).ptr(0,t).di(-18,0,-2))}),Pt("sumbatlubang",()=>{Ni(9,(i,t)=>ve(()=>$s(.32,"kotor").di(0,.85,4.5)).ptr(0,30+i*12.86).di(-18,11.7,-2))},[0,6,0]),Pt("salurangas",()=>{Ce([24,6,-19],[24,6,-23],.8,"krom"),Ni(3,i=>ve(()=>Mn(.85,.16,"krom")).di(24,6,-21-i*.7))}),Pt("selang",()=>{Yn([[24,6,-21],[24,6,-28],[34,2,-34],[50,1.2,-32],[66,4,-24],[70,20,-14],[66,36,-8],[61.4,38.9,-5.4],[57,38.2,-3.1]],1,"oranye",{n:120})}),Pt("klem",()=>{for(let[i,t]of[[[24,6,-22.4],[0,0,0]],[[59,38.7,-4.2],[0,58,0]]])ve(()=>{Gi(Ps(wo(1.35),Mr.lingkar(1.1)),1,"krom"),si(1.2,.9,1.1,.1,"krom").di(0,1.7,0),jp(.35,.8).ptr(0,0,90).di(-.6,1.7,0)}).ptr(...t).di(...i)}),Pt("tabung",()=>{xi(()=>$e([[0,1],[8,1],[11,3.4],[12.6,7],[12.6,18],[11,22.4],[7,25.4],[0,26]],"hijau").di(52,0,0)),Mn(12.64,.3,"hijau").ptr(90).di(52,12.4,0),$e([[9.4,0],[9.8,0],[9,3.6],[8.6,3.6]],"hijau").di(52,0,0);for(let i of[30,150,270])ve(()=>Gi("M-3 0H3V7Q3 8.4 1.6 8.4H-1.6Q-3 8.4 -3 7Z",.5,"hijau").di(0,24,7.4)).ptr(0,i).di(52,0,0)}),Pt("katuptabung",()=>{$e([[0,0],[1.8,0],[1.8,1.4],[1.4,1.8],[1.4,3.4],[.9,3.4],[.9,2.4],[0,2.4]],"kuningan").di(52,26,0)}),Pt("karettabung",()=>{Mn(.95,.26,"merah").ptr(90).di(52,29.3,0)},[0,5,0]),Pt("regulator",()=>{xi(()=>{$e([[1.5,0],[2.4,0],[2.6,1],[2.6,4],[4.2,5.4],[4.4,7],[3.4,8.4],[0,8.8]],"biru").di(52,29.4,0),Ce([52,36.6,0],[58,38.4,-3.6],1,"krom")}),Gi(ih(5,2,.6),1.4,"hitam",{b:.3}).di(52,39,0).ptr(-90)},[0,12,0]),Pt("busa",()=>{Ni(16,i=>{let t=i*2.4;$s(.42+i%4*.16,"putih").di(52+Math.cos(t)*2.2,29.2+i%5*.3,Math.sin(t)*2.2)})})});var ad={};gs(ad,{dindinglubang:()=>Py,engsel:()=>Cy,kacamatabaca:()=>Ny,kuncipintu:()=>Iy,kursi:()=>Ly,resleting:()=>Dy,sepatu:()=>Uy});var{bagian:ie,titik:R3,grup:Sn,satu:Ls,ulang:Ro,kotak:Xe,tab:nh,bubut:Sr,bola:tm,donat:C3,pipa:ga,batang:Tr,pelat:Pe,bundar:Ui,lingkar:I3,lubang:Tn,Lb:Hi,jalur:P3,gigi:L3,segi:D3,teks:N3,gambar:U3,label:k3,labelTeks:F3,sekrup:Qs,mur:O3,sisip:B3,mulai:Ar,noda:z3,Vector3:V3}=mi,Cy=()=>Ar(()=>{ie("dindinglemari",()=>{Xe(1.8,26,30,.1,"kayu").di(10,0,-15),Xe(1.82,26,.2,0,"kayut").di(10,0,.05)}),ie("pintu",()=>{Pe(Tn(Ui(34,26,.15),Hi.lingkar(1.75,13.2,0)),1.3,"kayu").di(-8,0,7).ptr(0,0,0),Xe(34,26,.5,.1,"kayut").di(-8,0,7.9)}).di(-1.5,0,0),ie("mangkukengsel",()=>{Sn(()=>{Sr([[0,-1.1],[1.7,-1.1],[1.7,0],[2,.05],[2,.2],[1.5,.2],[1.5,-.9],[0,-.9]],"krom")}).ptr(-90).di(3.7,0,6.35),Pe(Tn(Ui(2,6.6,.9,-.2,0),Hi.lingkar(.3,-.2,2.5),Hi.lingkar(.3,-.2,-2.5),Hi.lingkar(1.55,0,0)),.16,"krom").di(3.7,0,6.28);for(let i of[-1,1])Qs(.38,1.2).ptr(-90).di(3.5,i*2.5,6.18)}),ie("lenganengsel",()=>{Ls(()=>{Pe("M0 0L1.4 1.6L3.4 1.8L4 1L2.6 .4L1.4 -1Z",1.2,"krom",{b:.1}).ptr(90,0,0).di(3.8,0,4.6)}),Pe(Tn(Ui(6.6,1.5,.4),Hi.bundar(1.8,.5,.2,1.2,0)),.9,"krom",{b:.1}).ptr(0,90).di(8.2,0,1)}),ie("dudukanengsel",()=>{Pe(Tn(Ui(3.6,5.6,.6),Hi.lingkar(.3,0,2.1),Hi.lingkar(.3,0,-2.1)),.5,"krom",{b:.06}).ptr(0,90).di(8.85,0,-.4);for(let i of[-1,1])Qs(.4,1.4).ptr(0,0,90).di(8.55,i*2.1,-.4)}),ie("sekrupdepan",()=>{Qs(.42,.8).ptr(0,0,90).di(7.6,0,2.9)}),ie("sekrupbelakang",()=>{Qs(.42,.8).ptr(0,0,90).di(7.6,0,-.9)})}),Iy=()=>Ar(()=>{ie("daun",()=>{Pe(Tn(Ui(26,44,.1),Hi.lingkar(1.05,6,-5),Hi.bundar(1.6,1.6,.7,6,5)),4,"kayu"),Xe(.2,44,4.02,0,"kayut").di(13.05,0,0)}),ie("badankunci",()=>{Xe(8.6,17,1.7,.2,"besi").di(8.6,0,0)}),ie("pelattepi",()=>{Pe(Tn(Ui(2.4,23,.3),Hi.lingkar(.3,0,10.4),Hi.lingkar(.3,0,-10.4),Hi.lingkar(.32,0,-5)),.3,"krom").ptr(0,90).di(13.25,0,0),Xe(1.3,2.4,1.3,.3,"kuningan").di(13.9,5.4,0),Xe(1.2,3,1.2,.1,"kuningan").di(13.7,-1.6,0);for(let i of[10.4,-10.4])Qs(.42,1.6).ptr(0,0,-90).di(13.3,i,0)}),ie("sekrupsilinder",()=>{Qs(.36,6.2).ptr(0,0,-90).di(13.35,-5,0)},[11,0,0]),ie("pelatluar",()=>{for(let i of[-1,1])Pe(Tn(Ui(4.4,23,1),"M5.15 -4.2C5.15 -5.4 6.85 -5.4 6.85 -4.2L6.5 -5.6V-7.2H5.5V-5.6Z".replace(/(\d+\.\d+|\d+)( |L|C|V|H|Z)/g,"$1$2")),.4,"krom",{b:.1}).di(0,0,0)}),ie("gagang",()=>{for(let i of[-1,1])Sn(()=>{Pe(Ui(4.4,23,1),.5,"krom",{b:.12}).di(6,0,2.25),Tr([6,5,2.4],[6,5,6],.9,"krom",{b:.1}),Ls(()=>{ga([[6,5,6],[5,5,6.6],[0,5,6.6],[-5.6,4.8,6.4]],.85,"krom",{n:50})})}).skl(1,1,i)}),ie("silinder",()=>{Ls(()=>{Pe("M-.85 0C-.85 1.15 .85 1.15 .85 0L.5 -.6V-2.3Q0 -2.7 -.5 -2.3V-.6Z",6.6,"kuningan",{b:.06})});for(let i of[-1,1])Sn(()=>{nh(.62,.08,"krom"),Xe(.14,.1,.8,0,"hitam")}).ptr(90).di(0,0,i*3.32);Xe(.9,1,.9,.1,"gelap").di(0,-1.4,0)},[0,0,11]).di(6,-5,0),ie("kunci",()=>{Pe("M-.42 0H.42V-3.4L0 -3.8L-.42 -3.4V-2.8L-.2 -2.5L-.42 -2.1L-.15 -1.8L-.42 -1.4Z",.22,"krom").ptr(90).di(0,0,3.4),Pe(Tn(Ui(2.3,2.4,.8),Hi.lingkar(.35,0,.6)),.3,"krom",{b:.05}).ptr(90).di(0,0,4.6).ptr(90,0,0)},[0,0,11]).di(6,-5,0)}),Py=()=>Ar(()=>{ie("tembok",()=>{Pe(Tn(Ui(46,34,.1),"M-4 -3L-2.6 -4.4L.6 -3.8L3.6 -4L4.4 -1L3.4 1.6L4 3.6L.8 4.2L-2 3.6L-4.2 2.4L-3.6 0Z"),2,"biru/1").di(0,0,-1),Pe(Tn(Ui(46,34,.1),"M-4 -3L-2.6 -4.4L.6 -3.8L3.6 -4L4.4 -1L3.4 1.6L4 3.6L.8 4.2L-2 3.6L-4.2 2.4L-3.6 0Z"),.3,"hijaum").di(0,0,.1),Xe(46,34,.5,0,"semen").di(0,0,-2.4)}),ie("serpih",()=>{for(let[i,t,e]of[[-5,3,20],[4.8,-3.2,50],[5,2.8,10],[-4.6,-4,70]])Xe(1.6,1,.3,.05,"hijaum").ptr(24,20,e).di(i,t,.4)}),ie("kasa",()=>{Sn(()=>{Ro(17,i=>{Xe(.09,13,.05,0,"putih").di(-6.4+i*.8,0,0),Xe(13,.09,.05,0,"putih").di(0,-6.4+i*.8,0)})}).di(0,0,.34)},[0,0,7]),ie("dempul1",()=>{Pe("M-5 -4L-2.6 -5.2L1 -4.9L4.6 -4.8L5.4 -1L4.6 2L4.9 4.4L1 5.1L-2.6 4.6L-5.2 3L-4.6 0Z",.3,"kertas").di(0,0,.2)}),ie("dempul2",()=>{Pe("M-9 -7Q-4 -9.4 2 -8.6Q8 -9 9.4 -4Q10.4 2 8.6 6.6Q3 9.4 -3 8.8Q-9 8.4 -9.6 3Q-10 -3 -9 -7Z",.22,"kertas").di(0,0,.42)}),ie("catbaru",()=>{Pe("M-14 -11Q-4 -13 6 -12.2Q13.6 -12 14 -4Q14.4 5 12.4 11Q3 13 -6 12.4Q-14 12 -14.4 3Q-14.8 -5 -14 -11Z",.2,"hijaum").di(0,0,.5)}),ie("kapedempul",()=>{Sr([[0,0],[1.6,.3],[2.8,1],[0,1.8]],"kertas").skl(1.3,1,.8).ptr(90)})}),Ly=()=>Ar(()=>{ie("sandaran",()=>{Ls(()=>{Sn(()=>Pe(Ui(44,50,10),6,"biru",{b:2.4})).ptr(-8).di(0,88,-22)}),Tr([0,48,-16],[0,70,-23],2,"gelap"),Tr([0,48,-4],[0,48,-16],2,"gelap")},[0,24,0]),ie("dudukan",()=>{Ls(()=>{Sn(()=>Pe(Ui(48,46,12),8,"biru",{b:3})).ptr(90).di(0,53,0)});for(let i of[-1,1])ga([[i*20,49,2],[i*27,52,2],[i*27.6,68,2]],1.5,"gelap"),Xe(6,2.6,24,1.2,"gelap").di(i*27.6,69,2)},[0,24,0]),ie("mekanisme",()=>{Xe(17,4,20,.8,"gelap").di(0,46.6,0);for(let i of[-7,7])for(let t of[-8,8])Qs(.7,2,"hex").ptr(180).di(i,44.4,t);Tr([8,46,3],[22,45,5],.6,"krom"),Xe(5,1.4,2.4,.5,"hitam").di(23,45,5),nh(3,2,"besi").di(0,43.8,0)},[0,24,0]),ie("gaslift",()=>{nh(1.4,13,"krom").di(0,38,0),Sr([[0,0],[1.4,0],[1.2,3],[0,3]],"krom").di(0,44,0),Sr([[0,0],[2.2,0],[2.6,1],[2.6,20],[2.4,20.6],[0,20.6]],"hitam").di(0,11,0)}),ie("pengganjal",()=>{Ls(()=>Sr([[2.7,22],[3.3,22],[3.3,40],[2.7,40]],"terang"))}),ie("kakibintang",()=>{Sr([[2.7,9],[4.4,9],[4.2,16],[2.7,16]],"gelap"),Ro(5,(i,t)=>Sn(()=>{Ls(()=>Pe("M3 14.6L30 8.6V6.4L3 9.6Z",3.4,"gelap",{b:.5}))}).ptr(0,t+18))}),ie("roda",()=>{Ro(5,(i,t)=>Sn(()=>{Tr([28.6,6,0],[28.6,9,0],.6,"krom");for(let e of[-1.5,1.5])Sn(()=>nh(2.7,1.9,"hitam",{b:.4})).ptr(90).di(29.4,2.8,e);Xe(3.4,3,1.4,.8,"gelap").di(28.8,4.8,0)}).ptr(0,t+18))})}),Dy=()=>Ar(()=>{let t=e=>e>0?.16+e*e*.028:.16;for(let e of[-1,1])ie(e<0?"pitakiri":"pitakanan",()=>{let n=[],s=[];for(let a=-9;a<=9;a+=.6)n.push([e*t(a),a]),s.push([e*(t(a)+3.4),a]);let r=[...n,...s.reverse()];Pe("M"+r.map(a=>a.join(" ")).join("L")+"Z",.12,"biru").di(0,0,0),Pe("M"+r.map(a=>[a[0]+(Math.abs(a[0])>t(a[1])+1?e*5:e*2.2),a[1]].join(" ")).join("L")+"Z",.22,"birum").di(0,0,-.18)}),ie(e<0?"gigikiri":"gigikanan",()=>{for(let n=-9+.5+(e>0?.25:0);n<9-.3;n+=.5)Xe(.62,.3,.34,.08,"kuningan").di(e*(t(n)+(n>.6?.12:-.02)),n,.1)});ie("kepala",()=>{Ls(()=>{Pe("M-1.35 1.5Q0 2 1.35 1.5L.85 -1.4Q0 -1.8 -.85 -1.4Z",.28,"krom",{b:.06}).di(0,0,.52),Pe("M-1.35 1.5Q0 2 1.35 1.5L.85 -1.4Q0 -1.8 -.85 -1.4Z",.28,"krom",{b:.06}).di(0,0,-.36),Xe(.5,.7,.8,.1,"krom").di(0,1.2,.1)}),ga([[0,1,.6],[0,.9,1.1],[0,-.5,1.1],[0,-.7,.6]],.14,"krom")}),ie("penarik",()=>{Pe(Tn(Ui(.95,3.4,.4),Hi.bundar(.45,.7,.2,0,1.1)),.16,"krom").di(0,-2,.98).ptr(-6)}),ie("penahanatas",()=>{for(let e of[-1,1])Xe(.7,.5,.4,.08,"krom").di(e*(t(9)+.12),9-.1,.1)}),ie("penahanbawah",()=>{Xe(.9,.6,.42,.08,"krom").di(0,-9+.1,.1)})}),Ny=()=>Ar(()=>{for(let i of[-1,1])ie(i<0?"lensakiri":"lensakanan",()=>{Pe(Ui(5,3.6,1.5),.22,"kaca").di(i*3.4,0,0)},[0,0,6]),ie(i<0?"bantalankiri":"bantalankanan",()=>{ga([[i*.95,.2,-.1],[i*.8,-.1,-.7],[i*.75,-.5,-.8]],.06,"emas",{s:6}),tm(.36,"kaca").skl(.5,1,.8).di(i*.68,-.6,-.75)}),ie(i<0?"gagangkiri":"gagangkanan",()=>{Xe(.36,.5,.8,.08,"emas").di(i*6.45,.8,-.5),ga([[i*6.45,.8,-.9],[i*6.5,.8,-5],[i*6.4,.5,-10],[i*6.2,-1.6,-13]],.16,"emas"),Tr([i*6.4,.1,-11.4],[i*6.2,-1.7,-13.1],.28,"cokelat",{b:.1})},[0,0,0]),ie(i<0?"sekrupkiri":"sekrupkanan",()=>{Qs(.17,.75,"minus").di(i*6.45,1.08,-.34)},[0,3,0]);ie("bingkai",()=>{for(let i of[-1,1]){Pe(Tn(Ui(5.4,4,1.7),Hi.bundar(4.9,3.5,1.45)),.34,"emas").di(i*3.4,0,0),Xe(.5,.5,.3,.06,"emas").di(i*6.2,.8,0);for(let t of[1,.6])Xe(.36,.12,.5,0,"emas").di(i*6.45,t,-.25)}ga([[-.8,.7,0],[0,1,.1],[.8,.7,0]],.13,"emas")})}),Uy=()=>Ar(()=>{let i="M-13 -2.6Q-14.4 0 -13 2.8Q-9 4.4 -3 3.4Q4 3 8 4.6Q13.6 4.8 14.4 0Q13.6 -4.4 8 -4.4Q4 -4 -3 -3.2Q-9 -4 -13 -2.6Z";ie("sol",()=>{Sn(()=>Pe(i,2.4,"terang",{b:.3})).ptr(-90).di(0,1.2,0),Ro(12,t=>Xe(.5,.3,6,0,"abu").di(-11+t*2,.02,0))}),ie("atasan",()=>{Ls(()=>{Sn(()=>Pe(i,3,"biru",{b:.9})).ptr(-90).skl(.95,1,.94).di(0,3.8,0),tm(4.4,"biru").skl(1.5,.8,.95).di(7,4.2,0),Sr([[0,0],[4,0],[4.2,3],[3.8,7],[3,7],[3,3]],"biru").skl(1.7,1,.9).di(-6.6,4.4,0)}),Xe(9,1.2,3.4,.5,"putih").di(2.2,7.6,0).ptr(0,0,-26),Ro(4,t=>Tr([-.6+t*1.9,9.3-t*.95,-1.9],[.4+t*1.9,9-t*.95,1.9],.22,"putih"))},[0,7,0]),ie("lemsol",()=>{Sn(()=>Pe(i,.12,"kuning/.8")).ptr(-90).skl(.93,1,.92).di(0,2.5,0)})});var hd={};gs(hd,{akimotor:()=>Vy,bakmesin:()=>Gy,businya:()=>zy,jumperaki:()=>qy,kepalamesin:()=>By,pemotongrantai:()=>$y,rantai:()=>Wy,rantaisepeda:()=>Jy,remcakram:()=>Oy,rodamobil:()=>Xy,rodamotor:()=>Fy,rodasepeda:()=>Zy,wiper:()=>Yy});var{bagian:St,titik:od,grup:qt,satu:An,ulang:vi,kotak:ge,tab:je,bubut:$i,bola:G3,donat:wr,pipa:Zn,batang:Ue,pelat:Qe,bundar:Co,lingkar:cd,lubang:Ks,Lb:Er,jalur:H3,gigi:em,segi:im,teks:ld,gambar:ky,label:W3,labelTeks:X3,sekrup:ps,mur:sh,sisip:q3,mulai:dn,noda:Y3,Vector3:Z3}=mi,js=Math.PI/180,nm=(i,t,e="karet")=>{qt(()=>{An(()=>$i(Array.from({length:25},(n,s)=>{let r=(-130+s*260/24)*js;return[i+Math.cos(r)*t,Math.sin(r)*t*.95]}),e,{n:90}))}).ptr(90),vi(44,(n,s)=>qt(()=>{for(let r of[-1,1])ge(1.1,.4,t*.72,.1,"gelap").ptr(0,r*28,0).di(0,i+t*.985,r*t*.42)}).ptr(0,0,s))},Fy=()=>dn(()=>{St("ban",()=>nm(19.6,5)),St("velg",()=>{qt(()=>{$i([[17.2,-4.2],[18.2,-4.2],[18,-3],[15.6,-2.4],[15.6,2.4],[18,3],[18.2,4.2],[17.2,4.2]],"krom",{n:90}),$i([[1,-4],[4.4,-4],[4.8,-2],[4.8,2],[4.4,4],[1,4]],"gelap")}).ptr(90),vi(5,(i,t)=>qt(()=>Qe("M-2.4 4.2L-1.3 15.8H1.3L2.4 4.2Z",2.6,"abut",{b:.4})).ptr(0,0,t))}),St("cakram",()=>{qt(()=>Qe(Ks(cd(11),Er.lingkar(6.4)),.45,"besi",{n:60})).di(0,0,5),vi(12,(i,t)=>qt(()=>je(.55,.5,"gelap").ptr(90).di(0,8.9,5)).ptr(0,0,t)),vi(5,(i,t)=>qt(()=>{ge(2.2,3.4,.5,.2,"besi").di(0,5.4,4.9),ps(.55,1,"L").ptr(90).di(0,4,5.1)}).ptr(0,0,t))}),St("asroda",()=>{Ue([0,0,-7],[0,0,7.4],.75,"krom"),qt(()=>sh(1.4,1)).di(0,0,6.6).ptr(90)}),St("pentil",()=>{qt(()=>{$i([[0,0],[.55,0],[.5,1.6],[.38,1.8],[.38,3.2],[0,3.2]],"hitam"),je(.45,1,"kuningan").di(0,3.2,0)}).ptr(0,0,180).di(0,-12.2,0).ptr(0,0,0)}),od("tusuk",17.4,17.4,0),St("paku",()=>{qt(()=>{je(.18,3,"besi").di(0,.6,0),je(.55,.16,"besi").di(0,2.1,0)}).ptr(0,0,-45).di(17.2,17.2,0)}),St("cacing",()=>{qt(()=>{for(let i of[-1,1])Zn([[i*.22,-1,0],[i*.22,1,0],[i*.5,2.4,.1]],.26,"cokelat")}).ptr(0,0,-45).di(17.2,17.2,0)}),St("penusukT",()=>{qt(()=>{je(.18,9,"krom").di(0,4,0),vi(9,i=>wr(.2,.06,"gelap").ptr(70).di(0,.4+i*.5,0)),Ue([-4.4,9,0],[4.4,9,0],.85,"merah",{b:.3})}).ptr(0,0,-45).di(17.2,17.2,0)}),St("jarumT",()=>{qt(()=>{for(let i of[-1,1])Ue([i*.16,0,0],[i*.16,8.4,0],.1,"krom");Ue([-4.4,9,0],[4.4,9,0],.85,"kuning",{b:.3});for(let i of[-1,1])Zn([[0,.6,0],[i*1.4,.9,0],[i*3.6,.5,.3]],.26,"cokelat")}).ptr(0,0,-45).di(18.6,18.6,0)})}),Oy=()=>dn(()=>{St("cakram",()=>{qt(()=>Qe(Ks(cd(13),Er.lingkar(7.4)),.45,"besi",{n:70})),vi(14,(i,t)=>qt(()=>je(.6,.5,"gelap").ptr(90).di(0,10.6,0)).ptr(0,0,t)),vi(5,(i,t)=>qt(()=>{ge(2.4,4,.5,.2,"besi").di(0,6.2,0)}).ptr(0,0,t)),qt(()=>je(4.8,3,"gelap",{b:.3})).ptr(90).di(0,0,-1.8)}),St("garpu",()=>{Ue([8,-14,4.6],[8,22,4.6],2.4,"krom",{b:.3}),Ue([8,8,4.6],[8,26,4.6],1.9,"besi",{b:.3}),ge(4,9,1.6,.4,"krom").di(10.6,5,4),Ue([0,0,-3.6],[0,0,6.6],1,"krom"),ge(9,3.6,2.2,1,"krom").di(4.4,-.6,4.6)}),St("kaliper",()=>{An(()=>{ge(6.6,10.4,3.2,1,"kuning").di(13,5,3.1),ge(6.6,10.4,1.9,.8,"kuning").di(13,5,-2.6),ge(2.6,10.4,6.4,.8,"kuning").di(15.4,5,.2),qt(()=>je(2.7,2,"kuning",{b:.4})).ptr(90).di(12.2,5,5.2)}),Zn([[15,9.4,4.2],[16,13,5],[14,19,6],[11,25,6]],.5,"hitam")},[12,0,0]),St("bautkaliper",()=>{for(let i of[1.8,8.2])ps(.75,3,"hex").ptr(90).di(10.4,i,5.2)},[0,0,8]),St("piston",()=>{qt(()=>{$i([[0,0],[2,0],[2,1.6],[1.5,1.6],[1.5,.5],[0,.5]],"krom")}).ptr(90).di(12.2,5,1.2).ptr(-90,0,180)},[12,0,0]),St("kampasluar",()=>{Qe("M-2.6 -4.4H2Q3 -4.4 3 -3.4V3.4Q3 4.4 2 4.4H-2.6Z",.35,"gelap").di(12,5,1.35),Qe("M-2.2 -3.8H1.8V3.8H-2.2Z",.85,"cokelat").di(12,5,.75)},[0,0,0]),St("kampasdalam",()=>{Qe("M-2.6 -4.4H2Q3 -4.4 3 -3.4V3.4Q3 4.4 2 4.4H-2.6Z",.35,"gelap").di(12,5,-1.35),Qe("M-2.2 -3.8H1.8V3.8H-2.2Z",.85,"cokelat").di(12,5,-.75)},[0,0,0]),St("pinkampas",()=>{Ue([14,9,-3.4],[14,9,5.6],.3,"krom"),ps(.55,.8,"L").ptr(90).di(14,9,5)},[0,0,14])}),By=()=>dn(()=>{St("blok",()=>{vi(9,i=>Qe(Co(17-(i>6?(i-6)*1.6:0),15,1.6),.5,"abut",{b:.08}).ptr(-90).di(0,1+i*1.25,0)),je(5.4,12,"besi").di(0,6,0),Qe(Co(14,12,1.6),5,"abut",{b:.5}).ptr(-90).di(0,14,0);for(let[i,t]of[[-5.4,-4.4],[5.4,-4.4],[-5.4,4.4],[5.4,4.4]])ps(.7,1,"hex").di(i,16.5,t)}),St("lubangbusi",()=>{qt(()=>{Qe(Ks(cd(1.9),Er.lingkar(.72)),.8,"krom")}).di(0,13.6,6.4)}),St("busi",()=>{qt(()=>{sm()}).ptr(90).di(0,13.6,6.4)},[0,0,11]),St("cop",()=>{An(()=>{qt(()=>{$i([[.5,4],[1.5,4],[1.6,5],[1.4,8.4],[1.2,9.2],[0,9.6]],"hitam")}).ptr(90).di(0,13.6,6.4)}),Zn([[0,13.6,15.4],[0,14.6,17.4],[3,18,18],[8,22,12],[10,24,0]],.42,"hitam")},[0,2,12])}),sm=()=>{Ue([0,-3.4,0],[0,0,0],.68,"krom"),vi(9,i=>wr(.68,.07,"krom").ptr(84).di(0,-3.1+i*.33,0)),Ue([0,-3.9,0],[0,-3.3,0],.22,"terang"),Ue([0,-4.1,0],[0,-3.6,0],.11,"gelap"),Zn([[.5,-3.4,0],[.5,-4.2,0],[.3,-4.36,0],[-.05,-4.36,0]],.11,"krom",{s:6}),wr(.8,.16,"besi").ptr(90).di(0,.1,0),qt(()=>Qe(im(6,1.18),1.2,"krom",{b:.06})).ptr(-90).di(0,.9,0),$i([[0,1.5],[.85,1.5],[.72,2.4],[.66,5],[.4,5.2],[0,5.2]],"putih"),vi(4,i=>wr(.68,.06,"terang").ptr(90).di(0,3+i*.5,0)),je(.3,1,"krom").di(0,5.6,0)},zy=()=>dn(()=>{St("busi",sm),od("celah",.1,-4.22,0),od("keramik",0,-3.6,0)}),Vy=()=>dn(()=>{St("dudukanaki",()=>{An(()=>{ge(17,1,11,.3,"hitam").di(0,0,0),ge(1,7,11,.3,"hitam").di(-8,3.2,0),ge(1,7,11,.3,"hitam").di(8,3.2,0),ge(17,7,1,.3,"hitam").di(0,3.2,-5)})}),St("aki",()=>{ge(14.6,9,8.4,.3,"gelap").di(0,5.2,0),ge(14.8,1.2,8.6,.3,"hitam").di(0,9.6,0),ky(11,4.6,(i,t,e)=>{i.fillStyle="#f4c63a",i.fillRect(0,0,t,e),i.fillStyle="#26323a",i.font="800 1.9px Atkinson, Arial",i.textAlign="center",i.fillText("12V 5Ah",t/2,2.4),i.font="600 1px Atkinson, Arial",i.fillText("AKI KERING (MF)",t/2,3.9)}).di(0,5.2,4.23);for(let[i,t]of[[-5.6,"+"],[5.6,"\u2212"]])ld(t,2,t==="+"?"#ff7a66":"#cfe3ff").ptr(-90).di(i+(i<0?2.4:-2.4),10.24,1.6)}),St("terminalplus",()=>{ge(1.7,1.6,1.7,.1,"krom").di(-5.6,10.7,2.4)}),St("terminalmin",()=>{ge(1.7,1.6,1.7,.1,"krom").di(5.6,10.7,2.4)}),St("kabelplus",()=>{Qe(Ks(Co(1.6,2.6,.7),Er.lingkar(.35,0,.4)),.2,"krom").ptr(-90).di(-5.6,11.6,2.9),Zn([[-5.6,11.6,4.2],[-6,11.8,6],[-10,14,7],[-15,18,2]],.5,"merah")},[-3,6,3]),St("kabelmin",()=>{Qe(Ks(Co(1.6,2.6,.7),Er.lingkar(.35,0,.4)),.2,"krom").ptr(-90).di(5.6,11.6,2.9),Zn([[5.6,11.6,4.2],[6,11.8,6],[10,14,7],[15,18,2]],.5,"hitam")},[3,6,3]),St("bautplus",()=>{ps(.55,1).di(-5.6,11.75,2.5)},[0,6,0]),St("bautmin",()=>{ps(.55,1).di(5.6,11.75,2.5)},[0,6,0]),St("tutupplus",()=>{ge(2.6,2.4,3,.5,"merah").di(-5.6,12.2,2.8)},[0,9,0]),St("sabukaki",()=>{ge(1.6,.3,8.8,.1,"karet").di(0,10.4,0)},[0,8,0])}),Gy=()=>dn(()=>{St("mesin",()=>{An(()=>{Qe("M-19 -7H14Q21 -7 22 0V8Q20 14 12 14H-8Q-19 13 -20 3Z",17,"abut",{b:1.6}).di(0,18,0)}),qt(()=>{je(9,3,"besi",{b:.6}),vi(6,(i,t)=>qt(()=>ps(.7,1,"hex").di(7.6,1.6,0)).ptr(0,t))}).ptr(90).di(-8,20,9.2),qt(()=>je(6,2.4,"besi",{b:.6})).ptr(90).di(10,20.6,9),vi(7,i=>ge(15,.5,13,.2,"abut").di(9,33+i*1.5,0)),ge(12,11,10,.5,"besi").di(9,37,0)}),St("bautbuang",()=>{ps(1.15,1.8,"hex").ptr(180).di(-4,10.9,2)},[0,-7,0]),St("ringbuang",()=>{wr(1,.22,"tembaga").ptr(90).di(-4,10.8,2)},[0,-3.4,0]),St("lubangbuang",()=>{je(.8,.1,"hitam").di(-4,10.95,2)}),St("aliranoli",()=>{Zn([[-4,11,2],[-4,6,2.2],[-4,1.6,2]],.55,"oli")}),St("tutupisi",()=>{qt(()=>{$i([[0,0],[1.6,0],[1.6,.6],[0,.6]],"hitam"),Qe(Co(2.6,1.6,.5,0,.6),.7,"hitam",{b:.1}).di(0,0,0),Ue([0,0,0],[0,-7.4,0],.22,"krom"),ge(.5,2,.12,0,"oli").di(0,-6.4,0)}).di(17,31.4,3),je(1.5,3,"abut").di(17,30,3)},[4,11,0]),St("bakioli",()=>{qt(()=>{$i([[0,.4],[11,.4],[12.4,5.4],[13,5.6],[13,5.2],[12.7,5.2],[11.3,0],[0,0]],"biru"),je(11.2,.5,"oli").di(0,1.4,0)}).di(-4,0,2)})}),rm=(i,t,e,n)=>qt(()=>{if(n)for(let s of[-.95,.95])Qe("M-.8 0A".slice(0,0)+"M-1.35 0C-1.35 .75 -.45 .55 0 .42C.45 .55 1.35 .75 1.35 0C1.35 -.75 .45 -.55 0 -.42C-.45 -.55 -1.35 -.75 -1.35 0Z",.2,"besi").di(0,0,s*.75);else for(let s of[-.42,.42])Qe("M-1.35 0C-1.35 .75 -.45 .55 0 .42C.45 .55 1.35 .75 1.35 0C1.35 -.75 .45 -.55 0 -.42C-.45 -.55 -1.35 -.75 -1.35 0Z",.2,"abut").di(0,0,s);for(let s of[-1,1])Ue([s*.64,0,-.86],[s*.64,0,.86],.24,n?"krom":"kuningan")}).ptr(0,0,e).di(i,t,0),Hy=(i,t,e,n,s=1.3,r=()=>!1)=>{let a=e-i,o=Math.acos((t-n)/a),l=[],c=o/js,h=t*(2*Math.PI-2*o),d=n*2*o,u=Math.sqrt(a*a-(t-n)**2),f=h+d+2*u,_=Math.round(f/s/2)*2;for(let v=0;v<_;v++){let m=v/_*f,g,b,w;if(m<u){let x=m/u,A=[i+t*Math.cos(o),t*Math.sin(o)],S=[e+n*Math.cos(o),n*Math.sin(o)];g=A[0]+(S[0]-A[0])*x,b=A[1]+(S[1]-A[1])*x,w=Math.atan2(S[1]-A[1],S[0]-A[0])}else if((m-=u)<d){let x=o-m/n;g=e+n*Math.cos(x),b=n*Math.sin(x),w=x-Math.PI/2}else if((m-=d)<u){let x=m/u,A=[e+n*Math.cos(o),-n*Math.sin(o)],S=[i+t*Math.cos(o),-t*Math.sin(o)];g=A[0]+(S[0]-A[0])*x,b=A[1]+(S[1]-A[1])*x,w=Math.atan2(S[1]-A[1],S[0]-A[0])}else{m-=u;let x=-o-m/t;g=i+t*Math.cos(x),b=t*Math.sin(x),w=x-Math.PI/2}r(g,b)||rm(g,b,w/js,v%2)}},Wy=()=>dn(()=>{St("gir",()=>{Qe(Ks(em(38,8.1,.7,.5),Er.lingkar(4.6)),.6,"krom").di(-20,0,0),vi(4,(i,t)=>qt(()=>{ge(1.8,5,.6,.2,"krom").di(0,3.4,0),ps(.6,1,"hex").ptr(90).di(0,4.6,.4)}).ptr(0,0,t+45).di(-20,0,0)),qt(()=>je(3.2,6,"gelap",{b:.3})).ptr(90).di(-20,0,-3.4)}),St("girdepan",()=>{Qe(Ks(em(15,3,.7,.5),Er.lingkar(1)),.8,"krom").di(24,0,0)}),St("rantai",()=>{Hy(-20,8.6,24,3.5)}),St("lenganayun",()=>{An(()=>{ge(46,4.4,2.4,.8,"gelap").di(2,-.2,3.4),ge(12,5,2.2,.8,"gelap").di(-22,0,3.4)}),vi(7,i=>ge(.16,1.6,.1,0,"putih").di(-26.4+i*.8,1.2,4.55))}),St("asbelakang",()=>{Ue([-20,0,-6],[-20,0,5.6],.8,"krom"),qt(()=>sh(1.7,1.2)).ptr(90).di(-20,0,5.4)}),St("baustel",()=>{Ue([-31,0,3.4],[-24,0,3.4],.45,"krom"),qt(()=>sh(1.1,.8)).ptr(0,0,90).di(-29.4,0,3.4),qt(()=>sh(1.1,.8)).ptr(0,0,90).di(-28.2,0,3.4)}),St("ban",()=>{qt(()=>{An(()=>$i(Array.from({length:21},(i,t)=>{let e=(-120+t*12)*js;return[21+Math.cos(e)*4.6,Math.sin(e)*4.4]}),"karet",{n:80}))}).ptr(90).di(-20,0,-8),qt(()=>$i([[16.4,-3],[18.6,-3.4],[18.6,3.4],[16.4,3]],"krom",{n:80})).ptr(90).di(-20,0,-8)})}),Xy=()=>dn(()=>{St("ban",()=>{nm(23.4,6.8)}),St("velg",()=>{qt(()=>$i([[18,-6],[19.8,-6.4],[19.6,-4],[17.6,-3],[17.6,3],[19.6,4],[19.8,6.4],[18,6]],"krom",{n:90})).ptr(90),vi(5,(i,t)=>qt(()=>An(()=>Qe("M-4.4 4L-2.8 18H2.8L4.4 4Z",2,"terang",{b:.6}).di(0,0,3.6))).ptr(0,0,t+36)),qt(()=>je(6.6,2,"terang",{b:.5})).ptr(90).di(0,0,3.7),qt(()=>je(2.4,.8,"gelap",{b:.2})).ptr(90).di(0,0,5)}),vi(5,(i,t)=>St("mur"+(i+1),()=>{let e=t*js;qt(()=>{Qe(im(6,1.15),2,"krom",{b:.2})}).di(Math.sin(e)*5,Math.cos(e)*5,5.4)},[0,0,12])),St("teromol",()=>{qt(()=>je(15,3,"gelap",{b:.4})).ptr(90).di(0,0,-6.4),qt(()=>je(6.4,5,"besi",{b:.3})).ptr(90).di(0,0,-2.4),vi(5,(i,t)=>{let e=t*js;Ue([Math.sin(e)*5,Math.cos(e)*5,0],[Math.sin(e)*5,Math.cos(e)*5,5.6],.6,"krom")})}),St("bodimobil",()=>{An(()=>{Qe(Ks("M-62 -14V14Q-60 26 -40 30L44 33Q62 34 64 20V-14H38Q36 34 0 34Q-36 34 -38 -14Z"),5,"biru",{b:1.4}).di(0,0,-5)}),ge(24,3.6,5.4,.8,"gelap").di(-50,-15,-5),ge(26,3.6,5.4,.8,"gelap").di(51,-15,-5),ge(9,6,1,1.4,"kaca").di(57,21,-2.2)})}),qy=()=>dn(()=>{let i=(e,n)=>{St("aki"+n,()=>{ge(23,16,16,.6,"gelap").di(e,8,0),ge(23.4,2,16.4,.5,"hitam").di(e,16,0),ld(n==="sehat"?"AKI SEHAT":"AKI TEKOR",2.4,"#26323a",{latar:n==="sehat"?"#a5d6b0":"#f4c63a",w:17,h:5}).di(e,8.4,8.05);for(let[s,r,a]of[[-7,"merah","+"],[7,"hitam","\u2212"]])je(1.2,2.2,"krom",{b:.1}).di(e+s,18,2),wr(1.9,.3,r).ptr(90).di(e+s,17.2,2),ld(a,3,"#fff").ptr(-90).di(e+s,17.06,-3)})};i(-30,"sehat"),i(30,"tekor"),St("bautrangka",()=>{ge(16,6,10,.8,"abut").di(62,3,4),ps(1.4,1,"hex").di(62,6,4)});let t=(e,n,s,r,a)=>St(a,()=>{qt(()=>{for(let o of[-1,1])qt(()=>{Qe("M0 0L.9 2.4L.7 7.4H-.4L-.4 2.4L-.8 .6Z",1.4,"krom",{b:.1}),Qe("M-.6 3H1.2L1.6 9H-.4Z",1.8,r,{b:.3})}).skl(o,1,1).di(o*.7,0,0)}).ptr(-24).di(e,n,s)});t(-37,17.6,2,"merah","jepit1"),t(23,17.6,2,"merah","jepit2"),t(-23,17.6,2,"hitam","jepit3"),t(62,6.6,4,"hitam","jepit4"),St("kabelmerah",()=>Zn([[-37,25.4,-1.4],[-36,31,-4],[-24,39,-9],[-6,38,-9],[12,37,-8],[22,31,-4],[23,25.4,-1.4]],.75,"merah",{n:90})),St("kabelhitam",()=>Zn([[-23,25.4,-1.4],[-22,30,0],[-8,33,5],[16,32,9],[44,27,9],[60,20,4],[62,14.4,.6]],.75,"hitam",{n:90}))}),Yy=()=>dn(()=>{St("kacamobil",()=>{qt(()=>{ge(72,.6,44,.2,"kaca")}).ptr(32).di(0,11,-20),ge(76,2.6,7,.8,"hitam").di(0,-1.6,3)}),St("lengan",()=>{An(()=>{Ue([22,1.6,2.4],[14,8.4,-5],.75,"hitam"),Ue([14,8.4,-5],[-2,14.6,-14],.55,"hitam")}),je(1.8,2.4,"hitam",{b:.4}).di(22.6,1,2.8),Zn([[-2,14.6,-14],[-4.4,15.6,-15.4],[-5.4,14.6,-14.4],[-3.6,13.4,-13]],.42,"hitam")}),St("bilah",()=>{qt(()=>{ge(46,.7,.8,.2,"hitam"),ge(46,1.1,.22,0,"karet").di(0,-.8,0),ge(20,.8,.9,.3,"gelap").di(0,.6,0)}).ptr(32,0,0).di(-4,13.6,-14.6).ptr(32,0,-4)},[-6,10,10]),St("kunciwiper",()=>{ge(4.4,1.6,1.6,.3,"biru").ptr(32,0,-4).di(-4,14.8,-14)},[-6,10,10])}),Zy=()=>dn(()=>{St("pelek",()=>{qt(()=>$i([[27.4,-1.2],[29.4,-1.4],[28.4,-1],[28.4,1],[29.4,1.4],[27.4,1.2]],"krom",{n:110})).ptr(90)}),St("jari",()=>{vi(32,(i,t)=>{let e=t*js,n=e+(i%4<2?.32:-.32),s=i%2?2.4:-2.4;Ue([Math.cos(n)*1.9,Math.sin(n)*1.9,s],[Math.cos(e)*27.6,Math.sin(e)*27.6,0],.1,"besi",{n:6})})}),St("bos",()=>{Ue([0,0,-3.4],[0,0,3.4],1.1,"krom");for(let i of[-2.4,2.4])qt(()=>je(2.4,.3,"krom")).ptr(90).di(0,0,i);Ue([0,0,-6],[0,0,6],.45,"besi")}),St("banluar",()=>{qt(()=>{An(()=>$i(Array.from({length:19},(i,t)=>{let e=(-125+t*250/18)*js;return[31+Math.cos(e)*2.5,Math.sin(e)*2.4]}),"karet",{n:110}))}).ptr(90),vi(80,(i,t)=>qt(()=>ge(1.2,.3,2.6,.1,"gelap").di(0,33.4,0)).ptr(0,0,t))},[0,0,16]),St("bandalam",()=>{An(()=>{wr(30.6,1.7,"gelap")}),Ue([0,-29,0],[0,-24.4,0],.36,"krom"),Ue([0,-26,0],[0,-24,0],.46,"hitam")},[0,0,8]),St("pentilsepeda",()=>{Ue([0,-29,0],[0,-24.4,0],.36,"krom"),Ue([0,-25.6,0],[0,-24,0],.5,"hitam")})}),Jy=()=>dn(()=>{for(let i=-6;i<=6;i++){let t=i===0?"matasambung":i<0?"rantaikiri":"rantaikanan";(i===0||i===-6||i===1)&&St(t,()=>{(i===0?[0]:i<0?[-6,-5,-4,-3,-2,-1]:[1,2,3,4,5,6]).forEach(n=>rm(n*1.28,0,0,i===0?!0:Math.abs(n)%2===0))},i===0?[0,0,4]:[i<0?-2.4:2.4,0,0])}St("pinkeluar",()=>{Ue([-.64,0,.3],[-.64,0,2.8],.22,"merah",{b:.05})})}),$y=()=>dn(()=>{St("pemotong",()=>{Qe("M-2 -2H2V1.4H.9V-.6H-.9V1.4H-2Z",1.6,"biru",{b:.2}),Ue([0,-.1,0],[6.4,-.1,0],.35,"krom"),Ue([6.4,-3,0],[6.4,2.8,0],.5,"hitam",{b:.2})})});var dd={};gs(dd,{hp:()=>eb,laptop:()=>ib,laptopbuka:()=>nb,mouse:()=>rb,papansolder:()=>ob,printer:()=>sb,rj45:()=>ab});var{bagian:Ct,titik:ud,grup:Wi,satu:Jn,ulang:Qi,kotak:Ut,tab:Ds,bubut:am,bola:ah,donat:Qy,pipa:Ki,batang:Rr,pelat:ke,bundar:ri,lingkar:Ky,lubang:xa,Lb:va,jalur:$3,gigi:Q3,segi:K3,teks:om,gambar:jy,label:j3,labelTeks:tT,sekrup:_a,mur:eT,sisip:iT,mulai:Cr,noda:rh,Vector3:tb}=mi,eb=()=>Cr(()=>{Ct("layar",()=>{ke(ri(7.4-.2,15.8-.2,.9),.16,"hitam").di(0,0,.42),ke(ri(7.4-.5,15.8-.5,.75),.06,"biruT").di(0,0,.52),Ds(.16,.06,"gelap").ptr(90).di(0,7.2,.56),Qi(4,e=>Qi(4,n=>ke(ri(1,1,.28),.04,["kuning","hijau","merah","birum"][(e+n)%4]).di(-2.4+n*1.6,-1.4-e*1.5,.56)))},[0,0,8]),Ct("bingkaihp",()=>{ke(xa(ri(7.4,15.8,1),va.bundar(7.4-.35,15.8-.35,.85)),.7,"abu",{b:.06}),ke(ri(7.4-.3,15.8-.3,.85),.08,"besi").di(0,0,.28),Ut(.12,1.6,.3,.05,"besi").di(7.4/2+.04,2.4,0),Ut(.12,2.6,.3,.05,"besi").di(7.4/2+.04,5,0)}),Ct("port",()=>{Wi(()=>{ke(xa(ri(1.05,.42,.2),va.bundar(.86,.26,.12)),.8,"krom").ptr(90),Ut(.6,.6,.07,0,"hitam").di(0,0,0)}).di(0,-15.8/2+.34,0)}),ud("mulutport",0,-15.8/2-.06,0),Ct("kotoranport",()=>{for(let[e,n,s]of[[-.24,-.02,.13],[.05,.03,.11],[.28,-.01,.12],[-.06,-.04,.1]])ah(s,"kotor").skl(1.3,.8,.8).di(e,-15.8/2-.02,n)}),Ct("baterai",()=>{ke(ri(4.2,7.6,.3),.42,"hitam",{b:.04}).di(-1,-.6,-.06),jy(3.4,3.4,(e,n,s)=>{e.fillStyle="#f4f6f6",e.fillRect(0,0,n,s),e.fillStyle="#26323a",e.font="700 .62px Atkinson, Arial",e.textAlign="center",e.fillText("Li-ion 3,87 V",n/2,1.1),e.fillText("5000 mAh",n/2,2),e.strokeStyle="#e5402b",e.lineWidth=.08,e.strokeRect(.12,.12,n-.24,s-.24)}).ptr(0,180).di(-1,-.6,-.29)},[0,0,-5]),Ct("pitabaterai",()=>{for(let e of[-2,0])Ut(.7,1.2,.05,0,"putih").di(e,-4.7,-.12)}),Ct("fleksibelbaterai",()=>{Ki([[-1,3.2,-.1],[-.6,3.7,-.2],[.2,3.9,-.2]],.14,"oranye",{s:6}),Ut(.9,.4,.16,.04,"emas").di(.6,3.9,-.22)}),Ct("papanatas",()=>{ke("M-3.4 3.6H3.4V7.4H-3.4Z",.1,"pcb").di(0,0,0),Ut(1.6,1.6,.16,.05,"gelap").di(-1.8,5.4,-.12),Ut(1.2,1,.14,.05,"hitam").di(.2,5.6,-.12),Ut(1.4,1.4,.3,.2,"hitam").di(2.4,6.4,-.16),Ds(.42,.1,"kaca").ptr(90).di(2.4,6.4,-.34)}),Ct("papanbawah",()=>{ke("M-3.2 -7.4H3.2V-5.4H-3.2Z",.1,"pcb").di(0,0,0),Ut(2.2,1.2,.24,.1,"gelap").di(2,-6.4,-.14),Ut(.8,.4,.16,.04,"emas").di(-1.6,-5.8,-.12)}),Ct("pelindunghp",()=>{ke("M-3.3 3.5H1.6V7.3H-3.3Z",.12,"gelap",{b:.02}).di(0,0,-.24);for(let[e,n]of[[-3,7],[1.3,7],[-3,3.8],[1.3,3.8]])_a(.13,.3).ptr(-90).di(e,n,-.3)},[0,0,-5]),Ct("tutupbelakanghp",()=>{Jn(()=>ke(xa(ri(7.4-.1,15.8-.1,1),va.bundar(1.9,1.9,.5,-2.3,6.3)),.16,"biru",{b:.04}).di(0,0,-.44))},[0,0,-11]),Ct("bakisim",()=>{Ut(.9,2.4,.12,.05,"besi").di(-7.4/2-.02,4.4,0)},[-4,0,0])}),ib=()=>Cr(()=>{Ct("badanlaptop",()=>{Jn(()=>{ke(xa(ri(34,23,1.4),va.bundar(34-.8,23-.8,1.1)),1.5,"abu").ptr(-90).di(0,.75,0),ke(ri(34-.4,23-.4,1.2),.2,"terang").ptr(-90).di(0,.1,0)})}),Ct("papaninduk",()=>{ke("M-15.6 10.4H15.6V1.6H4V-1.4H-6V1H-15.6Z",.16,"pcb").ptr(-90).di(0,.4,0);for(let[e,n,s,r]of[[-12,-4,1.4,1],[12.6,-8,1.6,1.6],[13,-4,1.4,1.4],[-1,-9.4,2,.8],[9,-9.4,1.4,.8]])Ut(s,.2,r,.04,"gelap").di(e,.58,n)}),Ct("cpu",()=>{Ut(4.4,.16,3.4,.05,"pcb").di(2,.56,-5.6),Ut(1.9,.16,1.5,.02,"krom").di(2,.72,-5.6)}),ud("mukacpu",2,.82,-5.6),Ct("pastalama",()=>{Wi(()=>rh(2.3,1.9,{n:60,r:.3,c:"#8f9499",a:.9})).ptr(-90).di(2,.83,-5.6)}),Ct("pastabaru",()=>{ah(.34,"putih").skl(1,.6,1).di(2,.88,-5.6)}),Ct("pendingin",()=>{Ut(4.4,.22,3.4,.1,"tembaga").di(2,.95,-5.6),Ki([[2,1.12,-5.6],[-3,1.12,-6.6],[-8,1.12,-9],[-12.6,1.12,-9.8]],.3,"tembaga",{n:60}).skl(1,1,1),Ut(6,.9,1.4,.05,"tembaga").di(-12,.95,-10.3),Qi(22,e=>Ut(.08,.92,1.42,0,"cokelat").di(-14.8+e*.27,.95,-10.3));for(let[e,n]of[[.4,-4.4],[3.6,-4.4],[.4,-6.8],[3.6,-6.8]])_a(.22,.5).di(e,1.1,n)},[0,6,0]),Ct("kipaslaptop",()=>{Jn(()=>ke(xa(ri(6.6,6.6,1.6),va.lingkar(2.5)),.9,"gelap",{b:.06}).ptr(-90).di(-12,.95,-6.4)),Ds(1,.8,"hitam").di(-12,.95,-6.4),Qi(19,(e,n)=>Wi(()=>Ut(.1,.7,1.4,0,"hitam").ptr(0,24).di(0,0,1.7)).ptr(0,n).di(-12,.92,-6.4)),Ki([[-9,.8,-4],[-7.4,.7,-3],[-6,.7,-2.6]],.1,"merah")}),Ct("debukipas",()=>{Wi(()=>rh(6,1.6,{n:60,r:.5,c:"#8a6a42",a:.7})).ptr(-90).di(-12,1.44,-10.2),Wi(()=>rh(5,5,{n:40,r:.7,c:"#8a6a42",a:.6})).ptr(-90).di(-12,1.42,-6.4)}),Ct("ram",()=>{ke(ri(6.8,3,.1),.14,"pcb").ptr(-90).di(9.6,.84,-4.2),Qi(4,e=>Ut(1.2,.14,1.4,.03,"hitam").di(7.2+e*1.6,.96,-4.4)),Qi(22,e=>Ut(.16,.16,.36,0,"emas").di(6.5+e*.29,.85,-5.55))},[0,0,0]),Ct("slotram",()=>{Ut(7.2,.5,.8,.05,"hitam").di(9.6,.7,-6);for(let e of[-1,1])Ut(.3,.4,3.4,.05,"krom").di(9.6+e*3.7,.74,-4.2)}),Ct("ssd",()=>{ke(ri(8,2.2,.1),.1,"pcb").ptr(-90).di(10,.72,-.4);for(let[e,n]of[[7.6,1.2],[10,1.7],[12.2,1.7]])Ut(n,.14,1.6,.03,"hitam").di(e,.84,-.4);Qi(7,e=>Ut(.3,.12,.14,0,"emas").di(6.05,.73,-1.3+e*.3))},[0,0,0]),Ct("slotssd",()=>{Ut(.7,.5,2.4,.05,"hitam").di(5.7,.7,-.4),Ds(.3,.5,"emas").di(14.2,.6,-.4)}),Ct("sekrupssd",()=>{_a(.28,.4).di(14.1,.82,-.4)},[0,4,0]),Ct("hddlaptop",()=>{Ut(10,.9,7,.15,"krom").di(9.6,.8,6.6),om("HDD 2,5 inci",.9,"#26323a",{latar:"#f4f6f6",w:7,h:3}).ptr(-90).di(9.6,1.27,6.6)},[0,6,0]),Ct("baterailaptop",()=>{Ut(18,.9,8,.3,"hitam").di(-6.4,.8,6.6),Qi(2,e=>Ut(.06,.92,7.6,0,"gelap").di(-9.4+e*6,.82,6.6)),om("Li-ion 11,4 V  41 Wh",1,"#fff").ptr(-90).di(-6.4,1.28,6.6)}),Ct("konektorbaterai",()=>{Ki([[-3,.9,2.8],[-3,.9,1.4],[-3,.74,.4]],.22,"merah"),Ki([[-2.4,.9,2.8],[-2.4,.9,1.4],[-2.4,.74,.4]],.22,"hitam"),Ut(1.8,.4,.8,.06,"putih").di(-2.7,.74,0)},[0,0,0]),Ct("tutupalas",()=>{Jn(()=>ke(ri(34-.1,23-.1,1.4),.3,"gelap",{b:.08}).ptr(-90).di(0,1.66,0)),Qi(12,e=>Ut(5.6,.06,.3,.1,"hitam").di(-12,1.82,-9.6+e*.55));for(let[e,n]of[[-14,10],[14,10],[-14,-10.6],[14,-10.6]])Ut(3.4,.3,.9,.3,"karet").di(e,1.92,n)},[0,9,0]),Ct("sekrupalas",()=>{for(let e of[-15.6,0,15.6])for(let n of[-10.2,10.2])_a(.32,.9).di(e,1.8,n*.96);for(let e of[-15.6,15.6])_a(.32,.9).di(e,1.8,0)},[0,14,0])}),nb=()=>Cr(()=>{Ct("alaslaptop",()=>{ke(ri(34,23,1.4),1.6,"abu",{b:.2}).ptr(-90).di(0,.8,0),ke(ri(10,6,.5),.06,"terang").ptr(-90).di(0,1.63,7.4)}),Ct("tombollaptop",()=>{Qi(5,i=>{let t=[14,14,13,12,8][i];Qi(t,e=>{let n=i===4&&e===3?9:1.75,s=i===4?e<3?-13.6+e*2:e===3?-2.4:3.2+(e-4)*2.6+.4:-13.6+e*(27.2/(t-1));Ut(n,.3,1.7,.12,"hitam").di(s,1.76,-8+i*2.1)})})}),Ct("layarlaptop",()=>{Wi(()=>{ke(ri(34,22,1.2),.7,"abu",{b:.15}).di(0,11,0),ke(ri(32,19.6,.3),.06,"biruT").di(0,11.4,.4)}).ptr(-18).di(0,1.6,-11.4)}),Ct("airtumpah",()=>{Wi(()=>ke("M-5 -2Q-6 1 -3 2Q0 4 3 2.4Q6.4 2 5.6 -1Q3 -3 0 -2.4Q-3 -3.6 -5 -2Z",.1,"air")).ptr(-90).di(2,1.98,-4)})}),sb=()=>Cr(()=>{Ct("badanprinter",()=>{Jn(()=>{Ut(1.6,15,34,.6,"gelap").di(-21.2,7.5,0),Ut(1.6,15,34,.6,"gelap").di(21.2,7.5,0),Ut(44,1.6,34,.5,"gelap").di(0,.8,0),Ut(44,4,5,.8,"gelap").di(0,13,14.6),Ut(44,11,1.6,.5,"gelap").di(0,6,-16.2),Ut(12,13,1.6,.5,"gelap").di(-16,6.5,16.4),Ut(12,13,1.6,.5,"gelap").di(16,6.5,16.4)}),Ds(.9,.4,"hijau").ptr(0).di(17,15.1,14.6),Ds(.9,.4,"birum").di(14,15.1,14.6)}),Ct("tangkitinta",()=>{["hitam","biru","pink","kuning"].forEach((i,t)=>{Ut(2.2,6,.5,.2,"putih").di(-19.6+t*2.5,6,17.3),Ut(1.7,2.4+t*.5,.3,.1,i).di(-19.6+t*2.5,4.4+t*.25,17.6)})}),Ct("bakikeluar",()=>{Ut(23,.7,12,.3,"hitam").di(0,2.2,21)}),Ct("bakikertas",()=>{Wi(()=>{Ut(26,20,.8,.3,"hitam").di(0,10,0)}).ptr(-20).di(0,12,-13.6)}),Ct("kertas",()=>{Wi(()=>{Ut(21,25,.3,0,"kertas").di(0,11,.6)}).ptr(-20).di(0,12,-13.6)}),Ct("relhead",()=>{Rr([-20,9,-3],[20,9,-3],.5,"krom"),Ut(40,1,.4,0,"hitam").di(0,11,-4.6)}),Ct("head",()=>{Ut(8,5,7,.5,"hitam").di(8,8.6,-1),["gelap","biru","pink","kuning"].forEach((i,t)=>Ut(1.5,.8,4,.2,i).di(5.2+t*1.85,11.2,-1)),Ki([[8,11.6,-3],[2,13.4,-6],[-8,12,-8],[-16,9,-4]],.5,"putih")}),ud("bawahhead",8,5.9,-1),Ct("bantalan",()=>{Ut(8,1.6,6,.3,"abu").di(16,5,-1),Ut(6.4,.5,4.4,.2,"karet").di(16,5.9,-1)}),Ct("rol",()=>{Rr([-15,3.8,-8],[15,3.8,-8],.9,"krom");for(let i of[-7,0,7])Rr([i-1.6,3.8,-8],[i+1.6,3.8,-8],1.5,"karet",{b:.1})}),Ct("kertasmacet",()=>{Jn(()=>{let i=[];for(let t=0;t<9;t++)Ut(17,.12,2.1,0,"kertas").ptr(t%2?42:-38,0,(t%3-1)*3).di(t%2*.6,6+t%2*.5+Math.sin(t)*.3,-8+t*1.5)})}),Ct("tutupscan",()=>{Wi(()=>{Jn(()=>{Ut(44,4,33,1,"gelap").di(0,2,16.5)}),Ut(30,.3,22,.2,"kaca").di(0,4.05,16.5)}).di(0,15,-16.5).ptr(0)}),Ct("tutupbelakangprinter",()=>{Ut(26,8,.8,.3,"hitam").di(0,7,-17.4)},[0,0,-16])}),rb=()=>Cr(()=>{Ct("alasmouse",()=>{Jn(()=>{ke(ri(6.2,11.4,2.8),1,"gelap",{b:.2}).ptr(-90).di(0,.5,0)})}),Ct("pcbmouse",()=>{ke(ri(4.6,8.4,.8),.16,"pcb").ptr(-90).di(0,1.3,-.6),Ut(1.2,.5,1.6,.05,"hitam").di(0,1.6,1.4),Ut(1,.6,.8,.05,"hitam").di(1.4,1.6,2.4),Ds(.35,.9,"besi").di(-1.4,1.7,2.4)},[0,0,0]);for(let[i,t]of[[-1,"saklarkiri"],[1,"saklarkanan"]])Ct(t,()=>{Ut(.62,.7,1.3,.05,"hitam").di(i*1.7,1.72,-3.4),Ut(.62,.1,1.32,0,"putih").di(i*1.7,2.06,-3.4),Ut(.26,.16,.3,.04,"merah").di(i*1.7,2.16,-3.7)});Ct("rodamouse",()=>{Wi(()=>{Ds(1.15,.7,"karet",{b:.1}),Qi(24,(i,t)=>Wi(()=>Ut(.72,.72,.1,0,"hitam").ptr(0,0,90).di(0,0,1.14)).ptr(0,t)),Ds(.3,2.4,"abu")}).ptr(0,0,90).di(0,2.1,-3.2)},[0,4,0]),Ct("debumouse",()=>{for(let i of[-1,1])Ki([[i*.5,2.4,-3.8],[i*.8,1.8,-3.2],[i*.6,2.2,-2.4],[i*.9,1.7,-2.6]],.06,"kotor",{s:5});Wi(()=>rh(3,2.4,{n:40,r:.3,a:.7})).ptr(-90).di(0,1.42,-3.2)}),Ct("tutupmouse",()=>{Jn(()=>{ah(1,"gelap",{sapu:90}).skl(3.1,3,5.7).di(0,1,0)}),Ut(.12,.3,4.4,0,"hitam").di(0,3.7,-2.6).ptr(-20)},[0,7,0]),Ct("kakimouse",()=>{for(let i of[-4.4,4.2])ke(ri(3,.8,.4),.1,"putih").ptr(-90).di(0,-.04,i)},[0,-3,0]),Ct("sekrupmouse",()=>{_a(.3,1).ptr(180).di(0,-.02,4.2)},[0,-6,0]),Ct("kabelmouse",()=>{Ki([[0,1.2,-5.4],[0,.8,-8],[1.4,.3,-12],[5,.25,-15]],.22,"hitam")})}),lm=[["oranye",1],["oranye",0],["hijau",1],["biru",0],["biru",1],["hijau",0],["cokelat",1],["cokelat",0]],ab=()=>Cr(()=>{let i=(t,e,n)=>lm.forEach(([s,r],a)=>{let o=(a-3.5)*.102,l=o*n;Jn(()=>{let c=[[o*.6,0,t],[l,0,(t+e)/2],[l,0,e]];if(Ki(c,.046,r?"putih":s,{s:8,n:20}),r){let h=new zs(c.map(u=>new tb(...u)),!1,"centripetal"),d=7;Qi(d,u=>{let f=h.getPoint((u+.25)/d),_=h.getPoint((u+.7)/d);Rr(f.toArray(),_.toArray(),.0485,s)})}})});Ct("kulitkabel",()=>{Rr([0,0,0],[0,0,7],.29,"birum")}),Ct("uratkipas",()=>{i(0,-2.6,3.4)}),Ct("uratrapat",()=>{i(0,-1.25,1)}),Ct("uratacak",()=>{lm.forEach(([t,e],n)=>{let s=(n>>1)*90+45,r=n%2,a=Array.from({length:16},(o,l)=>{let c=l/15,h=s+c*420+r*180,d=.12+c*.7;return[Math.cos(s*Math.PI/180)*d+Math.cos(h*Math.PI/180)*.06,Math.sin(s*Math.PI/180)*d+Math.sin(h*Math.PI/180)*.06,-c*3]});Ki(a,.05,e?"putih":t,{s:8,n:60})})}),Ct("konektor",()=>{Jn(()=>{Ut(1.17,.66,2.1,.04,"kaca").di(0,0,-.4)}),Ut(.6,.08,1.7,.03,"kaca").ptr(-9).di(0,-.5,-.3),Qi(8,t=>Ut(.05,.24,.62,0,"emas").di((t-3.5)*.102,.24,-1.1))},[0,0,-3.4])}),ob=()=>Cr(()=>{Ct("papan",()=>{ke(ri(9,6,.3),.16,"pcb").ptr(-90).di(0,0,0);for(let[i,t]of[[-3,-1.6],[-3,1.6],[0,-1.6],[0,1.6],[2.6,0],[3.6,0]])Wi(()=>ke(xa(Ky(.34),va.lingkar(.1)),.04,"emas")).ptr(-90).di(i,.1,t);Ki([[-3,.1,-1.6],[-1.5,.1,-1.6],[0,.1,-1.6]],.06,"emas",{s:4}).skl(1,.5,1),Ki([[0,.1,1.6],[1.4,.1,1],[2.6,.1,0]],.06,"emas",{s:4}).skl(1,.5,1)}),Ct("komponen",()=>{Wi(()=>{am([[0,0],[.38,.06],[.42,.3],[.32,.6],[.32,1.4],[.42,1.7],[.38,1.94],[0,2]],"krem").ptr(90).di(0,-.6,-1);for(let[i,t]of[[-.6,"merah"],[-.25,"ungu"],[.1,"cokelat"],[.6,"emas"]])Qy(.34,.06,t).di(0,-.6,i);Ki([[0,-.6,-1],[0,-.6,-1.4],[0,-.4,-1.6],[0,.7,-1.6]],.05,"krom"),Ki([[0,-.6,1],[0,-.6,1.4],[0,-.4,1.6],[0,.7,1.6]],.05,"krom")}).di(-3,0,0)}),Ct("timahbagus",()=>{for(let i of[-1.6,1.6])am([[0,.42],[.07,.4],[.14,.2],[.32,.02],[0,0]],"krom").di(-3,.1,i)}),Ct("timahjelek",()=>{ah(.4,"abut").skl(1,.85,1).di(0,.36,-1.6),Rr([0,.1,-1.6],[0,.9,-1.6],.05,"krom")}),Ct("kakikosong",()=>{Rr([0,-.3,1.6],[0,.8,1.6],.05,"krom")})});var _d={};gs(_d,{cektespen:()=>Sb,ukurbaterai:()=>vb,ukurkabel:()=>xb,ukurkapasitor:()=>yb,ukursekring:()=>bb,ukurstopkontak:()=>Mb});var{bagian:lb,grup:_e,satu:cb,ulang:Rn,kotak:ue,tab:Ht,bubut:Le,bola:nT,donat:Ir,pipa:Xi,batang:fn,pelat:Kt,bundar:tr,lingkar:ms,lubang:wn,Lb:En,jalur:sT,gigi:rT,segi:aT,teks:fd,gambar:pd,sekrup:oT,mur:lT,mulai:hb,labelTeks:oh}=mi,Tt=i=>{let t=[];return()=>{let e=hb(i);return t.push(e),e}},gd="kuning",hm="hitam",ub=(i,t=1)=>{Le([[0,0],[.75,0],[.95,.4],[.8,1.2],[1.35,2.4],[1.5,4.4],[1.5,8],[1.35,9.2],[.9,9.8],[0,9.9]].map(e=>[e[0]*t,e[1]*t+i]),gd),Rn(6,(e,n)=>_e(()=>ue(.42*t,5.6*t,.3*t,.1,hm).di(0,i+5.9*t,1.44*t)).ptr(0,n))},md=(i,t,e,n)=>()=>{if(Ht(i,t-.5,"krom").di(0,t/2+.25,0),n==="plus"){Le([[0,0],[i*.35,.05],[i,.75],[0,.75]],"abut");for(let s of[0,90])ue(i*1.5,.7,i*.35,0,"gelap").di(0,.4,0).ptr(0,s)}else n==="minus"?ue(i*2.5,.9,i*.4,0,"abut").di(0,.45,0):Ht(i*.8,.8,"abut",{r2:i}).di(0,.4,0);ub(t,e)},db=(i,t)=>Xi([[t*.5,5.4,0],[t*1.5,7.4,0],[t*2.5,11,0],[t*2.2,15,0],[t*2.6,17.4,0]],.72,i,{n:40}),ya=i=>()=>{i();for(let t of[-1,1])db(gd,t);Kt("M-1.6 3.9Q-2 5 -1.2 6.4L1.2 6.4Q2 5 1.6 3.9Q0 3 -1.6 3.9Z",1.1,"abut",{b:.12}),_e(()=>Ht(.62,.3,"krom",{b:.08})).ptr(90).di(0,5.1,.62)},cm=(i,t,e="putih")=>()=>{_e(()=>{Ht(3.1,15,i,{b:.3}).di(0,10.5,0),Le([[0,1.2],[1.2,1.2],[2.7,.4],[3.1,0],[0,0]],"krom").di(0,18,0),Ht(1.5,1.9,e,{b:.3}).di(0,20,0),ue(.5,.5,.5,.1,"merah").di(0,20.3,-1.5),oh(3.1,7.5,150,t,{u:1.05,pita:"#e5402b"}).di(0,10.2,0),fn([0,20.3,-1.7],[0,20.3,-9],.13,"merah")}).di(0,-20.3,9)},fb=(i,t,e,n,s)=>()=>{Le([[0,0],[i,0],[i+.15,.3],[i+.15,t*.72],[i*.6,t*.84],[i*.42,t*.86],[i*.42,t],[0,t]],e),s(t),oh(i+.15,t*.4,150,n,{c:"#fff",latar:"#4180c8"}).di(0,t*.38,0)},Io={obengplus:Tt(md(.32,10,1,"plus")),obengminus:Tt(md(.32,10,1,"minus")),obengkecil:Tt(()=>{Ht(.13,4.6,"krom").di(0,2.3,0),Le([[0,0],[.3,.1],[.42,.8],[.42,6],[.36,6.4],[0,6.4]],"abut").di(0,4.4,0),Rn(8,(i,t)=>_e(()=>ue(.1,3.6,.1,0,hm).di(0,7.6,.42)).ptr(0,t)),Le([[0,0],[.42,0],[.5,.15],[.5,.5],[0,.55]],gd).di(0,10.95,0)}),tespen:Tt(()=>{Ht(.16,3.6,"krom").di(0,1.8,0),ue(.5,.7,.12,0,"abut").di(0,.35,0),Le([[0,0],[.4,0],[.62,.6],[.62,7.4],[.5,8],[0,8]],"merah/.55").di(0,3.4,0),Ht(.24,2,"oranye").di(0,6.6,0),Ht(.24,2.4,"krom").di(0,9,0),Ht(.35,.5,"krom").di(0,11.6,0)}),tanglancip:Tt(ya(()=>{for(let i of[-1,1])_e(()=>Kt("M.08 0Q.45 -.1 .5 .3L1.5 4.4L.08 4.6Z",.7,"besi",{b:.06})).skl(i,1,1);Rn(8,i=>ue(.9,.06,.74,0,"gelap").di(0,.5+i*.28,0))})),tangkombinasi:Tt(ya(()=>{for(let i of[-1,1])_e(()=>Kt("M.06 0H.95Q1.3 .1 1.4 .8L1.85 4L.3 4.6L.06 3Z",1.05,"besi",{b:.08})).skl(i,1,1);Rn(7,i=>ue(1.5,.07,1.09,0,"gelap").di(0,.3+i*.22,0))})),tangpotong:Tt(ya(()=>{for(let i of[-1,1])_e(()=>Kt("M.03 .9Q.9 .6 1.7 1.9L2.1 4L.2 4.7Z",1,"besi",{b:.1})).skl(i,1,1)})),tangkupas:Tt(ya(()=>{for(let i of[-1,1])_e(()=>Kt("M.04 0H1.1L1.8 4L.2 4.6L.04 3.4L.3 3.2L.04 3L.35 2.7L.04 2.4L.4 2L.04 1.6L.44 1.2L.04 .8Z",.6,"besi")).skl(i,1,1)})),tangkrimping:Tt(ya(()=>{for(let i of[-1,1])_e(()=>Kt("M.05 0H1.5Q2 .2 2 1L1.9 4L.2 4.6L.05 3.6Q.5 3.2 .05 2.8Q.6 2.3 .05 1.8Q.7 1.2 .05 .6Z",.9,"gelap",{b:.06})).skl(i,1,1)})),tangrj45:Tt(()=>{Kt(wn("M-2.6 0H2.6Q3.2 .2 3.2 1L2.8 6H-2.8L-3.2 1Q-3.2 .2 -2.6 0Z",En.bundar(1.5,1.2,.1,0,1.6)),1.5,"biru",{b:.12}),ue(3.4,.3,1.6,0,"krom").di(0,4.2,0);for(let i of[-1,1])Xi([[i*1.4,5.6,0],[i*2.2,9,0],[i*2.6,13,0],[i*2.3,18,0]],.85,i>0?"hitam":"biru",{n:40})}),tangcucut:Tt(ya(()=>{for(let i of[-1,1])_e(()=>Kt("M.1 0Q.9 -.2 1.2 .8L1.9 4L.2 4.6Z",1,"besi",{b:.08})).skl(i,1,1)})),kunciinggris:Tt(()=>{_e(()=>{Kt("M-1.1 0V2.4H1.2V0L2.1 .4Q3 2 2.4 3.6Q1.7 4.8 1.3 5.6L1.1 9L1.2 18Q1.2 19.6 0 19.6Q-1.2 19.6 -1.2 18L-1.1 9L-1.2 5.8Q-2.4 5 -2.6 3.4L-2.6 .6Q-1.8 0 -1.1 0Z",1,"besi",{b:.1}),Kt("M-2.55 .4L-1.12 .02V2.35L-2.4 2.9Z",1.2,"abut"),_e(()=>Ht(.55,.9,"gelap",{b:.1})).ptr(0,0,90).di(-1,3.4,.1),Kt(tr(1.1,7,.5),1.1,"abut").di(0,13.4,0)}).di(0,-1.2,0)}),kuncipas:Tt(()=>{_e(()=>{Kt("M-.75 0V1.7H.75V0Q1.9 .4 1.9 1.7Q1.9 2.9 .8 3.6L.62 5V13L.8 14.2H-.8L-.62 13V5L-.8 3.6Q-1.9 2.9 -1.9 1.7Q-1.9 .4 -.75 0Z",.55,"besi",{b:.07}),Kt(wn(ms(1.55),En.segi(12,.92)),.75,"besi",{b:.08}).di(0,15.3,0),fd("10",.75).ptr(0,0,90).di(0,9,.29)}).di(0,-1.1,0)}),kuncisok:Tt(()=>{_e(()=>{Kt(wn(ms(1.05),En.segi(6,.7)),2.2,"krom").ptr(90)}).di(0,1.1,0),Ht(.75,.9,"krom").di(0,2.6,0),Ht(.45,5,"krom").di(0,5.4,0),_e(()=>{Kt(ms(1.7),1.7,"krom",{b:.2}).ptr(90).di(0,0,0),Kt(tr(1.4,9,.4,0,5),.9,"krom",{b:.12}).ptr(90),ue(1.9,1.3,7,.5,"hitam").di(0,0,11)}).di(0,8.4,0)}),kuncibusi:Tt(()=>{_e(()=>Kt(wn(ms(1.35),En.segi(6,1)),5,"krom").ptr(90)).di(0,2.5,0),Ht(.8,7,"krom").di(0,8,0),fn([-6,11,0],[6,11,0],.45,"besi",{b:.1})}),kunciL:Tt(()=>{Xi([[0,0,0],[0,6.6,0],[.25,7.3,0],[1,7.6,0],[3.4,7.6,0]],.26,"gelap",{s:6,n:40})}),kunciroda:Tt(()=>{_e(()=>Kt(wn(ms(1.7),En.segi(6,1.15)),3,"besi").ptr(90)).di(0,1.5,0),Xi([[0,2.8,0],[0,9,0],[0,11.5,1],[0,13,4],[0,13.6,30]],.85,"besi",{n:50})}),multimeter:Tt(()=>{ue(7.6,15,3.2,1,"kuning"),ue(6.6,14,3.3,.8,"hitam").di(0,0,.05),lb("layar",()=>pd(5.6,3,(i,t,e)=>{i.fillStyle="#c3d3b4",i.fillRect(0,0,t,e),i.fillStyle="#1d2a20",i.font="700 2.1px Atkinson, Arial",i.textAlign="right",i.textBaseline="middle",i.fillText("0.00",t-.3,e/2+.1)}).di(0,4.8,1.72)),_e(()=>{Ht(2,.7,"gelap",{b:.12}).ptr(90),ue(.6,3,.4,.1,"abu").di(0,0,.45)}).di(0,-.2,1.9).ptr(0,0,40),Rn(10,(i,t)=>{let e=t*Math.PI/180;Ht(.12,.06,"putih").ptr(90).di(Math.sin(e)*2.6,-.2+Math.cos(e)*2.6,1.72)});for(let[i,t]of[[-1.6,"hitam"],[0,"merah"],[1.6,"merah"]])_e(()=>{Ir(.5,.16,t==="hitam"?"abu":"merah")}).di(i,-5.4,1.75)}),probemerah:Tt(()=>{Ht(.1,2,"krom",{r2:.16}).di(0,1,0),Le([[0,0],[.42,.1],[.62,.6],[.42,1.2],[.5,2],[.55,8],[.3,9],[0,9]],"merah").di(0,2,0),Xi([[0,11,0],[0,13,.4],[1.5,17,1.4],[1,24,1]],.2,"merah")}),probehitam:Tt(()=>{Ht(.1,2,"krom",{r2:.16}).di(0,1,0),Le([[0,0],[.42,.1],[.62,.6],[.42,1.2],[.5,2],[.55,8],[.3,9],[0,9]],"hitam").di(0,2,0),Xi([[0,11,0],[0,13,.4],[-1.5,17,1.4],[-1,24,1]],.2,"hitam")}),solder:Tt(()=>{Le([[0,0],[.1,.05],[.26,.9],[.26,3],[.4,3.2],[.4,8],[.75,8.2],[.8,9],[0,9]],"krom"),Le([[0,0],[1,0],[1.25,.4],[.95,1.2],[1.05,3],[1.15,9],[.8,10.4],[0,10.6]],"biru").di(0,9,0),Xi([[0,19.4,0],[0,21.5,0],[1,24,1],[4,27,2]],.32,"hitam")}),timah:Tt(()=>{_e(()=>{Ir(2,1.1,"abu");for(let i of[-1.5,1.5])Kt(wn(ms(3.4),En.lingkar(1)),.25,"biru").di(0,0,i)}).di(3,6,0),Xi([[0,0,0],[.2,1.6,0],[0,3.6,.4],[.7,5.6,0]],.09,"krom")}),sedot:Tt(()=>{Ht(.22,1.2,"putih",{r2:.5}).di(0,.6,0),Ht(.95,11,"biru",{b:.2}).di(0,6.8,0),Ht(1,.8,"hitam").di(0,12.4,0),Ht(.3,3,"krom").di(0,14,0),Ht(.75,.8,"merah",{b:.2}).di(0,15.6,0)}),isolasi:Tt(()=>{_e(()=>{Kt(wn(ms(3.4),En.lingkar(1.9)),1.9,"hitam",{n:40}),Ir(1.95,.12,"kertas").di(0,0,.9)}).di(0,3.4,0)}),selongsong:Tt(()=>{["merah","hitam","biru","kuning"].forEach((i,t)=>_e(()=>Ht(.32+t*.06,5,i,{buka:1})).ptr(0,0,90+t*3).di(0,.4+t*.02,t*1.1-1.6))}),kuas:Tt(()=>{Rn(22,i=>fn([(i-10.5)*.12,0,(i*7%5-2)*.1],[(i-10.5)*.1,3.4,(i*7%5-2)*.08],.1,i%3?"krem":"gading")),ue(2.9,1.9,.9,.15,"krom").di(0,4.1,0),Kt("M-1.3 0H1.3Q1.5 1.5 .7 3L.5 8Q.6 9.4 0 9.6Q-.6 9.4 -.5 8L-.7 3Q-1.5 1.5 -1.3 0Z",.8,"kayu",{b:.2}).di(0,5,0)}),sikat:Tt(()=>{_e(()=>{Rn(18,i=>Ht(.13,1.1,i%2?"biru":"putih").ptr(90).di((i%3-1)*.32,.5+(i/3|0)*.42,-.55))}).di(0,0,1.1),Kt("M-.62 0Q-.7 3 -.45 3.4L-.35 6Q-.7 8 -.6 15Q-.5 16.4 0 16.4Q.5 16.4 .6 15Q.7 8 .35 6L.45 3.4Q.7 3 .62 0Q0 -.5 -.62 0Z",.5,"biru",{b:.15}).di(0,0,1.3)}),sikatkawat:Tt(()=>{Rn(30,i=>fn([(i%3-1)*.5,.4+(i/3|0)*.6,0],[(i%3-1)*.5,.4+(i/3|0)*.6,1.5],.06,"kuningan",{n:5})),Kt("M-1 0Q-1 6 -.8 6.6L-.7 9Q-1 12 -.8 17Q0 18 .8 17Q1 12 .7 9L.8 6.6Q1 6 1 0Q0 -.6 -1 0Z",1,"kayu",{b:.2}).di(0,0,2)}),lap:Tt(()=>{_e(()=>{for(let i=0;i<3;i++)ue(9-i*.5,.5,7-i*.3,.24,i%2?"birum":"biru").di(i*.3,.3+i*.52,i*.15).ptr(0,i*7)})}),semprot:Tt(cm("birum",`KONTAK
CLEANER`)),pelumas:Tt(cm("oranye",`PELUMAS
SEMPROT`)),minyakmesin:Tt(()=>{_e(()=>fb(1.7,8,"putih",`MINYAK
MESIN`,i=>{Le([[0,0],[.8,0],[.75,1],[.2,4.6],[0,4.6]],"merah").di(0,i,0)})()).ptr(180).di(0,12.6,0)}),gemuk:Tt(()=>{Ht(3,3,"putih",{b:.2}).di(0,1.5,0),oh(3,1.8,130,"GEMUK",{c:"#fff",latar:"#2f5f9e"}).di(0,1.4,0),Le([[0,.4],[.9,.5],[2,.1],[2.8,0],[0,0]],"krem").di(0,3,0)}),cutter:Tt(()=>{Kt("M0 0L.9 1.6V6H0Z",.08,"krom").di(-.2,0,0),Kt("M-.7 0H1.1L1.3 1V13Q1.2 14.2 .2 14.2Q-.8 14.2 -.8 13V1Z",1,"kuning",{b:.15}).di(0,4.2,0),ue(.8,1.8,1.2,.2,"hitam").di(.4,9,.1),Kt(tr(.5,8,.2),1.04,"hitam").di(.35,11,0)}),palu:Tt(()=>{_e(()=>{_e(()=>{Le([[0,0],[1.3,0],[1.4,.2],[1.4,1.6],[1,2.2],[0,2.2]],"abut")}).di(0,0,0),ue(2,3,2,.3,"abut").di(0,3.4,0),Kt("M-1 0H1Q.9 2 2 4.2L1.2 4.4Q-.6 2.6 -1 0Z",1.8,"abut",{b:.1}).ptr(0,90).di(0,4.8,0),fn([0,3.4,0],[0,3.4,26],.95,"kayu",{b:.3}),fn([0,3.4,15],[0,3.4,26.5],1.25,"hitam",{b:.4})})}),gergaji:Tt(()=>{Kt("M-13 0H13V1.2H-13Z",.1,"krom"),Rn(60,i=>ue(.2,.2,.12,0,"gelap").ptr(0,0,45).di(-12.8+i*.434,0,0)),Xi([[-13,.6,0],[-13.6,3,0],[-13.4,7,0],[-11,8.4,0],[10,8.4,0],[13.6,7.8,0],[14,5,0]],.55,"merah",{n:60}),Kt("M0 0Q3.4 -.6 4.4 1.4L6.2 8.4Q5 10 3.4 9.4L1.6 9.4Q.4 6 0 0Z",2,"hitam",{b:.3}).di(13,-.6,0)}),amplas:Tt(()=>{ue(9,.25,11,.1,"cokelat").di(0,.2,0),ue(9,.2,7,.1,"kertas").di(.6,.5,1).ptr(0,0,4),fd("240",1.3,"#91613f").ptr(-90).di(.8,.68,2)}),sealtape:Tt(()=>{_e(()=>{Kt(wn(ms(2.3),En.lingkar(1.1)),1.2,"putih",{n:40});for(let i of[-.75,.75])Kt(wn(ms(2.7),En.lingkar(1.1)),.18,"biru").di(0,0,i)}).di(0,2.7,0),ue(4,.05,1.2,0,"putih").di(2,.42,0)}),lempvc:Tt(()=>{_e(()=>{Ht(2.6,5.4,"kuning",{b:.2}).di(0,2.7,0),Le([[0,0],[2,0],[1.6,.8],[1.4,1.8],[0,1.8]],"merah").di(0,5.4,0),oh(2.6,2.4,140,"LEM PVC",{c:"#fff",latar:"#2f5f9e"}).di(0,2.8,0)})}),lem:Tt(()=>{_e(()=>{Le([[0,0],[.12,0],[.6,1.6],[.9,1.8],[.9,2.4],[0,2.4]],"merah"),Kt("M-.9 0H.9L1.9 8.6H-1.9Z",.9,"kuning",{b:.3}).di(0,2.2,0),ue(4,.7,.5,.1,"krom").di(0,11,0),fd("LEM",1.3).di(0,7,.5)})}),corong:Tt(()=>{Le([[.5,0],[.7,3.6],[4.6,7.6],[4.6,9],[4.4,9],[4.4,7.7],[.5,3.7],[.35,0]],"oranye")}),baki:Tt(()=>{Le([[0,.4],[11,.4],[12.4,5.4],[13,5.6],[13,5.2],[12.7,5.2],[11.3,0],[0,0]],"abu")}),ember:Tt(()=>{Le([[0,.4],[8.6,.4],[11.4,21.6],[12.2,22],[12.2,21.4],[11.7,21.2],[9,0],[0,0]],"biru"),Xi([[-11.8,21,0],[-10,27,4],[0,31,6],[10,27,4],[11.8,21,0]],.35,"krom")}),dongkrak:Tt(()=>{ue(9,1,14,.2,"abut").di(0,.5,0);let i=17,t=9;for(let e of[-1,1])for(let n of[-1.6,1.6])fn([e*1.4,1.4,n],[e*11,t,n],.8,"gelap",{b:.2}),fn([e*11,t,n],[e*1.4,i,n],.8,"gelap",{b:.2});ue(6,1.4,5,.3,"abut").di(0,i+.7,0),fn([-13,t,0],[17,t,0],.7,"krom");for(let e of[-1,1])_e(()=>Ht(1.3,5,"besi",{b:.2})).ptr(90).di(e*11,t,0);Ir(1.2,.35,"krom").di(18,t,0)}),pompa:Tt(()=>{ue(3.4,1.4,18,.5,"hitam").di(0,.7,0),Ht(2,40,"biru",{b:.2}).di(0,21,0),Ht(2.3,2,"hitam").di(0,41,0),Ht(.55,14,"krom").di(0,48,0),fn([-10,55,0],[10,55,0],1.1,"hitam",{b:.4}),Xi([[2,3,0],[6,2,2],[12,6,6],[16,3,12]],.5,"karet")}),congkel:Tt(()=>{Kt("M-.9 0Q0 -.25 .9 0L1 2Q.7 3.4 .55 5V9Q.8 11 .7 12.6Q0 13.4 -.7 12.6Q-.8 11 -.55 9V5Q-.7 3.4 -1 2Z",.3,"biru",{b:.1})}),pik:Tt(()=>{Kt("M0 0Q1.7 2 1.7 2.9Q1.2 3.5 0 3.5Q-1.2 3.5 -1.7 2.9Q-1.7 2 0 0Z",.12,"biru")}),pinset:Tt(()=>{for(let i of[-1,1])Xi([[i*.08,0,0],[i*.35,2.4,0],[i*.75,6,0],[i*.4,10,0],[0,12,0]],.16,"krom",{s:6,n:40})}),kop:Tt(()=>{Le([[0,.9],[1,.8],[2.6,0],[2.7,.1],[1.2,1.4],[.7,1.8],[0,1.8]],"oranye"),Ir(.9,.2,"krom").di(0,2.8,0)}),pasta:Tt(()=>{Ht(.15,1.2,"putih",{r2:.3}).di(0,.6,0),Ht(.7,6,"putih/.7").di(0,4.2,0),Ht(.6,4,"abu").di(0,3.4,0),ue(2.6,.25,1,.1,"putih").di(0,7.2,0),Ht(.35,4,"putih").di(0,9.2,0),Ht(.9,.25,"putih").di(0,11.2,0)}),sarungtangan:Tt(()=>{Kt("M-3.4 0H3.4L3.8 5.6Q6.6 6.4 7 9Q6.8 10.2 5.7 9.8L4 8.4L4.2 14.6Q3.6 16 2.6 14.8L2.2 10.4L1.9 16.6Q1 18 .1 16.6L-.1 10.6L-.8 16.2Q-1.8 17.4 -2.6 16L-2.5 10L-3.6 14Q-4.8 14.8 -5.2 13.4L-4.2 7Z",1.6,"oranye",{b:.5}),ue(7.4,2,1.9,.5,"hitam").di(0,1,0)}),kacamata:Tt(()=>{for(let i of[-1,1])Kt(wn(tr(6.4,4.6,1.8),En.bundar(5.4,3.6,1.4)),.7,"hitam").di(i*3.5,3,0),Kt(tr(5.4,3.6,1.4),.2,"kaca").di(i*3.5,3,0),Xi([[i*6.7,3.6,0],[i*7.1,3.6,-3],[i*7,3.2,-9],[i*6.8,1.4,-12]],.28,"hitam")}),senter:Tt(()=>{_e(()=>{Le([[0,0],[1.9,0],[2,.3],[1.9,2.4],[1.3,3.6],[1.3,12.6],[1.1,13],[0,13]],"hitam"),Ht(1.7,.1,"kuning").di(0,-.02,0),ue(.8,1.8,.4,.15,"merah").di(0,5.4,1.35)})}),penyedotwc:Tt(()=>{Le([[4.4,-2],[4.9,-1.8],[6.4,.4],[7,3.4],[6,6.4],[3,8.4],[1.6,9.4],[1.5,11],[0,11],[0,8],[2.6,7.4],[5.2,5.6],[6.2,3.4],[5.6,.8],[4.2,-1.6]],"merah"),Ht(1.05,42,"kayu",{b:.4}).di(0,31,0)}),gunting:Tt(()=>{for(let i of[-1,1])_e(()=>{Kt("M0 0L.7 6L.8 9L-.3 9Z",.16,"krom").di(0,0,i*.1),_e(()=>Kt(wn(tr(3,4.6,1.4),En.bundar(1.9,3.4,.9)),.7,"merah",{b:.12})).di(i*1.7,13.4,0).ptr(0,0,-i*10),fn([i*.3,8.6,0],[i*1,11.4,0],.36,"merah")}).skl(1,1,1);_e(()=>Ht(.35,.5,"krom")).ptr(90).di(.2,8,0)}),jarum:Tt(()=>{Ht(.05,5,"krom",{r2:.07}).di(0,2.5,0),Ir(.12,.04,"krom").di(0,5,0),Xi([[0,5,0],[1,5.6,.5],[2,4,.6],[3.6,3.4,0],[4.6,1.6,.4]],.05,"merah"),_e(()=>{Ht(1,2.4,"merah").di(0,1.4,0);for(let i of[.1,2.7])Ht(1.2,.2,"kayu").di(0,i,0)}).di(5.4,0,0)}),bor:Tt(()=>{Ht(.25,6,"abut",{r2:.3}).di(0,3,0),Rn(6,i=>Ir(.26,.07,"gelap").ptr(70).di(0,1+i*.75,0)),Le([[0,0],[.6,0],[1.2,1],[1.5,2.2],[1.5,4.4],[0,4.4]],"hitam").di(0,6,0),Le([[0,0],[2,0],[2.6,1],[2.7,7],[3,9],[2.8,13],[2,14],[0,14]],"biru").di(0,10.4,0),Kt("M-1.6 0H1.6L2.2 -10H-2.2Z",3,"biru",{b:.6}).ptr(0,0,90).di(-1,20,0).ptr(0,0,90),ue(4,6,6,.6,"hitam").di(12,20,0),ue(1.4,1.6,1,.3,"merah").di(3.2,17.6,0)}),kape:Tt(()=>{Kt("M-4 0H4L2 6.4H-2Z",.1,"krom"),Kt("M-1.2 0H1.2Q1.6 3 1.2 6Q1.4 9 1 10Q0 10.6 -1 10Q-1.4 9 -1.2 6Q-1.6 3 -1.2 0Z",1.6,"kayu",{b:.4}).di(0,6,0)}),meteran:Tt(()=>{Kt(tr(6.4,6.4,1.6),3,"kuning",{b:.4}).di(3.4,3.2,0),Kt(ms(2),3.1,"hitam").di(3.4,3.4,0),pd(10,1.9,(i,t,e)=>{i.fillStyle="#ffd75a",i.fillRect(0,0,t,e),i.fillStyle="#222";for(let n=0;n<=50;n++)i.fillRect(n*.2,0,.03,n%5?.5:.95);i.font="700 .8px Arial";for(let n=1;n<10;n++)i.fillText(n,n-.22,1.7)}).ptr(-90).di(-4.6,.32,0),ue(.2,1,1.9,0,"krom").di(-9.7,0,0)}),botolsemprot:Tt(()=>{_e(()=>{Le([[0,0],[3.4,0],[3.7,.4],[3.7,11],[1.6,14.6],[1.4,16],[0,16]],"birum/.7"),Le([[0,.3],[3.4,.3],[3.4,7],[0,7]],"air"),Kt("M-1.6 0H1.6V1.6L4.4 2.6V4.4L-2.4 4.6L-3 3.6L-1.6 1.8Z",2,"merah",{b:.2}).di(0,16,0),Xi([[2.6,18,0],[3.4,16.4,0],[3,14.6,0]],.3,"merah"),ue(.8,.9,.9,.1,"putih").di(4.7,19.5,0)}).di(-5.2,-19.5,0)}),kabelties:Tt(()=>{for(let i=0;i<4;i++)_e(()=>{ue(.36,14,.12,0,"putih").di(0,7,0),ue(.8,.8,.5,.1,"putih").di(0,14,0)}).di(i*.9-1.4,0,i*.15).ptr(0,0,(i-1.5)*-4)}),obengT:Tt(md(.22,7,.8,"T")),kikir:Tt(()=>{ue(2,14,.5,.05,"abut").di(0,7,0),Rn(26,i=>ue(2.02,.06,.52,0,"gelap").di(0,.6+i*.5,0).ptr(0,0,24)),Le([[0,0],[.7,0],[1.2,1.4],[1.4,5],[1.1,8],[0,8.4]],"kayu").di(0,14,0)}),spidol:Tt(()=>{Ht(.12,.5,"hitam",{r2:.25}).di(0,.25,0),Ht(.4,1,"abu",{r2:.55}).di(0,1,0),Ht(.62,10,"biru",{b:.15}).di(0,6.4,0)}),suntikan:Tt(()=>{Ht(.1,2,"krom").di(0,1,0),Ht(1.1,8,"kaca").di(0,6,0),Ht(1,3,"air").di(0,3.8,0),ue(4,.3,1.4,.1,"putih").di(0,10,0),Ht(.5,5,"putih").di(0,12.4,0),Ht(1.3,.3,"putih").di(0,15,0)}),gelas:Tt(()=>{Le([[0,.4],[3,.4],[3.7,10],[3.9,10],[3.2,0],[0,0]],"kaca"),Le([[0,.5],[2.95,.5],[3.45,7],[0,7]],"air")}),botololi:Tt(()=>{cb(()=>{Kt("M-4.6 0H4.6V13Q4.6 16 2 17.4L.6 18.4H-3.6Q-4.6 17 -4.6 14Z",5,"merah",{b:.7})}),Kt(wn(tr(2.2,6,1),En.bundar(1.2,4.6,.6)),3,"merah",{b:.4}).di(5,9.4,0),Ht(1.7,2,"hitam",{b:.2}).di(-1.4,19.2,0),pd(7.4,9,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),i.fillStyle="#26323a",i.textAlign="center",i.font="800 2.3px Atkinson, Arial",i.fillText("OLI",t/2,3),i.font="700 1.45px Atkinson, Arial",i.fillText("10W-30",t/2,5.2),i.font="600 1.1px Atkinson, Arial",i.fillText("0,8 liter",t/2,7.1),i.fillStyle="#f4c63a",i.fillRect(0,e-1,t,1)}).di(-.4,7,2.52)}),tusukgigi:Tt(()=>{Le([[0,0],[.09,.7],[.1,1],[.1,5.2],[.07,6],[0,6.4]],"kayu",{n:12})}),tangga:Tt(()=>{for(let i of[-13,13])fn([i,0,14],[i*.8,95,0],1.2,"krom"),fn([i,0,-20],[i*.8,95,0],1,"abu");Rn(4,i=>ue(25-i*1.2,1.4,6,.3,"abut").di(0,18+i*19,11.4-i*2.9)),ue(23,2,11,.4,"merah").di(0,95,0)})};var{bagian:ti,titik:um,grup:ji,satu:uT,ulang:pb,kotak:Pr,tab:ba,bubut:fm,bola:dT,donat:mb,pipa:lh,batang:Lr,pelat:ch,bundar:hh,lingkar:fT,lubang:pm,Lb:mm,teks:Po,gambar:gb,labelTeks:pT,sekrup:mT,mulai:Ma,Vector3:dm}=mi,$n=(i,t,e,n=0,s=1)=>{let r=Io[i](),a=ji(()=>{});a.add(r.akar);let o=new dm(...e).normalize();return a.quaternion.setFromUnitVectors(new dm(0,1,0),o),r.akar.rotation.y=n*Math.PI/180,a.position.set(...t),a.scale.setScalar(s),r},Lo=(i,t)=>{ti("multimeter",()=>{ji(()=>{Pr(7.6,15,3.2,1,"kuning"),Pr(6.6,14,3.3,.8,"hitam").di(0,0,.05),ti("layar",()=>gb(5.6,3,(e,n,s)=>{e.fillStyle="#c3d3b4",e.fillRect(0,0,n,s),e.fillStyle="#1d2a20",e.textAlign="right",e.textBaseline="middle";let[r,a]=i.split("|");e.font=`700 ${r.length>4?1.7:2.1}px Atkinson, Arial`,e.fillText(r,n-(a?1.3:.3),s/2+.1),a&&(e.font="700 .9px Atkinson, Arial",e.fillText(a,n-.2,s/2+.5))}).di(0,4.8,1.74)),ti("putaran",()=>ji(()=>{ba(2,.7,"gelap",{b:.12}).ptr(90),Pr(.6,3,.4,.1,"abu").di(0,0,.45),Pr(.4,.7,.45,.05,"merah").di(0,1.1,.48)}).di(0,-.2,1.9).ptr(0,0,t)),[["V~",60],["V=",25],["\u03A9",-25],["\u2022))",-60],["\xB5F",-95],["OFF",0]].forEach(([e,n])=>{let s=(n+(e==="OFF"?180:0))*Math.PI/180;Po(e,.62,"#fff").di(-Math.sin(s)*2.75,-.2+Math.cos(s)*2.75,1.73)});for(let[e,n,s]of[[-1.7,"abu","COM"],[1.7,"merah","V\u03A9"]])ji(()=>mb(.5,.16,n)).di(e,-5.4,1.75),Po(s,.55,"#fff").di(e,-4.4,1.73)}).ptr(-90)})},_b=(i,t,e)=>ji(()=>{Pr(4.2,2.6,2.6,.9,"hitam"),pb(3,n=>Pr(.25,2.7,2.7,.3,"hitam").di(-1.2+n*.5,0,0));for(let n of[-.95,.95])Lr([2,0,n],[4,0,n],.24,"krom",{b:.1})}).di(i,t,e),xb=()=>Ma(()=>{ji(()=>Lo("0.2|\u03A9",60)).di(-14,1.7,2).ptr(0,14),ti("kabeluji",()=>{lh([[6,1.3,-6],[2,.6,-7],[-3,.45,-9],[-2,.45,-14],[8,.45,-15],[16,.45,-11],[15,.45,-4],[11,.45,4],[9,.45,6]],.42,"hitam",{n:100}),_b(8.1,1.35,-6),[["cokelat",-.8],["biru",.8]].forEach(([i,t])=>{lh([[9,.45,6],[8.4,.45,7.4],[7.4+t*1.6,.4,9.4]],.2,i),Lr([7.4+t*1.6,.4,9.4],[7+t*2,.4,10.6],.1,"tembaga")})}),ti("probemerah",()=>{$n("probemerah",[12,1.6,-5],[.9,.8,.6],90)}),ti("probehitam",()=>{$n("probehitam",[5.6,.5,10.2],[-.5,.9,.5],60)}),ti("kabelprobe",()=>{lh([[-13.4,1.6,7.6],[-11,3,12],[-3,.3,14],[3,.3,16]],.2,"hitam")})}),vb=()=>Ma(()=>{ji(()=>Lo("1.52|V",25)).di(-13,1.7,0).ptr(0,14),ti("bateraiuji",()=>{ji(()=>{ba(.72,4.9,"kuning",{b:.06}),ba(.73,1.4,"hitam").di(0,-1.75,0),ba(.25,.25,"krom").di(0,2.55,0),Po("AA 1,5V",.6).di(0,.5,.74)}).skl(1.6).ptr(-90,0,0).ptr(0,0,90).di(5,1.2,2)}),ti("probemerah",()=>{$n("probemerah",[.6,1.3,2],[-.4,1,.5],120)}),ti("probehitam",()=>{$n("probehitam",[9.2,1.3,2],[.6,1,.5],0)})}),yb=()=>Ma(()=>{ji(()=>Lo("1.49|\xB5F",-95)).di(-13,1.7,0).ptr(0,14),ti("kapasitoruji",()=>{ji(()=>{Pr(5.4,3.2,2.2,.2,"hitam"),Po(`1,5 \xB5F
400 VAC`,.72,"#fff",{w:4.6,h:2.4}).di(0,0,1.115)}).ptr(-90).di(5,1.2,-1);for(let i of[-1,1])lh([[5+i*.8,1.2,.6],[5+i*1.4,.7,3],[5+i*2.4,.4,5.4]],.15,"merah"),Lr([5+i*2.4,.4,5.4],[5+i*2.8,.4,6.6],.09,"tembaga")}),ti("probemerah",()=>{$n("probemerah",[7.7,.5,6.3],[.6,1,.5],0)}),ti("probehitam",()=>{$n("probehitam",[2.3,.5,6.3],[-.5,1,.5],60)})}),bb=()=>Ma(()=>{ji(()=>Lo("OL",60)).di(-13,1.7,0).ptr(0,14),ti("sekringuji",()=>{Lr([3,.6,3],[7,.6,3],.55,"krom",{b:.12}),Lr([3.4,.6,3],[6.6,.6,3],.57,"gading"),Lr([-.4,.5,3],[3,.6,3],.11,"krom"),Lr([7,.6,3],[10.4,.5,3],.11,"krom"),Po("185\xB0C 10A",.55).ptr(-60).di(5,1.05,3.32)}),ti("probemerah",()=>{$n("probemerah",[9.4,.7,3],[.6,1,.4],0)}),ti("probehitam",()=>{$n("probehitam",[.6,.7,3],[-.4,1,.5],60)})}),Mb=()=>Ma(()=>{ti("tembok",()=>ch(hh(34,26,.1),2,"tembok").di(6,14,-8)),ti("stopkontakuji",()=>{ch(pm(hh(8.6,8.6,.9),mm.lingkar(2.3)),.9,"putih",{b:.2}).di(8,15,-6.6),ji(()=>fm([[2.3,1],[2.3,-.6],[0,-.65]],"terang")).ptr(90).di(8,15,-6.4);for(let i of[-1,1])ba(.32,.1,"hitam").ptr(90).di(8+i*.95,15,-6.98)}),ji(()=>Lo("224|V~",60)).di(-10,1.7,2).ptr(0,14),ti("probemerah",()=>{$n("probemerah",[8.95,15,-7.2],[.4,-.1,1],0)}),ti("probehitam",()=>{$n("probehitam",[7.05,15,-7.2],[-.4,-.2,1],0)})}),Sb=()=>Ma(()=>{ti("tembok",()=>{ch(hh(26,20,.1),2,"tembok").di(0,0,-1)}),ti("stopkontakuji",()=>{ch(pm(hh(8.6,8.6,.9),mm.lingkar(2.3)),.9,"putih",{b:.2}).di(0,0,.45),ji(()=>fm([[2.3,1],[2.3,-.6],[0,-.65]],"terang")).ptr(90).di(0,0,.6);for(let i of[-1,1])ba(.32,.1,"hitam").ptr(90).di(i*.95,0,.02)}),ti("tespen",()=>{$n("tespen",[.95,0,-.2],[.18,-.1,1])}),um("lampu",2.2,-.7,6.6),um("ujungtespen",3.1,-1.2,11.6)});var gm={_alat:()=>qu(()=>{}),...ju,...id,...sd,...rd,...ad,...hd,...dd,..._d,kapasitor:jc};var xd=new Map,Me,tn,Qn,Dr,Tb=i=>xd.get(i)||(xd.set(i,gm[i]()),xd.get(i));window.Tiga={bisa(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},buka(i,t){Dr&&Dr.tutup();let e=i.clientWidth,n=i.clientHeight,s=window.devicePixelRatio||1,r=s<1.5?1.7:Math.min(s,2);tn||(tn=document.createElement("canvas"),Qn=document.createElement("canvas"),tn.className="k3",Qn.className="k3 k3h",Me=new $c(tn,{alat:Io,w:e,h:n,ss:r}),tn.addEventListener("webglcontextlost",p=>{p.preventDefault(),Dr&&Dr.tutup(),tn=null})),Me.ukur(e,n,r),Qn.width=Math.round(e*r),Qn.height=Math.round(n*r),i.append(tn,Qn),tn.style.touchAction="none";let a=t.mulai==null?1:t.mulai,o=0,l=!0,c=t.g,h={};Me.pasang(Tb(t.m)),Me.tata(c,1),Object.assign(h,{az:Me.az,el:Me.el,jarak:Me.jarak,pusat:Me.pusat.clone()});let d=()=>{if(o=0,!l)return;Me.potret();let p=Qn.getContext("2d");p.clearRect(0,0,Qn.width,Qn.height),p.save(),p.scale(Qn.width/e,Qn.height/n),(a>.98||!c.m)&&Me.hias(p),p.restore(),t.nomor&&t.nomor((t.p3||[]).map(T=>{let I=Me.px(Me.pusat.clone().set(...T));return[I[0]/e*100,I[1]/n*100]}),a>.98)},u=()=>{o||(o=requestAnimationFrame(d))},f=()=>{let{az:p,el:T,jarak:I,pusat:R}=Me,D=R.clone();Me.tata(c,a),Object.assign(Me,{az:p,el:T,jarak:I}),Me.pusat=D,Me.arahkan(),u()},_=new Map,v=0,m=p=>{_.set(p.pointerId,[p.clientX,p.clientY]);try{tn.setPointerCapture(p.pointerId)}catch{}},g=p=>{let T=_.get(p.pointerId);if(!T)return;let I=p.clientX-T[0],R=p.clientY-T[1];if(_.set(p.pointerId,[p.clientX,p.clientY]),_.size===1)Me.az-=I*180/e,Me.el=Math.max(-60,Math.min(88,Me.el+R*130/n));else{let D=[..._.values()],k=Math.hypot(D[0][0]-D[1][0],D[0][1]-D[1][1]);v&&(Me.jarak=Math.max(h.jarak*.3,Math.min(h.jarak*2,Me.jarak*v/k))),v=k}Me.arahkan(),u()},b=p=>{_.delete(p.pointerId),v=0},w=p=>{!p.ctrlKey&&!p.metaKey||(p.preventDefault(),Me.jarak=Math.max(h.jarak*.3,Math.min(h.jarak*2,Me.jarak*Math.exp(p.deltaY*.004))),Me.arahkan(),u())},x=()=>{Object.assign(Me,{az:h.az,el:h.el,jarak:h.jarak}),Me.pusat=h.pusat.clone(),Me.arahkan(),u()},A=[["pointerdown",m],["pointermove",g],["pointerup",b],["pointercancel",b],["wheel",w],["dblclick",x]];A.forEach(([p,T])=>tn.addEventListener(p,T,{passive:!1}));let S=Dr={maju(p){a=Math.max(0,Math.min(1,p)),f()},main(p=900){let T=performance.now(),I=R=>{if(!l)return;let D=Math.min(1,(R-T)/p);a=1-Math.pow(1-D,3),f(),D<1&&requestAnimationFrame(I)};requestAnimationFrame(I)},putar(p,T=0){Me.az+=p,Me.el=Math.max(-60,Math.min(88,Me.el+T)),Me.arahkan(),u()},zum(p){Me.jarak=Math.max(h.jarak*.3,Math.min(h.jarak*2,Me.jarak/p)),Me.arahkan(),u()},ulang:x,tutup(){l&&(l=!1,cancelAnimationFrame(o),A.forEach(([p,T])=>tn&&tn.removeEventListener(p,T)),tn&&tn.remove(),Qn.remove(),Dr===S&&(Dr=null),t.selesai&&t.selesai())}};return f(),S}};})();
