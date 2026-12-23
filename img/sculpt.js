(()=>{var Vl=0,io=1,Gl=2;var os=1,Hl=2,Ii=3,qn=0,Be=1,xn=2,si=0,Li=1,so=2,ro=3,ao=4,Wl=5;var ri=100,Xl=101,ql=102,Yl=103,Zl=104,Jl=200,$l=201,Kl=202,Ql=203,oo=204,lo=205,jl=206,tc=207,ec=208,nc=209,ic=210,sc=211,rc=212,ac=213,oc=214,Ks=0,Qs=1,js=2,Ti=3,tr=4,er=5,nr=6,ir=7,co=0,lc=1,cc=2,vn=0,ho=1,uo=2,fo=3,po=4,mo=5,go=6,_o=7;var xo=300,Nn=301,Yn=302,ls=303,cs=304,sr=1e3,un=1001,rr=1002,ue=1003,Ir=1004;var vo=1005;var Oe=1006,hc=1007;var ai=1008;var He=1009,yo=1010,Mo=1011,Ni=1012,Lr=1013,rn=1014,$e=1015,an=1016,Nr=1017,Dr=1018,oi=1020,So=35902,bo=35899,To=1021,Ao=1022,on=1023,fn=1026,yn=1027,wo=1028,Ur=1029,Zn=1030,Fr=1031;var Or=1033,hs=33776,us=33777,ds=33778,fs=33779,Br=35840,zr=35841,kr=35842,Vr=35843,Gr=36196,Hr=37492,Wr=37496,Xr=37488,qr=37489,ps=37490,Yr=37491,Zr=37808,Jr=37809,$r=37810,Kr=37811,Qr=37812,jr=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,aa=37820,oa=37821,la=36492,ca=36494,ha=36495,ua=36283,da=36284,ms=36285,fa=36286;var Gi=2300,ar=2301,Js=2302,Ka=2303,Qa=2400,ja=2401,to=2402;var uc=3200;var pa=0,dc=1,Dn="",Pe="srgb",Hi="srgb-linear",Wi="linear",te="srgb";var $s=7680;var fc=519,pc=512,mc=513,gc=514,Eo=515,_c=516,xc=517,Ro=518,Co=519,vc=35044,gs=35048;var Po="300 es",qe=2e3,Xi=2001;function Ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ph={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Ph.Float16Array=Float16Array);function Ih(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yc(){let i=qi("canvas");return i.style.display="block",i}var _l={},Ai=null;function Io(...i){let t="THREE."+i.shift();Ai?Ai("log",t,...i):console.log(t,...i)}function Mc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Mc(i);let t="THREE."+i.shift();if(Ai)Ai("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=Mc(i);let t="THREE."+i.shift();if(Ai)Ai("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){let t=i.join(" ");t in _l||(_l[t]=!0,Ft(...i))}function Sc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bc={[Ks]:Ks,[js]:nr,[tr]:tr,[Ti]:er,[Qs]:Qs,[nr]:js,[ir]:ir,[er]:Ti},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ra=Math.PI/180,or=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Dh(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oo=class Oo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oo.prototype.isVector2=!0;var Zt=Oo,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==m||u!==_){let d=l*h+c*m+u*_+f*v;d<0&&(h=-h,m=-m,_=-_,v=-v,d=-d);let p=1-o;if(d<.9995){let T=Math.acos(d),A=Math.sin(T);p=Math.sin(p*T)/A,o=Math.sin(o*T)/A,l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,f=f*p+v*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+_*o,f=f*p+v*o;let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*f+l*m-c*h,t[e+1]=l*_+u*h+c*f-o*m,t[e+2]=c*_+u*m+o*h-l*f,t[e+3]=u*_-o*f-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f+h*m*_;break;case"YZX":this._x=h*u*f+c*m*_,this._y=c*m*f+h*u*_,this._z=c*u*_-h*m*f,this._w=c*u*f-h*m*_;break;case"XZY":this._x=h*u*f-c*m*_,this._y=c*m*f-h*u*_,this._z=c*u*_+h*m*f,this._w=c*u*f+h*m*_;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bo=class Bo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bo.prototype.isVector3=!0;var J=Bo,Pa=new J,xl=new Ze,zo=class zo{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],m=n[5],_=n[8],v=s[0],d=s[3],p=s[6],T=s[1],A=s[4],S=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*v+o*T+l*E,r[3]=a*d+o*A+l*M,r[6]=a*p+o*S+l*g,r[1]=c*v+u*T+f*E,r[4]=c*d+u*A+f*M,r[7]=c*p+u*S+f*g,r[2]=h*v+m*T+_*E,r[5]=h*d+m*A+_*M,r[8]=h*p+m*S+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,m=c*r-a*l,_=e*f+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zo.prototype.isMatrix3=!0;var Bt=zo,Ia=new Bt,vl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uh(){let i={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Wi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hi]:{primaries:t,whitePoint:n,transfer:Wi,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:te,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var qt=Uh();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hi,lr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hi===void 0&&(hi=qi("canvas")),hi.width=t.width,hi.height=t.height;let s=hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fh=0,wi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?lr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Oh=0,Na=new J,Te=class i extends pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Oe,a=ai,o=on,l=He,c=i.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=_s(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=xo;Te.DEFAULT_ANISOTROPY=1;var ko=class ko{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],_=l[9],v=l[2],d=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(m+1)/2,E=(p+1)/2,M=(u+h)/4,g=(f+v)/4,b=(_+d)/4;return A>S&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=g/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=b/r),this.set(n,s,r,e),this}let T=Math.sqrt((d-_)*(d-_)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(d-_)/T,this.y=(f-v)/T,this.z=(h-u)/T,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ko.prototype.isVector4=!0;var le=ko,cr=class extends pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Te({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends cr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yi=class extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hr=class extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pr=class Pr{constructor(t,e,n,s,r,a,o,l,c,u,f,h,m,_,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,m,_,v,d)}set(t,e,n,s,r,a,o,l,c,u,f,h,m,_,v,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=_,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),a=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*f,_=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+_*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,m=l*f,_=c*u,v=c*f;e[0]=h+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,m=l*f,_=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,m=a*f,_=o*u,v=o*f;e[0]=l*u,e[4]=_*c-m,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=_*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+_,e[10]=h-v*f}else if(t.order==="XZY"){let h=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=m*f-_,e[2]=_*f-m,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bh,t,zh)}lookAt(t,e,n){let s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Fn.crossVectors(n,ze),Fn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Fn.crossVectors(n,ze)),Fn.normalize(),Ts.crossVectors(ze,Fn),s[0]=Fn.x,s[4]=Ts.x,s[8]=ze.x,s[1]=Fn.y,s[5]=Ts.y,s[9]=ze.y,s[2]=Fn.z,s[6]=Ts.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],m=n[13],_=n[2],v=n[6],d=n[10],p=n[14],T=n[3],A=n[7],S=n[11],E=n[15],M=s[0],g=s[4],b=s[8],P=s[12],R=s[1],I=s[5],N=s[9],L=s[13],O=s[2],U=s[6],K=s[10],V=s[14],Q=s[3],H=s[7],q=s[11],ct=s[15];return r[0]=a*M+o*R+l*O+c*Q,r[4]=a*g+o*I+l*U+c*H,r[8]=a*b+o*N+l*K+c*q,r[12]=a*P+o*L+l*V+c*ct,r[1]=u*M+f*R+h*O+m*Q,r[5]=u*g+f*I+h*U+m*H,r[9]=u*b+f*N+h*K+m*q,r[13]=u*P+f*L+h*V+m*ct,r[2]=_*M+v*R+d*O+p*Q,r[6]=_*g+v*I+d*U+p*H,r[10]=_*b+v*N+d*K+p*q,r[14]=_*P+v*L+d*V+p*ct,r[3]=T*M+A*R+S*O+E*Q,r[7]=T*g+A*I+S*U+E*H,r[11]=T*b+A*N+S*K+E*q,r[15]=T*P+A*L+S*V+E*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],m=t[14],_=t[3],v=t[7],d=t[11],p=t[15],T=l*m-c*h,A=o*m-c*f,S=o*h-l*f,E=a*m-c*u,M=a*h-l*u,g=a*f-o*u;return e*(v*T-d*A+p*S)-n*(_*T-d*E+p*M)+s*(_*A-v*E+p*g)-r*(_*S-v*M+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],m=t[11],_=t[12],v=t[13],d=t[14],p=t[15],T=e*o-n*a,A=e*l-s*a,S=e*c-r*a,E=n*l-s*o,M=n*c-r*o,g=s*c-r*l,b=u*v-f*_,P=u*d-h*_,R=u*p-m*_,I=f*d-h*v,N=f*p-m*v,L=h*p-m*d,O=T*L-A*N+S*I+E*R-M*P+g*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/O;return t[0]=(o*L-l*N+c*I)*U,t[1]=(s*N-n*L-r*I)*U,t[2]=(v*g-d*M+p*E)*U,t[3]=(h*M-f*g-m*E)*U,t[4]=(l*R-a*L-c*P)*U,t[5]=(e*L-s*R+r*P)*U,t[6]=(d*S-_*g-p*A)*U,t[7]=(u*g-h*S+m*A)*U,t[8]=(a*N-o*R+c*b)*U,t[9]=(n*R-e*N-r*b)*U,t[10]=(_*M-v*S+p*T)*U,t[11]=(f*S-u*M-m*T)*U,t[12]=(o*P-a*I-l*b)*U,t[13]=(e*I-n*P+s*b)*U,t[14]=(v*A-_*E-d*T)*U,t[15]=(u*E-f*A+h*T)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,m=r*u,_=r*f,v=a*u,d=a*f,p=o*f,T=l*c,A=l*u,S=l*f,E=n.x,M=n.y,g=n.z;return s[0]=(1-(v+p))*E,s[1]=(m+S)*E,s[2]=(_-A)*E,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(h+p))*M,s[6]=(d+T)*M,s[7]=0,s[8]=(_+A)*g,s[9]=(d-T)*g,s[10]=(1-(h+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ui.set(s[0],s[1],s[2]).length(),o=ui.set(s[4],s[5],s[6]).length(),l=ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),je.copy(this);let c=1/a,u=1/o,f=1/l;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=u,je.elements[5]*=u,je.elements[6]*=u,je.elements[8]*=f,je.elements[9]*=f,je.elements[10]*=f,e.setFromRotationMatrix(je),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===qe)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Xi)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===qe)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Xi)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Pr.prototype.isMatrix4=!0;var re=Pr,ui=new J,je=new re,Bh=new J(0,0,0),zh=new J(1,1,1),Fn=new J,Ts=new J,ze=new J,Ml=new re,Sl=new Ze,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Zi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kh=0,bl=new J,di=new Ze,An=new re,As=new J,Bi=new J,Vh=new J,Gh=new Ze,Tl=new J(1,0,0),Al=new J(0,1,0),wl=new J(0,0,1),El={type:"added"},Hh={type:"removed"},fi={type:"childadded",child:null},Da={type:"childremoved",child:null},Ua=!0,Fa=!0,mn=class i extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new kn,n=new Ze,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Bt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ua,this.matrixWorldAutoUpdate=Fa,this.matrixWorldNeedsUpdate=!1,this.layers=new Zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?As.copy(t):As.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Bi,As,this.up):An.lookAt(As,Bi,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),di.setFromRotationMatrix(An),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),fi.child=t,this.dispatchEvent(fi),fi.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hh),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,Gh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa=t}};mn.DEFAULT_UP=new J(0,1,0);var Pn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wh={type:"move"},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Lh(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oa(a,r,t+1/3),this.g=Oa(a,r,t),this.b=Oa(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return qt.workingToColorSpace(Ce.copy(this),t),Math.round(Yt(Ce.r*255,0,255))*65536+Math.round(Yt(Ce.g*255,0,255))*256+Math.round(Yt(Ce.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Pe){qt.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(tn),this.setHSL(tn.h+t,tn.s+e,tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(tn),t.getHSL(Qn),tn.s===0&&(tn.h=Qn.h),Qn.s===0&&(Qn.h=tn.h);let n=Ca(tn.h,Qn.h,e),s=Ca(tn.s,Qn.s,e),r=Ca(tn.l,Qn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Jt;Jt.NAMES=Tc;var Ji=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},en=new J,wn=new J,Ba=new J,En=new J,pi=new J,mi=new J,Rl=new J,za=new J,ka=new J,Va=new J,Ga=new le,Ha=new le,Wa=new le,$i=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),wn.subVectors(n,e),Ba.subVectors(t,e);let a=en.dot(en),o=en.dot(wn),l=en.dot(Ba),c=wn.dot(wn),u=wn.dot(Ba),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,m=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Ha.setScalar(0),Wa.setScalar(0),Ga.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Wa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(Wa,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),wn.subVectors(t,e),en.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),en.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),za.subVectors(t,n);let l=pi.dot(za),c=mi.dot(za);if(l<=0&&c<=0)return e.copy(n);ka.subVectors(t,s);let u=pi.dot(ka),f=mi.dot(ka);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(pi,a);Va.subVectors(t,r);let m=pi.dot(Va),_=mi.dot(Va);if(_>=0&&m<=_)return e.copy(r);let v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(mi,o);let d=u*_-m*f;if(d<=0&&f-u>=0&&m-_>=0)return Rl.subVectors(r,s),o=(f-u)/(f-u+(m-_)),e.copy(s).addScaledVector(Rl,o);let p=1/(d+v+h);return a=v*p,o=h*p,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(t.matrixWorld),this.union(ws)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zi),Es.subVectors(this.max,zi),gi.subVectors(t.a,zi),_i.subVectors(t.b,zi),xi.subVectors(t.c,zi),!Xa(Xh,gi,_i,xi,Es)))return!1;On.subVectors(_i,gi),Bn.subVectors(xi,_i),jn.subVectors(gi,xi);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-jn.z,jn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,jn.z,0,-jn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-jn.y,jn.x,0];return Xa(e,gi,_i,xi,Es)?(Rs.crossVectors(On,Bn),e=[Rs.x,Rs.y,Rs.z],Xa(e,gi,_i,xi,Es)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new J,new J,new J,new J,new J,new J,new J,new J],nn=new J,ws=new Vn,gi=new J,_i=new J,xi=new J,On=new J,Bn=new J,jn=new J,zi=new J,Es=new J,Rs=new J,ti=new J,Xh=[1,0,0,0,1,0,0,0,1];function Xa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),u=n.dot(ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ge=new J,Cs=new Zt,qh=0,Fe=class extends pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?Lo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dh(t,this.array)}};var Ki=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qi=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yh=new Vn,ki=new J,qa=new J,Ri=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);let e=ki.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(qa)),this.expandByPoint(ki.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zh=0,Xe=new re,Ya=new mn,vi=new J,ke=new Vn,Vi=new Vn,cn=new J,Ps=new J,Is=new J,gn=class i extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ch(t)?Qi:Ki)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ps.addVectors(this.boundingBox.min,ke.min),Is.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Ps),this.boundingBox.expandByPoint(Is)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ps.addVectors(ke.min,Vi.min),Is.addVectors(ke.max,Vi.max),ke.expandByPoint(Ps),ke.expandByPoint(Is)):(ke.expandByPoint(Vi.min),ke.expandByPoint(Vi.max))}ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),cn.add(vi)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new J,l[P]=new J;let u=new J,f=new J,h=new J,m=new Zt,_=new Zt,v=new Zt,d=new J,p=new J;function T(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),m.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),f.sub(u),h.sub(u),_.sub(m),v.sub(m);let N=1/(_.x*v.y-v.x*_.y);isFinite(N)&&(d.copy(f).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(N),p.copy(h).multiplyScalar(_.x).addScaledVector(f,-v.x).multiplyScalar(N),o[P].add(d),o[R].add(d),o[I].add(d),l[P].add(p),l[R].add(p),l[I].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,R=A.length;P<R;++P){let I=A[P],N=I.start,L=I.count;for(let O=N,U=Math.min(t.count,N+L);O<U;O+=3)T(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new J,E=new J,M=new J,g=new J;function b(P){M.fromBufferAttribute(s,P),g.copy(M);let R=o[P];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,R);let N=E.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,N)}for(let P=0,R=n.count;P<R;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,u=new J,f=new J;if(t)for(let h=0,m=t.count;h<m;h+=3){let _=t.getX(h+0),v=t.getX(h+1),d=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),m=0,_=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let p=0;p<u;p++)h[_++]=c[m++]}return new Fe(h,u,f)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Za=new J,Jh=new J,$h=new Bt,sn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Za.subVectors(n,e).cross(Jh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$h.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kh=0,Gn=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Li,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Cn=new J,Ja=new J,Ls=new J,Ns=new J,ur=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ja.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),o=Ns.dot(this.direction),l=-Ns.dot(Ls),c=Ns.lengthSq(),u=Math.abs(1-a*a),f,h,m,_;if(u>0)if(f=a*l-o,h=a*o-l,_=r*u,f>=0)if(h>=-_)if(h<=_){let v=1/u;f*=v,h*=v,m=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ja).addScaledVector(Ls,h),m}intersectSphere(t,e){if(t.radius<0)return null;Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,m=t.z-a.z,_=e.x-a.x,v=e.y-a.y,d=e.z-a.z,p=n.x-a.x,T=n.y-a.y,A=n.z-a.z,S=Math.abs(l),E=Math.abs(c),M=Math.abs(u),g,b,P,R,I,N,L,O,U,K,V,Q;if(S>=E&&S>=M?(P=l,N=f,U=_,Q=p,l>=0?(g=c,b=u,R=h,I=m,L=v,O=d,K=T,V=A):(g=u,b=c,R=m,I=h,L=d,O=v,K=A,V=T)):E>=M?(P=c,N=h,U=v,Q=T,c>=0?(g=u,b=l,R=m,I=f,L=d,O=_,K=A,V=p):(g=l,b=u,R=f,I=m,L=_,O=d,K=p,V=A)):(P=u,N=m,U=d,Q=A,u>=0?(g=l,b=c,R=f,I=h,L=_,O=v,K=p,V=T):(g=c,b=l,R=h,I=f,L=v,O=_,K=T,V=p)),P===0)return null;let H=g/P,q=b/P,ct=1/P,ht=R-H*N,rt=I-q*N,Y=L-H*U,nt=O-q*U,at=K-H*Q,mt=V-q*Q,lt=at*nt-mt*Y,Nt=ht*mt-rt*at,ne=Y*rt-nt*ht;if(s){if(lt<0||Nt<0||ne<0)return null}else if((lt<0||Nt<0||ne<0)&&(lt>0||Nt>0||ne>0))return null;let Rt=lt+Nt+ne;if(Rt===0)return null;let Ct=ct*(lt*N+Nt*U+ne*Q);return(Rt>0?Ct<0:Ct>0)?null:this.at(Ct/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dr=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cl=new re,ei=new ur,Ds=new Ri,Pl=new J,Us=new J,Fs=new J,Os=new J,Il=new J,Ll=new J,Nl=new J,Bs=new Zt,zs=new Zt,ks=new Zt,$a=new le,Vs=new le,Dl=new J,Gs=new J,Je=class extends mn{constructor(t=new gn,e=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Vs.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&($a.fromBufferAttribute(a[c],e),o?Vs.addScaledVector($a,f):Vs.addScaledVector($a.sub(n),f))}n.add(Vs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Ds.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ds,Pl)===null||ei.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),ei.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){let d=h[_],p=a[d.materialIndex],T=Math.max(d.start,m.start),A=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let S=T,E=A;S<E;S+=3){let M=o.getX(S),g=o.getX(S+1),b=o.getX(S+2);s=Hs(this,p,t,n,c,u,f,M,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,p=v;d<p;d+=3){let T=o.getX(d),A=o.getX(d+1),S=o.getX(d+2);s=Hs(this,a,t,n,c,u,f,T,A,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){let d=h[_],p=a[d.materialIndex],T=Math.max(d.start,m.start),A=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let S=T,E=A;S<E;S+=3){let M=S,g=S+1,b=S+2;s=Hs(this,p,t,n,c,u,f,M,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=_,p=v;d<p;d+=3){let T=d,A=d+1,S=d+2;s=Hs(this,a,t,n,c,u,f,T,A,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Qh(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:i}}function Hs(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Us),i.getVertexAttribute("position",l,Fs),i.getVertexAttribute("position",c,Os);let u=Qh(i,t,e,n,Us,Fs,Os,Dl);if(u){let f=new J;$i.getBarycoord(Dl,Us,Fs,Os,f),s&&(i.getVertexAttribute("uv",o,Bs),i.getVertexAttribute("uv",l,zs),i.getVertexAttribute("uv",c,ks),u.uv=new Zt().addScaledVector(Bs,f.x).addScaledVector(zs,f.y).addScaledVector(ks,f.z)),r&&(i.getVertexAttribute("uv1",o,Bs),i.getVertexAttribute("uv1",l,zs),i.getVertexAttribute("uv1",c,ks),u.uv1=new Zt().addScaledVector(Bs,f.x).addScaledVector(zs,f.y).addScaledVector(ks,f.z)),a&&(i.getVertexAttribute("normal",o,Il),i.getVertexAttribute("normal",l,Ll),i.getVertexAttribute("normal",c,Nl),u.normal=new J().addScaledVector(Il,f.x).addScaledVector(Ll,f.y).addScaledVector(Nl,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new J,materialIndex:0};$i.getNormal(Us,Fs,Os,h.normal),u.face=h,u.barycoord=f}return u}var fr=class extends Te{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ue,u=ue,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=new Ri,jh=new Zt(.5,.5),Ws=new J,ii=class{constructor(t=new sn,e=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],m=r[7],_=r[8],v=r[9],d=r[10],p=r[11],T=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,m-u,p-_,E-T).normalize(),s[1].setComponents(c+a,m+u,p+_,E+T).normalize(),s[2].setComponents(c+o,m+f,p+v,E+A).normalize(),s[3].setComponents(c-o,m-f,p-v,E-A).normalize(),n)s[4].setComponents(l,h,d,S).normalize(),s[5].setComponents(c-l,m-h,p-d,E-S).normalize();else if(s[4].setComponents(c-l,m-h,p-d,E-S).normalize(),e===qe)s[5].setComponents(c+l,m+h,p+d,E+S).normalize();else if(e===Xi)s[5].setComponents(l,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){ni.center.set(0,0,0);let e=jh.distanceTo(t.center);return ni.radius=.7071067811865476+e,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ws.x=s.normal.x>0?t.max.x:t.min.x,Ws.y=s.normal.y>0?t.max.y:t.min.y,Ws.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ul=new re,pr=class i{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(Ul,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ji=class extends Te{constructor(t=[],e=Nn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends Te{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Te{constructor(t,e,n=rn,s,r,a,o=ue,l=ue,c,u=fn,f=1){if(u!==fn&&u!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},es=class extends Ln{constructor(t,e=rn,n=Nn,s,r,a=ue,o=ue,l,c=fn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ns=class extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function _(v,d,p,T,A,S,E,M,g,b,P){let R=S/g,I=E/b,N=S/2,L=E/2,O=M/2,U=g+1,K=b+1,V=0,Q=0,H=new J;for(let q=0;q<K;q++){let ct=q*I-L;for(let ht=0;ht<U;ht++){let rt=ht*R-N;H[v]=rt*T,H[d]=ct*A,H[p]=O,c.push(H.x,H.y,H.z),H[v]=0,H[d]=0,H[p]=M>0?1:-1,u.push(H.x,H.y,H.z),f.push(ht/g),f.push(1-q/b),V+=1}}for(let q=0;q<b;q++)for(let ct=0;ct<g;ct++){let ht=h+ct+U*q,rt=h+ct+U*(q+1),Y=h+(ct+1)+U*(q+1),nt=h+(ct+1)+U*q;l.push(ht,rt,nt),l.push(rt,Y,nt),Q+=6}o.addGroup(m,Q,P),m+=Q,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var is=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,m=[],_=[],v=[],d=[];for(let p=0;p<u;p++){let T=p*h-a;for(let A=0;A<c;A++){let S=A*f-r;_.push(S,-T,0),v.push(0,0,1),d.push(A/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let A=T+c*p,S=T+c*(p+1),E=T+1+c*(p+1),M=T+1+c*p;m.push(A,S,M),m.push(S,E,M)}this.setIndex(m),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fl(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=li(i[e]);for(let s in n)t[s]=n[s]}return t}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function No(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Ac={clone:li,merge:Ie},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mr=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_r=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ss=class extends Gn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Jt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qa,endingEnd:Qa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ja:r=t,o=2*e-n;break;case to:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ja:a=t,l=2*n-e;break;case to:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),v=_*_,d=v*_,p=-h*d+2*h*v-h*_,T=(1+h)*d+(-1.5-2*h)*v+(-.5+h)*_+1,A=(-1-m)*d+(1.5+m)*v+.5*_,S=m*d-m*v;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+T*a[c+E]+A*a[l+E]+S*a[f+E];return r}},vr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},yr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mr=class extends Hn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let _=(n-e)/(s-e),v=1-_;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*_;return r}let h=o*2,m=t-1;for(let _=0;_!==o;++_){let v=a[c+_],d=a[l+_],p=m*h+_*2,T=f[p],A=f[p+1],S=t*h+_*2,E=u[S],M=u[S+1],g=su(n,e,T,E,s);r[_]=wc(g,v,A,M,d)}return r}};function wc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function iu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function su(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=iu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yi(e,this.TimeBufferType),this.values=yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yi(t.times,Array),values:yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xs(t.settings)&&(n.settings={inTangents:yi(t.settings.inTangents,Array),outTangents:yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gi:e=this.InterpolantFactoryMethodDiscrete;break;case ar:e=this.InterpolantFactoryMethodLinear;break;case Js:e=this.InterpolantFactoryMethodSmooth;break;case Ka:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gi;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Js;case this.InterpolantFactoryMethodBezier:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xs(this.settings)&&(Ol(this.settings.inTangents,t),Ol(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xs(this.settings)&&(Bl(this.settings.inTangents,t),Bl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ih(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Js,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,m=f+n;for(let _=0;_!==n;++_){let v=e[f+_];if(v!==e[h+_]||v!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xs(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ol(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ge.prototype.ValueTypeName="";Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=ar;var Wn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Gi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};Sr.prototype.ValueTypeName="color";var br=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="number";var Tr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},rs=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Tr(this.times,this.values,this.getValueSize(),t)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Gi;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="vector";var wr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ec=new wr,Er=class{constructor(t){this.manager=t!==void 0?t:Ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new J,Ys=new Ze,hn=new J,as=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qs,Ys,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qs,Ys,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zn=new J,zl=new Zt,kl=new Zt,Ue=class extends as{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,zl,kl),e.subVectors(kl,zl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rr=class extends as{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Mi=-90,Si=1,Pi=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Mi,Si,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Mi,Si,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Mi,Si,t,e);a.layers=this.layers,this.add(a);let o=new Ue(Mi,Si,t,e);o.layers=this.layers,this.add(o);let l=new Ue(Mi,Si,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Mi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Cr=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Do="\\[\\]\\.:\\/",ru=new RegExp("["+Do+"]","g"),Uo="[^"+Do+"]",au="[^"+Do.replace("\\.","")+"]",ou=/((?:WC+[\/:])*)/.source.replace("WC",Uo),lu=/(WCOD+)?/.source.replace("WCOD",au),cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),hu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),uu=new RegExp("^"+ou+lu+cu+hu+"$"),du=["material","materials","bones","map"],Zs=["__proto__","constructor","prototype"],eo=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ru,"")}static parseTrackName(t){let e=uu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);du.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zs.includes(n)||Zs.includes(e.objectIndex)||Zs.includes(s)||Zs.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=eo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f0=new Float32Array(1);var Vo=class Vo{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vo.prototype.isMatrix2=!0;var no=Vo;function Fo(i,t,e,n){let s=fu(n);switch(e){case To:return i*t;case wo:return i*t/s.components*s.byteLength;case Ur:return i*t/s.components*s.byteLength;case Zn:return i*t*2/s.components*s.byteLength;case Fr:return i*t*2/s.components*s.byteLength;case Ao:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Or:return i*t*4/s.components*s.byteLength;case hs:case us:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ds:case fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:case Vr:return Math.max(i,16)*Math.max(t,8)/4;case Br:case kr:return Math.max(i,8)*Math.max(t,8)/2;case Gr:case Hr:case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case ps:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $r:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ms:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fu(i){switch(i){case He:case yo:return{byteLength:1,components:1};case Ni:case Mo:case an:return{byteLength:2,components:1};case Nr:case Dr:return{byteLength:2,components:4};case rn:case Lr:case $e:return{byteLength:4,components:1};case So:case bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mu(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let m=0;for(let _=1;_<h.length;_++){let v=h[m],d=h[_];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++m,h[m]=d)}h.length=m+1;for(let _=0,v=h.length;_<v;_++){let d=h[_];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tu=`#ifdef USE_BATCHING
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
#endif`,Au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,ku=`vec3 transformedNormal = objectNormal;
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
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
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
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,od=`#ifdef USE_ANISOTROPY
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
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,fd=`uniform sampler2D dfgLUT;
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
}`,pd=`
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`#ifdef USE_MORPHTARGETS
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
#endif`,Ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tf=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform float backgroundBlurriness;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,bf=`#if DEPTH_PACKING == 3200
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
}`,Tf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ef=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,If=`uniform vec3 diffuse;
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
}`,Lf=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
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
}`,Df=`#define MATCAP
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
}`,Uf=`#define MATCAP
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
}`,Ff=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,Vf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Hf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 color;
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
}`,Zf=`uniform float rotation;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:xu,alphamap_pars_fragment:vu,alphatest_fragment:yu,alphatest_pars_fragment:Mu,aomap_fragment:Su,aomap_pars_fragment:bu,batching_pars_vertex:Tu,batching_vertex:Au,begin_vertex:wu,beginnormal_vertex:Eu,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Iu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Nu,clipping_planes_vertex:Du,color_fragment:Uu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,defaultnormal_vertex:ku,displacementmap_pars_vertex:Vu,displacementmap_vertex:Gu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Wu,colorspace_fragment:Xu,colorspace_pars_fragment:qu,envmap_fragment:Yu,envmap_common_pars_fragment:Zu,envmap_pars_fragment:Ju,envmap_pars_vertex:$u,envmap_physical_pars_fragment:od,envmap_vertex:Ku,fog_vertex:Qu,fog_pars_vertex:ju,fog_fragment:td,fog_pars_fragment:ed,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:sd,lights_lambert_pars_fragment:rd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:hd,lights_phong_pars_fragment:ud,lights_physical_fragment:dd,lights_physical_pars_fragment:fd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,lightprobes_pars_fragment:_d,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:Sd,map_pars_fragment:bd,map_particle_fragment:Td,map_particle_pars_fragment:Ad,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Ed,morphinstance_vertex:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Id,morphtarget_vertex:Ld,normal_fragment_begin:Nd,normal_fragment_maps:Dd,normal_pars_fragment:Ud,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:Zd,roughnessmap_fragment:Jd,roughnessmap_pars_fragment:$d,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:Qd,shadowmap_vertex:jd,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:of,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:xf,backgroundCube_frag:vf,cube_vert:yf,cube_frag:Mf,depth_vert:Sf,depth_frag:bf,distance_vert:Tf,distance_frag:Af,equirect_vert:wf,equirect_frag:Ef,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:Pf,meshbasic_frag:If,meshlambert_vert:Lf,meshlambert_frag:Nf,meshmatcap_vert:Df,meshmatcap_frag:Uf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:kf,meshphysical_frag:Vf,meshtoon_vert:Gf,meshtoon_frag:Hf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:Zf,sprite_frag:Jf},ys=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ji(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:si});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Oe),new Pi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pi(1,10,null),this._boxMesh=new Je(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Nn||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function va(i,t,e){return new ys(i,{minFilter:ai,generateMipmaps:t,type:an,colorSpace:Hi,depthBuffer:e})}function Ui(i,t,e){return new _n({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Be,blending:si,depthTest:!1,depthWrite:!1})}function Rc(i){return Ui(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cc(i){return Ui(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $f=256,Pc=256,Kf=512,Wo=class{constructor(t){this._cubeMapGenerator=new xa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ma(6/r),16),$f),o=Math.min(2*a,Pc),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=va(a,!1,!1),n.texture.minFilter=Oe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qf());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Nn||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ma(s),Pc),Kf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=va(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qf(){return Ui("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ie([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ie([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ie([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ie([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ie([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ie([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ie([yt.points,yt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ie([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ie([yt.common,yt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ie([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ie([yt.sprite,yt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Ie([yt.common,yt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Ie([yt.lights,yt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Sn.physical={uniforms:Ie([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ga={r:0,b:0,g:0},jf=new re,$c=new Bt;$c.set(-1,0,0,0,1,0,0,0,1);function tp(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,m=new WeakMap,_=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===Nn||g===Yn||g===ls||g===cs)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(E):M=t.get(M)}return M}function d(E){let M=E.background,g=m.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(E,g));let b=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==b){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new Wo(i)),g.renderTarget=_.fromTexture(M,b,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(E){let M=!1,g=v(E);g===null?A(a,o):g&&g.isColor&&(A(g,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(E,M){let g=v(M);g&&g.isCubeTexture?(c===void 0&&(c=new Je(new Ci(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:li(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jf.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($c),c.material.toneMapped=qt.getTransfer(g.colorSpace)!==te,(u!==g||f!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Je(new is(2,2),new _n({name:"BackgroundMaterial",uniforms:li(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(g.colorSpace)!==te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,M){E.getRGB(ga,No(i)),e.buffers.color.setClear(ga.r,ga.g,ga.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:p,addToRenderList:T,dispose:S}}function ep(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,N,L,O,U){let K=!1,V=f(I,O,L,N);r!==V&&(r=V,c(r.object)),K=m(I,O,L,U),K&&_(I,O,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(I,N,L,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,N,L,O){let U=O.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let V=I.isInstancedMesh===!0?I.id:0,Q=K[V];Q===void 0&&(Q={},K[V]=Q);let H=Q[L.id];H===void 0&&(H={},Q[L.id]=H);let q=H[U];return q===void 0&&(q=h(l()),H[U]=q),q}function h(I){let N=[],L=[],O=[];for(let U=0;U<e;U++)N[U]=0,L[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:O,object:I,attributes:{},index:null}}function m(I,N,L,O){let U=r.attributes,K=N.attributes,V=0,Q=L.getAttributes();for(let H in Q)if(Q[H].location>=0){let ct=U[H],ht=K[H];if(ht===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),ct===void 0||ct.attribute!==ht||ht&&ct.data!==ht.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function _(I,N,L,O){let U={},K=N.attributes,V=0,Q=L.getAttributes();for(let H in Q)if(Q[H].location>=0){let ct=K[H];ct===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor));let ht={};ht.attribute=ct,ct&&ct.data&&(ht.data=ct.data),U[H]=ht,V++}r.attributes=U,r.attributesNum=V,r.index=O}function v(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function d(I){p(I,0)}function p(I,N){let L=r.newAttributes,O=r.enabledAttributes,U=r.attributeDivisors;L[I]=1,O[I]===0&&(i.enableVertexAttribArray(I),O[I]=1),U[I]!==N&&(i.vertexAttribDivisor(I,N),U[I]=N)}function T(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,O=N.length;L<O;L++)N[L]!==I[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function A(I,N,L,O,U,K,V){V===!0?i.vertexAttribIPointer(I,N,L,U,K):i.vertexAttribPointer(I,N,L,O,U,K)}function S(I,N,L,O){v();let U=O.attributes,K=L.getAttributes(),V=N.defaultAttributeValues;for(let Q in K){let H=K[Q];if(H.location>=0){let q=U[Q];if(q===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let ct=q.normalized,ht=q.itemSize,rt=t.get(q);if(rt===void 0)continue;let Y=rt.buffer,nt=rt.type,at=rt.bytesPerElement,mt=nt===i.INT||nt===i.UNSIGNED_INT||q.gpuType===Lr;if(q.isInterleavedBufferAttribute){let lt=q.data,Nt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ne=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Rt=0;Rt<H.locationSize;Rt++)p(H.location+Rt,lt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)d(H.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Rt=0;Rt<H.locationSize;Rt++)A(H.location+Rt,ht/H.locationSize,nt,ct,Nt*at,(ne+ht/H.locationSize*Rt)*at,mt)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,q.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<H.locationSize;lt++)d(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let lt=0;lt<H.locationSize;lt++)A(H.location+lt,ht/H.locationSize,nt,ct,ht*at,ht/H.locationSize*lt*at,mt)}}else if(V!==void 0){let ct=V[Q];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(H.location,ct);break;case 3:i.vertexAttrib3fv(H.location,ct);break;case 4:i.vertexAttrib4fv(H.location,ct);break;default:i.vertexAttrib1fv(H.location,ct)}}}}T()}function E(){P();for(let I in n){let N=n[I];for(let L in N){let O=N[L];for(let U in O){let K=O[U];for(let V in K)u(K[V].object),delete K[V];delete O[U]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let L in N){let O=N[L];for(let U in O){let K=O[U];for(let V in K)u(K[V].object),delete K[V];delete O[U]}}delete n[I.id]}function g(I){for(let N in n){let L=n[N];for(let O in L){let U=L[O];if(U[I.id]===void 0)continue;let K=U[I.id];for(let V in K)u(K[V].object),delete K[V];delete U[I.id]}}}function b(I){for(let N in n){let L=n[N],O=I.isInstancedMesh===!0?I.id:0,U=L[O];if(U!==void 0){for(let K in U){let V=U[K];for(let Q in V)u(V[Q].object),delete V[Q];delete U[K]}delete L[O],Object.keys(L).length===0&&delete n[N]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:d,disableUnusedAttributes:T}}function np(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ip(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==on&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==He&&g!==$e&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:M}}function sp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new sn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){let _=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{let T=r?0:n,A=T*4,S=p.clippingState||null;l.value=S,S=u(_,h,A,m);for(let E=0;E!==A;++E)S[E]=e[E];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,m,_){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,_!==!0||d===null){let p=m+v*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(d===null||d.length<p)&&(d=new Float32Array(p));for(let A=0,S=m;A!==v;++A,S+=4)a.copy(f[A]).applyMatrix4(T,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Ic=256,rp=3,ap=20,Kc=256,Qc=16,op=3,lp=new J,cp=new Jt,ya=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=lp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(cp));let d=new Pi(n,s,u);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ic,ma(t))}_fromTexture(t,e){t.mapping===Nn||t.mapping===Yn?this._setSize(t.image.length===0?Ic:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=va(t,!1,!1),n=Math.log2(t)-rp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=va(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hp(),this._integrationMaterial=up());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-op)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hp(){return Ui("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kc}u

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
	`)}function up(){return Ui("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qc}},`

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
	`)}function dp(){return Ui("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ap}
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
	`)}function fp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===ls||m===cs)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let v=new ys(_.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,_=m===ls||m===cs,v=m===Nn||m===Yn;if(_||v){let d=e.get(h),p=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ya(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),d.texture;if(d!==void 0)return d.texture;{let T=h.image;return _&&T&&T.height>0||v&&T&&l(T)?(n===null&&(n=new ya(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,m){return m===ls?h.mapping=Nn:m===cs&&(h.mapping=Yn),h}function l(h){let m=0,_=6;for(let v=0;v<_;v++)h[v]!==void 0&&m++;return m===_}function c(h){let m=h.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function mp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(_){let v=_.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function f(_){let v=_.index,d=_.attributes.position,p=0;if(d===void 0)return;let T=v!==null?v.count:d.count-1,A=d.count>=65535?Qi:Ki,S=new A(Math.ceil(T/3)*6,1),E=S.array;if(v!==null){let g=v.array;p=v.version;for(let b=0,P=0;b<T;b+=3){let R=g[b+0],I=g[b+1],N=g[b+2];E[P++]=R,E[P++]=I,E[P++]=I,E[P++]=N,E[P++]=N,E[P++]=R}}else{p=d.version;for(let g=0,b=0;g<T;g+=3){let P=g+0,R=g+1,I=g+2;E[b++]=P,E[b++]=R,E[b++]=R,E[b++]=I,E[b++]=I,E[b++]=P}}S.version=p;let M=r.get(_);M&&t.remove(M),r.set(_,S)}function h(_){let v=r.get(_);if(v){let d=_.index;d!==null&&v.version<d.version&&f(_)}else f(_);return r.get(_)}function m(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function gp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*a,m),e.update(h,n,m))}function u(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let v=0;for(let d=0;d<m;d++)v+=h[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _p(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xp(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let P=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],A=0;m===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*E*4*f),g=new Yi(M,S,E,f);g.type=$e,g.needsUpdate=!0;let b=A*4;for(let R=0;R<f;R++){let I=d[R],N=p[R],L=T[R],O=S*E*4*R;for(let U=0;U<I.count;U++){let K=U*b;m===!0&&(s.fromBufferAttribute(I,U),M[O+K+0]=s.x,M[O+K+1]=s.y,M[O+K+2]=s.z,M[O+K+3]=0),_===!0&&(s.fromBufferAttribute(N,U),M[O+K+4]=s.x,M[O+K+5]=s.y,M[O+K+6]=s.z,M[O+K+7]=0),v===!0&&(s.fromBufferAttribute(L,U),M[O+K+8]=s.x,M[O+K+9]=s.y,M[O+K+10]=s.z,M[O+K+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new Zt(S,E)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vp(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var yp={[ho]:"LINEAR_TONE_MAPPING",[uo]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function Mp(i,t,e,n,s,r){let a=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new gn;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let f=new mr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Je(u,f),m=new Rr(-1,1,1,-1,0,1),_=null,v=null,d=!1,p,T=null,A=[],S=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),o!==null&&o.setSize(M,g),l!==null&&l.setSize(M,g);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(M,g)}},this.setEffects=function(M){A=M,S=A.length>0&&A[0].isRenderPass===!0;let g=a.width,b=a.height;A.length>0&&o===null&&(o=new Ve(g,b,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(g,b,{type:an,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ln(g,b),r===!0&&(c.format=yn,c.type=oi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<A.length;R++){let I=A[R];I.setSize&&I.setSize(g,b),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,g){if(d||M.toneMapping===vn&&A.length===0)return!1;if(T=g,g!==null){let b=g.width,P=g.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return S===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=vn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=p,d=!0;let g=performance.now(),b=(g-E)/1e3;E=g;let P=a,R=o;for(let I=0;I<A.length;I++){let N=A[I];N.enabled!==!1&&(N.render(M,R,P,b),N.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(_!==M.outputColorSpace||v!==M.toneMapping){_=M.outputColorSpace,v=M.toneMapping,f.defines={},qt.getTransfer(_)===te&&(f.defines.SRGB_TRANSFER="");let I=yp[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(T),M.render(h,m),T=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var jc=new Te,th=new Ln(1,1),eh=new es(1),nh=new Yi,ih=new hr,sh=new ji,Lc=[],Nc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Fc=new Float32Array(4);function Fi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lc[s];if(r===void 0&&(r=new Float32Array(s),Lc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sa(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),ve(e,n)}}function Ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Uc.set(n),i.uniformMatrix3fv(this.addr,!1,Uc),ve(e,n)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Dc.set(n),i.uniformMatrix4fv(this.addr,!1,Dc),ve(e,n)}}function Cp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Np(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function ba(i){return i.version===0&&(i.compareFunction=Co,i.needsUpdate=!0),i}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ba(th):r=jc,e.setTexture2D(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ih,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ba(eh):r=sh,e.setTextureCube(t||r,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nh,s)}function Vp(i){switch(i){case 5126:return Sp;case 35664:return bp;case 35665:return Tp;case 35666:return Ap;case 35674:return wp;case 35675:return Ep;case 35676:return Rp;case 5124:case 35670:return Cp;case 35667:case 35671:return Pp;case 35668:case 35672:return Ip;case 35669:case 35673:return Lp;case 5125:return Np;case 36294:return Dp;case 36295:return Up;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Op;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function Gp(i,t){i.uniform1fv(this.addr,t)}function Hp(i,t){let e=Fi(t,this.size,2);i.uniform2fv(this.addr,e)}function Wp(i,t){let e=Fi(t,this.size,3);i.uniform3fv(this.addr,e)}function Xp(i,t){let e=Fi(t,this.size,4);i.uniform4fv(this.addr,e)}function qp(i,t){let e=Fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yp(i,t){let e=Fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zp(i,t){let e=Fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jp(i,t){i.uniform1iv(this.addr,t)}function $p(i,t){i.uniform2iv(this.addr,t)}function Kp(i,t){i.uniform3iv(this.addr,t)}function Qp(i,t){i.uniform4iv(this.addr,t)}function jp(i,t){i.uniform1uiv(this.addr,t)}function tm(i,t){i.uniform2uiv(this.addr,t)}function em(i,t){i.uniform3uiv(this.addr,t)}function nm(i,t){i.uniform4uiv(this.addr,t)}function im(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ba(th):a=jc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sm(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ih,r[a])}function rm(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ba(eh):a=sh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function am(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nh,r[a])}function om(i){switch(i){case 5126:return Gp;case 35664:return Hp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return $p;case 35668:case 35672:return Kp;case 35669:case 35673:return Qp;case 5125:return jp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}var Xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vp(e.type)}},qo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=om(e.type)}},Yo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Oc(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){let n=i.name,s=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),a=Go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oc(e,c===void 0?new Xo(o,i,t):new qo(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Yo(o),Oc(e,f)),e=f}}}var Di=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cm=37297,hm=0;function um(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zc=new Bt;function dm(i){qt._getMatrix(zc,qt.workingColorSpace,i);let t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case Wi:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+um(i.getShaderSource(t),o)}else return r}function fm(i,t){let e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pm={[ho]:"Linear",[uo]:"Reinhard",[fo]:"Cineon",[po]:"ACESFilmic",[go]:"AgX",[_o]:"Neutral",[mo]:"Custom"};function mm(i,t){let e=pm[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new J;function gm(){qt.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function xm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vs(i){return i!==""}function Vc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(i){return i.replace(ym,Mm)}function Mm(i,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zo(e)}var Sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(i){return i.replace(Sm,bm)}function bm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tm={[os]:"SHADOWMAP_TYPE_PCF",[Ii]:"SHADOWMAP_TYPE_VSM"};function Am(i){return Tm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wm={[Yn]:"ENVMAP_MODE_REFRACTION"};function Em(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rm={[co]:"ENVMAP_BLENDING_MULTIPLY",[lc]:"ENVMAP_BLENDING_MIX",[cc]:"ENVMAP_BLENDING_ADD"};function Cm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rm[i.combine]||"ENVMAP_BLENDING_NONE"}function Pm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Am(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Em(e),f=Cm(e),h=_m(e),m=xm(r),_=s.createProgram(),v,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vs).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vs).join(`
`),d.length>0&&(d+=`
`)):(v=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),d=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==vn?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),a=Zo(a),a=Vc(a,e),a=Gc(a,e),o=Zo(o),o=Vc(o,e),o=Gc(o,e),a=Hc(a),o=Hc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=p+v+a,A=p+d+o,S=Bc(s,s.VERTEX_SHADER,T),E=Bc(s,s.FRAGMENT_SHADER,A);s.attachShader(_,S),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",O=I.trim(),U=N.trim(),K=L.trim(),V=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{let H=kc(s,S,"vertex"),q=kc(s,E,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+H+`
`+q)}else O!==""?Ft("WebGLProgram: Program Info Log:",O):(U===""||K==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:O,vertexShader:{log:U,prefix:v},fragmentShader:{log:K,prefix:d}})}s.deleteShader(S),s.deleteShader(E),g=new Di(s,_),b=vm(s,_)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,cm)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}var Im=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $o(t),e.set(t,n)),n}},$o=class{constructor(t){this.id=Im++,this.code=t,this.usedTimes=0}};function Lm(i){return i===Zn||i===ps||i===ms}function Nm(i,t,e,n,s,r){let a=new Zi,o=new Jo,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,P,R,I,N){let L=R.fog,O=I.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||U,K),Q=h[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Ft("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ct=q!==void 0?q.length:0,ht=0;O.morphAttributes.position!==void 0&&(ht=1),O.morphAttributes.normal!==void 0&&(ht=2),O.morphAttributes.color!==void 0&&(ht=3);let rt,Y,nt,at;if(Q){let vt=Sn[Q];rt=vt.vertexShader,Y=vt.fragmentShader}else{rt=g.vertexShader,Y=g.fragmentShader;let vt=o.getVertexShaderStage(g),Gt=o.getFragmentShaderStage(g);o.update(g,vt,Gt),nt=vt.id,at=Gt.id}let mt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,ne=I.isBatchedMesh===!0,Rt=!!g.map,Ct=!!g.matcap,wt=!!V,Et=wt&&V.isPMREMTexture===!0,Kt=!!g.aoMap,kt=!!g.lightMap,pe=!!g.bumpMap&&g.wireframe===!1,zt=!!g.normalMap,ce=!!g.displacementMap,de=!!g.emissiveMap,ye=!!g.metalnessMap,Ae=!!g.roughnessMap,Ne=g.anisotropy>0,z=g.clearcoat>0,be=g.diffuseRoughness>0,jt=g.dispersion>0,ee=g.retroreflectivity>0,ft=g.iridescence>0,he=g.sheen>0,Lt=g.transmission>0,Ot=Ne&&!!g.anisotropyMap,w=z&&!!g.clearcoatMap,x=z&&!!g.clearcoatNormalMap,G=z&&!!g.clearcoatRoughnessMap,st=be&&!!g.diffuseRoughnessMap,tt=ft&&!!g.iridescenceMap,dt=ft&&!!g.iridescenceThicknessMap,D=he&&!!g.sheenColorMap,F=he&&!!g.sheenRoughnessMap,k=!!g.specularMap,j=!!g.specularColorMap,pt=!!g.specularIntensityMap,C=Lt&&!!g.transmissionMap,X=Lt&&!!g.thicknessMap,et=!!g.gradientMap,ot=!!g.alphaMap,ut=g.alphaTest>0,gt=!!g.alphaHash,It=!!g.extensions,it=vn;g.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=Et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,At={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:rt,fragmentShader:Y,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:ne,batchingColor:ne&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Ct,envMap:wt,envMapMode:wt&&V.mapping,envMapPMREM:Et,envMapMaxLod:Et?Vt.length-1:null,envMapSize:Et?Vt[0].width:null,aoMap:Kt,lightMap:kt,bumpMap:pe,normalMap:zt,displacementMap:ce,emissiveMap:de,normalMapObjectSpace:zt&&g.normalMapType===dc,normalMapTangentSpace:zt&&g.normalMapType===pa,packedNormalMap:zt&&g.normalMapType===pa&&Lm(g.normalMap.format),metalnessMap:ye,roughnessMap:Ae,anisotropy:Ne,anisotropyMap:Ot,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:be,diffuseRoughnessMap:st,dispersion:jt,retroreflection:ee,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:he,sheenColorMap:D,sheenRoughnessMap:F,specularMap:k,specularColorMap:j,specularIntensityMap:pt,transmission:Lt,transmissionMap:C,thicknessMap:X,gradientMap:et,opaque:g.transparent===!1&&g.blending===Li&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:ut,alphaHash:gt,combine:g.combine,mapUv:Rt&&m(g.map.channel),aoMapUv:Kt&&m(g.aoMap.channel),lightMapUv:kt&&m(g.lightMap.channel),bumpMapUv:pe&&m(g.bumpMap.channel),normalMapUv:zt&&m(g.normalMap.channel),displacementMapUv:ce&&m(g.displacementMap.channel),emissiveMapUv:de&&m(g.emissiveMap.channel),metalnessMapUv:ye&&m(g.metalnessMap.channel),roughnessMapUv:Ae&&m(g.roughnessMap.channel),anisotropyMapUv:Ot&&m(g.anisotropyMap.channel),clearcoatMapUv:w&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:D&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:F&&m(g.sheenRoughnessMap.channel),specularMapUv:k&&m(g.specularMap.channel),specularColorMapUv:j&&m(g.specularColorMap.channel),specularIntensityMapUv:pt&&m(g.specularIntensityMap.channel),transmissionMapUv:C&&m(g.transmissionMap.channel),thicknessMapUv:X&&m(g.thicknessMap.channel),alphaMapUv:ot&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(zt||Ne),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Rt||ot),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&zt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ht,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&qt.getTransfer(g.map.colorSpace)===te,decodeVideoTextureEmissive:de&&g.emissiveMap.isVideoTexture===!0&&qt.getTransfer(g.emissiveMap.colorSpace)===te,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xn,flipSided:g.side===Be,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:It&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&g.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)b.push(P),b.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(d(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function d(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function T(g){let b=h[g.type],P;if(b){let R=Sn[b];P=Ac.clone(R.uniforms)}else P=g.uniforms;return P}function A(g,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new Pm(i,b,g,s),c.push(P),u.set(b,P)),P}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:T,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function Dm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,v,d,p){let T=i[t];return T===void 0?(T={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:d,group:p},i[t]=T):(T.id=h.id,T.object=h,T.geometry=m,T.material=_,T.materialVariant=a(h),T.groupOrder=v,T.renderOrder=h.renderOrder,T.z=d,T.group=p),t++,T}function l(h,m,_,v,d,p,T){T.reversedDepth===!0&&(d=-d);let A=o(h,m,_,v,d,p);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(h,m,_,v,d,p){let T=o(h,m,_,v,d,p);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function u(h,m){e.length>1&&e.sort(h||Um),n.length>1&&n.sort(m||Xc),s.length>1&&s.sort(m||Xc)}function f(){for(let h=t,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Fm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qc,i.set(n,[a])):s>=r.length?(a=new qc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Jt};break;case"SpotLight":e={position:new J,direction:new J,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function Bm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zm=0;function km(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vm(i){let t=new Om,e=Bm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new re,a=new re;function o(c){let u=0,f=0,h=0,m=0,_=0,v=0,d=0,p=0,T=0,A=0,S=0,E=0,M=0,g=0,b=0,P=0;c.sort(km);for(let I=0,N=c.length;I<N;I++){let L=c[I],O=L.color,U=L.intensity,K=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zn?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*U,f+=O.g*U,h+=O.b*U;else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[_]=q,n.sunShadowMap[_]=V;let ct=H.getViewportCount();for(let ht=0;ht<ct;ht++)n.sunShadowMatrix[v+ht]=H.getMatrix(ht),n.sunShadowCascade[v+ht]=H._cascadeData[ht];v+=ct,_++}n.sun[m]=Q,m++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=L.shadow.matrix,E++}n.directional[d]=Q,d++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(O).multiplyScalar(U),Q.distance=K,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[T]=Q;let H=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,H.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[T]=H.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[T]=q,n.spotShadowMap[T]=V,g++}T++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(O).multiplyScalar(U),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Q,A++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let H=L.shadow,q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=Q,p++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(U),Q.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[S]=Q,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==m||R.directionalLength!==d||R.pointLength!==p||R.spotLength!==T||R.rectAreaLength!==A||R.hemiLength!==S||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=d,n.spot.length=T,n.rectArea.length=A,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,R.sunLength=m,R.directionalLength=d,R.pointLength=p,R.spotLength=T,R.rectAreaLength=A,R.hemiLength=S,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=g,R.numSpotMaps=b,n.version=zm++)}function l(c,u){let f=0,h=0,m=0,_=0,v=0,d=0,p=u.matrixWorldInverse;for(let T=0,A=c.length;T<A;T++){let S=c[T];if(S.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(S.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:n}}function Yc(i){let t=new Vm(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yc(i),t.set(s,[o])):r>=a.length?(o=new Yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wm=`uniform sampler2D shadow_pass;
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
}`,Xm=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],qm=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Zc=new re,xs=new J,Ho=new J;function Ym(i,t,e){let n=new ii,s=new Zt,r=new Zt,a=new le,o=new gr,l=new _r,c={},u=e.maxTextureSize,f={[qn]:Be,[Be]:qn,[xn]:xn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Hm,fragmentShader:Wm}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new gn;_.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let p=this.type;this.render=function(M,g,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===Hl&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(si),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==this.type;L&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(U=>U.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,U=M.length;O<U;O++){let K=M[O],V=K.shadow;if(V===void 0){Ft("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ii){if(K.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ve(s.x,s.y,{format:Zn,type:an,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new Ln(s.x,s.y,$e),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=fn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ue,V.map.depthTexture.magFilter=ue}else K.isPointLight?(V.map=new ys(s.x),V.map.depthTexture=new es(s.x,rn)):(V.map=new Ve(s.x,s.y),V.map.depthTexture=new Ln(s.x,s.y,rn)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=fn,this.type===os?(V.map.depthTexture.compareFunction=H?Ro:Eo,V.map.depthTexture.minFilter=Oe,V.map.depthTexture.magFilter=Oe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ue,V.map.depthTexture.magFilter=ue);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,b);let ct=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let ht=0;ht<q;ht++){let rt=V.getCamera(ht);if(K.isPointLight){let Y=V.camera,nt=V.matrix,at=K.distance||Y.far;at!==Y.far&&(Y.far=at,Y.updateProjectionMatrix()),xs.setFromMatrixPosition(K.matrixWorld),Y.position.copy(xs),Ho.copy(Y.position),Ho.add(Xm[ht]),Y.up.copy(qm[ht]),Y.lookAt(Ho),Y.updateMatrixWorld(),nt.makeTranslation(-xs.x,-xs.y,-xs.z),Zc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Zc,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(ht);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=V.getFrustum(ht),S(g,b,rt,K,ct,this.type)}V.isPointLightShadow!==!0&&this.type===Ii&&T(V,b),V.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(P,R,I)};function T(M,g){let b=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ve(s.x,s.y,{format:Zn,type:an}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,b,h,v,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,b,m,v,null)}function A(M,g,b,P){let R=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)R=I;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=R.uuid,L=g.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let U=O[L];U===void 0&&(U=R.clone(),O[L]=U,g.addEventListener("dispose",E)),R=U}if(R.visible=g.visible,R.wireframe=g.wireframe,P===Ii?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=b}return R}function S(M,g,b,P,R,I){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ii)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let O=t.update(M),U=M.material;if(Array.isArray(U)){let K=O.groups;for(let V=0,Q=K.length;V<Q;V++){let H=K[V],q=U[H.materialIndex];if(q&&q.visible){let ct=A(M,q,P,I);M.onBeforeShadow(i,M,g,b,O,ct,H),i.renderBufferDirect(b,null,O,ct,M,H),M.onAfterShadow(i,M,g,b,O,ct,H)}}}else if(U.visible){let K=A(M,U,P,I);M.onBeforeShadow(i,M,g,b,O,K,null),i.renderBufferDirect(b,null,O,K,M,null),M.onAfterShadow(i,M,g,b,O,K,null)}}let L=M.children;for(let O=0,U=L.length;O<U;O++)S(L[O],g,b,P,R,I)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Zm(i,t){function e(){let C=!1,X=new le,et=null,ot=new le(0,0,0,0);return{setMask:function(ut){et!==ut&&!C&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){C=ut},setClear:function(ut,gt,It,it,Vt){Vt===!0&&(ut*=it,gt*=it,It*=it),X.set(ut,gt,It,it),ot.equals(X)===!1&&(i.clearColor(ut,gt,It,it),ot.copy(X))},reset:function(){C=!1,et=null,ot.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,et=null,ot=null,ut=null;return{setReversed:function(gt){if(X!==gt){let It=t.get("EXT_clip_control");gt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),X=gt;let it=ut;ut=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(gt){gt?lt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(gt){et!==gt&&!C&&(i.depthMask(gt),et=gt)},setFunc:function(gt){if(X&&(gt=bc[gt]),ot!==gt){switch(gt){case Ks:i.depthFunc(i.NEVER);break;case Qs:i.depthFunc(i.ALWAYS);break;case js:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case tr:i.depthFunc(i.EQUAL);break;case er:i.depthFunc(i.GEQUAL);break;case nr:i.depthFunc(i.GREATER);break;case ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=gt}},setLocked:function(gt){C=gt},setClear:function(gt){ut!==gt&&(ut=gt,X&&(gt=1-gt),i.clearDepth(gt))},reset:function(){C=!1,et=null,ot=null,ut=null,X=!1}}}function s(){let C=!1,X=null,et=null,ot=null,ut=null,gt=null,It=null,it=null,Vt=null;return{setTest:function(At){C||(At?lt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(At){X!==At&&!C&&(i.stencilMask(At),X=At)},setFunc:function(At,vt,Gt){(et!==At||ot!==vt||ut!==Gt)&&(i.stencilFunc(At,vt,Gt),et=At,ot=vt,ut=Gt)},setOp:function(At,vt,Gt){(gt!==At||It!==vt||it!==Gt)&&(i.stencilOp(At,vt,Gt),gt=At,It=vt,it=Gt)},setLocked:function(At){C=At},setClear:function(At){Vt!==At&&(i.clearStencil(At),Vt=At)},reset:function(){C=!1,X=null,et=null,ot=null,ut=null,gt=null,It=null,it=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},m=new WeakMap,_=[],v=null,d=!1,p=null,T=null,A=null,S=null,E=null,M=null,g=null,b=new Jt(0,0,0),P=0,R=!1,I=null,N=null,L=null,O=null,U=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Q>=2);let q=null,ct={},ht=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Y=new le().fromArray(ht),nt=new le().fromArray(rt);function at(C,X,et,ot){let ut=new Uint8Array(4),gt=i.createTexture();i.bindTexture(C,gt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<et;It++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(X+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return gt}let mt={};mt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ti),zt(!1),ce(io),lt(i.CULL_FACE),kt(si);function lt(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Nt(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ne(C,X){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===X&&h[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),h[i.DRAW_FRAMEBUFFER]=X,h[i.READ_FRAMEBUFFER]=X,!0):h[C]===X?!1:(i.bindFramebuffer(C,X),h[C]=X,!0)}function Rt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function Ct(C,X){let et=_,ot=!1;if(C){et=m.get(X),et===void 0&&(et=[],m.set(X,et));let ut=C.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,It=ut.length;gt<It;gt++)et[gt]=i.COLOR_ATTACHMENT0+gt;et.length=ut.length,ot=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ot=!0);ot&&i.drawBuffers(et)}function wt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let Et={[ri]:i.FUNC_ADD,[Xl]:i.FUNC_SUBTRACT,[ql]:i.FUNC_REVERSE_SUBTRACT};Et[Yl]=i.MIN,Et[Zl]=i.MAX;let Kt={[Jl]:i.ZERO,[$l]:i.ONE,[Kl]:i.SRC_COLOR,[oo]:i.SRC_ALPHA,[ic]:i.SRC_ALPHA_SATURATE,[ec]:i.DST_COLOR,[jl]:i.DST_ALPHA,[Ql]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[nc]:i.ONE_MINUS_DST_COLOR,[tc]:i.ONE_MINUS_DST_ALPHA,[sc]:i.CONSTANT_COLOR,[rc]:i.ONE_MINUS_CONSTANT_COLOR,[ac]:i.CONSTANT_ALPHA,[oc]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(C,X,et,ot,ut,gt,It,it,Vt,At){if(C===si){d===!0&&(Nt(i.BLEND),d=!1);return}if(d===!1&&(lt(i.BLEND),d=!0),C!==Wl){if(C!==p||At!==R){if((T!==ri||E!==ri)&&(i.blendEquation(i.FUNC_ADD),T=ri,E=ri),At)switch(C){case Li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ao:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",C);break}else switch(C){case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ro:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ao:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",C);break}A=null,S=null,M=null,g=null,b.set(0,0,0),P=0,p=C,R=At}return}ut=ut||X,gt=gt||et,It=It||ot,(X!==T||ut!==E)&&(i.blendEquationSeparate(Et[X],Et[ut]),T=X,E=ut),(et!==A||ot!==S||gt!==M||It!==g)&&(i.blendFuncSeparate(Kt[et],Kt[ot],Kt[gt],Kt[It]),A=et,S=ot,M=gt,g=It),(it.equals(b)===!1||Vt!==P)&&(i.blendColor(it.r,it.g,it.b,Vt),b.copy(it),P=Vt),p=C,R=!1}function pe(C,X){C.side===xn?Nt(i.CULL_FACE):lt(i.CULL_FACE);let et=C.side===Be;X&&(et=!et),zt(et),C.blending===Li&&C.transparent===!1?kt(si):kt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ot=C.stencilWrite;o.setTest(ot),ot&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ye(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(C){I!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),I=C)}function ce(C){C!==Vl?(lt(i.CULL_FACE),C!==N&&(C===io?i.cullFace(i.BACK):C===Gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),N=C}function de(C){C!==L&&(V&&i.lineWidth(C),L=C)}function ye(C,X,et){C?(lt(i.POLYGON_OFFSET_FILL),(O!==X||U!==et)&&(O=X,U=et,a.getReversed()&&(X=-X,et=-et),i.polygonOffset(X,et))):Nt(i.POLYGON_OFFSET_FILL)}function Ae(C){C?lt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Ne(C){C===void 0&&(C=i.TEXTURE0+K-1),q!==C&&(i.activeTexture(C),q=C)}function z(C,X,et){et===void 0&&(q===null?et=i.TEXTURE0+K-1:et=q);let ot=ct[et];ot===void 0&&(ot={type:void 0,texture:void 0},ct[et]=ot),(ot.type!==C||ot.texture!==X)&&(q!==et&&(i.activeTexture(et),q=et),i.bindTexture(C,X||mt[C]),ot.type=C,ot.texture=X)}function be(){let C=ct[q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function ft(){try{i.texSubImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function he(){try{i.texSubImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function G(){try{i.texImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function st(){try{i.texImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function tt(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function dt(C,X){f[C]!==X&&(i.pixelStorei(C,X),f[C]=X)}function D(C){Y.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function F(C){nt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),nt.copy(C))}function k(C,X){let et=c.get(X);et===void 0&&(et=new WeakMap,c.set(X,et));let ot=et.get(C);ot===void 0&&(ot=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,ot,ot),et.set(C,ot))}function j(C,X,et){let ut=c.get(X).get(C);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,ct={},h={},l={},m=new WeakMap,_=[],v=null,d=!1,p=null,T=null,A=null,S=null,E=null,M=null,g=null,b=new Jt(0,0,0),P=0,R=!1,I=null,N=null,L=null,O=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Nt,bindFramebuffer:ne,getBoundFramebuffer:Rt,drawBuffers:Ct,useProgram:wt,setBlending:kt,setMaterial:pe,setFlipSided:zt,setCullFace:ce,setLineWidth:de,setPolygonOffset:ye,setScissorTest:Ae,activeTexture:Ne,bindTexture:z,unbindTexture:be,compressedTexImage2D:jt,compressedTexImage3D:ee,texImage2D:G,texImage3D:st,pixelStorei:dt,getParameter:tt,updateUBOMapping:k,uniformBlockBinding:j,texStorage2D:w,texStorage3D:x,texSubImage2D:ft,texSubImage3D:he,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ot,scissor:D,viewport:F,reset:pt}}function Jm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,u=new WeakMap,f=new Set,h,m=new WeakMap,_=new Set,v=new FinalizationRegistry(w=>_.delete(w)),d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return d?new OffscreenCanvas(w,x):qi("canvas")}function T(w,x,G){let st=1,tt=Ot(w);if((tt.width>G||tt.height>G)&&(st=G/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let dt=Math.floor(st*tt.width),D=Math.floor(st*tt.height);h===void 0&&(h=p(dt,D));let F=x?p(dt,D):h;return F.width=dt,F.height=D,F.getContext("2d").drawImage(w,0,0,dt,D),Ft("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+D+")."),F}else return"data"in w&&Ft("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function A(w){return w.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,x,G,st,tt,dt=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let D;st&&(D=t.get("EXT_texture_norm16"),D||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=x;if(x===i.RED&&(G===i.FLOAT&&(F=i.R32F),G===i.HALF_FLOAT&&(F=i.R16F),G===i.UNSIGNED_BYTE&&(F=i.R8),G===i.UNSIGNED_SHORT&&D&&(F=D.R16_EXT),G===i.SHORT&&D&&(F=D.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(F=i.R8UI),G===i.UNSIGNED_SHORT&&(F=i.R16UI),G===i.UNSIGNED_INT&&(F=i.R32UI),G===i.BYTE&&(F=i.R8I),G===i.SHORT&&(F=i.R16I),G===i.INT&&(F=i.R32I)),x===i.RG&&(G===i.FLOAT&&(F=i.RG32F),G===i.HALF_FLOAT&&(F=i.RG16F),G===i.UNSIGNED_BYTE&&(F=i.RG8),G===i.UNSIGNED_SHORT&&D&&(F=D.RG16_EXT),G===i.SHORT&&D&&(F=D.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(F=i.RG8UI),G===i.UNSIGNED_SHORT&&(F=i.RG16UI),G===i.UNSIGNED_INT&&(F=i.RG32UI),G===i.BYTE&&(F=i.RG8I),G===i.SHORT&&(F=i.RG16I),G===i.INT&&(F=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(F=i.RGB8UI),G===i.UNSIGNED_SHORT&&(F=i.RGB16UI),G===i.UNSIGNED_INT&&(F=i.RGB32UI),G===i.BYTE&&(F=i.RGB8I),G===i.SHORT&&(F=i.RGB16I),G===i.INT&&(F=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),G===i.UNSIGNED_INT&&(F=i.RGBA32UI),G===i.BYTE&&(F=i.RGBA8I),G===i.SHORT&&(F=i.RGBA16I),G===i.INT&&(F=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&D&&(F=D.RGB16_EXT),G===i.SHORT&&D&&(F=D.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),x===i.RGBA){let k=dt?Wi:qt.getTransfer(tt);G===i.FLOAT&&(F=i.RGBA32F),G===i.HALF_FLOAT&&(F=i.RGBA16F),G===i.UNSIGNED_BYTE&&(F=k===te?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&D&&(F=D.RGBA16_EXT),G===i.SHORT&&D&&(F=D.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function g(w,x){let G;return w?x===null||x===rn||x===oi?G=i.DEPTH24_STENCIL8:x===$e?G=i.DEPTH32F_STENCIL8:x===Ni&&(G=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===oi?G=i.DEPTH_COMPONENT24:x===$e?G=i.DEPTH_COMPONENT32F:x===Ni&&(G=i.DEPTH_COMPONENT16),G}function b(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==ue&&w.minFilter!==Oe?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function P(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),v.register(w,x,x)}function R(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),v.unregister(x))}function I(w){L(w.target)}function N(w){O(w.target)}function L(w){w.removeEventListener("dispose",I),R(w),K(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function O(w){w.removeEventListener("dispose",N),R(w),Q(w)}function U(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):L(x))}_.clear(),f.clear()}function K(w){let x=n.get(w);if(x.__webglInit===void 0)return;let G=w.source,st=m.get(G);if(st){let tt=st[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&V(w),Object.keys(st).length===0&&m.delete(G)}n.remove(w)}function V(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let G=w.source,st=m.get(G);delete st[x.__cacheKey],a.memory.textures--}function Q(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&L(G),w.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let dt=0;dt<x.__webglFramebuffer[tt].length;dt++)i.deleteFramebuffer(x.__webglFramebuffer[tt][dt]);else i.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[tt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=w.textures;for(let tt=0,dt=st.length;tt<dt;tt++){let D=n.get(st[tt]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(w)}let H=0;function q(){H=0}function ct(){return H}function ht(w){H=w}function rt(){let w=H;return w>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,w}function Y(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function nt(w,x){let G=n.get(w);if(w.isVideoTexture&&he(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let st=w.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(G,w,x);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function at(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){kt(G,w,x);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function mt(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){kt(G,w,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function lt(w,x){let G=n.get(w);if(w.version>0&&G.__version!==w.version){pe(G,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let Nt={[sr]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},ne={[ue]:i.NEAREST,[Ir]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Rt={[pc]:i.NEVER,[Co]:i.ALWAYS,[mc]:i.LESS,[Eo]:i.LEQUAL,[gc]:i.EQUAL,[Ro]:i.GEQUAL,[_c]:i.GREATER,[xc]:i.NOTEQUAL};function Ct(w,x){let G=x.magFilter,st=x.minFilter;if(x.type===$e&&x.format!==fn&&x.format!==yn&&t.has("OES_texture_float_linear")===!1&&((G!==ue||st!==ue&&st!==Ir)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ue,st=st!==ue&&st!==Oe&&x.mipmaps.length>0?Ir:ue),i.texParameteri(w,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ne[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ne[st]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ue||x.minFilter!==vo&&x.minFilter!==ai||x.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function wt(w,x){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",I),P(x));let st=x.source,tt=m.get(st);tt===void 0&&(tt={},m.set(st,tt));let dt=Y(x);if(dt!==w.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[dt].usedTimes++;let D=tt[w.__cacheKey];D!==void 0&&(tt[w.__cacheKey].usedTimes--,D.usedTimes===0&&V(x)),w.__cacheKey=dt,w.__webglTexture=tt[dt].texture}return G}function Et(w,x,G){return Math.floor(Math.floor(w/G)/x)}function Kt(w,x,G,st){let dt=w.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,st,x.data);else{dt.sort((pt,C)=>pt.start-C.start);let D=0;for(let pt=1;pt<dt.length;pt++){let C=dt[D],X=dt[pt],et=C.start+C.count,ot=Et(X.start,x.width,4),ut=Et(C.start,x.width,4);X.start<=et+1&&ot===ut&&Et(X.start+X.count-1,x.width,4)===ot?C.count=Math.max(C.count,X.start+X.count-C.start):(++D,dt[D]=X)}dt.length=D+1;let F=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),j=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let pt=0,C=dt.length;pt<C;pt++){let X=dt[pt],et=Math.floor(X.start/4),ot=Math.ceil(X.count/4),ut=et%x.width,gt=Math.floor(et/x.width),It=ot,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,ut,gt,It,it,G,st,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,F),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function kt(w,x,G){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let tt=wt(w,x),dt=x.source;e.bindTexture(st,w.__webglTexture,i.TEXTURE0+G);let D=n.get(dt);if(dt.version!==D.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let it=qt.getPrimaries(qt.workingColorSpace),Vt=x.colorSpace===Dn?null:qt.getPrimaries(x.colorSpace),At=x.colorSpace===Dn||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let k=T(x.image,!1,s.maxTextureSize);k=Lt(x,k);let j=r.convert(x.format,x.colorSpace),pt=r.convert(x.type),C=M(x.internalFormat,j,pt,x.normalized,x.colorSpace,x.isVideoTexture);Ct(st,x);let X,et=x.mipmaps,ot=x.isVideoTexture!==!0,ut=D.__version===void 0||tt===!0,gt=dt.dataReady,It=b(x,k);if(x.isDepthTexture)C=g(x.format===yn,x.type),ut&&(ot?e.texStorage2D(i.TEXTURE_2D,1,C,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,j,pt,null));else if(x.isDataTexture)if(et.length>0){ot&&ut&&e.texStorage2D(i.TEXTURE_2D,It,C,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)X=et[it],ot?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,j,pt,X.data):e.texImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,j,pt,X.data);x.generateMipmaps=!1}else ot?(ut&&e.texStorage2D(i.TEXTURE_2D,It,C,k.width,k.height),gt&&Kt(x,k,j,pt)):e.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,j,pt,k.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ot&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,C,et[0].width,et[0].height,k.depth);for(let it=0,Vt=et.length;it<Vt;it++)if(X=et[it],x.format!==on)if(j!==null)if(ot){if(gt)if(x.layerUpdates.size>0){let At=Fo(X.width,X.height,x.format,x.type);for(let vt of x.layerUpdates){let Gt=X.data.subarray(vt*At/X.data.BYTES_PER_ELEMENT,(vt+1)*At/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,X.width,X.height,1,j,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,k.depth,j,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,X.width,X.height,k.depth,0,X.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,k.depth,j,pt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,X.width,X.height,k.depth,0,j,pt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ot&&ut&&e.texStorage2D(i.TEXTURE_2D,It,C,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)X=et[it],x.format!==on?j!==null?ot?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,j,X.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,X.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,X.width,X.height,j,pt,X.data):e.texImage2D(i.TEXTURE_2D,it,C,X.width,X.height,0,j,pt,X.data)}else if(x.isDataArrayTexture)if(ot){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,C,k.width,k.height,k.depth),gt)if(x.layerUpdates.size>0){let it=Fo(k.width,k.height,x.format,x.type);for(let Vt of x.layerUpdates){let At=k.data.subarray(Vt*it/k.data.BYTES_PER_ELEMENT,(Vt+1)*it/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,k.width,k.height,1,j,pt,At)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,j,pt,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,k.width,k.height,k.depth,0,j,pt,k.data);else if(x.isData3DTexture)ot?(ut&&e.texStorage3D(i.TEXTURE_3D,It,C,k.width,k.height,k.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,j,pt,k.data)):e.texImage3D(i.TEXTURE_3D,0,C,k.width,k.height,k.depth,0,j,pt,k.data);else if(x.isFramebufferTexture){if(ut)if(ot)e.texStorage2D(i.TEXTURE_2D,It,C,k.width,k.height);else{let it=k.width,Vt=k.height;for(let At=0;At<It;At++)e.texImage2D(i.TEXTURE_2D,At,C,it,Vt,0,j,pt,null),it>>=1,Vt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==it){it.appendChild(k),f.add(x),it.onpaint=Gt=>{let me=Gt.changedElements;for(let Ke of f)me.includes(Ke.image)&&(Ke.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(k)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let At=Math.ceil(Vt.width),vt=Math.ceil(Vt.height);if(At===0||vt===0)return;(ut||w.__width!==At||w.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=At,w.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,k,{width:At,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(ot&&ut){let it=Ot(et[0]);e.texStorage2D(i.TEXTURE_2D,It,C,it.width,it.height)}for(let it=0,Vt=et.length;it<Vt;it++)X=et[it],ot?gt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,j,pt,X):e.texImage2D(i.TEXTURE_2D,it,C,j,pt,X);x.generateMipmaps=!1}else if(ot){if(ut){let it=Ot(k);e.texStorage2D(i.TEXTURE_2D,It,C,it.width,it.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j,pt,k)}else e.texImage2D(i.TEXTURE_2D,0,C,j,pt,k);A(x)&&x.mipmapsAutoUpdate===!0&&S(st),D.__version=dt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function pe(w,x,G){if(x.image.length!==6)return;let st=wt(w,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let dt=n.get(tt);if(tt.version!==dt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let D=qt.getPrimaries(qt.workingColorSpace),F=x.colorSpace===Dn?null:qt.getPrimaries(x.colorSpace),k=x.colorSpace===Dn||D===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let j=x.isCompressedTexture||x.image[0].isCompressedTexture,pt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!j&&!pt?C[vt]=T(x.image[vt],!0,s.maxCubemapSize):C[vt]=pt?x.image[vt].image:x.image[vt],C[vt]=Lt(x,C[vt]);let X=C[0],et=r.convert(x.format,x.colorSpace),ot=r.convert(x.type),ut=M(x.internalFormat,et,ot,x.normalized,x.colorSpace),gt=x.isVideoTexture!==!0,It=dt.__version===void 0||st===!0,it=tt.dataReady,Vt=b(x,X);Ct(i.TEXTURE_CUBE_MAP,x);let At;if(x.isDepthTexture){if(ut=g(x.format===yn,x.type),It)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,X.width,X.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,X.width,X.height,0,et,ot,null)}else if(j){gt&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ut,X.width,X.height);for(let vt=0;vt<6;vt++){At=C[vt].mipmaps;for(let Gt=0;Gt<At.length;Gt++){let me=At[Gt];x.format!==on?et!==null?gt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,me.width,me.height,et,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,ut,me.width,me.height,0,me.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,0,0,me.width,me.height,et,ot,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt,ut,me.width,me.height,0,et,ot,me.data)}}}else{if(At=x.mipmaps,gt&&It){At.length>0&&Vt++;let vt=Ot(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(pt){gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,et,ot,C[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,C[vt].width,C[vt].height,0,et,ot,C[vt].data);for(let Gt=0;Gt<At.length;Gt++){let Ke=At[Gt].image[vt].image;gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,Ke.width,Ke.height,et,ot,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,ut,Ke.width,Ke.height,0,et,ot,Ke.data)}}else{gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,ot,C[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,et,ot,C[vt]);for(let Gt=0;Gt<At.length;Gt++){let me=At[Gt];gt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,0,0,et,ot,me.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Gt+1,ut,et,ot,me.image[vt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),dt.__version=tt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function zt(w,x,G,st,tt,dt){let D=r.convert(G.format,G.colorSpace),F=r.convert(G.type),k=M(G.internalFormat,D,F,G.normalized,G.colorSpace),j=n.get(x),pt=n.get(G);if(pt.__renderTarget=x,!j.__hasExternalTextures){let C=Math.max(1,x.width>>dt),X=Math.max(1,x.height>>dt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,k,C,X,x.depth,0,D,F,null):e.texImage2D(tt,dt,k,C,X,0,D,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,pt.__webglTexture,0,ee(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,pt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(w,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let st=x.depthTexture,tt=st&&st.isDepthTexture?st.type:null,dt=g(x.stencilBuffer,tt),D=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),dt,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),dt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,dt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,w)}else{let st=x.textures;for(let tt=0;tt<st.length;tt++){let dt=st[tt],D=r.convert(dt.format,dt.colorSpace),F=r.convert(dt.type),k=M(dt.internalFormat,D,F,dt.normalized,dt.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),k,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),k,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,k,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(w,x,G){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(x.depthTexture);tt.__renderTarget=x;let dt=st?x.depthTexture.image[0]:x.depthTexture.image;(!tt.__webglTexture||dt.width!==x.width||dt.height!==x.height)&&(dt.width=x.width,dt.height=x.height,x.depthTexture.needsUpdate=!0),st?lt(x.depthTexture,0):nt(x.depthTexture,0);let D=tt.__webglTexture,F=ee(x),k=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,j=x.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,k,D,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,j,k,D,0);else if(x.depthTexture.format===yn)ft(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,k,D,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,j,k,D,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(w){let x=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=st}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)de(x.__webglFramebuffer[st],w,st);else w.texture.mipmaps.length>0?de(x.__webglFramebuffer[0],w,0):de(x.__webglFramebuffer,w,0);else if(G){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),ce(x.__webglDepthbuffer[st],w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ce(x.__webglDepthbuffer,w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(w,x,G){let st=n.get(w);x!==void 0&&zt(st.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ye(w)}function Ne(w){let x=w.texture,G=n.get(w),st=n.get(x);w.addEventListener("dispose",N),P(w);let tt=w.textures,dt=w.isWebGLCubeRenderTarget===!0,D=tt.length>1;if(D||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),dt){G.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps.length>0){G.__webglFramebuffer[F]=[];for(let k=0;k<x.mipmaps.length;k++)G.__webglFramebuffer[F][k]=i.createFramebuffer()}else G.__webglFramebuffer[F]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)G.__webglFramebuffer[F]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(D)for(let F=0,k=tt.length;F<k;F++){let j=n.get(tt[F]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ft(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let F=0;F<tt.length;F++){let k=tt[F];G.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[F]);let j=r.convert(k.format,k.colorSpace),pt=r.convert(k.type),C=M(k.internalFormat,j,pt,k.normalized,k.colorSpace,w.isXRRenderTarget===!0),X=ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,G.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps.length>0)for(let k=0;k<x.mipmaps.length;k++)zt(G.__webglFramebuffer[F][k],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,k);else zt(G.__webglFramebuffer[F],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(D){for(let F=0,k=tt.length;F<k;F++){let j=tt[F],pt=n.get(j),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,pt.__webglTexture),Ct(C,j),zt(G.__webglFramebuffer,w,j,i.COLOR_ATTACHMENT0+F,C,0),A(j)&&S(C)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(F=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,st.__webglTexture),Ct(F,x),x.mipmaps.length>0)for(let k=0;k<x.mipmaps.length;k++)zt(G.__webglFramebuffer[k],w,x,i.COLOR_ATTACHMENT0,F,k);else zt(G.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,F,0);A(x)?S(F):x.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&ye(w)}function z(w){let x=w.textures;for(let G=0,st=x.length;G<st;G++){let tt=x[G];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let dt=E(w),D=n.get(tt).__webglTexture;e.bindTexture(dt,D),S(dt),e.unbindTexture()}}}let be=[];function jt(w){if(w.samples>0){if(ft(w)===!1){let x=w.textures,G=w.width,st=w.height,tt=i.COLOR_BUFFER_BIT,dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=n.get(w),F=x.length>1;if(F)for(let j=0;j<x.length;j++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let j=0;j<x.length;j++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,D.__webglColorRenderbuffer[j]);let pt=n.get(x[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,tt,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+j),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&be.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let j=0;j<x.length;j++){e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,D.__webglColorRenderbuffer[j]);let pt=n.get(x[j]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ee(w){return Math.min(s.maxSamples,w.samples)}function ft(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function he(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Lt(w,x){let G=w.colorSpace,st=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Hi&&G!==Dn&&(qt.getTransfer(G)===te?(st!==on||tt!==He)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",G)),x}function Ot(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=q,this.getTextureUnits=ct,this.setTextureUnits=ht,this.setTexture2D=nt,this.setTexture2DArray=at,this.setTexture3D=mt,this.setTextureCube=lt,this.rebindTextures=Ae,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=ft,this.dispose=U}function $m(i,t){function e(n,s=Dn){let r,a=qt.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Nr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===So)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yo)return i.BYTE;if(n===Mo)return i.SHORT;if(n===Ni)return i.UNSIGNED_SHORT;if(n===Lr)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===Ao)return i.RGB;if(n===on)return i.RGBA;if(n===fn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Ur)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===Fr)return i.RG_INTEGER;if(n===Or)return i.RGBA_INTEGER;if(n===hs||n===us||n===ds||n===fs)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ds)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Br||n===zr||n===kr||n===Vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gr||n===Hr||n===Wr||n===Xr||n===qr||n===ps||n===Yr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gr||n===Hr)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ps)return r.COMPRESSED_RG11_EAC;if(n===Yr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zr||n===Jr||n===$r||n===Kr||n===Qr||n===jr||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$r)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===da||n===ms||n===fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ms)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`,Ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ns(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:Km,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qo=class extends pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,_=null,v=typeof XRWebGLBinding!="undefined",d=new Ko,p={},T=e.getContextAttributes(),A=null,S=null,E=[],M=[],g=new Zt,b=null,P=null,R=new Ue;R.viewport=new le;let I=new Ue;I.viewport=new le;let N=[R,I],L=new Cr,O=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=E[Y];return nt===void 0&&(nt=new Ei,E[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=E[Y];return nt===void 0&&(nt=new Ei,E[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=E[Y];return nt===void 0&&(nt=new Ei,E[Y]=nt),nt.getHandSpace()};function K(Y){let nt=M.indexOf(Y.inputSource);if(nt===-1)return;let at=E[nt];at!==void 0&&(at.update(Y.inputSource,Y.frame,c||a),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<E.length;Y++){let nt=M[Y];nt!==null&&(M[Y]=null,E[Y].disconnect(nt))}O=null,U=null,d.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(A),m=null,h=null,f=null,s=null,S=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,mt=null,lt=null;T.depth&&(lt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=T.stencil?yn:fn,mt=T.stencil?oi:rn);let Nt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Ve(h.textureWidth,h.textureHeight,{format:on,type:He,depthTexture:new Ln(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let at={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Ve(m.framebufferWidth,m.framebufferHeight,{format:on,type:He,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Q(Y){for(let nt=0;nt<Y.removed.length;nt++){let at=Y.removed[nt],mt=M.indexOf(at);mt>=0&&(M[mt]=null,E[mt].disconnect(at))}for(let nt=0;nt<Y.added.length;nt++){let at=Y.added[nt],mt=M.indexOf(at);if(mt===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=M.length){M.push(at),mt=Nt;break}else if(M[Nt]===null){M[Nt]=at,mt=Nt;break}if(mt===-1)break}let lt=E[mt];lt&&lt.connect(at)}}function H(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,at=Y.far;d.texture!==null&&(d.depthNear>0&&(nt=d.depthNear),d.depthFar>0&&(at=d.depthFar)),L.near=I.near=R.near=nt,L.far=I.far=R.far=at,(O!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,U=L.far),L.layers.mask=Y.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let mt=Y.parent,lt=L.cameras;H(L,mt);for(let Nt=0;Nt<lt.length;Nt++)H(lt[Nt],mt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,L,mt)};function q(Y,nt,at){at===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let ct=null;function ht(Y,nt){if(u=nt.getViewerPose(c||a),_=nt,u!==null){let at=u.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let mt=!1;at.length!==L.cameras.length&&(L.cameras.length=0,mt=!0);for(let Rt=0;Rt<at.length;Rt++){let Ct=at[Rt],wt=null;if(m!==null)wt=m.getViewport(Ct);else{let Kt=f.getViewSubImage(h,Ct);wt=Kt.viewport,Rt===0&&(t.setRenderTargetTextures(S,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(S))}let Et=N[Rt];Et===void 0&&(Et=new Ue,Et.layers.enable(Rt),Et.viewport=new le,N[Rt]=Et),Et.matrix.fromArray(Ct.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Ct.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(wt.x,wt.y,wt.width,wt.height),Rt===0&&(L.matrix.copy(Et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),mt===!0&&L.cameras.push(Et)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Rt=f.getDepthInformation(at[0]);Rt&&Rt.isValid&&Rt.texture&&d.init(Rt,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Rt=0;Rt<at.length;Rt++){let Ct=at[Rt].camera;if(Ct){let wt=p[Ct];wt||(wt=new ns,p[Ct]=wt);let Et=f.getCameraImage(Ct);wt.sourceTexture=Et}}}}for(let at=0;at<E.length;at++){let mt=M[at],lt=E[at];mt!==null&&lt!==void 0&&lt.update(mt,nt,c||a)}ct&&ct(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}let rt=new Jc;rt.setAnimationLoop(ht),this.setAnimationLoop=function(Y){ct=Y},this.dispose=function(){}}},jm=new re,rh=new Bt;rh.set(-1,0,0,0,1,0,0,0,1);function t0(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,No(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,T,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,S)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,T,A):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Be&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Be&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let T=t.get(p),A=T.envMap,S=T.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(jm.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(rh),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,T,A){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*T,d.scale.value=A*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,T){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=T.texture,d.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let T=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(T.matrixWorld),d.nearDistance.value=T.shadow.camera.near,d.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e0(i,t,e,n){let s={},r={};function a(T,A){let S=A.program;n.uniformBlockBinding(T,S,s[T.id])}function o(T,A){let S=s[T.id];S===void 0&&(_(T),S=l(T),s[T.id]=S,T.addEventListener("dispose",d));let E=A.program;n.updateUBOMapping(T,E);let M=t.render.frame;r[T.id]!==M&&(c(T),r[T.id]=M)}function l(T){let A=i.createBuffer(),S=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(T){let A=s[T.id],S=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,g=S.length;M<g;M++){let b=S[M];if(Array.isArray(b))for(let P=0,R=b.length;P<R;P++)u(b[P],M,P,E);else u(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,A,S,E){if(h(T,A,S,E)===!0){let M=T.__offset,g=T.value;if(Array.isArray(g)){let b=0;for(let P=0;P<g.length;P++){let R=g[P],I=v(R,!0);f(R,T.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,T.__data)}}function f(T,A,S){typeof T=="number"||typeof T=="boolean"?A[S]=T:T.isMatrix3?(A[S]=T.elements[0],A[S+1]=T.elements[1],A[S+2]=T.elements[2],A[S+3]=0,A[S+4]=T.elements[3],A[S+5]=T.elements[4],A[S+6]=T.elements[5],A[S+7]=0,A[S+8]=T.elements[6],A[S+9]=T.elements[7],A[S+10]=T.elements[8],A[S+11]=0):ArrayBuffer.isView(T)?A.set(T.subarray(0,A.length-S),S):T.toArray(A,S)}function h(T,A,S,E){let M=T.value,g=A+"_"+S;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let b=E[g],P=!1;for(let R=0;R<M.length;R++)m(M[R],b,R)===!0&&(P=!0);return P}return m(M,E,g)}function m(T,A,S){if(A[S]===void 0)return typeof T=="number"||typeof T=="boolean"?A[S]=T:ArrayBuffer.isView(T)?A[S]=T.slice():A[S]=T.clone(),!0;{let E=A[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return A[S]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(E.equals(T)===!1)return E.copy(T),!0}}return!1}function _(T){let A=T.uniforms,S=0,E=16;for(let g=0,b=A.length;g<b;g++){let P=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,I=P.length;R<I;R++){let N=P[R],L=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(A[g])||Array.isArray(N.value),U=S;for(let V=0,Q=L.length;V<Q;V++){let H=L[V],q=v(H,O),ct=S%E,ht=ct%q.boundary,rt=ct+ht;S+=ht,rt!==0&&E-rt<q.storage&&(S+=E-rt),V===0&&(U=S),S+=q.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((S-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let M=S%E;return M>0&&(S+=E-M),T.__size=S,T.__cache={},this}function v(T,A){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=16,S.storage=48):T.isMatrix4?(S.boundary=16,S.storage=64):T.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(S.boundary=16,S.storage=T.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",T),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(T){let A=T.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:p}}var n0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function i0(){return Mn===null&&(Mn=new fr(n0,16,16,Zn,an),Mn.name="DFG_LUT",Mn.minFilter=Oe,Mn.magFilter=Oe,Mn.wrapS=un,Mn.wrapT=un,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Ma=class{constructor(t={}){let{canvas:e=yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=He}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=m,d=new Set([Or,Fr,Ur]),p=new Set([He,rn,Ni,oi,Nr,Dr]),T=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,L=null,O=null,U=null;this._outputColorSpace=Pe;let K=0,V=0,Q=null,H=-1,q=null,ct=new le,ht=new le,rt=null,Y=new Jt(0),nt=0,at=e.width,mt=e.height,lt=1,Nt=null,ne=null,Rt=new le(0,0,at,mt),Ct=new le(0,0,at,mt),wt=!1,Et=new ii,Kt=new pr,kt=!1,pe=!1,zt=new re,ce=new J,de=new le,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ne(){return Q===null?lt:1}let z=n;function be(y,B){return e.getContext(y,B)}let jt,ee,ft,he,Lt,Ot,w,x,G,st,tt,dt,D,F,k,j,pt,C,X,et,ot,ut,gt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let B="webgl2";if(z=be(B,y),z===null)throw be(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(y){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Dt("WebGLRenderer: "+y.message),y}function It(){jt=new pp(z),jt.init(),ot=new $m(z,jt),ee=new ip(z,jt,t,ot),ft=new Zm(z,jt),ee.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),L=z.createFramebuffer(),O=z.createFramebuffer(),U=z.createFramebuffer(),he=new _p(z),Lt=new Dm,Ot=new Jm(z,jt,ft,Lt,ee,ot,he),w=new fp(R),x=new mu(z),ut=new ep(z,x),G=new mp(z,x,he,ut),st=new vp(z,G,x,ut,he),C=new xp(z,ee,Ot),k=new sp(Lt),tt=new Nm(R,w,jt,ee,ut,k),dt=new t0(R,Lt),D=new Fm,F=new Gm(jt),pt=new tp(R,w,ft,st,_,l),j=new Ym(R,st,ee),gt=new e0(z,he,ee,ft),X=new np(z,jt,he),et=new gp(z,jt,he),he.programs=tt.programs,R.capabilities=ee,R.extensions=jt,R.properties=Lt,R.renderLists=D,R.shadowMap=j,R.state=ft,R.info=he}v!==He&&(P=new Mp(v,e.width,e.height,o,s,r));let it=new Qo(R,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let y=jt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=jt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(y){y===void 0||y===lt||(lt=y,this.setSize(at,mt,!1))},this.getSize=function(y){return y.set(at,mt)},this.setSize=function(y,B,$=!0){if(it.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}at=y,mt=B,e.width=Math.floor(y*lt),e.height=Math.floor(B*lt),$===!0&&(e.style.width=y+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,B)},this.getDrawingBufferSize=function(y){return y.set(at*lt,mt*lt).floor()},this.setDrawingBufferSize=function(y,B,$){at=y,mt=B,lt=$,e.width=Math.floor(y*$),e.height=Math.floor(B*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,B)},this.setEffects=function(y){if(v===He){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let B=0;B<y.length;B++)if(y[B].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ct)},this.getViewport=function(y){return y.copy(Rt)},this.setViewport=function(y,B,$,W){y.isVector4?Rt.set(y.x,y.y,y.z,y.w):Rt.set(y,B,$,W),ft.viewport(ct.copy(Rt).multiplyScalar(Ne()).round())},this.getScissor=function(y){return y.copy(Ct)},this.setScissor=function(y,B,$,W){y.isVector4?Ct.set(y.x,y.y,y.z,y.w):Ct.set(y,B,$,W),ft.scissor(ht.copy(Ct).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(y){ft.setScissorTest(wt=y)},this.setOpaqueSort=function(y){Nt=y},this.setTransparentSort=function(y){ne=y},this.getClearColor=function(y){return y.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(y=!0,B=!0,$=!0){let W=0;if(y){let Z=!1;if(Q!==null){let _t=Q.texture.format;Z=d.has(_t)}if(Z){let _t=Q.texture.type,St=p.has(_t),xt=pt.getClearColor(),Mt=pt.getClearAlpha(),Pt=xt.r,Ut=xt.g,Xt=xt.b;St?(T[0]=Pt,T[1]=Ut,T[2]=Xt,T[3]=Mt,z.clearBufferuiv(z.COLOR,0,T)):(A[0]=Pt,A[1]=Ut,A[2]=Xt,A[3]=Mt,z.clearBufferiv(z.COLOR,0,A))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),P!==null&&P.dispose(),pt.dispose(),D.dispose(),F.dispose(),Ot.dispose(),Lt.dispose(),w.dispose(),st.dispose(),G.dispose(),ut.dispose(),gt.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",ol),it.removeEventListener("sessionend",ll),Jn.stop()};function Vt(y){y.preventDefault(),Io("WebGLRenderer: Context Lost."),I=!0}function At(){Io("WebGLRenderer: Context Restored."),I=!1;let y=he.autoReset,B=j.enabled,$=j.autoUpdate,W=j.needsUpdate,Z=j.type;It(),he.autoReset=y,j.enabled=B,j.autoUpdate=$,j.needsUpdate=W,j.type=Z}function vt(y){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Gt(y){let B=y.target;B.removeEventListener("dispose",Gt),me(B)}function me(y){Ke(y),Lt.remove(y)}function Ke(y){let B=Lt.get(y).programs;B!==void 0&&(B.forEach(function($){tt.releaseProgram($)}),(y.isShaderMaterial||y.isNodeMaterial)&&tt.releaseShaderCache(y))}this.renderBufferDirect=function(y,B,$,W,Z,_t){B===null&&(B=ye);let St=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,xt=wh(y,B,$,W,Z);ft.setMaterial(W,St);let Mt=$.index,Pt=1;if(W.wireframe===!0){if(Mt=G.getWireframeAttribute($),Mt===void 0)return;Pt=2}let Ut=$.drawRange,Xt=$.attributes.position,Tt=Ut.start*Pt,Wt=(Ut.start+Ut.count)*Pt;_t!==null&&(Tt=Math.max(Tt,_t.start*Pt),Wt=Math.min(Wt,(_t.start+_t.count)*Pt)),Mt!==null?(Tt=Math.max(Tt,0),Wt=Math.min(Wt,Mt.count)):Xt!=null&&(Tt=Math.max(Tt,0),Wt=Math.min(Wt,Xt.count));let fe=Wt-Tt;if(fe<0||fe===1/0)return;ut.setup(Z,W,xt,$,Mt);let se,ie=X;if(Mt!==null&&(se=x.get(Mt),ie=et,ie.setIndex(se)),Z.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*Ne()),ie.setMode(z.LINES)):ie.setMode(z.TRIANGLES);else if(Z.isLine){let we=W.linewidth;we===void 0&&(we=1),ft.setLineWidth(we*Ne()),Z.isLineSegments?ie.setMode(z.LINES):Z.isLineLoop?ie.setMode(z.LINE_LOOP):ie.setMode(z.LINE_STRIP)}else Z.isPoints?ie.setMode(z.POINTS):Z.isSprite&&ie.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ie.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let we=Z._multiDrawStarts,bt=Z._multiDrawCounts,De=Z._multiDrawCount,Qt=Mt?x.get(Mt).bytesPerElement:1,$n=Lt.get(W).currentProgram.getUniforms();for(let Ee=0;Ee<De;Ee++)$n.setValue(z,"_gl_DrawID",Ee),ie.render(we[Ee]/Qt,bt[Ee])}else if(Z.isInstancedMesh)ie.renderInstances(Tt,fe,Z.count);else if($.isInstancedBufferGeometry){let we=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,bt=Math.min($.instanceCount,we);ie.renderInstances(Tt,fe,bt)}else ie.render(Tt,fe)};function al(y,B,$,W){N!==null&&y.isNodeMaterial&&N.setObject(W,y),kt===!0&&k.setState(y,$,!1),y.transparent===!0&&y.side===xn&&y.forceSinglePass===!1?(y.side=Be,y.needsUpdate=!0,Oi(y,B,W),y.side=qn,y.needsUpdate=!0,Oi(y,B,W),y.side=xn):Oi(y,B,W)}this.compile=function(y,B,$=null){$===null&&($=y),N!==null&&N.renderStart(y,B,$),M=F.get($),M.init(B),b.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),y!==$&&y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),pe=this.localClippingEnabled,kt=k.init(this.clippingPlanes,pe),kt===!0&&k.setGlobalState(this.clippingPlanes,B),N!==null&&j.render(M.state.shadowsArray,$,B);let W=new Set;return y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _t=Z.material;if(_t)if(Array.isArray(_t))for(let St=0;St<_t.length;St++){let xt=_t[St];al(xt,$,B,Z),W.add(xt)}else al(_t,$,B,Z),W.add(_t)}),M=b.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(y,B,$=null){let W=this.compile(y,B,$);return new Promise(Z=>{function _t(){if(W.forEach(function(St){let Mt=Lt.get(St).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(St)}),W.size===0){Z(y);return}setTimeout(_t,10)}jt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let wa=null;function Th(y){wa&&wa(y)}function ol(){Jn.stop()}function ll(){Jn.start()}let Jn=new Jc;Jn.setAnimationLoop(Th),typeof self!="undefined"&&Jn.setContext(self),this.setAnimationLoop=function(y){wa=y,it.setAnimationLoop(y),y===null?Jn.stop():Jn.start()},it.addEventListener("sessionstart",ol),it.addEventListener("sessionend",ll),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(y,B);let $=it.enabled===!0&&it.isPresenting===!0,W=P!==null&&(Q===null||$)&&P.begin(R,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,B,Q),M=F.get(y,b.length),M.init(B),M.state.textureUnits=Ot.getTextureUnits(),b.push(M),zt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Kt.setFromArrayCamera(B):Et.setFromProjectionMatrix(zt,qe,B.reversedDepth),pe=this.localClippingEnabled,kt=k.init(this.clippingPlanes,pe),E=D.get(y,g.length),E.init(),g.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&Ea(St,B,-1/0,R.sortObjects)}Ea(y,B,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Nt,ne),Ae=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ae&&pt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),kt===!0&&k.beginShadows();let Z=M.state.shadowsArray;if(j.render(Z,y,B),kt===!0&&k.endShadows(),(W&&P.hasRenderPass())===!1){let St=E.opaque,xt=E.transmissive;if(M.setupLights(),B.isArrayCamera){let Mt=B.cameras;if(xt.length>0)for(let Pt=0,Ut=Mt.length;Pt<Ut;Pt++){let Xt=Mt[Pt];hl(St,xt,y,Xt)}Ae&&pt.render(y);for(let Pt=0,Ut=Mt.length;Pt<Ut;Pt++){let Xt=Mt[Pt];cl(E,y,Xt,Xt.viewport)}}else xt.length>0&&hl(St,xt,y,B),Ae&&pt.render(y),cl(E,y,B)}Q!==null&&V===0&&(Ot.updateMultisampleRenderTarget(Q),Ot.updateRenderTargetMipmap(Q)),W&&P.end(R),y.isScene===!0&&y.onAfterRender(R,y,B),ut.resetDefaultState(),H=-1,q=null,b.pop(),b.length>0?(M=b[b.length-1],Ot.setTextureUnits(M.state.textureUnits),kt===!0&&k.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,N!==null&&N.renderEnd()};function Ea(y,B,$,W){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let St=B.isArrayCamera?Kt:Et;if(!y.frustumCulled||y.intersectsFrustum(St)){W&&de.setFromMatrixPosition(y.matrixWorld).applyMatrix4(zt);let xt=st.update(y),Mt=y.material;Mt.visible&&E.push(y,xt,Mt,$,de.z,null,B)}}else if(y.isMesh||y.isLine||y.isPoints){let St=B.isArrayCamera?Kt:Et;if(!y.frustumCulled||y.intersectsFrustum(St)){let xt=st.update(y),Mt=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),de.copy(y.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),de.copy(xt.boundingSphere.center)),de.applyMatrix4(y.matrixWorld).applyMatrix4(zt)),Array.isArray(Mt)){let Pt=xt.groups;for(let Ut=0,Xt=Pt.length;Ut<Xt;Ut++){let Tt=Pt[Ut],Wt=Mt[Tt.materialIndex];Wt&&Wt.visible&&E.push(y,xt,Wt,$,de.z,Tt,B)}}else Mt.visible&&E.push(y,xt,Mt,$,de.z,null,B)}}}let _t=y.children;for(let St=0,xt=_t.length;St<xt;St++)Ea(_t[St],B,$,W)}function cl(y,B,$,W){let{opaque:Z,transmissive:_t,transparent:St}=y;M.setupLightsView($),kt===!0&&k.setGlobalState(R.clippingPlanes,$),W&&ft.viewport(ct.copy(W)),Z.length>0&&Ss(Z,B,$),_t.length>0&&Ss(_t,B,$),St.length>0&&Ss(St,B,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function hl(y,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let Tt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Ve(1,1,{generateMipmaps:!0,type:Tt?an:He,minFilter:ai,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let _t=M.state.transmissionRenderTarget[W.id],St=W.viewport||ct;_t.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let xt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(Y),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),Ae&&pt.render($);let Ut=R.toneMapping;R.toneMapping=vn;let Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),kt===!0&&k.setGlobalState(R.clippingPlanes,W),Ss(y,$,W),Ot.updateMultisampleRenderTarget(_t),Ot.updateRenderTargetMipmap(_t),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Wt=0,fe=B.length;Wt<fe;Wt++){let se=B[Wt],{object:ie,geometry:we,material:bt,group:De}=se;if(bt.side===xn&&ie.layers.test(W.layers)){let Qt=bt.side;bt.side=Be,bt.needsUpdate=!0,ul(ie,$,W,we,bt,De),bt.side=Qt,bt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ot.updateMultisampleRenderTarget(_t),Ot.updateRenderTargetMipmap(_t))}R.setRenderTarget(xt,Mt,Pt),R.setClearColor(Y,nt),Xt!==void 0&&(W.viewport=Xt),R.toneMapping=Ut}function Ss(y,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,_t=y.length;Z<_t;Z++){let St=y[Z],{object:xt,geometry:Mt,group:Pt}=St,Ut=St.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),xt.layers.test($.layers)&&ul(xt,B,$,Mt,Ut,Pt)}}function ul(y,B,$,W,Z,_t){N!==null&&Z.isNodeMaterial&&N.setObject(y,Z),y.onBeforeRender(R,B,$,W,Z,_t),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(R,B,$,W,y,_t),Z.transparent===!0&&Z.side===xn&&Z.forceSinglePass===!1?(Z.side=Be,Z.needsUpdate=!0,R.renderBufferDirect($,B,W,Z,y,_t),Z.side=qn,Z.needsUpdate=!0,R.renderBufferDirect($,B,W,Z,y,_t),Z.side=xn):R.renderBufferDirect($,B,W,Z,y,_t),y.onAfterRender(R,B,$,W,Z,_t)}function dl(y){let B=0;for(let $ of y)$.texture!==null&&B++;return B}function Oi(y,B,$){B.isScene!==!0&&(B=ye);let W=Lt.get(y),Z=M.state.lights,_t=M.state.shadowsArray,St=Z.state.version,xt=tt.getParameters(y,Z.state,_t,B,$,M.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(xt),Pt=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=w.get(y.envMap||W.environment,Ut),W.envMapRotation=W.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",Gt),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let Xt=Pt.get(Mt);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===St)return pl(y,xt),Xt}else xt.uniforms=tt.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,$,xt),y.onBeforeCompile(xt,R),Xt=tt.acquireProgram(xt,Mt),Pt.set(Mt,Xt),W.uniforms=xt.uniforms;let Tt=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=k.uniform),pl(y,xt),W.needsLights=Rh(y),W.lightsStateVersion=St,W.needsLights&&(Tt.ambientLightColor.value=Z.state.ambient,Tt.sunLights.value=Z.state.sun,Tt.sunLightShadows.value=Z.state.sunShadow,Tt.directionalLights.value=Z.state.directional,Tt.directionalLightShadows.value=Z.state.directionalShadow,Tt.spotLights.value=Z.state.spot,Tt.spotLightShadows.value=Z.state.spotShadow,Tt.rectAreaLights.value=Z.state.rectArea,Tt.ltc_1.value=Z.state.rectAreaLTC1,Tt.ltc_2.value=Z.state.rectAreaLTC2,Tt.pointLights.value=Z.state.point,Tt.pointLightShadows.value=Z.state.pointShadow,Tt.hemisphereLights.value=Z.state.hemi,Tt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Tt.sunShadowCascade.value=Z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=Z.state.spotLightMatrix,Tt.spotLightMap.value=Z.state.spotLightMap,Tt.pointShadowMatrix.value=Z.state.pointShadowMatrix),W.numLightProbeGrids=dl(M.state.lightProbeGridArray),W.currentProgram=Xt,W.uniformsList=null,Xt}function Ah(y,B,$,W,Z){let _t=Lt.get(y),St=_t.currentProgram.id+","+W+","+Z,xt=_t.programVariants.get(St);return xt===void 0?(xt=Oi(y,B,$),_t.programVariants.set(St,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=Z),xt}function fl(y){if(y.uniformsList===null){let B=y.currentProgram.getUniforms();y.uniformsList=Di.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function pl(y,B){let $=Lt.get(y);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function wh(y,B,$,W,Z){B.isScene!==!0&&(B=ye),Ot.resetTextureUnits();let _t=B.fog,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,xt=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qt.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=w.get(W.envMap||St,Mt),Ut=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!$.morphAttributes.position,Wt=!!$.morphAttributes.normal,fe=!!$.morphAttributes.color,se=vn;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(se=R.toneMapping);let ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,we=ie!==void 0?ie.length:0,bt=Lt.get(W),De=M.state.lights;if(kt===!0&&(pe===!0||y!==q)){let ae=y===q&&W.id===H;k.setState(W,y,ae)}let Qt=!1,$n=!1;W.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==De.state.version||Z.isBatchedMesh&&bt.batching===!1||!Z.isBatchedMesh&&bt.batching===!0||Z.isBatchedMesh&&bt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&bt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&bt.instancing===!1||!Z.isInstancedMesh&&bt.instancing===!0||Z.isSkinnedMesh&&bt.skinning===!1||!Z.isSkinnedMesh&&bt.skinning===!0||Z.isInstancedMesh&&bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&bt.instancingMorph===!1&&Z.morphTexture!==null||bt.envMap!==Pt||W.fog===!0&&bt.fog!==_t||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==k.numPlanes||bt.numIntersection!==k.numIntersection)||bt.vertexAlphas!==Ut||bt.vertexTangents!==Xt||bt.morphTargets!==Tt||bt.morphNormals!==Wt||bt.morphColors!==fe||bt.morphTargetsCount!==we||bt.numLightProbeGrids!==dl(M.state.lightProbeGridArray)?Qt=!0:(bt.outputColorSpace!==xt||bt.toneMapping!==se)&&($n=!0):(Qt=!0,bt.__version=W.version);let Ee=bt.currentProgram;(Qt===!0||$n===!0)&&(Ee=$n===!0?Ah(W,B,Z,xt,se):Oi(W,B,Z),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Ee,bt));let bs=!1,Un=!1,Kn=!1,$t=Ee.getUniforms(),Me=bt.uniforms;if(ft.useProgram(Ee.program)&&(bs=!0,Un=!0,Kn=!0),W.id!==H&&(H=W.id,Un=!0),bs||q!==y){ft.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),$t.setValue(z,"projectionMatrix",y.projectionMatrix),$t.setValue(z,"viewMatrix",y.matrixWorldInverse);let _e=$t.map.cameraPosition;_e!==void 0&&_e.setValue(z,ce.setFromMatrixPosition(y.matrixWorld)),ee.logarithmicDepthBuffer&&$t.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&$t.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,Un=!0,Kn=!0)}if(bt.needsLights&&(De.state.sunShadowMap.length>0&&$t.setValue(z,"sunShadowMap",De.state.sunShadowMap,Ot),De.state.directionalShadowMap.length>0&&$t.setValue(z,"directionalShadowMap",De.state.directionalShadowMap,Ot),De.state.spotShadowMap.length>0&&$t.setValue(z,"spotShadowMap",De.state.spotShadowMap,Ot),De.state.pointShadowMap.length>0&&$t.setValue(z,"pointShadowMap",De.state.pointShadowMap,Ot)),Z.isSkinnedMesh){$t.setOptional(z,Z,"bindMatrix"),$t.setOptional(z,Z,"bindMatrixInverse");let ae=Z.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),$t.setValue(z,"boneTexture",ae.boneTexture,Ot))}Z.isBatchedMesh&&($t.setOptional(z,Z,"batchingTexture"),$t.setValue(z,"batchingTexture",Z._matricesTexture,Ot),$t.setOptional(z,Z,"batchingIdTexture"),$t.setValue(z,"batchingIdTexture",Z._indirectTexture,Ot),$t.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&$t.setValue(z,"batchingColorTexture",Z._colorsTexture,Ot));let Qe=$.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&C.update(Z,$,Ee),(Un||bt.receiveShadow!==Z.receiveShadow)&&(bt.receiveShadow=Z.receiveShadow,$t.setValue(z,"receiveShadow",Z.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Me.envMapIntensity.value=B.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=i0()),Un){if($t.setValue(z,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&Eh(Me,Kn),_t&&W.fog===!0&&dt.refreshFogUniforms(Me,_t),dt.refreshMaterialUniforms(Me,W,lt,mt,M.state.transmissionRenderTarget[y.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ae=S,_e=0;for(let ln of M.state.lightProbeGridArray)ln.texture!==null&&(ae.textures[_e]=ln.texture,ae.min[_e]=ln.boundingBox.min,ae.max[_e]=ln.boundingBox.max,ae.resolution[_e]=ln.resolution,ae.intensity[_e]=ln.intensity,_e++);for(let ln in ae)ae[ln].length=_e;Me.probesSH.value=ae.textures,Me.probesMin.value=ae.min,Me.probesMax.value=ae.max,Me.probesResolution.value=ae.resolution,Me.probesIntensity.value=ae.intensity}Di.upload(z,fl(bt),Me,Ot)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Di.upload(z,fl(bt),Me,Ot),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&$t.setValue(z,"center",Z.center),$t.setValue(z,"modelViewMatrix",Z.modelViewMatrix),$t.setValue(z,"normalMatrix",Z.normalMatrix),$t.setValue(z,"modelMatrix",Z.matrixWorld),W.uniformsGroups!==void 0){let ae=W.uniformsGroups;for(let _e=0,ln=ae.length;_e<ln;_e++){let gl=ae[_e];gt.update(gl,Ee),gt.bind(gl,Ee)}}return Ee}function Eh(y,B){y.ambientLightColor.needsUpdate=B,y.sunLights.needsUpdate=B,y.sunLightShadows.needsUpdate=B,y.directionalLights.needsUpdate=B,y.directionalLightShadows.needsUpdate=B,y.pointLights.needsUpdate=B,y.pointLightShadows.needsUpdate=B,y.spotLights.needsUpdate=B,y.spotLightShadows.needsUpdate=B,y.rectAreaLights.needsUpdate=B,y.hemisphereLights.needsUpdate=B}function Rh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,B,$){let W=Lt.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(y.texture).__webglTexture=B,Lt.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,B){let $=Lt.get(y);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(y,B=0,$=0){Q=y,K=B,V=$;let W=null,Z=!1,_t=!1;if(y){let xt=Lt.get(y);if(xt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),ct.copy(y.viewport),ht.copy(y.scissor),rt=y.scissorTest,ft.viewport(ct),ft.scissor(ht),ft.setScissorTest(rt),H=-1;return}else if(xt.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(xt.__hasExternalTextures)Ot.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ut=y.depthTexture;if(xt.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let Mt=y.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(_t=!0);let Pt=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[B])?W=Pt[B][$]:W=Pt[B],Z=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?W=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[$]:W=Pt,ct.copy(y.viewport),ht.copy(y.scissor),rt=y.scissorTest}else ct.copy(Rt).multiplyScalar(lt).round(),ht.copy(Ct).multiplyScalar(lt).round(),rt=wt;if($!==0&&(W=L),ft.bindFramebuffer(z.FRAMEBUFFER,W)&&ft.drawBuffers(y,W),ft.viewport(ct),ft.scissor(ht),ft.setScissorTest(rt),Z){let xt=Lt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,xt.__webglTexture,$)}else if(_t){let xt=B;for(let Mt=0;Mt<y.textures.length;Mt++){let Pt=Lt.get(y.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,Pt.__webglTexture,$,xt)}}else if(y!==null&&$!==0){let xt=Lt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,$)}H=-1};function ml(y){let B=Lt.get(y);return(B.__readFormat!==y.format||B.__readType!==y.type)&&(B.__readFormat=y.format,B.__readType=y.type,B.__formatReadable=ee.textureFormatReadable(y.format),B.__typeReadable=ee.textureTypeReadable(y.type)),B}this.readRenderTargetPixels=function(y,B,$,W,Z,_t,St,xt=0){if(!(y&&y.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Pt=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);try{let Ut=y.textures[xt],Xt=Ut.format,Tt=Ut.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let Wt=ml(Ut);if(Wt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-W&&$>=0&&$<=y.height-Z&&z.readPixels(B,$,W,Z,ot.convert(Xt),ot.convert(Tt),_t)}finally{ft.bindFramebuffer(z.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,B,$,W,Z,_t,St,xt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(B>=0&&B<=y.width-W&&$>=0&&$<=y.height-Z){let Pt=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);let Ut=y.textures[xt],Xt=Ut.format,Tt=Ut.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let Wt=ml(Ut);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(B,$,W,Z,ot.convert(Xt),ot.convert(Tt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sc(z,se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(fe),z.deleteSync(se),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,B=null,$=0){let W=Math.pow(2,-$),Z=Math.floor(y.image.width*W),_t=Math.floor(y.image.height*W),St=B!==null?B.x:0,xt=B!==null?B.y:0;Ot.setTexture2D(y,0),ft.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,St,xt,Z,_t),ft.unbindTexture()},this.copyTextureToTexture=function(y,B,$=null,W=null,Z=0,_t=0){let St,xt,Mt,Pt,Ut,Xt,Tt,Wt,fe,se=y.isCompressedTexture?y.mipmaps[_t]:y.image;if($!==null)St=$.max.x-$.min.x,xt=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Pt=$.min.x,Ut=$.min.y,Xt=$.isBox3?$.min.z:0;else{let $t=Math.pow(2,-Z);St=Math.floor(y.width*$t),xt=Math.floor(y.height*$t),y.isDataArrayTexture?Mt=se.depth:y.isData3DTexture?Mt=Math.floor(se.depth*$t):Mt=1,Pt=0,Ut=0,Xt=0}W!==null?(Tt=W.x,Wt=W.y,fe=W.z):(Tt=0,Wt=0,fe=0);let ie=ot.convert(B.format),we=ot.convert(B.type),bt;B.isData3DTexture?(Ot.setTexture3D(B,0),bt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ot.setTexture2DArray(B,0),bt=z.TEXTURE_2D_ARRAY):(Ot.setTexture2D(B,0),bt=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let De=ft.getParameter(z.UNPACK_ROW_LENGTH),Qt=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),$n=ft.getParameter(z.UNPACK_SKIP_PIXELS),Ee=ft.getParameter(z.UNPACK_SKIP_ROWS),bs=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,se.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,Pt),ft.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);let Un=y.isDataArrayTexture||y.isData3DTexture,Kn=B.isDataArrayTexture||B.isData3DTexture;if(y.isDepthTexture){let $t=Lt.get(y),Me=Lt.get(B),Qe=Lt.get($t.__renderTarget),ae=Lt.get(Me.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Qe.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let _e=0;_e<Mt;_e++)Un&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,Z,Xt+_e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(B).__webglTexture,_t,fe+_e)),z.blitFramebuffer(Pt,Ut,Pt+St,Ut+xt,Tt,Wt,Tt+St,Wt+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||Lt.has(y)){let $t=Lt.get(y),Me=Lt.get(B);ft.bindFramebuffer(z.READ_FRAMEBUFFER,O),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Qe=0;Qe<Mt;Qe++)Un?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.__webglTexture,Z,Xt+Qe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$t.__webglTexture,Z),Kn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Me.__webglTexture,_t,fe+Qe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,_t),Z!==0?z.blitFramebuffer(Pt,Ut,Pt+St,Ut+xt,Tt,Wt,Tt+St,Wt+xt,z.COLOR_BUFFER_BIT,z.NEAREST):Kn?z.copyTexSubImage3D(bt,_t,Tt,Wt,fe+Qe,Pt,Ut,St,xt):z.copyTexSubImage2D(bt,_t,Tt,Wt,Pt,Ut,St,xt);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Kn?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(bt,_t,Tt,Wt,fe,St,xt,Mt,ie,we,se.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(bt,_t,Tt,Wt,fe,se.width,se.height,Mt,ie,se.data):z.texSubImage3D(bt,_t,Tt,Wt,fe,St,xt,Mt,ie,we,se):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_t,Tt,Wt,St,xt,ie,we,se.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_t,Tt,Wt,se.width,se.height,ie,se.data):z.texSubImage2D(z.TEXTURE_2D,_t,Tt,Wt,St,xt,ie,we,se);ft.pixelStorei(z.UNPACK_ROW_LENGTH,De),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,$n),ft.pixelStorei(z.UNPACK_SKIP_ROWS,Ee),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,bs),_t===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(bt),ft.unbindTexture()},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),ft.unbindTexture()},this.resetState=function(){K=0,V=0,Q=null,ft.reset(),ut.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};function ah(i){let t=(1+Math.sqrt(5))/2,e=[];[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].forEach(s=>{let r=Math.hypot(s[0],s[1],s[2]);e.push(s[0]/r,s[1]/r,s[2]/r)});let n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];for(let s=0;s<i;s++){let r=new Map,a=[],o=(l,c)=>{let u=l<c?l*1e6+c:c*1e6+l,f=r.get(u);if(f!==void 0)return f;let h=e[l*3]+e[c*3],m=e[l*3+1]+e[c*3+1],_=e[l*3+2]+e[c*3+2],v=Math.hypot(h,m,_);return f=e.length/3,e.push(h/v,m/v,_/v),r.set(u,f),f};for(let l=0;l<n.length;l+=3){let c=n[l],u=n[l+1],f=n[l+2],h=o(c,u),m=o(u,f),_=o(f,c);a.push(c,h,_,u,m,h,f,_,m,h,m,_)}n=a}return{pos:new Float32Array(e),tri:new Uint32Array(n)}}function oh(i,t,e){let n=Float64Array.from(i),s=n.length/3,r=t,a=null;for(let d=0;d<e;d++){let p=a?a.length/4:r.length,T=rt=>a?[a[rt*4],a[rt*4+1],a[rt*4+2],a[rt*4+3]]:r[rt],A=new Map,S=[],E=[],M=[],g=[],b=0,P=(rt,Y,nt)=>{let at=rt<Y?rt*2097152+Y:Y*2097152+rt,mt=A.get(at);return mt===void 0?(mt=S.length,A.set(at,mt),S.push(rt),E.push(Y),M.push(nt,-1),g.push(1)):(M[mt*2+1]=nt,g[mt]++),mt},R=[];for(let rt=0;rt<p;rt++){let Y=T(rt),nt=Y.length;b+=nt;for(let at=0;at<nt;at++)R.push(P(Y[at],Y[(at+1)%nt],rt))}let I=S.length,N=new Float64Array((s+I+p)*3),L=s,O=s+I,U=new Float64Array(s*3),K=new Float64Array(s*3),V=new Float64Array(s*3),Q=new Uint16Array(s),H=new Uint8Array(s);for(let rt=0;rt<p;rt++){let Y=T(rt),nt=Y.length;for(let at=0;at<3;at++){let mt=0;for(let lt=0;lt<nt;lt++)mt+=n[Y[lt]*3+at];mt/=nt,N[(O+rt)*3+at]=mt;for(let lt=0;lt<nt;lt++)U[Y[lt]*3+at]+=mt}}for(let rt=0;rt<I;rt++){let Y=S[rt],nt=E[rt],at=g[rt]===1;Q[Y]++,Q[nt]++;for(let mt=0;mt<3;mt++){let lt=(n[Y*3+mt]+n[nt*3+mt])/2;K[Y*3+mt]+=lt,K[nt*3+mt]+=lt,at?(V[Y*3+mt]+=n[nt*3+mt],V[nt*3+mt]+=n[Y*3+mt],N[(L+rt)*3+mt]=lt):N[(L+rt)*3+mt]=(n[Y*3+mt]+n[nt*3+mt]+N[(O+M[rt*2])*3+mt]+N[(O+M[rt*2+1])*3+mt])/4}at&&(H[Y]++,H[nt]++)}for(let rt=0;rt<s;rt++){let Y=Q[rt];for(let nt=0;nt<3;nt++){let at=rt*3+nt;N[at]=H[rt]?n[at]*.75+V[at]/8:(U[at]/Y+2*K[at]/Y+(Y-3)*n[at])/Y}}let q=new Uint32Array(b*4),ct=0,ht=0;for(let rt=0;rt<p;rt++){let Y=T(rt),nt=Y.length;for(let at=0;at<nt;at++)q[ct++]=Y[at],q[ct++]=L+R[ht+at],q[ct++]=O+rt,q[ct++]=L+R[ht+(at+nt-1)%nt];ht+=nt}n=N,s=n.length/3,a=q}let o=a.length/4,l=new Float64Array(s*3),c=new Float64Array(s*3),u=new Float64Array(s*3),f=new Uint16Array(s),h=new Map;for(let d=0;d<o;d++)for(let p=0;p<4;p++){let T=a[d*4+p],A=a[d*4+(p+1)%4],S=T<A?T*2097152+A:A*2097152+T;h.set(S,(h.get(S)||0)+1)}let m=new Uint8Array(s);h.forEach((d,p)=>{let T=Math.floor(p/2097152),A=p%2097152;for(let S=0;S<3;S++)l[T*3+S]+=n[A*3+S],l[A*3+S]+=n[T*3+S],d===1&&(u[T*3+S]+=n[A*3+S],u[A*3+S]+=n[T*3+S]);d===1&&(m[T]=1,m[A]=1)});for(let d=0;d<o;d++)for(let p=0;p<4;p++){let T=a[d*4+p],A=a[d*4+(p+2)%4];f[T]++;for(let S=0;S<3;S++)c[T*3+S]+=n[A*3+S]}let _=new Float32Array(s*3);for(let d=0;d<s;d++)for(let p=0;p<3;p++){let T=d*3+p,A=f[d];_[T]=m[d]?(4*n[T]+u[T])/6:(A*A*n[T]+4*l[T]+c[T])/(A*(A+5))}let v=new Uint32Array(o*6);for(let d=0,p=0;d<o;d++){let T=a[d*4],A=a[d*4+1],S=a[d*4+2],E=a[d*4+3];v[p++]=T,v[p++]=A,v[p++]=S,v[p++]=T,v[p++]=S,v[p++]=E}return{pos:_,tri:v}}var Ms=class{constructor(t){let e=t.tri,n=e.length/3,s=t.pos.length/3,r=new Int32Array(s).fill(-1),a=new Float32Array(s*3),o=0,l=s>65535?new Uint32Array(n*3):new Uint16Array(n*3),c=Math.ceil(n/256),u=new Int32Array(c+1);for(let A=0;A<n;A++){A%256===0&&(u[A/256]=o);for(let S=0;S<3;S++){let E=e[A*3+S],M=r[E];M<0&&(M=r[E]=o++,a[M*3]=t.pos[E*3],a[M*3+1]=t.pos[E*3+1],a[M*3+2]=t.pos[E*3+2]),l[A*3+S]=M}}u[c]=o,Object.assign(this,{N:s,T:n,C:c,VS:u,idx:l,pos:a,base:a.slice(),nor:new Float32Array(s*3),FN:new Float32Array(n*3),box:new Float32Array(c*6)});let f=this.TS=new Int32Array(s+1);for(let A=0;A<l.length;A++)f[l[A]+1]++;for(let A=0;A<s;A++)f[A+1]+=f[A];let h=f.slice(0,s),m=this.TT=new Int32Array(l.length);for(let A=0;A<n;A++)for(let S=0;S<3;S++)m[h[l[A*3+S]]++]=A;let _=this.NS=new Int32Array(s+1),v=new Int32Array(l.length*2),d=new Int32Array(s).fill(-1),p=0;for(let A=0;A<s;A++){_[A]=p;for(let S=f[A];S<f[A+1];S++)for(let E=0;E<3;E++){let M=l[m[S]*3+E];M!==A&&d[M]!==A&&(d[M]=A,v[p++]=M)}}_[s]=p,this.NB=v.slice(0,p),this.sv=new Int32Array(s),this.st=new Int32Array(n),this.sc=new Int32Array(c),this.stamp=0,this.mk=new Uint8Array(s),this.moved=[],this.ids=new Int32Array(s),this.ws=new Float32Array(s),this.dirtyP=new Uint8Array(c),this.dirtyN=new Uint8Array(c),this.og=null,this.os=null,this.stroke=0,this.all();let T=0;for(let A=0;A<a.length;A++)T=Math.max(T,Math.abs(a[A]));this.size=T*2}all(){for(let t=0;t<this.T;t++)this.face(t);for(let t=0;t<this.N;t++)this.vnor(t);for(let t=0;t<this.C;t++)this.refit(t);this.dirtyP.fill(1),this.dirtyN.fill(1)}face(t){let e=this.idx,n=this.pos,s=e[t*3]*3,r=e[t*3+1]*3,a=e[t*3+2]*3,o=n[r]-n[s],l=n[r+1]-n[s+1],c=n[r+2]-n[s+2],u=n[a]-n[s],f=n[a+1]-n[s+1],h=n[a+2]-n[s+2],m=this.FN;m[t*3]=l*h-c*f,m[t*3+1]=c*u-o*h,m[t*3+2]=o*f-l*u}vnor(t){let e=this.FN,n=this.TT,s=0,r=0,a=0;for(let c=this.TS[t],u=this.TS[t+1];c<u;c++){let f=n[c]*3;s+=e[f],r+=e[f+1],a+=e[f+2]}let o=Math.sqrt(s*s+r*r+a*a)||1,l=this.nor;l[t*3]=s/o,l[t*3+1]=r/o,l[t*3+2]=a/o}refit(t){let e=this.idx,n=this.pos,s=this.box,r=1e9,a=1e9,o=1e9,l=-1e9,c=-1e9,u=-1e9;for(let h=t*256*3,m=Math.min(this.T,(t+1)*256)*3;h<m;h++){let _=e[h]*3,v=n[_],d=n[_+1],p=n[_+2];v<r&&(r=v),v>l&&(l=v),d<a&&(a=d),d>c&&(c=d),p<o&&(o=p),p>u&&(u=p)}let f=t*6;s[f]=r,s[f+1]=a,s[f+2]=o,s[f+3]=l,s[f+4]=c,s[f+5]=u}touch(t){this.mk[t]||(this.mk[t]=1,this.moved.push(t))}grow(){let t=this.TS,e=this.TT,n=this.moved,s=++this.stamp;for(let r=0;r<n.length;r++)for(let a=t[n[r]];a<t[n[r]+1];a++){let o=e[a]>>8;this.sc[o]!==s&&(this.sc[o]=s,this.refit(o))}}growIds(t){let e=this.TS,n=this.TT,s=this.ids,r=++this.stamp;for(let a=0;a<t;a++)for(let o=e[s[a]];o<e[s[a]+1];o++){let l=n[o]>>8;this.sc[l]!==r&&(this.sc[l]=r,this.refit(l))}}commit(){let t=this.moved;if(!t.length)return!1;this.grow();let e=this.TS,n=this.TT,s=this.idx,r=++this.stamp,a=[],o=this.C;for(let l=0;l<t.length;l++){let c=t[l];this.mk[c]=0,this.dirtyP[this.chunkOf(c)]=1;for(let u=e[c];u<e[c+1];u++){let f=n[u];if(this.st[f]!==r){this.st[f]=r,this.face(f);for(let h=0;h<3;h++){let m=s[f*3+h];this.sv[m]!==r&&(this.sv[m]=r,a.push(m))}}}}for(let l=0;l<a.length;l++)this.vnor(a[l]),this.dirtyN[this.chunkOf(a[l])]=1;return this.moved.length=0,o>0}chunkOf(t){let e=this.VS,n=0,s=this.C-1;for(;n<s;){let r=n+s+1>>1;e[r]<=t?n=r:s=r-1}return n}runs(t){let e=this.VS,n=[],s=-1;for(let r=0;r<=this.C;r++)r<this.C&&t[r]?(t[r]=0,s<0&&(s=r)):s>=0&&(e[r]>e[s]&&n.push([e[s],e[r]-e[s]]),s=-1);return n}pick(t,e,n,s,r,a){let o=this.box,l=this.idx,c=this.pos,u=1/s,f=1/r,h=1/a,m=[],_=1e9,v=-1,d=0,p=0;for(let P=0,R=0;P<this.C;P++,R+=6){let I=(o[R]-t)*u,N=(o[R+3]-t)*u,L=Math.min(I,N),O=Math.max(I,N);I=(o[R+1]-e)*f,N=(o[R+4]-e)*f,L=Math.max(L,Math.min(I,N)),O=Math.min(O,Math.max(I,N)),I=(o[R+2]-n)*h,N=(o[R+5]-n)*h,L=Math.max(L,Math.min(I,N)),O=Math.min(O,Math.max(I,N)),O>=L&&O>0&&m.push([L,P])}m.sort((P,R)=>P[0]-R[0]);for(let[P,R]of m){if(P>_)break;for(let I=R*256,N=Math.min(this.T,I+256);I<N;I++){let L=l[I*3]*3,O=l[I*3+1]*3,U=l[I*3+2]*3,K=c[L],V=c[L+1],Q=c[L+2],H=c[O]-K,q=c[O+1]-V,ct=c[O+2]-Q,ht=c[U]-K,rt=c[U+1]-V,Y=c[U+2]-Q,nt=r*Y-a*rt,at=a*ht-s*Y,mt=s*rt-r*ht,lt=H*nt+q*at+ct*mt;if(lt<1e-14)continue;let Nt=1/lt,ne=t-K,Rt=e-V,Ct=n-Q,wt=Nt*(ne*nt+Rt*at+Ct*mt);if(wt<0||wt>1)continue;let Et=Rt*ct-Ct*q,Kt=Ct*H-ne*ct,kt=ne*q-Rt*H,pe=Nt*(s*Et+r*Kt+a*kt);if(pe<0||wt+pe>1)continue;let zt=Nt*(ht*Et+rt*Kt+Y*kt);zt>1e-6&&zt<_&&(_=zt,v=I,d=wt,p=pe)}}if(v<0)return null;let T=this.nor,A=l[v*3]*3,S=l[v*3+1]*3,E=l[v*3+2]*3,M=1-d-p,g=[0,1,2].map(P=>T[A+P]*M+T[S+P]*d+T[E+P]*p),b=Math.hypot(g[0],g[1],g[2])||1;return{p:[t+s*_,e+r*_,n+a*_],n:[g[0]/b,g[1]/b,g[2]/b],t:_}}near(t,e,n,s){let r=this.box,a=this.pos,o=this.VS,l=s*s,c=this.ids,u=this.ws,f=0;for(let h=0,m=0;h<this.C;h++,m+=6){let _=t<r[m]?r[m]-t:t>r[m+3]?t-r[m+3]:0,v=e<r[m+1]?r[m+1]-e:e>r[m+4]?e-r[m+4]:0,d=n<r[m+2]?r[m+2]-n:n>r[m+5]?n-r[m+5]:0;if(!(_*_+v*v+d*d>l))for(let p=o[h],T=p*3;p<o[h+1];p++,T+=3){let A=a[T]-t,S=a[T+1]-e,E=a[T+2]-n,M=A*A+S*S+E*E;M<l&&(c[f]=p,u[f++]=Math.sqrt(M)/s)}}return f}begin(){this.og||(this.og=new Float32Array(this.N*3),this.os=new Int32Array(this.N),this.lay=new Float32Array(this.N)),this.stroke++,this.used=[]}keep(t){if(this.os[t]===this.stroke)return;this.os[t]=this.stroke;let e=t*3;this.og[e]=this.pos[e],this.og[e+1]=this.pos[e+1],this.og[e+2]=this.pos[e+2],this.lay[t]=0,this.used.push(t)}back(){let t=this.used,e=this.pos,n=this.og;for(let s=0;s<t.length;s++){let r=t[s],a=r*3;e[a]=n[a],e[a+1]=n[a+1],e[a+2]=n[a+2],this.touch(r)}this.grow()}reset(){this.pos.set(this.base),this.moved.length=0,this.mk.fill(0),this.all()}};var nl=i=>i>=1?0:1-i*i*(3-2*i),jo=i=>{let t=1-i;return t*t*t*t},bn=[0,.5,1],ci=[.877,.142,.117],Le=[1,.95,.005],We=[.883,.636,1],Se=[.75,.75,.75],s0=[1,.39,.39],tl="Sculpt something first, then use it on that detail.",lh={Draw:{k:"draw",c:bn},"Draw Sharp":{k:"draw",c:bn,f:jo,m:-1.6},Clay:{k:"clay",c:bn,h:.5,m:.8,up:.12},"Clay Strips":{k:"clay",c:bn,sq:1,up:.2},"Clay Thumb":{k:"clay",c:bn,h:.4,up:.16,drag:.1},Layer:{k:"layer",c:bn,h:.35},"Inflate/Deflate":{k:"inflate",c:bn},Blob:{k:"draw",c:bn,blow:.1,m:1.1},"Crease Sharp":{k:"crease",c:bn},"Crease Polish":{k:"crease",c:bn,m:.7,pinch:.5,sm:1},Smooth:{k:"smooth",c:ci},"Flatten/Contrast":{k:"plane",c:ci,m:2},"Fill/Deepen":{k:"plane",c:ci,side:-1,m:1.4},"Scrape/Fill":{k:"plane",c:ci,side:1,m:1.4},Trim:{k:"plane",c:ci,side:1,h:.6,low:.12,m:1.4},Plateau:{k:"plane",c:ci,h:.5,low:-.06,m:1.6},"Scrape Multiplane":{k:"multi",c:ci,m:1.4},"Pinch/Magnify":{k:"pinch",c:Le},Grab:{k:"grab",c:Le,r:1.25},"Grab 2D":{k:"grab",c:Le,flat:1},"Grab Silhouette":{k:"grab",c:Le,r:1.2},"Elastic Grab":{k:"grab",c:Le,r:2.4,f:jo},"Snake Hook":{k:"hook",c:Le,pinch:.05},"Elastic Snake Hook":{k:"hook",c:Le,r:1.5},Pull:{k:"hook",c:Le,m:.6},Thumb:{k:"grab",c:Le,tan:1},Nudge:{k:"nudge",c:Le},Twist:{k:"twist",c:Le},Pose:{k:"grab",c:Le,r:3},Boundary:{k:"edge",c:Le,note:"Drag the rim of an eye: it moves the open edges of a mesh."},"Relax Slide":{k:"relax",c:Le,note:"It evens out the surface without changing its shape, so the change is small."},"Relax Pinch":{k:"relax",c:Le,pinch:.06,note:"It gathers the mesh without changing its shape, so the change is small."},"Scene Project":{k:"none",c:Le,note:"It projects onto the other objects in a scene, and this scene has only one."},Density:{k:"smooth",c:Se,m:.7,note:"It thins out detail. "+tl},"Erase Multires Displacement":{k:"erase",c:Se,note:tl},"Smear Multires Displacement":{k:"smear3",c:Se,note:tl},Mask:{k:"mask",c:Se,h:.5,note:"The dark part is protected from the other brushes. Hold Ctrl to clear it."},"Face Set Paint":{k:"set",c:Se},"Bend/Twist Cloth":{k:"twist",c:We,r:1.6,fold:.5},"Stretch/Move Cloth":{k:"grab",c:We,r:2.2,fold:.5},"Bend Boundary Cloth":{k:"edge",c:We,bend:1,note:"Drag the rim of an eye: it bends the open edges of a mesh."},"Twist Boundary Cloth":{k:"edge",c:We,twist:1,note:"Drag the rim of an eye: it twists the open edges of a mesh."},"Drag Cloth":{k:"nudge",c:We,fold:1,m:1.3},"Push Cloth":{k:"draw",c:We,m:-1.2,fold:.5},"Inflate Cloth":{k:"inflate",c:We,fold:1},"Expand/Contract Cloth":{k:"inflate",c:We,fold:2.4,m:.7},"Grab Cloth":{k:"grab",c:We,r:1.3,fold:1},"Grab Planar Cloth":{k:"grab",c:We,r:1.3,fold:1,tan:1},"Grab Random Cloth":{k:"grab",c:We,r:1.5,fold:2.2},"Pinch Folds Cloth":{k:"pinch",c:We,line:1,lift:.05},"Pinch Point Cloth":{k:"pinch",c:We,fold:1,lift:.03},"Paint Hard":{k:"paint",c:Se,h:.8,a:.5},"Paint Hard Pressure":{k:"paint",c:Se,h:.8,a:.3},"Paint Soft":{k:"paint",c:Se,a:.28},"Paint Soft Pressure":{k:"paint",c:Se,a:.18},"Paint Square":{k:"paint",c:Se,sq:1,h:.8,a:.5},Airbrush:{k:"paint",c:Se,f:jo,a:.16},"Paint Blend":{k:"paint",c:Se,h:.4,a:.16,pre:1},"Blend Hard":{k:"paint",c:Se,h:.8,a:.22,pre:1,ink:1},"Blend Soft":{k:"paint",c:Se,a:.14,pre:1,ink:1},"Blend Square":{k:"paint",c:Se,sq:1,h:.4,a:.2,pre:1,ink:1},Blur:{k:"blur",c:Se,pre:1},Smear:{k:"smear",c:Se,pre:1},Sharpen:{k:"sharp",c:Se,pre:1}},uh={k:"stamp",c:s0};function il(i,t){return t?Object.assign({alpha:t},uh):lh[i.trim()]||lh.Draw}var Ta=i=>i.map(t=>Math.pow(t/255,2.2)),r0=[Ta([255,166,92]),Ta([128,214,128])],ch=[[255,120,105],[255,222,110],[130,205,125],[110,175,250],[205,145,240]].map(i=>Ta(i).map(t=>t*.72+.28)),hh=[[160,226,120],[120,190,250],[250,170,120],[230,150,230],[250,226,120],[120,226,214]].map(Ta);function dh(i){i.rgb||(i.rgb=new Uint8Array(i.N*4).fill(255),i.ink=new Float32Array(i.N*3).fill(1),i.mask=new Float32Array(i.N),i.set=new Uint8Array(i.N),i.dirtyC=new Uint8Array(i.C),i.inked=!1,i.sets=0)}function fh(i,t){let e=t*3,n=1-.72*i.mask[t],s=i.set[t]?hh[(i.set[t]-1)%hh.length]:null;for(let r=0;r<3;r++)i.rgb[t*4+r]=Math.round(255*Math.min(1,Math.max(0,i.ink[e+r]))*n*(s?s[r]:1));i.dirtyC[i.chunkOf(t)]=1,i.changedC=!0}function ph(i){i.rgb&&(i.rgb.fill(255),i.ink.fill(1),i.mask.fill(0),i.set.fill(0),i.inked=!1,i.sets=0,i.dirtyC.fill(1),i.changedC=!0)}function mh(i){if(i.inked)return;i.inked=!0;let t=i.pos,e=i.size;for(let n=0;n<i.N;n++){let s=(t[n*3]*.8+t[n*3+2]*.6)/e*11+100,r=ch[Math.floor(s)%ch.length];for(let a=0;a<3;a++)i.ink[n*3+a]=r[a];fh(i,n)}}function sl(i,t,e,n,s,r){let a=i.near(e[0],e[1],e[2],n),o=i.ids,l=i.ws,c=i.nor,u=i.pos,f=t.f||nl,h=t.h||0,m=0,_=0,v=0,d=0,p=0,T=0,A=0,S;for(let I=0;I<a;I++){let N=o[I]*3;S=l[I]=f(h?Math.max(0,(l[I]-h)/(1-h)):l[I]),!(c[N]*s[0]+c[N+1]*s[1]+c[N+2]*s[2]<=0)&&(m+=c[N]*S,_+=c[N+1]*S,v+=c[N+2]*S,d+=u[N]*S,p+=u[N+1]*S,T+=u[N+2]*S,A+=S)}let E=Math.hypot(m,_,v)||1,M={n:a,N:A?[m/E,_/E,v/E]:s,C:A?[d/A,p/A,T/A]:e},g=r||[0,0,0],b=g[0]*M.N[0]+g[1]*M.N[1]+g[2]*M.N[2],P=[g[0]-M.N[0]*b,g[1]-M.N[1]*b,g[2]-M.N[2]*b],R=Math.hypot(P[0],P[1],P[2]);if(R<1e-9&&(P=Math.abs(M.N[0])<.8?[0,M.N[2],-M.N[1]]:[-M.N[2],0,M.N[0]],R=Math.hypot(P[0],P[1],P[2])||1),M.T=[P[0]/R,P[1]/R,P[2]/R],M.S=[M.N[1]*M.T[2]-M.N[2]*M.T[1],M.N[2]*M.T[0]-M.N[0]*M.T[2],M.N[0]*M.T[1]-M.N[1]*M.T[0]],t.sq&&t.k==="paint")for(let I=0;I<a;I++){let N=o[I]*3,L=u[N]-e[0],O=u[N+1]-e[1],U=u[N+2]-e[2],K=Math.abs(L*M.T[0]+O*M.T[1]+U*M.T[2]),V=Math.abs(L*M.S[0]+O*M.S[1]+U*M.S[2]);l[I]=Math.max(K,V)<n*.72?1:0}return M}var el=(i,t,e,n)=>Math.sin(i*n+Math.sin(e*n*.7)*1.6)*Math.cos(e*n*.9+Math.sin(t*n*.8)*1.4);function rl(i,t,e,n,s,r,a){if(t.k==="none")return 0;t.r&&(n*=t.r);let o=sl(i,t,e,n,r,a),l=o.n,c=i.ids,u=i.ws,f=i.pos,h=i.nor,m=t.k,_=o.N[0],v=o.N[1],d=o.N[2],p=t.m||1,T=i.mask;if(!l)return 0;if(T&&m!=="mask"&&m!=="paint"&&m!=="set")for(let b=0;b<l;b++)u[b]*=1-T[c[b]];if(m==="paint"||m==="mask"||m==="set"||m==="blur"||m==="smear"||m==="sharp")return a0(i,t,o,s,a);let A=m==="smooth"?Math.round(Math.min(14,6*Math.max(1,l/300))):m==="relax"?3:t.sm||0,S=5.5/n,E=Math.hypot(a[0],a[1],a[2]);for(let b=0;b<l;b++){let P=u[b];if(P<=0)continue;let R=c[b],I=R*3;m==="layer"&&i.keep(R);let N=f[I],L=f[I+1],O=f[I+2],U,K,V,Q,H,q,ct=t.fold?1+t.fold*.8*el(N,L,O,S):1;switch(m){case"draw":U=s*p*n*.11*P*ct,N+=_*U,L+=v*U,O+=d*U,t.blow&&(N+=(N-e[0])*t.blow*P*s,L+=(L-e[1])*t.blow*P*s,O+=(O-e[2])*t.blow*P*s);break;case"clay":K=s*p*n*(t.up||.2),q=(N-o.C[0])*_+(L-o.C[1])*v+(O-o.C[2])*d-K,(s>=0?q<0:q>0)&&(U=-q*.35*Math.sqrt(P),N+=_*U,L+=v*U,O+=d*U),t.drag&&(N+=a[0]*t.drag*P,L+=a[1]*t.drag*P,O+=a[2]*t.drag*P);break;case"layer":i.lay[R]=Math.max(i.lay[R],P),U=i.lay[R]*s*n*.5,N=i.og[I]+_*U,L=i.og[I+1]+v*U,O=i.og[I+2]+d*U,N=f[I]+(N-f[I])*.5,L=f[I+1]+(L-f[I+1])*.5,O=f[I+2]+(O-f[I+2])*.5;break;case"inflate":U=s*p*n*.09*P*ct,N+=h[I]*U,L+=h[I+1]*U,O+=h[I+2]*U;break;case"crease":case"pinch":{m==="crease"&&(U=-s*p*n*.09*P,N+=_*U,L+=v*U,O+=d*U),V=e[0]-N,Q=e[1]-L,H=e[2]-O,q=V*_+Q*v+H*d,V-=_*q,Q-=v*q,H-=d*q,t.line&&(q=V*o.S[0]+Q*o.S[1]+H*o.S[2],V=o.S[0]*q,Q=o.S[1]*q,H=o.S[2]*q),U=m==="crease"?.16*(t.pinch||1)*s*P:.14*s*P,U*=ct,N+=V*U,L+=Q*U,O+=H*U,t.lift&&(U=t.lift*n*s*P*P*ct,N+=_*U,L+=v*U,O+=d*U);break}case"plane":if(q=(N-o.C[0])*_+(L-o.C[1])*v+(O-o.C[2])*d+(t.low||0)*n,t.side&&q*t.side<0)break;U=-q*Math.min(.9,.3*Math.abs(s)*p)*Math.sign(s)*P,N+=_*U,L+=v*U,O+=d*U;break;case"multi":{q=(N-o.C[0])*o.S[0]+(L-o.C[1])*o.S[1]+(O-o.C[2])*o.S[2],K=(N-o.C[0])*_+(L-o.C[1])*v+(O-o.C[2])*d+Math.abs(q)*.5-n*.1,K>0&&(U=-K*Math.min(.9,.3*Math.abs(s)*p)*P,N+=_*U,L+=v*U,O+=d*U);break}case"hook":U=Math.min(1,2*Math.abs(s))*p*P,N+=a[0]*U,L+=a[1]*U,O+=a[2]*U,t.pinch&&(N+=(e[0]-N)*t.pinch*P,L+=(e[1]-L)*t.pinch*P,O+=(e[2]-O)*t.pinch*P);break;case"nudge":q=a[0]*_+a[1]*v+a[2]*d,U=p*Math.min(1,1.1*Math.abs(s)+.2)*P,N+=(a[0]-_*q)*U,L+=(a[1]-v*q)*U,O+=(a[2]-d*q)*U,t.fold&&(U=E*.22*P*el(N,L,O,S),N+=_*U,L+=v*U,O+=d*U);break;case"relax":t.pinch&&(V=e[0]-N,Q=e[1]-L,H=e[2]-O,q=V*_+Q*v+H*d,U=t.pinch*P,N+=(V-_*q)*U,L+=(Q-v*q)*U,O+=(H-d*q)*U);break;case"erase":U=Math.min(1,Math.abs(s))*P*.5,N+=(i.base[I]-N)*U,L+=(i.base[I+1]-L)*U,O+=(i.base[I+2]-O)*U;break;case"smear3":{let ht=gh(i,R,a),rt=ht*3;if(ht<0)break;U=P*.6,N+=(f[rt]-i.base[rt]-N+i.base[I])*U,L+=(f[rt+1]-i.base[rt+1]-L+i.base[I+1])*U,O+=(f[rt+2]-i.base[rt+2]-O+i.base[I+2])*U;break}}f[I]=N,f[I+1]=L,f[I+2]=O,i.touch(R)}let M=i.NS,g=i.NB;for(let b=0;b<A;b++)for(let P=0;P<l;P++){if(u[P]<=0)continue;let R=c[P],I=R*3,N=M[R],L=M[R+1],O=L-N||1,U=0,K=0,V=0;for(let ht=N;ht<L;ht++){let rt=g[ht]*3;U+=f[rt],K+=f[rt+1],V+=f[rt+2]}let Q=U/O-f[I],H=K/O-f[I+1],q=V/O-f[I+2],ct=m==="smooth"?Math.min(1,1.2*p*Math.abs(s)*u[P]):.4*u[P];if(m==="relax"){let ht=Q*h[I]+H*h[I+1]+q*h[I+2];Q-=h[I]*ht,H-=h[I+1]*ht,q-=h[I+2]*ht}f[I]+=Q*ct,f[I+1]+=H*ct,f[I+2]+=q*ct}return i.growIds(l),l}function gh(i,t,e){let n=i.pos,s=t*3,r=0,a=-1;for(let o=i.NS[t];o<i.NS[t+1];o++){let l=i.NB[o]*3,c=n[l]-n[s],u=n[l+1]-n[s+1],f=n[l+2]-n[s+2],h=-(c*e[0]+u*e[1]+f*e[2])/(Math.sqrt(c*c+u*u+f*f)||1);h>r&&(r=h,a=i.NB[o])}return a}function a0(i,t,e,n,s){let r=e.n,a=i.ids,o=i.ws,l=i.ink,c=t.k;if(c==="paint"&&(i.inked=!0),c==="blur"||c==="smear"||c==="sharp")for(let u=0;u<(c==="sharp"?1:4);u++){let f=new Float32Array(r*3);for(let h=0;h<r;h++){let m=a[h],_=i.NS[m],v=i.NS[m+1];if(c==="smear"){let d=gh(i,m,s);for(let p=0;p<3;p++)f[h*3+p]=l[(d<0?m:d)*3+p];continue}for(let d=_;d<v;d++)for(let p=0;p<3;p++)f[h*3+p]+=l[i.NB[d]*3+p]/(v-_)}for(let h=0;h<r;h++){let m=a[h]*3,_=o[h];for(let v=0;v<3;v++){let d=l[m+v];l[m+v]=c==="sharp"?Math.min(1,Math.max(.02,d+(d-f[h*3+v])*_*1.5)):d+(f[h*3+v]-d)*_}}}else for(let u=0;u<r;u++){let f=a[u],h=f*3,m=o[u];if(!(m<=0))if(c==="mask")i.mask[f]=Math.min(1,Math.max(0,i.mask[f]+(n<0?-.5:.5)*m));else if(c==="set")m>.1&&(i.set[f]=n<0?0:i.sets);else{let _=Math.min(1,t.a*m*(.5+Math.abs(n))),v=n<0?[1,1,1]:r0[t.ink||0];for(let d=0;d<3;d++)l[h+d]+=(v[d]-l[h+d])*_}}for(let u=0;u<r;u++)fh(i,a[u]);return r}function _h(i,t,e,n,s){i.begin();let r=n*(t.r||1),a;if(t.k==="edge"){if(a=o0(i,e,n),!a)return null}else{let o=sl(i,t,e,r,s,null);a={ids:Array.from(i.ids.subarray(0,o.n)),ws:Array.from(i.ws.subarray(0,o.n)),N:o.N,C:e},t.flat&&(a.ws=a.ids.map(l=>{let c=l*3,u=i.pos[c]-e[0],f=i.pos[c+1]-e[1],h=i.pos[c+2]-e[2],m=u*s[0]+f*s[1]+h*s[2];return nl(Math.sqrt(Math.max(0,u*u+f*f+h*h-m*m))/r)}))}return i.mask&&(a.ws=a.ws.map((o,l)=>o*(1-i.mask[a.ids[l]]))),a.ids.forEach(o=>i.keep(o)),a.p=e,a.R=r,a}function o0(i,t,e){if(!i.rims){let c=new Map,u=i.idx,f=new Map;for(let m=0;m<i.T;m++)for(let _=0;_<3;_++){let v=u[m*3+_],d=u[m*3+(_+1)%3],p=v<d?v*2097152+d:d*2097152+v;c.set(p,(c.get(p)||0)+1)}c.forEach((m,_)=>{if(m!==1)return;let v=Math.floor(_/2097152),d=_%2097152;[[v,d],[d,v]].forEach(p=>{f.has(p[0])||f.set(p[0],[]),f.get(p[0]).push(p[1])})}),i.rims=[];let h=new Set;f.forEach((m,_)=>{if(h.has(_))return;let v=[_],d=[];for(;v.length;){let p=v.pop();h.has(p)||(h.add(p),d.push(p),f.get(p).forEach(T=>v.push(T)))}i.rims.push(d)})}let n=e*1.6,s=null;if(i.rims.forEach(c=>c.forEach(u=>{let f=u*3,h=Math.hypot(i.pos[f]-t[0],i.pos[f+1]-t[1],i.pos[f+2]-t[2]);h<n&&(n=h,s=c)})),!s)return null;let r=new Map,a=[0,0,0],o=[0,0,0];s.forEach((c,u)=>{let f=c*3;for(let m=0;m<3;m++)a[m]+=i.pos[f+m]/s.length,o[m]+=i.nor[f+m];if(u%3)return;let h=i.near(i.pos[f],i.pos[f+1],i.pos[f+2],e);for(let m=0;m<h;m++){let _=i.ids[m],v=nl(i.ws[m]);v>(r.get(_)||0)&&r.set(_,v)}});let l=Math.hypot(o[0],o[1],o[2])||1;return{ids:Array.from(r.keys()),ws:Array.from(r.values()),N:o.map(c=>c/l),C:a}}function xh(i,t,e,n,s){let r=i.pos,a=i.og,o=e.N,l=n;if(t.tan){let h=n[0]*o[0]+n[1]*o[1]+n[2]*o[2];l=[n[0]-o[0]*h,n[1]-o[1]*h,n[2]-o[2]*h]}let c=Math.hypot(l[0],l[1],l[2]),u=t.k==="twist"||t.twist,f=5.5/e.R;if(t.bend){let h=n[0]*o[0]+n[1]*o[1]+n[2]*o[2]||c;l=[o[0]*h,o[1]*h,o[2]*h]}for(let h=0;h<e.ids.length;h++){let m=e.ids[h],_=m*3,v=e.ws[h],d=a[_],p=a[_+1],T=a[_+2],A=d,S=p,E=T;if(u){let M=s*v,g=Math.cos(M),b=Math.sin(M),P=d-e.C[0],R=p-e.C[1],I=T-e.C[2],N=(P*o[0]+R*o[1]+I*o[2])*(1-g);A=e.C[0]+P*g+(o[1]*I-o[2]*R)*b+o[0]*N,S=e.C[1]+R*g+(o[2]*P-o[0]*I)*b+o[1]*N,E=e.C[2]+I*g+(o[0]*R-o[1]*P)*b+o[2]*N}else A+=l[0]*v,S+=l[1]*v,E+=l[2]*v;if(t.fold){let M=t.fold*.22*Math.min(e.R*.5,u?Math.abs(s)*e.R*.3:c)*v*(1-v)*2*el(d,p,T,f);A+=o[0]*M,S+=o[1]*M,E+=o[2]*M}r[_]=A,r[_+1]=S,r[_+2]=E,i.touch(m)}i.grow()}function vh(i,t,e,n,s,r,a,o,l){i.back();let c=sl(i,uh,e,n,r,null),u=i.pos,f=i.nor,h=i.ids,m=Math.cos(l),_=Math.sin(l),v=t[Math.max(0,Math.min(t.length-1,Math.floor(Math.log2(t[0].size*Math.sqrt(3.14/Math.max(1,c.n))/2)+.6)))],d=v.size,p=v.data,T=0;for(let A=0;A<c.n;A++){let S=h[A],E=S*3;if(f[E]*r[0]+f[E+1]*r[1]+f[E+2]*r[2]<=.02)continue;let M=u[E]-e[0],g=u[E+1]-e[1],b=u[E+2]-e[2],P=(M*a[0]+g*a[1]+b*a[2])/n,R=(M*o[0]+g*o[1]+b*o[2])/n,I=(P*m+R*_)*.5+.5,N=(R*m-P*_)*.5+.5;if(I<0||N<0||I>1||N>1)continue;let L=I*(d-1),O=(1-N)*(d-1),U=Math.min(d-2,L|0),K=Math.min(d-2,O|0),V=L-U,Q=O-K,H=K*d+U,q=((p[H]*(1-V)+p[H+1]*V)*(1-Q)+(p[H+d]*(1-V)+p[H+d+1]*V)*Q)/255,ct=Math.sqrt(P*P+R*R);if(ct>.9&&(q*=Math.max(0,(1-ct)*10)),i.mask&&(q*=1-i.mask[S]),q<.004)continue;i.keep(S);let ht=q*s*Math.min(n,i.size*.09)*.3;u[E]+=c.N[0]*ht,u[E+1]+=c.N[1]*ht,u[E+2]+=c.N[2]*ht,i.touch(S),T++}return i.grow(),T}var Tn={region:[2,31,1048,662],view:[.9455186,.3255682,0,-.0316815,-.0396768,.1152297,.9925461,.0373849,.3231414,-.9384708,.1218693,-2.599515,0,0,0,1],p:[1.3888888359069824,2.1987245082855225],v:[.371875,-.650781,.139453,-.371875,-.650781,.139453,.425,-.584375,.079687,-.425,-.584375,.079687,.464844,-.491406,.046484,-.464844,-.491406,.046484,.298828,-.524609,-.019922,-.298828,-.524609,-.019922,.298828,-.610938,.026562,-.298828,-.610938,.026562,.298828,-.664062,.112891,-.298828,-.664062,.112891,.232422,-.677344,.139453,-.232422,-.677344,.139453,.172656,-.630859,.079687,-.172656,-.630859,.079687,.132812,-.551172,.046484,-.132812,-.551172,.046484,.066406,-.557812,.205859,-.066406,-.557812,.205859,.119531,-.630859,.205859,-.119531,-.630859,.205859,.205859,-.677344,.205859,-.205859,-.677344,.205859,.232422,-.677344,.278906,-.232422,-.677344,.278906,.172656,-.630859,.332031,-.172656,-.630859,.332031,.132812,-.551172,.371875,-.132812,-.551172,.371875,.298828,-.524609,.438281,-.298828,-.524609,.438281,.298828,-.610938,.385156,-.298828,-.610938,.385156,.298828,-.664062,.305469,-.298828,-.664062,.305469,.371875,-.650781,.278906,-.371875,-.650781,.278906,.425,-.584375,.332031,-.425,-.584375,.332031,.464844,-.491406,.371875,-.464844,-.491406,.371875,.53125,-.478125,.205859,-.53125,-.478125,.205859,.478125,-.571094,.205859,-.478125,-.571094,.205859,.398438,-.644141,.205859,-.398438,-.644141,.205859,.405078,-.657422,.205859,-.405078,-.657422,.205859,.378516,-.664062,.285547,-.378516,-.664062,.285547,.298828,-.683984,.31875,-.298828,-.683984,.31875,.225781,-.697266,.285547,-.225781,-.697266,.285547,.192578,-.697266,.205859,-.192578,-.697266,.205859,.225781,-.697266,.132812,-.225781,-.697266,.132812,.298828,-.703906,.205859,-.298828,-.703906,.205859,.298828,-.683984,.099609,-.298828,-.683984,.099609,.378516,-.664062,.132812,-.378516,-.664062,.132812,0,-.630859,.365234,0,-.697266,.298828,0,-.624219,-.577734,0,-.664062,-.272266,0,-.677344,-.159375,0,-.610938,-.657422,0,-.511328,.345312,0,-.484766,.484766,0,.464844,.763672,0,.723828,.478125,0,.703906,.059766,0,.298828,-.325391,.172656,-.478125,-.159375,-.172656,-.478125,-.159375,.265625,-.484766,-.371875,-.265625,-.484766,-.371875,.298828,-.484766,-.591016,-.298828,-.484766,-.591016,.312109,-.451562,-.757031,-.312109,-.451562,-.757031,.278906,-.444922,-.803516,-.278906,-.444922,-.803516,.152734,-.471484,-.823437,-.152734,-.471484,-.823437,0,-.491406,-.836719,.371875,-.451562,-.119531,-.371875,-.451562,-.119531,.537891,-.458203,-.033203,-.537891,-.458203,-.033203,.703906,-.378516,.126172,-.703906,-.378516,.126172,.730469,-.504687,.365234,-.730469,-.504687,.365234,.604297,-.53125,.411719,-.604297,-.53125,.411719,.418359,-.584375,.511328,-.418359,-.584375,.511328,.272266,-.624219,.644141,-.272266,-.624219,.644141,.132812,-.644141,.610938,-.132812,-.644141,.610938,.053125,-.6375,.418359,-.053125,-.6375,.418359,.139453,-.657422,.351953,-.139453,-.657422,.351953,.10625,-.650781,.258984,-.10625,-.650781,.258984,.172656,-.630859,.079687,-.172656,-.630859,.079687,.31875,-.597656,.013281,-.31875,-.597656,.013281,.418359,-.571094,.053125,-.418359,-.571094,.053125,.53125,-.551172,.159375,-.53125,-.551172,.159375,.544531,-.551172,.252344,-.544531,-.551172,.252344,.511328,-.564453,.31875,-.511328,-.564453,.31875,.365234,-.610938,.371875,-.365234,-.610938,.371875,.2125,-.644141,.398438,-.2125,-.644141,.398438,0,-.624219,-.650781,.092969,-.624219,-.610938,-.092969,-.624219,-.610938,.099609,-.604297,-.710547,-.099609,-.604297,-.710547,.053125,-.591016,-.750391,-.053125,-.591016,-.750391,0,-.584375,-.757031,0,-.6375,-.166016,0,-.630859,-.119531,.086328,-.630859,-.126172,-.086328,-.630859,-.126172,.10625,-.6375,-.192578,-.10625,-.6375,-.192578,.073047,-.630859,-.245703,-.073047,-.630859,-.245703,.338672,-.571094,-.039844,-.338672,-.571094,-.039844,.524609,-.53125,.046484,-.524609,-.53125,.046484,.617578,-.511328,.172656,-.617578,-.511328,.172656,.630859,-.557812,.31875,-.630859,-.557812,.31875,.584375,-.617578,.351953,-.584375,-.617578,.351953,.371875,-.677344,.464844,-.371875,-.677344,.464844,.265625,-.710547,.544531,-.265625,-.710547,.544531,.172656,-.723828,.524609,-.172656,-.723828,.524609,.086328,-.717187,.365234,-.086328,-.717187,.365234,.10625,-.690625,-.086328,-.10625,-.690625,-.086328,.179297,-.604297,-.378516,-.179297,-.604297,-.378516,.2125,-.584375,-.597656,-.2125,-.584375,-.597656,.225781,-.564453,-.697266,-.225781,-.564453,-.697266,.199219,-.537891,-.776953,-.199219,-.537891,-.776953,.139453,-.537891,-.790234,-.139453,-.537891,-.790234,0,-.544531,-.803516,0,-.617578,.039844,0,-.650781,.179297,.278906,-.630859,.405078,-.278906,-.630859,.405078,.139453,-.6375,.119531,-.139453,-.6375,.119531,.112891,-.644141,.179297,-.112891,-.644141,.179297,.099609,-.624219,-.584375,-.099609,-.624219,-.584375,.066406,-.6375,-.378516,-.066406,-.6375,-.378516,0,-.6375,-.378516,0,-.630859,-.278906,.079687,-.664062,-.232422,-.079687,-.664062,-.232422,.112891,-.677344,-.192578,-.112891,-.677344,-.192578,.092969,-.664062,-.112891,-.092969,-.664062,-.112891,.033203,-.664062,-.10625,-.033203,-.664062,-.10625,0,-.703906,-.172656,.039844,-.690625,-.126172,-.039844,-.690625,-.126172,.079687,-.690625,-.132812,-.079687,-.690625,-.132812,.092969,-.703906,-.192578,-.092969,-.703906,-.192578,.066406,-.683984,-.2125,-.066406,-.683984,-.2125,0,-.683984,-.245703,.219141,-.471484,-.265625,-.219141,-.471484,-.265625,.139453,-.604297,-.205859,-.139453,-.604297,-.205859,.152734,-.604297,-.265625,-.152734,-.604297,-.265625,.199219,-.471484,-.2125,-.199219,-.471484,-.2125,0,-.584375,-.74375,.039844,-.584375,-.737109,-.039844,-.584375,-.737109,.079687,-.604297,-.697266,-.079687,-.604297,-.697266,.079687,-.617578,-.630859,-.079687,-.617578,-.630859,0,-.557812,-.664062,.079687,-.564453,-.6375,-.079687,-.564453,-.6375,.079687,-.544531,-.690625,-.079687,-.544531,-.690625,.039844,-.537891,-.723828,-.039844,-.537891,-.723828,0,-.537891,-.730469,.146094,-.664062,.185938,-.146094,-.664062,.185938,.159375,-.657422,.132812,-.159375,-.657422,.132812,.285547,-.644141,.365234,-.285547,-.644141,.365234,.232422,-.657422,.358594,-.232422,-.657422,.358594,.358594,-.657422,.338672,-.358594,-.657422,.338672,.478125,-.591016,.298828,-.478125,-.591016,.298828,.498047,-.584375,.245703,-.498047,-.584375,.245703,.491406,-.577734,.166016,-.491406,-.577734,.166016,.405078,-.610938,.086328,-.405078,-.610938,.086328,.31875,-.630859,.053125,-.31875,-.630859,.053125,.192578,-.664062,.092969,-.192578,-.664062,.092969,.152734,-.664062,.252344,-.152734,-.664062,.252344,.179297,-.664062,.31875,-.179297,-.664062,.31875,.199219,-.644141,.305469,-.199219,-.644141,.305469,.166016,-.644141,.252344,-.166016,-.644141,.252344,.205859,-.644141,.10625,-.205859,-.644141,.10625,.31875,-.617578,.073047,-.31875,-.617578,.073047,.391797,-.597656,.099609,-.391797,-.597656,.099609,.464844,-.571094,.179297,-.464844,-.571094,.179297,.471484,-.571094,.239062,-.471484,-.571094,.239062,.451562,-.577734,.285547,-.451562,-.577734,.285547,.351953,-.6375,.332031,-.351953,-.6375,.332031,.239062,-.650781,.338672,-.239062,-.650781,.338672,.285547,-.6375,.345312,-.285547,-.6375,.345312,.172656,-.6375,.146094,-.172656,-.6375,.146094,.166016,-.6375,.192578,-.166016,-.6375,.192578,.092969,-.517969,.391797,-.092969,-.517969,.391797,.166016,-.524609,.564453,-.166016,-.524609,.564453,.285547,-.504687,.584375,-.285547,-.504687,.584375,.411719,-.471484,.471484,-.411719,-.471484,.471484,.577734,-.418359,.385156,-.577734,-.418359,.385156,.677344,-.391797,.345312,-.677344,-.391797,.345312,.657422,-.31875,.139453,-.657422,-.31875,.139453,.511328,-.351953,0,-.511328,-.351953,0,.371875,-.398438,-.079687,-.371875,-.398438,-.079687,0,-.245703,.763672,0,.066406,.836719,0,.571094,-.166016,0,-.159375,-.391797,0,-.391797,-.830078,0,-.292187,-.683984,0,-.272266,-.484766,0,-.239062,-.411719,.723828,-.046484,.199219,-.723828,-.046484,.199219,.730469,.039844,.272266,-.730469,.039844,.272266,.657422,.371875,.225781,-.657422,.371875,.225781,.391797,.597656,.371875,-.391797,.597656,.371875,.624219,-.059766,-.039844,-.624219,-.059766,-.039844,.504687,.139453,-.10625,-.504687,.139453,-.10625,.544531,.365234,-.006641,-.544531,.365234,-.006641,.285547,.564453,.046484,-.285547,.564453,.046484,.199219,-.345312,-.298828,-.199219,-.345312,-.298828,.152734,-.219141,-.351953,-.152734,-.219141,-.351953,.245703,-.325391,-.604297,-.245703,-.325391,-.604297,.2125,-.332031,-.425,-.2125,-.332031,-.425,.278906,-.338672,-.776953,-.278906,-.338672,-.776953,.119531,-.312109,-.644141,-.119531,-.312109,-.644141,.10625,-.305469,-.458203,-.10625,-.305469,-.458203,.139453,-.371875,-.803516,-.139453,-.371875,-.803516,.185938,-.365234,-.239062,-.185938,-.365234,-.239062,.179297,-.398438,-.192578,-.179297,-.398438,-.192578,.172656,-.425,-.146094,-.172656,-.425,-.146094,.179297,-.139453,-.332031,-.179297,-.139453,-.332031,.252344,.225781,-.265625,-.252344,.225781,-.265625,.292187,.458203,-.126172,-.292187,.458203,-.126172,.385156,.325391,.737109,-.385156,.325391,.737109,.385156,.059766,.790234,-.385156,.059766,.790234,.385156,-.199219,.723828,-.385156,-.199219,.723828,.391797,-.365234,.444922,-.391797,-.365234,.444922,.617578,-.285547,.345312,-.617578,-.285547,.345312,.537891,-.239062,.385156,-.537891,-.239062,.385156,.544531,-.046484,.597656,-.544531,-.046484,.597656,.677344,-.10625,.478125,-.677344,-.10625,.478125,.677344,.099609,.524609,-.677344,.099609,.524609,.544531,.166016,.6375,-.544531,.166016,.6375,.544531,.378516,.577734,-.544531,.378516,.577734,.677344,.305469,.458203,-.677344,.305469,.458203,.524609,.498047,.278906,-.524609,.498047,.278906,.411719,.464844,.019922,-.411719,.464844,.019922,.697266,.172656,.278906,-.697266,.172656,.278906,.345312,-.126172,-.146094,-.345312,-.126172,-.146094,.365234,.179297,-.166016,-.365234,.179297,-.166016,.757031,.199219,.345312,-.757031,.199219,.345312,.657422,.10625,-.119531,-.657422,.10625,-.119531,.883203,.278906,-.086328,-.883203,.278906,-.086328,1.089063,.365234,.046484,-1.089063,.365234,.046484,1.148828,.358594,.272266,-1.148828,.358594,.272266,1.049219,.358594,.431641,-1.049219,.358594,.431641,.869922,.265625,.405078,-.869922,.265625,.405078,.863281,.245703,.351953,-.863281,.245703,.351953,1.009375,.332031,.371875,-1.009375,.332031,.371875,1.075781,.345312,.245703,-1.075781,.345312,.245703,1.029297,.345312,.066406,-1.029297,.345312,.066406,.876563,.258984,-.033203,-.876563,.258984,-.033203,.703906,.112891,-.059766,-.703906,.112891,-.059766,.783594,.185938,.305469,-.783594,.185938,.305469,.803516,.245703,.258984,-.803516,.245703,.258984,.750391,.179297,-.019922,-.750391,.179297,-.019922,.883203,.312109,0,-.883203,.312109,0,1.009375,.378516,.079687,-1.009375,.378516,.079687,1.049219,.378516,.2125,-1.049219,.378516,.2125,.996094,.371875,.305469,-.996094,.371875,.305469,.869922,.305469,.292187,-.869922,.305469,.292187,.717187,.179297,.245703,-.717187,.179297,.245703,.710547,.232422,.146094,-.710547,.232422,.146094,.644141,.232422,.079687,-.644141,.232422,.079687,.697266,.232422,.073047,-.697266,.232422,.073047,.717187,.232422,.013281,-.717187,.232422,.013281,.690625,.232422,-.013281,-.690625,.232422,-.013281,.617578,.059766,0,-.617578,.059766,0,.610938,.146094,-.019922,-.610938,.146094,-.019922,.610938,.159375,.033203,-.610938,.159375,.033203,.677344,.179297,.172656,-.677344,.179297,.172656,.757031,.225781,.205859,-.757031,.225781,.205859,.757031,.272266,.199219,-.757031,.272266,.199219,.690625,.272266,-.013281,-.690625,.272266,-.013281,.723828,.272266,.013281,-.723828,.272266,.013281,.703906,.272266,.066406,-.703906,.272266,.066406,.650781,.272266,.079687,-.650781,.272266,.079687,.717187,.272266,.146094,-.717187,.272266,.146094,.883203,.351953,.278906,-.883203,.351953,.278906,1.009375,.411719,.292187,-1.009375,.411719,.292187,1.069141,.418359,.205859,-1.069141,.418359,.205859,1.029297,.411719,.073047,-1.029297,.411719,.073047,.889844,.358594,0,-.889844,.358594,0,.750391,.225781,-.013281,-.750391,.225781,-.013281,.810156,.292187,.245703,-.810156,.292187,.245703,.757031,.278906,.092969,-.757031,.278906,.092969,.796875,.285547,.053125,-.796875,.285547,.053125,.85,.312109,.10625,-.85,.312109,.10625,.816797,.298828,.146094,-.816797,.298828,.146094,.863281,.31875,.199219,-.863281,.31875,.199219,.896484,.325391,.159375,-.896484,.325391,.159375,.942969,.332031,.179297,-.942969,.332031,.179297,.923047,.332031,.232422,-.923047,.332031,.232422,.869922,.411719,.371875,-.869922,.411719,.371875,1.0625,.464844,.398438,-1.0625,.464844,.398438,1.162109,.425,.252344,-1.162109,.425,.252344,1.115625,.451562,.046484,-1.115625,.451562,.046484,.883203,.418359,-.073047,-.883203,.418359,-.073047,.670703,.278906,-.10625,-.670703,.278906,-.10625,.730469,.325391,.325391,-.730469,.325391,.325391],f:[[46,0,2,44],[3,1,47,45],[44,2,4,42],[5,3,45,43],[2,8,6,4],[7,9,3,5],[0,10,8,2],[9,11,1,3],[10,12,14,8],[15,13,11,9],[8,14,16,6],[17,15,9,7],[14,20,18,16],[19,21,15,17],[12,22,20,14],[21,23,13,15],[22,24,26,20],[27,25,23,21],[20,26,28,18],[29,27,21,19],[26,32,30,28],[31,33,27,29],[24,34,32,26],[33,35,25,27],[34,36,38,32],[39,37,35,33],[32,38,40,30],[41,39,33,31],[38,44,42,40],[43,45,39,41],[36,46,44,38],[45,47,37,39],[46,36,50,48],[51,37,47,49],[36,34,52,50],[53,35,37,51],[34,24,54,52],[55,25,35,53],[24,22,56,54],[57,23,25,55],[22,12,58,56],[59,13,23,57],[12,10,62,58],[63,11,13,59],[10,0,64,62],[65,1,11,63],[0,46,48,64],[49,47,1,65],[60,64,48],[49,65,61],[62,64,60],[61,65,63],[60,58,62],[63,59,61],[60,56,58],[59,57,61],[60,54,56],[57,55,61],[60,52,54],[55,53,61],[60,50,52],[53,51,61],[60,48,50],[51,49,61],[88,173,175,90],[175,174,89,90],[86,171,173,88],[174,172,87,89],[84,169,171,86],[172,170,85,87],[82,167,169,84],[170,168,83,85],[80,165,167,82],[168,166,81,83],[78,91,145,163],[146,92,79,164],[91,93,147,145],[148,94,92,146],[93,95,149,147],[150,96,94,148],[95,97,151,149],[152,98,96,150],[97,99,153,151],[154,100,98,152],[99,101,155,153],[156,102,100,154],[101,103,157,155],[158,104,102,156],[103,105,159,157],[160,106,104,158],[105,107,161,159],[162,108,106,160],[107,66,67,161],[67,66,108,162],[109,127,159,161],[160,128,110,162],[127,178,157,159],[158,179,128,160],[125,155,157,178],[158,156,126,179],[123,153,155,125],[156,154,124,126],[121,151,153,123],[154,152,122,124],[119,149,151,121],[152,150,120,122],[117,147,149,119],[150,148,118,120],[115,145,147,117],[148,146,116,118],[113,163,145,115],[146,164,114,116],[113,180,176,163],[176,181,114,164],[109,161,67,111],[67,162,110,112],[111,67,177,182],[177,67,112,183],[176,180,182,177],[183,181,176,177],[134,136,175,173],[175,136,135,174],[132,134,173,171],[174,135,133,172],[130,132,171,169],[172,133,131,170],[165,186,184,167],[185,187,166,168],[130,169,167,184],[168,170,131,185],[143,189,188,186],[188,189,144,187],[184,186,188,68],[188,187,185,68],[129,130,184,68],[185,131,129,68],[141,192,190,143],[191,193,142,144],[139,194,192,141],[193,195,140,142],[138,196,194,139],[195,197,138,140],[137,70,196,138],[197,70,137,138],[189,143,190,69],[191,144,189,69],[69,190,205,207],[206,191,69,207],[70,198,199,196],[200,198,70,197],[196,199,201,194],[202,200,197,195],[194,201,203,192],[204,202,195,193],[192,203,205,190],[206,204,193,191],[198,203,201,199],[202,204,198,200],[198,207,205,203],[206,207,198,204],[138,139,163,176],[164,140,138,176],[139,141,210,163],[211,142,140,164],[141,143,212,210],[213,144,142,211],[143,186,165,212],[166,187,144,213],[80,208,212,165],[213,209,81,166],[208,214,210,212],[211,215,209,213],[78,163,210,214],[211,164,79,215],[130,129,71,221],[71,129,131,222],[132,130,221,219],[222,131,133,220],[134,132,219,217],[220,133,135,218],[136,134,217,216],[218,135,136,216],[216,217,228,230],[229,218,216,230],[217,219,226,228],[227,220,218,229],[219,221,224,226],[225,222,220,227],[221,71,223,224],[223,71,222,225],[223,230,228,224],[229,230,223,225],[224,228,226],[227,229,225],[182,180,233,231],[234,181,183,232],[111,182,231,253],[232,183,112,254],[109,111,253,255],[254,112,110,256],[180,113,251,233],[252,114,181,234],[113,115,249,251],[250,116,114,252],[115,117,247,249],[248,118,116,250],[117,119,245,247],[246,120,118,248],[119,121,243,245],[244,122,120,246],[121,123,241,243],[242,124,122,244],[123,125,239,241],[240,126,124,242],[125,178,235,239],[236,179,126,240],[178,127,237,235],[238,128,179,236],[127,109,255,237],[256,110,128,238],[237,255,257,275],[258,256,238,276],[235,237,275,277],[276,238,236,278],[239,235,277,273],[278,236,240,274],[241,239,273,271],[274,240,242,272],[243,241,271,269],[272,242,244,270],[245,243,269,267],[270,244,246,268],[247,245,267,265],[268,246,248,266],[249,247,265,263],[266,248,250,264],[251,249,263,261],[264,250,252,262],[233,251,261,279],[262,252,234,280],[255,253,259,257],[260,254,256,258],[253,231,281,259],[282,232,254,260],[231,233,279,281],[280,234,232,282],[66,107,283,72],[284,108,66,72],[107,105,285,283],[286,106,108,284],[105,103,287,285],[288,104,106,286],[103,101,289,287],[290,102,104,288],[101,99,291,289],[292,100,102,290],[99,97,293,291],[294,98,100,292],[97,95,295,293],[296,96,98,294],[95,93,297,295],[298,94,96,296],[93,91,299,297],[300,92,94,298],[307,308,327,337],[328,308,307,338],[306,307,337,335],[338,307,306,336],[305,306,335,339],[336,306,305,340],[88,90,305,339],[305,90,89,340],[86,88,339,333],[340,89,87,334],[84,86,333,329],[334,87,85,330],[82,84,329,331],[330,85,83,332],[329,335,337,331],[338,336,330,332],[329,333,339,335],[340,334,330,336],[325,331,337,327],[338,332,326,328],[80,82,331,325],[332,83,81,326],[208,341,343,214],[344,342,209,215],[80,325,341,208],[342,326,81,209],[78,214,343,345],[344,215,79,346],[78,345,299,91],[300,346,79,92],[76,323,351,303],[352,324,76,303],[303,351,349,77],[350,352,303,77],[77,349,347,304],[348,350,77,304],[304,347,327,308],[328,348,304,308],[325,327,347,341],[348,328,326,342],[295,297,317,309],[318,298,296,310],[75,315,323,76],[324,316,75,76],[301,357,355,302],[356,358,301,302],[302,355,353,74],[354,356,302,74],[74,353,315,75],[316,354,74,75],[291,293,361,363],[362,294,292,364],[363,361,367,365],[368,362,364,366],[365,367,369,371],[370,368,366,372],[371,369,375,373],[376,370,372,374],[313,377,373,375],[374,378,314,376],[315,353,373,377],[374,354,316,378],[353,355,371,373],[372,356,354,374],[355,357,365,371],[366,358,356,372],[357,359,363,365],[364,360,358,366],[289,291,363,359],[364,292,290,360],[73,359,357,301],[358,360,73,301],[283,285,287,289],[288,286,284,290],[283,289,359,73],[360,290,284,73],[72,283,73],[73,284,72],[293,295,309,361],[310,296,294,362],[309,311,367,361],[368,312,310,362],[311,381,369,367],[370,382,312,368],[313,375,369,381],[370,376,314,382],[347,349,385,383],[386,350,348,384],[317,383,385,319],[386,384,318,320],[297,299,383,317],[384,300,298,318],[299,343,341,383],[342,344,300,384],[341,347,383],[384,348,342],[299,345,343],[344,346,300],[313,321,379,377],[380,322,314,378],[315,377,379,323],[380,378,316,324],[319,385,379,321],[380,386,320,322],[349,351,379,385],[380,352,350,386],[323,379,351],[352,380,324],[399,387,413,401],[414,388,400,402],[399,401,403,397],[404,402,400,398],[397,403,405,395],[406,404,398,396],[395,405,407,393],[408,406,396,394],[393,407,409,391],[410,408,394,392],[391,409,411,389],[412,410,392,390],[409,419,417,411],[418,420,410,412],[407,421,419,409],[420,422,408,410],[405,423,421,407],[422,424,406,408],[403,425,423,405],[424,426,404,406],[401,427,425,403],[426,428,402,404],[401,413,415,427],[416,414,402,428],[317,319,443,441],[444,320,318,442],[319,389,411,443],[412,390,320,444],[309,317,441,311],[442,318,310,312],[381,429,413,387],[414,430,382,388],[411,417,439,443],[440,418,412,444],[437,445,443,439],[444,446,438,440],[433,445,437,435],[438,446,434,436],[431,447,445,433],[446,448,432,434],[429,447,431,449],[432,448,430,450],[413,429,449,415],[450,430,414,416],[311,447,429,381],[430,448,312,382],[311,441,445,447],[446,442,312,448],[441,443,445],[446,444,442],[415,449,451,475],[452,450,416,476],[449,431,461,451],[462,432,450,452],[431,433,459,461],[460,434,432,462],[433,435,457,459],[458,436,434,460],[435,437,455,457],[456,438,436,458],[437,439,453,455],[454,440,438,456],[439,417,473,453],[474,418,440,454],[427,415,475,463],[476,416,428,464],[425,427,463,465],[464,428,426,466],[423,425,465,467],[466,426,424,468],[421,423,467,469],[468,424,422,470],[419,421,469,471],[470,422,420,472],[417,419,471,473],[472,420,418,474],[457,455,479,477],[480,456,458,478],[477,479,481,483],[482,480,478,484],[483,481,487,485],[488,482,484,486],[485,487,489,491],[490,488,486,492],[463,475,485,491],[486,476,464,492],[451,483,485,475],[486,484,452,476],[451,461,477,483],[478,462,452,484],[457,477,461,459],[462,478,458,460],[453,473,479,455],[480,474,454,456],[471,481,479,473],[480,482,472,474],[469,487,481,471],[482,488,470,472],[467,489,487,469],[488,490,468,470],[465,491,489,467],[490,492,466,468],[463,491,465],[466,492,464],[391,389,503,501],[504,390,392,502],[393,391,501,499],[502,392,394,500],[395,393,499,497],[500,394,396,498],[397,395,497,495],[498,396,398,496],[399,397,495,493],[496,398,400,494],[387,399,493,505],[494,400,388,506],[493,501,503,505],[504,502,494,506],[493,495,499,501],[500,496,494,502],[495,497,499],[500,498,496],[313,381,387,505],[388,382,314,506],[313,505,503,321],[504,506,314,322],[319,321,503,389],[504,322,320,390]],alphas:["studio_alphas_crack_burst","studio_alphas_hairline_cracks","studio_alphas_split_crack","studio_alphas_bricks","studio_alphas_dot_grid","studio_alphas_knurl","studio_alphas_waves","studio_alphas_hex_bolt","studio_alphas_rivet_ring","studio_alphas_rivet_row","studio_alphas_round_rivet","studio_alphas_dragon_scales","studio_alphas_fine_scales","studio_alphas_fish_scales","studio_alphas_hex_plates","studio_alphas_cross_stitch","studio_alphas_dashed_seam","studio_alphas_slanted_stitch","studio_alphas_zigzag_stitch"],az:160};var yh="data:image/png;base64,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";var Mh="data:image/webp;base64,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";function u0(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#1b1a19",e.fillRect(0,0,256,256);let n=e.createRadialGradient(256*.42,256*.36,256*.02,256*.5,256*.5,256*.5);n.addColorStop(0,"#f2efea"),n.addColorStop(.28,"#cfcac3"),n.addColorStop(.62,"#8f8a84"),n.addColorStop(.88,"#4a4744"),n.addColorStop(1,"#2a2826"),e.fillStyle=n,e.beginPath(),e.arc(256/2,256/2,256/2,0,7),e.fill(),n=e.createRadialGradient(256*.7,256*.78,0,256*.7,256*.78,256*.32),n.addColorStop(0,"rgba(150,175,210,.28)"),n.addColorStop(1,"rgba(150,175,210,0)"),e.fillStyle=n,e.beginPath(),e.arc(256/2,256/2,256/2,0,7),e.fill();let s=new ts(t);return s.colorSpace=Pe,s}function bh(i){let t=i.canvas,e=i.box,n=i.clay,s=new Ma({canvas:t,antialias:!0,alpha:!i.background});i.background!==void 0&&s.setClearColor(i.background,1);let r=new Ji,a=new Ue(30,1,.1,50),o=new Pn;r.add(o);let l=new gn,c=new Fe(n.pos,3),u=new Fe(n.nor,3);c.setUsage(gs),u.setUsage(gs),l.setAttribute("position",c),l.setAttribute("normal",u),l.setIndex(new Fe(n.idx,1));let f=null;i.colours&&(dh(n),f=new Fe(n.rgb,4,!0),f.setUsage(gs),l.setAttribute("color",f));let h=new Je(l,new ss({matcap:i.matcap,vertexColors:!!f}));h.frustumCulled=!1,o.add(h),i.pose(o,a);let m=o.quaternion.clone(),_="http://www.w3.org/2000/svg",v=document.createElementNS(_,"svg");v.setAttribute("class","bb-ring"),v.setAttribute("aria-hidden","true");let d=document.createElementNS(_,"path"),p=document.createElementNS(_,"path"),T=document.createElementNS(_,"circle");T.setAttribute("r",i.dot||2),[d,p,T].forEach(D=>v.appendChild(D)),t.parentNode.insertBefore(v,t.nextSibling);let A=!1,S={name:"",def:null,strength:.5,alpha:null},E=1,M=1,g=!1,b=0,P=1,R=1,I=!1;function N(){if(n.commit()||i._all){let D=i._all;i._all=!1;let F=n.runs(n.dirtyP),k=n.runs(n.dirtyN);D||(F.forEach(j=>c.addUpdateRange(j[0]*3,j[1]*3)),k.forEach(j=>u.addUpdateRange(j[0]*3,j[1]*3))),c.needsUpdate=u.needsUpdate=!0,g=!0}f&&n.changedC&&(n.changedC=!1,n.runs(n.dirtyC).forEach(D=>f.addUpdateRange(D[0]*4,D[1]*4)),f.needsUpdate=!0,g=!0)}function L(){g=!1,I||s.render(r,a)}function O(){g=!0,b||(b=requestAnimationFrame(x))}function U(D){R=D,s.setPixelRatio(D),s.setSize(E,M,!1)}function K(){let D=Math.max(1,t.clientWidth||i.w),F=Math.max(1,t.clientHeight||i.h),k=t.getBoundingClientRect(),j=k.width?k.width/D:1;E=D,M=F,P=Math.min(1.5,window.devicePixelRatio||1)*j,i.lens(a,D/F),U(P),lt(),L()}let V=new J,Q=new Ze,H=new J,q=new J,ct=new re,ht=new re,rt=null;function Y(D,F){return V.set((D-rt.left)/rt.width*2-1,-((F-rt.top)/rt.height)*2+1,.5).applyMatrix4(a.projectionMatrixInverse).applyMatrix4(a.matrixWorld),H.setFromMatrixPosition(a.matrixWorld),o.updateMatrixWorld(),ct.copy(o.matrixWorld).invert(),V.applyMatrix4(ct),H.applyMatrix4(ct),V.sub(H).normalize(),V}function nt(D,F){let k=Y(D,F),j=n.pick(H.x,H.y,H.z,k.x||1e-12,k.y||1e-12,k.z||1e-12);return j?(j.view=[-k.x,-k.y,-k.z],j.depth=at(j.p),j.R=i.radius(j.depth,a),j.px=j.R*a.projectionMatrix.elements[5]*rt.height/2/j.depth,j):null}function at(D){return-q.set(D[0],D[1],D[2]).applyMatrix4(o.matrixWorld).applyMatrix4(a.matrixWorldInverse).z}function mt(){ht.copy(a.matrixWorldInverse).multiply(o.matrixWorld);let D=ht.elements;return{r:[D[0],D[4],D[8]],u:[D[1],D[5],D[9]]}}function lt(){A&&(A=!1,v.style.display="none")}function Nt(D,F,k){let j=D.n,pt=Math.abs(j[0])<.8?[0,j[2],-j[1]]:[-j[2],0,j[0]],C=Math.hypot(pt[0],pt[1],pt[2]),X=pt.map(ut=>ut/C),et=[j[1]*X[2]-j[2]*X[1],j[2]*X[0]-j[0]*X[2],j[0]*X[1]-j[1]*X[0]],ot="";for(let ut=0;ut<k;ut++){let gt=ut/k*Math.PI*2,It=Math.cos(gt)*F,it=Math.sin(gt)*F;q.set(D.p[0]+X[0]*It+et[0]*it,D.p[1]+X[1]*It+et[1]*it,D.p[2]+X[2]*It+et[2]*it).applyMatrix4(ht),ot+=(ut?"L":"M")+((q.x+1)/2*E).toFixed(1)+" "+((1-q.y)/2*M).toFixed(1)}return ot+"Z"}function ne(D,F){if(!D){lt(),t.style.cursor="";return}ht.copy(a.projectionMatrix).multiply(a.matrixWorldInverse).multiply(o.matrixWorld),F=F||D.R,d.setAttribute("d",Nt(D,F,40)),i.inner&&p.setAttribute("d",Nt(D,F*S.strength,28)),q.set(D.p[0],D.p[1],D.p[2]).applyMatrix4(ht),T.setAttribute("cx",((q.x+1)/2*E).toFixed(1)),T.setAttribute("cy",((1-q.y)/2*M).toFixed(1)),A||(A=!0,v.style.display="block"),t.style.cursor!=="none"&&(t.style.cursor="none")}function Rt(){let D=i.ringColour?S.def.c.map(F=>Math.round(F*255)):[255,255,255];v.style.setProperty("--rc","rgb("+D+")")}let Ct=0,wt=[],Et=null,Kt=null,kt=null,pe=1,zt=null,ce=null,de=0,ye=0,Ae=0,Ne=0,z=null,be=null,jt=0,ee=0,ft=4;function he(D){let F=Kt?[D.p[0]-Kt[0],D.p[1]-Kt[1],D.p[2]-Kt[2]]:[0,0,0];rl(n,kt,D.p,D.R,pe*S.strength*(i.gain||1),D.view,F),Kt=D.p}function Lt(){let D=performance.now(),F=null;for(;wt.length;){let k=wt[0];if(!Et){Et={x:k.x,y:k.y},wt.shift(),F=nt(Et.x,Et.y),F&&(ft=Math.max(1.5,F.px*.22),he(F));continue}let j=k.x-Et.x,pt=k.y-Et.y,C=Math.hypot(j,pt),X=wt.length>24?ft*2:ft;if(C<X){wt.shift();continue}Et.x+=j/C*X,Et.y+=pt/C*X;let et=nt(Et.x,Et.y);if(et?(ft=Math.max(1.5,et.px*.22),F=et,kt.k==="hook"||kt.k==="nudge"||kt.k.indexOf("smear")===0?Ot(et):he(et)):Kt=null,performance.now()-D>11)break}return F}function Ot(D){if(!Kt){Kt=D.p;return}if(kt.k!=="hook"){he(D);return}let F=Kt,k=at(F),j=w(Et.x,Et.y,k),pt=[j[0]-F[0],j[1]-F[1],j[2]-F[2]];rl(n,kt,F,D.R,S.strength,D.view,pt),Kt=j}function w(D,F,k){let j=Y(D,F).clone(),pt=H.clone(),C=k/at([pt.x+j.x,pt.y+j.y,pt.z+j.z]);return[pt.x+j.x*C,pt.y+j.y*C,pt.z+j.z*C]}function x(D){b=0,rt=t.getBoundingClientRect();let F=performance.now(),k=null,j=0;if(Ct===2&&wt.length){let X=wt[wt.length-1];wt.length=0,Q.setFromAxisAngle(V.set(0,1,0),(X.x-de)*.008),o.quaternion.premultiply(Q),Q.setFromAxisAngle(V.set(1,0,0),(X.y-ye)*.008),o.quaternion.premultiply(Q),de=X.x,ye=X.y,o.updateMatrixWorld(),g=!0}else if(Ct===1&&zt&&wt.length){let X=wt[wt.length-1];wt.length=0;let et=w(X.x,X.y,zt.dep),ot=[et[0]-zt.p0[0],et[1]-zt.p0[1],et[2]-zt.p0[2]];xh(n,kt,zt,ot,(X.x-Ae)*.012*pe),k=ce,kt.k!=="twist"&&(k=Object.assign({},ce,{p:[ce.p[0]+ot[0],ce.p[1]+ot[1],ce.p[2]+ot[2]]})),j=zt.R}else if(Ct===1&&kt.k==="stamp"&&wt.length){let X=wt[wt.length-1];wt.length=0;let et=X.x-Ae,ot=Ne-X.y,ut=Math.hypot(et,ot);if(j=ce.R*Math.max(1,ut/ce.px),S.alpha){let gt=mt();vh(n,S.alpha,ce.p,j,pe*S.strength,ce.view,gt.r,gt.u,ut>6?Math.atan2(ot,et):0)}k=ce}else Ct===1&&!zt&&kt.k!=="stamp"?(k=Lt(),!k&&Et&&(k=nt(Et.x,Et.y))):!Ct&&z&&(k=nt(z.x,z.y),z=null,ne(k),k=null);k?ne(k,j||k.R*(kt.r||1)):Ct===2&&lt(),N();let pt=performance.now()-F,C=g;if(g&&L(),Ct&&C){let X=ee?D-ee:0;ee=D,X>30&&X<700&&pt<X*.5?++jt>3&&R>P*.45&&(jt=0,U(Math.max(P*.45,R*.72)),L()):X&&(jt=Math.max(0,jt-1))}wt.length&&!b&&(b=requestAnimationFrame(x))}function G(D){if(Ct===3)return;let F=D.getCoalescedEvents?D.getCoalescedEvents():[];Ct===1&&!zt&&F.length>1?F.forEach(k=>wt.push({x:k.clientX,y:k.clientY})):wt.push({x:D.clientX,y:D.clientY}),wt.length>200&&wt.splice(1,wt.length-100),b||(b=requestAnimationFrame(x))}function st(D,F){rt=t.getBoundingClientRect();let k=nt(D.clientX,D.clientY);return de=Ae=D.clientX,ye=Ne=D.clientY,wt=[],Et=Kt=zt=null,ee=jt=0,k?(kt=D.shiftKey?il("Smooth"):S.def,pe=D.ctrlKey||D.metaKey||i.invert&&i.invert()?-1:1,Ct=1,ce=k,e.classList.add("sculpting"),n.begin(),kt.pre&&mh(n),kt.k==="set"&&n.sets++,["grab","twist","edge"].indexOf(kt.k)>=0?(zt=_h(n,kt,k.p,k.R,k.view),zt?(zt.dep=k.depth,zt.p0=k.p):(Ct=3,i.onMiss&&i.onMiss(kt))):G(D),i.onStroke&&i.onStroke(!0),i.onUse&&!F&&i.onUse(),k):(Ct=2,e.classList.add("turning"),lt(),k)}function tt(){if(!Ct)return;let D=Ct;for(let F=0;F<400&&wt.length&&Ct===1;F++)cancelAnimationFrame(b),x(performance.now());Ct=0,zt=null,wt=[],e.classList.remove("sculpting","turning"),R!==P&&(U(P),L()),D!==2&&i.onStroke&&i.onStroke(!1)}if(t.addEventListener("pointerdown",function(D){if(!(D.button>1||Ct||i.canStart&&!i.canStart(D))){D.button===1&&D.preventDefault(),be=D.pointerId;try{t.setPointerCapture(be)}catch{}D.button===1?(Ct=2,wt=[],de=D.clientX,ye=D.clientY,e.classList.add("turning"),lt()):st(D)}}),t.addEventListener("pointermove",function(D){if(Ct){D.pointerId===be&&G(D);return}D.pointerType!=="touch"&&(z={x:D.clientX,y:D.clientY},b||(b=requestAnimationFrame(x)))}),["pointerup","pointercancel","lostpointercapture"].forEach(D=>t.addEventListener(D,function(F){F.pointerId===be&&(tt(),F.pointerType==="touch"&&lt())})),t.addEventListener("pointerleave",function(){Ct||(z=null,lt())}),t.addEventListener("contextmenu",function(D){D.preventDefault()}),i.scrollPast&&t.addEventListener("touchstart",function(D){let F=D.touches[0];i.canStart&&!i.canStart(D)||(rt=t.getBoundingClientRect(),D.touches.length===1&&nt(F.clientX,F.clientY)&&D.preventDefault())},{passive:!1}),t.addEventListener("webglcontextlost",function(D){D.preventDefault(),I=!0}),t.addEventListener("webglcontextrestored",function(){I=!1,i._all=!0,c.needsUpdate=u.needsUpdate=!0,O()}),window.ResizeObserver){let D=!0;new ResizeObserver(function(){if(D){D=!1;return}K()}).observe(i.watch||e)}else window.addEventListener("resize",K);let dt={setBrush(D,F){S.name=D,S.def=il(D,F),S.alpha=null,Rt(),F&&i.alpha&&i.alpha(F,k=>{S.def.alpha===F&&(S.alpha=k)})},setStrength(D){S.strength=D},resize:K,end:tt,note(){return S.def.note||""},reset(){tt(),n.reset(),f&&ph(n),o.quaternion.copy(m),o.updateMatrixWorld(),i._all=!0,lt(),N(),L()},ready(){return!S.def.alpha||!!S.alpha},_stroke(D,F,k){let j=t.getBoundingClientRect(),pt=C=>({clientX:j.left+j.width*(D[0]+(F[0]-D[0])*C),clientY:j.top+j.height*(D[1]+(F[1]-D[1])*C),pointerId:-1});st(pt(0),!0);for(let C=1;C<=(k||12);C++)G(pt(C/(k||12))),cancelAnimationFrame(b),x(performance.now());tt()},_mark(){this._m=n.pos.slice(),this._k=n.rgb?n.rgb.slice():null},_since(){let D=0;for(let F=0;F<n.pos.length;F++)D=Math.max(D,Math.abs(n.pos[F]-this._m[F]));return D},_tinted(){let D=0;if(this._k)for(let F=0;F<n.rgb.length;F++)n.rgb[F]!==this._k[F]&&D++;return D},_moved(){let D=0;for(let F=0;F<n.pos.length;F++)D=Math.max(D,Math.abs(n.pos[F]-n.base[F]));return D},_bad(){let D=0;for(let F=0;F<n.pos.length;F++)(!isFinite(n.pos[F])||!isFinite(n.nor[F]))&&D++;return D},_verts:n.N,_ratio(){return[R,P]},_gl(){let D=s.getContext(),F=D.getExtension("WEBGL_debug_renderer_info");return D.getParameter(F?F.UNMASKED_RENDERER_WEBGL:D.RENDERER)}};return dt.setBrush(i.brush||"Draw"),K(),dt}function d0(i,t,e){e=e||{};let n=.24,s=bh({canvas:t,box:i,clay:new Ms(ah(6)),matcap:u0(),brush:e.brush,invert:e.invertDefault,onUse:e.onUse,onStroke:e.onStroke,dot:0,pose(r,a){r.rotation.set(.35,-.5,0),r.updateMatrixWorld(),a.position.set(0,0,4.6)},lens(r,a){r.aspect=a,r.position.z=a<1?4.6/a*.9:4.6,r.updateProjectionMatrix(),r.updateMatrixWorld()},radius(){return n}});return s.setSize=r=>{n=r},s}function Sh(i,t){let e=new Image;e.onload=function(){t(e)},e.src=i}function Aa(i){Sh(yh,function(t){let e;try{let n=new Te(t);n.colorSpace=Pe,n.needsUpdate=!0;let s=i.level||(window.matchMedia&&matchMedia("(pointer:coarse)").matches?3:4),r=new Ms(oh(Tn.v,Tn.f,s)),a=new re().fromArray(Tn.view).transpose(),o=new J(0,0,0).applyMatrix4(a),l=Tn.region;e=bh(Object.assign({},i,{clay:r,matcap:n,colours:!0,background:4144959,gain:2,inner:!0,ringColour:!0,scrollPast:!0,pose(c,u){c.position.copy(o),c.quaternion.setFromRotationMatrix(a),c.updateMatrixWorld(),u.updateMatrixWorld()},lens(c){let u=l[2]/i.w,f=l[3]/i.h,h=(2*(l[0]-i.x)+l[2])/i.w-1,m=1-(2*(l[1]-i.y)+l[3])/i.h,_=Tn.p[0]*u,v=Tn.p[1]*f,d=.02,p=50;c.projectionMatrix.set(_,0,-h,0,0,v,-m,0,0,0,-(p+d)/(p-d),-2*p*d/(p-d),0,0,-1,0),c.projectionMatrixInverse.copy(c.projectionMatrix).invert()},radius(c){return i.px*c*2/(Tn.p[1]*l[3])},alpha(c,u){let f=Tn.alphas.indexOf(c),h=Tn.az;if(f<0)return;let m=function(_){let v=document.createElement("canvas");v.width=v.height=h;let d=v.getContext("2d");d.drawImage(_,0,f*h,h,h,0,0,h,h);let p=d.getImageData(0,0,h,h).data,T=new Uint8Array(h*h);for(let S=0;S<T.length;S++)T[S]=p[S*4];let A=[{size:h,data:T}];for(let S=0;S<3;S++){let E=A[S],M=E.size>>1,g=new Uint8Array(M*M);for(let b=0;b<M;b++)for(let P=0;P<M;P++){let R=(b*E.size+P)*2;g[b*M+P]=(E.data[R]+E.data[R+1]+E.data[R+E.size]+E.data[R+E.size+1])/4}A.push({size:M,data:g})}u(A)};Aa.sheet?m(Aa.sheet):Sh(Mh,function(_){Aa.sheet=_,m(_)})}}))}catch(n){i.fail&&i.fail(n);return}i.then(e)})}window.BBSculpt={mount:d0,mountStage:Aa};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
