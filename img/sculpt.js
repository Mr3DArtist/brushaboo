(()=>{var Vl=0,io=1,Gl=2;var as=1,Hl=2,Ii=3,Xn=0,Be=1,xn=2,ii=0,Pi=1,so=2,ro=3,ao=4,Wl=5;var si=100,Xl=101,ql=102,Yl=103,Zl=104,Jl=200,$l=201,Kl=202,Ql=203,oo=204,lo=205,jl=206,tc=207,ec=208,nc=209,ic=210,sc=211,rc=212,ac=213,oc=214,Ks=0,Qs=1,js=2,bi=3,tr=4,er=5,nr=6,ir=7,co=0,lc=1,cc=2,vn=0,ho=1,uo=2,fo=3,po=4,mo=5,go=6,_o=7;var xo=300,Ln=301,qn=302,os=303,ls=304,sr=1e3,un=1001,rr=1002,ue=1003,Pr=1004;var vo=1005;var Fe=1006,hc=1007;var ri=1008;var He=1009,yo=1010,Mo=1011,Li=1012,Lr=1013,rn=1014,$e=1015,an=1016,Nr=1017,Dr=1018,ai=1020,So=35902,bo=35899,To=1021,Ao=1022,on=1023,fn=1026,yn=1027,wo=1028,Ur=1029,Yn=1030,Fr=1031;var Or=1033,cs=33776,hs=33777,us=33778,ds=33779,Br=35840,zr=35841,kr=35842,Vr=35843,Gr=36196,Hr=37492,Wr=37496,Xr=37488,qr=37489,fs=37490,Yr=37491,Zr=37808,Jr=37809,$r=37810,Kr=37811,Qr=37812,jr=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,aa=37820,oa=37821,la=36492,ca=36494,ha=36495,ua=36283,da=36284,ps=36285,fa=36286;var Vi=2300,ar=2301,Js=2302,Ka=2303,Qa=2400,ja=2401,to=2402;var uc=3200;var pa=0,dc=1,Nn="",Ne="srgb",Gi="srgb-linear",Hi="linear",te="srgb";var $s=7680;var fc=519,pc=512,mc=513,gc=514,Eo=515,_c=516,xc=517,Ro=518,Co=519,vc=35044,ms=35048;var Io="300 es",qe=2e3,Wi=2001;function Eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Rh.Float16Array=Float16Array);function Ch(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yc(){let i=Xi("canvas");return i.style.display="block",i}var _l={},Ti=null;function Po(...i){let t="THREE."+i.shift();Ti?Ti("log",t,...i):console.log(t,...i)}function Mc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Mc(i);let t="THREE."+i.shift();if(Ti)Ti("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=Mc(i);let t="THREE."+i.shift();if(Ti)Ti("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){let t=i.join(" ");t in _l||(_l[t]=!0,Ft(...i))}function Sc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bc={[Ks]:Ks,[js]:nr,[tr]:tr,[bi]:er,[Qs]:Qs,[nr]:js,[ir]:ir,[er]:bi},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ra=Math.PI/180,or=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Ih(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lh(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oo=class Oo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oo.prototype.isVector2=!0;var Zt=Oo,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==g||h!==_){let p=l*u+c*g+h*_+d*y;p<0&&(u=-u,g=-g,_=-_,y=-y,p=-p);let f=1-o;if(p<.9995){let S=Math.acos(p),E=Math.sin(S);f=Math.sin(f*S)/E,o=Math.sin(o*S)/E,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,d=d*f+y*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,d=d*f+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*g-c*u,t[e+1]=l*_+h*u+c*d-o*g,t[e+2]=c*_+h*g+o*u-l*d,t[e+3]=h*_-o*d-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*g*_,this._y=c*g*d-u*h*_,this._z=c*h*_+u*g*d,this._w=c*h*d-u*g*_;break;case"YXZ":this._x=u*h*d+c*g*_,this._y=c*g*d-u*h*_,this._z=c*h*_-u*g*d,this._w=c*h*d+u*g*_;break;case"ZXY":this._x=u*h*d-c*g*_,this._y=c*g*d+u*h*_,this._z=c*h*_+u*g*d,this._w=c*h*d-u*g*_;break;case"ZYX":this._x=u*h*d-c*g*_,this._y=c*g*d+u*h*_,this._z=c*h*_-u*g*d,this._w=c*h*d+u*g*_;break;case"YZX":this._x=u*h*d+c*g*_,this._y=c*g*d+u*h*_,this._z=c*h*_-u*g*d,this._w=c*h*d-u*g*_;break;case"XZY":this._x=u*h*d-c*g*_,this._y=c*g*d-u*h*_,this._z=c*h*_+u*g*d,this._w=c*h*d+u*g*_;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bo=class Bo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bo.prototype.isVector3=!0;var Z=Bo,Ia=new Z,xl=new Ze,zo=class zo{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],g=n[5],_=n[8],y=s[0],p=s[3],f=s[6],S=s[1],E=s[4],b=s[7],R=s[2],M=s[5],m=s[8];return r[0]=a*y+o*S+l*R,r[3]=a*p+o*E+l*M,r[6]=a*f+o*b+l*m,r[1]=c*y+h*S+d*R,r[4]=c*p+h*E+d*M,r[7]=c*f+h*b+d*m,r[2]=u*y+g*S+_*R,r[5]=u*p+g*E+_*M,r[8]=u*f+g*b+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*d+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zo.prototype.isMatrix3=!0;var Bt=zo,Pa=new Bt,vl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Hi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:t,whitePoint:n,transfer:Hi,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:te,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var qt=Nh();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ci,lr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ci===void 0&&(ci=Xi("canvas")),ci.width=t.width,ci.height=t.height;let s=ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ci}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Xi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dh=0,Ai=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?lr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Uh=0,Na=new Z,Oe=class i extends pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Fe,a=ri,o=on,l=He,c=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=gs(),this.name="",this.source=new Ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=xo;Oe.DEFAULT_ANISOTROPY=1;var ko=class ko{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],g=l[5],_=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(g+1)/2,R=(f+1)/2,M=(h+u)/4,m=(d+y)/4,T=(_+p)/4;return E>b&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=m/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(d-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ko.prototype.isVector4=!0;var le=ko,cr=class extends pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ai(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends cr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qi=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hr=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ir=class Ir{constructor(t,e,n,s,r,a,o,l,c,h,d,u,g,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,g,_,y,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,g,_,y,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=g,f[7]=_,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ir().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hi.setFromMatrixColumn(t,0).length(),r=1/hi.setFromMatrixColumn(t,1).length(),a=1/hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=g+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*d,_=c*h,y=c*d;e[0]=u+y*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*d,_=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*d,_=o*h,y=o*d;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=_*d+g,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=g*d-_,e[2]=_*d-g,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fh,t,Oh)}lookAt(t,e,n){let s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Un.crossVectors(n,ze),Un.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Un.crossVectors(n,ze)),Un.normalize(),Ts.crossVectors(ze,Un),s[0]=Un.x,s[4]=Ts.x,s[8]=ze.x,s[1]=Un.y,s[5]=Ts.y,s[9]=ze.y,s[2]=Un.z,s[6]=Ts.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],g=n[13],_=n[2],y=n[6],p=n[10],f=n[14],S=n[3],E=n[7],b=n[11],R=n[15],M=s[0],m=s[4],T=s[8],N=s[12],w=s[1],D=s[5],U=s[9],I=s[13],O=s[2],V=s[6],B=s[10],G=s[14],j=s[3],X=s[7],K=s[11],nt=s[15];return r[0]=a*M+o*w+l*O+c*j,r[4]=a*m+o*D+l*V+c*X,r[8]=a*T+o*U+l*B+c*K,r[12]=a*N+o*I+l*G+c*nt,r[1]=h*M+d*w+u*O+g*j,r[5]=h*m+d*D+u*V+g*X,r[9]=h*T+d*U+u*B+g*K,r[13]=h*N+d*I+u*G+g*nt,r[2]=_*M+y*w+p*O+f*j,r[6]=_*m+y*D+p*V+f*X,r[10]=_*T+y*U+p*B+f*K,r[14]=_*N+y*I+p*G+f*nt,r[3]=S*M+E*w+b*O+R*j,r[7]=S*m+E*D+b*V+R*X,r[11]=S*T+E*U+b*B+R*K,r[15]=S*N+E*I+b*G+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],g=t[14],_=t[3],y=t[7],p=t[11],f=t[15],S=l*g-c*u,E=o*g-c*d,b=o*u-l*d,R=a*g-c*h,M=a*u-l*h,m=a*d-o*h;return e*(y*S-p*E+f*b)-n*(_*S-p*R+f*M)+s*(_*E-y*R+f*m)-r*(_*b-y*M+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],g=t[11],_=t[12],y=t[13],p=t[14],f=t[15],S=e*o-n*a,E=e*l-s*a,b=e*c-r*a,R=n*l-s*o,M=n*c-r*o,m=s*c-r*l,T=h*y-d*_,N=h*p-u*_,w=h*f-g*_,D=d*p-u*y,U=d*f-g*y,I=u*f-g*p,O=S*I-E*U+b*D+R*w-M*N+m*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*I-l*U+c*D)*V,t[1]=(s*U-n*I-r*D)*V,t[2]=(y*m-p*M+f*R)*V,t[3]=(u*M-d*m-g*R)*V,t[4]=(l*w-a*I-c*N)*V,t[5]=(e*I-s*w+r*N)*V,t[6]=(p*b-_*m-f*E)*V,t[7]=(h*m-u*b+g*E)*V,t[8]=(a*U-o*w+c*T)*V,t[9]=(n*w-e*U-r*T)*V,t[10]=(_*M-y*b+f*S)*V,t[11]=(d*b-h*M-g*S)*V,t[12]=(o*N-a*D-l*T)*V,t[13]=(e*D-n*N+s*T)*V,t[14]=(y*E-_*R-p*S)*V,t[15]=(h*R-d*E+u*S)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,g=r*h,_=r*d,y=a*h,p=a*d,f=o*d,S=l*c,E=l*h,b=l*d,R=n.x,M=n.y,m=n.z;return s[0]=(1-(y+f))*R,s[1]=(g+b)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(g-b)*M,s[5]=(1-(u+f))*M,s[6]=(p+S)*M,s[7]=0,s[8]=(_+E)*m,s[9]=(p-S)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hi.set(s[0],s[1],s[2]).length(),o=hi.set(s[4],s[5],s[6]).length(),l=hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),je.copy(this);let c=1/a,h=1/o,d=1/l;return je.elements[0]*=c,je.elements[1]*=c,je.elements[2]*=c,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=d,je.elements[9]*=d,je.elements[10]*=d,e.setFromRotationMatrix(je),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===qe)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Wi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qe,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===qe)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Wi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ir.prototype.isMatrix4=!0;var oe=Ir,hi=new Z,je=new oe,Fh=new Z(0,0,0),Oh=new Z(1,1,1),Un=new Z,Ts=new Z,ze=new Z,Ml=new oe,Sl=new Ze,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Yi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bh=0,bl=new Z,ui=new Ze,Tn=new oe,As=new Z,Oi=new Z,zh=new Z,kh=new Ze,Tl=new Z(1,0,0),Al=new Z(0,1,0),wl=new Z(0,0,1),El={type:"added"},Vh={type:"removed"},di={type:"childadded",child:null},Da={type:"childremoved",child:null},Ua=!0,Fa=!0,mn=class i extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new zn,n=new Ze,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Bt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ua,this.matrixWorldAutoUpdate=Fa,this.matrixWorldNeedsUpdate=!1,this.layers=new Yi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?As.copy(t):As.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Oi,As,this.up):Tn.lookAt(As,Oi,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(Tn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(El),di.child=t,this.dispatchEvent(di),di.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vh),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(El),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,t,zh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,kh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fa=t}};mn.DEFAULT_UP=new Z(0,1,0);var Cn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gh={type:"move"},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},Kn={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Ih(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oa(a,r,t+1/3),this.g=Oa(a,r,t),this.b=Oa(a,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return qt.workingToColorSpace(Re.copy(this),t),Math.round(Yt(Re.r*255,0,255))*65536+Math.round(Yt(Re.g*255,0,255))*256+Math.round(Yt(Re.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ne){qt.workingToColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(tn),this.setHSL(tn.h+t,tn.s+e,tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(tn),t.getHSL(Kn),tn.s===0&&(tn.h=Kn.h),Kn.s===0&&(Kn.h=tn.h);let n=Ca(tn.h,Kn.h,e),s=Ca(tn.s,Kn.s,e),r=Ca(tn.l,Kn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Jt;Jt.NAMES=Tc;var Zi=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},en=new Z,An=new Z,Ba=new Z,wn=new Z,fi=new Z,pi=new Z,Rl=new Z,za=new Z,ka=new Z,Va=new Z,Ga=new le,Ha=new le,Wa=new le,Ji=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),An.subVectors(n,e),Ba.subVectors(t,e);let a=en.dot(en),o=en.dot(An),l=en.dot(Ba),c=An.dot(An),h=An.dot(Ba),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Ha.setScalar(0),Wa.setScalar(0),Ga.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Wa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(Wa,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),An.subVectors(t,e),en.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),An.subVectors(this.a,this.b),en.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fi.subVectors(s,n),pi.subVectors(r,n),za.subVectors(t,n);let l=fi.dot(za),c=pi.dot(za);if(l<=0&&c<=0)return e.copy(n);ka.subVectors(t,s);let h=fi.dot(ka),d=pi.dot(ka);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fi,a);Va.subVectors(t,r);let g=fi.dot(Va),_=pi.dot(Va);if(_>=0&&g<=_)return e.copy(r);let y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(pi,o);let p=h*_-g*d;if(p<=0&&d-h>=0&&g-_>=0)return Rl.subVectors(r,s),o=(d-h)/(d-h+(g-_)),e.copy(s).addScaledVector(Rl,o);let f=1/(p+y+u);return a=y*f,o=u*f,e.copy(n).addScaledVector(fi,a).addScaledVector(pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(t.matrixWorld),this.union(ws)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Bi),Es.subVectors(this.max,Bi),mi.subVectors(t.a,Bi),gi.subVectors(t.b,Bi),_i.subVectors(t.c,Bi),!Xa(Hh,mi,gi,_i,Es)))return!1;Fn.subVectors(gi,mi),On.subVectors(_i,gi),Qn.subVectors(mi,_i);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Qn.y,Qn.x,0];return Xa(e,mi,gi,_i,Es)?(Rs.crossVectors(Fn,On),e=[Rs.x,Rs.y,Rs.z],Xa(e,mi,gi,_i,Es)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],nn=new Z,ws=new kn,mi=new Z,gi=new Z,_i=new Z,Fn=new Z,On=new Z,Qn=new Z,Bi=new Z,Es=new Z,Rs=new Z,jn=new Z,Hh=[1,0,0,0,1,0,0,0,1];function Xa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);let o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ge=new Z,Cs=new Zt,Wh=0,Ue=class extends pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?Lo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ph(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lh(t,this.array)}};var $i=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ki=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xh=new kn,zi=new Z,qa=new Z,Ei=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zi.subVectors(t,this.center);let e=zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zi.copy(t.center).add(qa)),this.expandByPoint(zi.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qh=0,Xe=new oe,Ya=new mn,xi=new Z,ke=new kn,ki=new kn,cn=new Z,Is=new Z,Ps=new Z,gn=class i extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?Ki:$i)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Is.addVectors(this.boundingBox.min,ke.min),Ps.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(Is),this.boundingBox.expandByPoint(Ps)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Is.addVectors(ke.min,ki.min),Ps.addVectors(ke.max,ki.max),ke.expandByPoint(Is),ke.expandByPoint(Ps)):(ke.expandByPoint(ki.min),ke.expandByPoint(ki.max))}ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(t,c),cn.add(xi)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new Z,l[N]=new Z;let h=new Z,d=new Z,u=new Z,g=new Zt,_=new Zt,y=new Zt,p=new Z,f=new Z;function S(N,w,D){c[N]=c[w]=c[D]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,D),g.fromBufferAttribute(r,N),_.fromBufferAttribute(r,w),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),_.sub(g),y.sub(g);let U=1/(_.x*y.y-y.x*_.y);isFinite(U)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(U),f.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(U),o[N].add(p),o[w].add(p),o[D].add(p),l[N].add(f),l[w].add(f),l[D].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,w=E.length;N<w;++N){let D=E[N],U=D.start,I=D.count;for(let O=U,V=Math.min(t.count,U+I);O<V;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new Z,R=new Z,M=new Z,m=new Z;function T(N){M.fromBufferAttribute(s,N),m.copy(M);let w=o[N];b.copy(w),b.sub(M.multiplyScalar(M.dot(w))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),R.crossVectors(m,w);let U=R.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,U)}for(let N=0,w=n.count;N<w;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,d=new Z;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new Ue(u,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Za=new Z,Yh=new Z,Zh=new Bt,sn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Za.subVectors(n,e).cross(Yh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zh.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jh=0,Vn=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Pi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rn=new Z,Ja=new Z,Ls=new Z,Ns=new Z,ur=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ja.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),o=Ns.dot(this.direction),l=-Ns.dot(Ls),c=Ns.lengthSq(),h=Math.abs(1-a*a),d,u,g,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,g=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ja).addScaledVector(Ls,u),g}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,f=n.x-a.x,S=n.y-a.y,E=n.z-a.z,b=Math.abs(l),R=Math.abs(c),M=Math.abs(h),m,T,N,w,D,U,I,O,V,B,G,j;if(b>=R&&b>=M?(N=l,U=d,V=_,j=f,l>=0?(m=c,T=h,w=u,D=g,I=y,O=p,B=S,G=E):(m=h,T=c,w=g,D=u,I=p,O=y,B=E,G=S)):R>=M?(N=c,U=u,V=y,j=S,c>=0?(m=h,T=l,w=g,D=d,I=p,O=_,B=E,G=f):(m=l,T=h,w=d,D=g,I=_,O=p,B=f,G=E)):(N=h,U=g,V=p,j=E,h>=0?(m=l,T=c,w=d,D=u,I=_,O=y,B=f,G=S):(m=c,T=l,w=u,D=d,I=y,O=_,B=S,G=f)),N===0)return null;let X=m/N,K=T/N,nt=1/N,ot=w-X*U,yt=D-K*U,$=I-X*V,dt=O-K*V,vt=B-X*j,wt=G-K*j,lt=vt*dt-wt*$,Nt=ot*wt-yt*vt,ne=$*yt-dt*ot;if(s){if(lt<0||Nt<0||ne<0)return null}else if((lt<0||Nt<0||ne<0)&&(lt>0||Nt>0||ne>0))return null;let Rt=lt+Nt+ne;if(Rt===0)return null;let It=nt*(lt*U+Nt*V+ne*j);return(Rt>0?It<0:It>0)?null:this.at(It/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dr=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cl=new oe,ti=new ur,Ds=new Ei,Il=new Z,Us=new Z,Fs=new Z,Os=new Z,Pl=new Z,Ll=new Z,Nl=new Z,Bs=new Zt,zs=new Zt,ks=new Zt,$a=new le,Vs=new le,Dl=new Z,Gs=new Z,Je=class extends mn{constructor(t=new gn,e=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Vs.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&($a.fromBufferAttribute(a[c],e),o?Vs.addScaledVector($a,d):Vs.addScaledVector($a.sub(n),d))}n.add(Vs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Ds.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ds,Il)===null||ti.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Cl.copy(r).invert(),ti.copy(t.ray).applyMatrix4(Cl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],f=a[p.materialIndex],S=Math.max(p.start,g.start),E=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let b=S,R=E;b<R;b+=3){let M=o.getX(b),m=o.getX(b+1),T=o.getX(b+2);s=Hs(this,f,t,n,c,h,d,M,m,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let p=_,f=y;p<f;p+=3){let S=o.getX(p),E=o.getX(p+1),b=o.getX(p+2);s=Hs(this,a,t,n,c,h,d,S,E,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],f=a[p.materialIndex],S=Math.max(p.start,g.start),E=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let b=S,R=E;b<R;b+=3){let M=b,m=b+1,T=b+2;s=Hs(this,f,t,n,c,h,d,M,m,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let p=_,f=y;p<f;p+=3){let S=p,E=p+1,b=p+2;s=Hs(this,a,t,n,c,h,d,S,E,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function $h(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:i}}function Hs(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Us),i.getVertexAttribute("position",l,Fs),i.getVertexAttribute("position",c,Os);let h=$h(i,t,e,n,Us,Fs,Os,Dl);if(h){let d=new Z;Ji.getBarycoord(Dl,Us,Fs,Os,d),s&&(i.getVertexAttribute("uv",o,Bs),i.getVertexAttribute("uv",l,zs),i.getVertexAttribute("uv",c,ks),h.uv=new Zt().addScaledVector(Bs,d.x).addScaledVector(zs,d.y).addScaledVector(ks,d.z)),r&&(i.getVertexAttribute("uv1",o,Bs),i.getVertexAttribute("uv1",l,zs),i.getVertexAttribute("uv1",c,ks),h.uv1=new Zt().addScaledVector(Bs,d.x).addScaledVector(zs,d.y).addScaledVector(ks,d.z)),a&&(i.getVertexAttribute("normal",o,Pl),i.getVertexAttribute("normal",l,Ll),i.getVertexAttribute("normal",c,Nl),h.normal=new Z().addScaledVector(Pl,d.x).addScaledVector(Ll,d.y).addScaledVector(Nl,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Z,materialIndex:0};Ji.getNormal(Us,Fs,Os,u.normal),h.face=u,h.barycoord=d}return h}var fr=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ue,h=ue,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=new Ei,Kh=new Zt(.5,.5),Ws=new Z,ni=class{constructor(t=new sn,e=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],g=r[7],_=r[8],y=r[9],p=r[10],f=r[11],S=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,g-h,f-_,R-S).normalize(),s[1].setComponents(c+a,g+h,f+_,R+S).normalize(),s[2].setComponents(c+o,g+d,f+y,R+E).normalize(),s[3].setComponents(c-o,g-d,f-y,R-E).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,g-u,f-p,R-b).normalize();else if(s[4].setComponents(c-l,g-u,f-p,R-b).normalize(),e===qe)s[5].setComponents(c+l,g+u,f+p,R+b).normalize();else if(e===Wi)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Kh.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ws.x=s.normal.x>0?t.max.x:t.min.x,Ws.y=s.normal.y>0?t.max.y:t.min.y,Ws.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ul=new oe,pr=class i{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ni),n[s].setFromProjectionMatrix(Ul,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qi=class extends Oe{constructor(t=[],e=Ln,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ji=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends Oe{constructor(t,e,n=rn,s,r,a,o=ue,l=ue,c,h=fn,d=1){if(h!==fn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ai(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ts=class extends Pn{constructor(t,e=rn,n=Ln,s,r,a=ue,o=ue,l,c=fn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},es=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function _(y,p,f,S,E,b,R,M,m,T,N){let w=b/m,D=R/T,U=b/2,I=R/2,O=M/2,V=m+1,B=T+1,G=0,j=0,X=new Z;for(let K=0;K<B;K++){let nt=K*D-I;for(let ot=0;ot<V;ot++){let yt=ot*w-U;X[y]=yt*S,X[p]=nt*E,X[f]=O,c.push(X.x,X.y,X.z),X[y]=0,X[p]=0,X[f]=M>0?1:-1,h.push(X.x,X.y,X.z),d.push(ot/m),d.push(1-K/T),G+=1}}for(let K=0;K<T;K++)for(let nt=0;nt<m;nt++){let ot=u+nt+V*K,yt=u+nt+V*(K+1),$=u+(nt+1)+V*(K+1),dt=u+(nt+1)+V*K;l.push(ot,yt,dt),l.push(yt,$,dt),j+=6}o.addGroup(g,j,N),g+=j,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class i extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,g=[],_=[],y=[],p=[];for(let f=0;f<h;f++){let S=f*u-a;for(let E=0;E<c;E++){let b=E*d-r;_.push(b,-S,0),y.push(0,0,1),p.push(E/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let E=S+c*f,b=S+c*(f+1),R=S+1+c*(f+1),M=S+1+c*f;g.push(E,b,M),g.push(b,R,M)}this.setIndex(g),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fl(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=oi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function No(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Ac={clone:oi,merge:Ce},jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oi(t.uniforms),this.uniformsGroups=Qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mr=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gr=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_r=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},is=class extends Vn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Jt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function vi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qa,endingEnd:Qa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ja:r=t,o=2*e-n;break;case to:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ja:a=t,l=2*n-e;break;case to:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,f=-u*p+2*u*y-u*_,S=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,E=(-1-g)*p+(1.5+g)*y+.5*_,b=g*p-g*y;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+S*a[c+R]+E*a[l+R]+b*a[d+R];return r}},vr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},yr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mr=class extends Gn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],f=g*u+_*2,S=d[f],E=d[f+1],b=t*u+_*2,R=h[b],M=h[b+1],m=nu(n,e,S,R,s);r[_]=wc(m,y,E,M,p)}return r}};function wc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function eu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=wc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=eu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vi(e,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vi(t.times,Array),values:vi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xs(t.settings)&&(n.settings={inTangents:vi(t.settings.inTangents,Array),outTangents:vi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vi:e=this.InterpolantFactoryMethodDiscrete;break;case ar:e=this.InterpolantFactoryMethodLinear;break;case Js:e=this.InterpolantFactoryMethodSmooth;break;case Ka:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Js;case this.InterpolantFactoryMethodBezier:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xs(this.settings)&&(Ol(this.settings.inTangents,t),Ol(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xs(this.settings)&&(Bl(this.settings.inTangents,t),Bl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ch(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Js,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,g=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xs(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ol(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ge.prototype.ValueTypeName="";Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=ar;var Hn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Vi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};Sr.prototype.ValueTypeName="color";var br=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="number";var Tr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},ss=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Tr(this.times,this.values,this.getValueSize(),t)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Ge{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Vi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Ge{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="vector";var wr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let g=c[d],_=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ec=new wr,Er=class{constructor(t){this.manager=t!==void 0?t:Ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new Z,Ys=new Ze,hn=new Z,rs=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qs,Ys,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qs,Ys,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qs,Ys,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bn=new Z,zl=new Zt,kl=new Zt,De=class extends rs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,zl,kl),e.subVectors(kl,zl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rr=class extends rs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var yi=-90,Mi=1,Ci=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(yi,Mi,t,e);s.layers=this.layers,this.add(s);let r=new De(yi,Mi,t,e);r.layers=this.layers,this.add(r);let a=new De(yi,Mi,t,e);a.layers=this.layers,this.add(a);let o=new De(yi,Mi,t,e);o.layers=this.layers,this.add(o);let l=new De(yi,Mi,t,e);l.layers=this.layers,this.add(l);let c=new De(yi,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Cr=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Do="\\[\\]\\.:\\/",iu=new RegExp("["+Do+"]","g"),Uo="[^"+Do+"]",su="[^"+Do.replace("\\.","")+"]",ru=/((?:WC+[\/:])*)/.source.replace("WC",Uo),au=/(WCOD+)?/.source.replace("WCOD",su),ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),lu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),cu=new RegExp("^"+ru+au+ou+lu+"$"),hu=["material","materials","bones","map"],Zs=["__proto__","constructor","prototype"],eo=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(iu,"")}static parseTrackName(t){let e=cu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zs.includes(n)||Zs.includes(e.objectIndex)||Zs.includes(s)||Zs.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=eo;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cg=new Float32Array(1);var Vo=class Vo{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vo.prototype.isMatrix2=!0;var no=Vo;function Fo(i,t,e,n){let s=uu(n);switch(e){case To:return i*t;case wo:return i*t/s.components*s.byteLength;case Ur:return i*t/s.components*s.byteLength;case Yn:return i*t*2/s.components*s.byteLength;case Fr:return i*t*2/s.components*s.byteLength;case Ao:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Or:return i*t*4/s.components*s.byteLength;case cs:case hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case us:case ds:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:case Vr:return Math.max(i,16)*Math.max(t,8)/4;case Br:case kr:return Math.max(i,8)*Math.max(t,8)/2;case Gr:case Hr:case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case fs:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $r:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ps:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uu(i){switch(i){case He:case yo:return{byteLength:1,components:1};case Li:case Mo:case an:return{byteLength:2,components:1};case Nr:case Dr:return{byteLength:2,components:4};case rn:case Lr:case $e:return{byteLength:4,components:1};case So:case bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fu(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let y=u[g],p=u[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++g,u[g]=p)}u.length=g+1;for(let _=0,y=u.length;_<y;_++){let p=u[_];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mu=`#ifdef USE_ALPHAHASH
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
#endif`,gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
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
#endif`,Mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ru=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ou=`#define PI 3.141592653589793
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
} // validated`,Bu=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ku=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rd=`#ifdef USE_ANISOTROPY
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`uniform sampler2D dfgLUT;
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
}`,dd=`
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qd=`float getShadowMask() {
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lf=`#ifdef USE_TRANSMISSION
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
#endif`,cf=`#ifdef USE_TRANSMISSION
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mf=`uniform sampler2D t2D;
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_f=`uniform float backgroundBlurriness;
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
}`,xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yf=`#include <common>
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
}`,Mf=`#if DEPTH_PACKING == 3200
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
}`,Sf=`#define DISTANCE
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
}`,bf=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Rf=`#include <common>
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
}`,Cf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Pf=`#define LAMBERT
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
}`,Lf=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
}`,Df=`#define NORMAL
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
}`,Uf=`#define NORMAL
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
}`,Ff=`#define PHONG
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
}`,Of=`#define PHONG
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
}`,Bf=`#define STANDARD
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
}`,zf=`#define STANDARD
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
}`,kf=`#define TOON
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
}`,Vf=`#define TOON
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
}`,Gf=`uniform float size;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Xf=`uniform vec3 color;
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
}`,qf=`uniform float rotation;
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:pu,alphahash_pars_fragment:mu,alphamap_fragment:gu,alphamap_pars_fragment:_u,alphatest_fragment:xu,alphatest_pars_fragment:vu,aomap_fragment:yu,aomap_pars_fragment:Mu,batching_pars_vertex:Su,batching_vertex:bu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:wu,iridescence_fragment:Eu,bumpmap_pars_fragment:Ru,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Lu,color_fragment:Nu,color_pars_fragment:Du,color_pars_vertex:Uu,color_vertex:Fu,common:Ou,defaultnormal_vertex:Bu,displacementmap_pars_vertex:zu,displacementmap_vertex:ku,emissivemap_fragment:Vu,emissivemap_pars_fragment:Gu,colorspace_fragment:Hu,colorspace_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:Yu,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:rd,envmap_vertex:Ju,fog_vertex:$u,fog_pars_vertex:Ku,fog_fragment:Qu,fog_pars_fragment:ju,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:dd,lights_fragment_maps:fd,lights_fragment_end:pd,lightprobes_pars_fragment:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:vd,map_fragment:yd,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:bd,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Ad,morphinstance_vertex:wd,morphcolor_vertex:Ed,morphnormal_vertex:Rd,morphtarget_pars_vertex:Cd,morphtarget_vertex:Id,normal_fragment_begin:Pd,normal_fragment_maps:Ld,normal_pars_fragment:Nd,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Fd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:kd,opaque_fragment:Vd,packing:Gd,premultiplied_alpha_fragment:Hd,project_vertex:Wd,dithering_fragment:Xd,dithering_pars_fragment:qd,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:$d,shadowmap_vertex:Kd,shadowmask_pars_fragment:Qd,skinbase_vertex:jd,skinning_pars_vertex:tf,skinning_vertex:ef,skinnormal_vertex:nf,specularmap_fragment:sf,specularmap_pars_fragment:rf,tonemapping_fragment:af,tonemapping_pars_fragment:of,transmission_fragment:lf,transmission_pars_fragment:cf,uv_pars_fragment:hf,uv_pars_vertex:uf,uv_vertex:df,worldpos_vertex:ff,background_vert:pf,background_frag:mf,backgroundCube_vert:gf,backgroundCube_frag:_f,cube_vert:xf,cube_frag:vf,depth_vert:yf,depth_frag:Mf,distance_vert:Sf,distance_frag:bf,equirect_vert:Tf,equirect_frag:Af,linedashed_vert:wf,linedashed_frag:Ef,meshbasic_vert:Rf,meshbasic_frag:Cf,meshlambert_vert:If,meshlambert_frag:Pf,meshmatcap_vert:Lf,meshmatcap_frag:Nf,meshnormal_vert:Df,meshnormal_frag:Uf,meshphong_vert:Ff,meshphong_frag:Of,meshphysical_vert:Bf,meshphysical_frag:zf,meshtoon_vert:kf,meshtoon_frag:Vf,points_vert:Gf,points_frag:Hf,shadow_vert:Wf,shadow_frag:Xf,sprite_vert:qf,sprite_frag:Yf},vs=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:ii});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=Fe),new Ci(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ci(1,10,null),this._boxMesh=new Je(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ln||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function va(i,t,e){return new vs(i,{minFilter:ri,generateMipmaps:t,type:an,colorSpace:Gi,depthBuffer:e})}function Di(i,t,e){return new _n({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Be,blending:ii,depthTest:!1,depthWrite:!1})}function Rc(i){return Di(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cc(i){return Di(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zf=256,Ic=256,Jf=512,Wo=class{constructor(t){this._cubeMapGenerator=new xa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ma(6/r),16),Zf),o=Math.min(2*a,Ic),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=va(a,!1,!1),n.texture.minFilter=Fe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$f());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ln||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ma(s),Ic),Jf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=va(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $f(){return Di("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ce([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ce([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ce([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ce([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ce([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ce([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ce([_t.points,_t.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ce([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ce([_t.common,_t.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ce([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ce([_t.sprite,_t.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Ce([_t.common,_t.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Ce([_t.lights,_t.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Sn.physical={uniforms:Ce([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ga={r:0,b:0,g:0},Kf=new oe,$c=new Bt;$c.set(-1,0,0,0,1,0,0,0,1);function Qf(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,_=null;function y(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Ln||m===qn||m===os||m===ls)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(R):M=t.get(M)}return M}function p(R){let M=R.background,m=g.get(R);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(R,m));let T=R.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==T){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Wo(i)),m.renderTarget=_.fromTexture(M,T,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function f(R){let M=!1,m=y(R);m===null?E(a,o):m&&m.isColor&&(E(m,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new Je(new Ri(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:oi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kf.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($c),c.material.toneMapped=qt.getTransfer(m.colorSpace)!==te,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Je(new ns(2,2),new _n({name:"BackgroundMaterial",uniforms:oi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qt.getTransfer(m.colorSpace)!==te,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,M){R.getRGB(ga,No(i)),e.buffers.color.setClear(ga.r,ga.g,ga.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:f,addToRenderList:S,dispose:b}}function jf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,U,I,O,V){let B=!1,G=d(D,O,I,U);r!==G&&(r=G,c(r.object)),B=g(D,O,I,V),B&&_(D,O,I,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(D,U,I,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,U,I,O){let V=O.wireframe===!0,B=n[U.id];B===void 0&&(B={},n[U.id]=B);let G=D.isInstancedMesh===!0?D.id:0,j=B[G];j===void 0&&(j={},B[G]=j);let X=j[I.id];X===void 0&&(X={},j[I.id]=X);let K=X[V];return K===void 0&&(K=u(l()),X[V]=K),K}function u(D){let U=[],I=[],O=[];for(let V=0;V<e;V++)U[V]=0,I[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:O,object:D,attributes:{},index:null}}function g(D,U,I,O){let V=r.attributes,B=U.attributes,G=0,j=I.getAttributes();for(let X in j)if(j[X].location>=0){let nt=V[X],ot=B[X];if(ot===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),nt===void 0||nt.attribute!==ot||ot&&nt.data!==ot.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function _(D,U,I,O){let V={},B=U.attributes,G=0,j=I.getAttributes();for(let X in j)if(j[X].location>=0){let nt=B[X];nt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let ot={};ot.attribute=nt,nt&&nt.data&&(ot.data=nt.data),V[X]=ot,G++}r.attributes=V,r.attributesNum=G,r.index=O}function y(){let D=r.newAttributes;for(let U=0,I=D.length;U<I;U++)D[U]=0}function p(D){f(D,0)}function f(D,U){let I=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;I[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),V[D]!==U&&(i.vertexAttribDivisor(D,U),V[D]=U)}function S(){let D=r.newAttributes,U=r.enabledAttributes;for(let I=0,O=U.length;I<O;I++)U[I]!==D[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function E(D,U,I,O,V,B,G){G===!0?i.vertexAttribIPointer(D,U,I,V,B):i.vertexAttribPointer(D,U,I,O,V,B)}function b(D,U,I,O){y();let V=O.attributes,B=I.getAttributes(),G=U.defaultAttributeValues;for(let j in B){let X=B[j];if(X.location>=0){let K=V[j];if(K===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let nt=K.normalized,ot=K.itemSize,yt=t.get(K);if(yt===void 0)continue;let $=yt.buffer,dt=yt.type,vt=yt.bytesPerElement,wt=dt===i.INT||dt===i.UNSIGNED_INT||K.gpuType===Lr;if(K.isInterleavedBufferAttribute){let lt=K.data,Nt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ne=K.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)f(X.location+Rt,lt.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)p(X.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Rt=0;Rt<X.locationSize;Rt++)E(X.location+Rt,ot/X.locationSize,dt,nt,Nt*vt,(ne+ot/X.locationSize*Rt)*vt,wt)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)f(X.location+lt,K.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<X.locationSize;lt++)p(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let lt=0;lt<X.locationSize;lt++)E(X.location+lt,ot/X.locationSize,dt,nt,ot*vt,ot/X.locationSize*lt*vt,wt)}}else if(G!==void 0){let nt=G[j];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(X.location,nt);break;case 3:i.vertexAttrib3fv(X.location,nt);break;case 4:i.vertexAttrib4fv(X.location,nt);break;default:i.vertexAttrib1fv(X.location,nt)}}}}S()}function R(){N();for(let D in n){let U=n[D];for(let I in U){let O=U[I];for(let V in O){let B=O[V];for(let G in B)h(B[G].object),delete B[G];delete O[V]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let I in U){let O=U[I];for(let V in O){let B=O[V];for(let G in B)h(B[G].object),delete B[G];delete O[V]}}delete n[D.id]}function m(D){for(let U in n){let I=n[U];for(let O in I){let V=I[O];if(V[D.id]===void 0)continue;let B=V[D.id];for(let G in B)h(B[G].object),delete B[G];delete V[D.id]}}}function T(D){for(let U in n){let I=n[U],O=D.isInstancedMesh===!0?D.id:0,V=I[O];if(V!==void 0){for(let B in V){let G=V[B];for(let j in G)h(G[j].object),delete G[j];delete V[B]}delete I[O],Object.keys(I).length===0&&delete n[U]}}}function N(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function tp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ep(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==on&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let T=m===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==He&&m!==$e&&!T&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:M}}function np(i){let t=this,e=null,n=0,s=!1,r=!1,a=new sn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||n!==0||s;return s=u,n=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,g){let _=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,E=S*4,b=f.clippingState||null;l.value=b,b=h(_,u,E,g);for(let R=0;R!==E;++R)b[R]=e[R];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,g,_){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let f=g+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let E=0,b=g;E!==y;++E,b+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Pc=256,ip=3,sp=20,Kc=256,Qc=16,rp=3,ap=new Z,op=new Jt,ya=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ap}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(op));let p=new Ci(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pc,ma(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===qn?this._setSize(t.image.length===0?Pc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=va(t,!1,!1),n=Math.log2(t)-ip;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=va(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lp(),this._integrationMaterial=cp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-rp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lp(){return Di("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function cp(){return Di("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qc}},`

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
	`)}function hp(){return Di("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sp}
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
	`)}function up(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===os||g===ls)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new vs(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===os||g===ls,y=g===Ln||g===qn;if(_||y){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new ya(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return _&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new ya(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===os?u.mapping=Ln:g===ls&&(u.mapping=qn),u}function l(u){let g=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function fp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(_){let y=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let S=y!==null?y.count:p.count-1,E=p.count>=65535?Ki:$i,b=new E(Math.ceil(S/3)*6,1),R=b.array;if(y!==null){let m=y.array;f=y.version;for(let T=0,N=0;T<S;T+=3){let w=m[T+0],D=m[T+1],U=m[T+2];R[N++]=w,R[N++]=D,R[N++]=D,R[N++]=U,R[N++]=U,R[N++]=w}}else{f=p.version;for(let m=0,T=0;m<S;m+=3){let N=m+0,w=m+1,D=m+2;R[T++]=N,R[T++]=w,R[T++]=w,R[T++]=D,R[T++]=D,R[T++]=N}}b.version=f;let M=r.get(_);M&&t.remove(M),r.set(_,b)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&d(_)}else d(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function pp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*a,g),e.update(u,n,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let y=0;for(let p=0;p<g;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;g===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let b=o.attributes.position.count*E,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*R*4*d),m=new qi(M,b,R,d);m.type=$e,m.needsUpdate=!0;let T=E*4;for(let w=0;w<d;w++){let D=p[w],U=f[w],I=S[w],O=b*R*4*w;for(let V=0;V<D.count;V++){let B=V*T;g===!0&&(s.fromBufferAttribute(D,V),M[O+B+0]=s.x,M[O+B+1]=s.y,M[O+B+2]=s.z,M[O+B+3]=0),_===!0&&(s.fromBufferAttribute(U,V),M[O+B+4]=s.x,M[O+B+5]=s.y,M[O+B+6]=s.z,M[O+B+7]=0),y===!0&&(s.fromBufferAttribute(I,V),M[O+B+8]=s.x,M[O+B+9]=s.y,M[O+B+10]=s.z,M[O+B+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new Zt(b,R)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _p(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var xp={[ho]:"LINEAR_TONE_MAPPING",[uo]:"REINHARD_TONE_MAPPING",[fo]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function vp(i,t,e,n,s,r){let a=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gn;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let d=new mr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Je(h,d),g=new Rr(-1,1,1,-1,0,1),_=null,y=null,p=!1,f,S=null,E=[],b=!1,R=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let T=0;T<E.length;T++){let N=E[T];N.setSize&&N.setSize(M,m)}},this.setEffects=function(M){E=M,b=E.length>0&&E[0].isRenderPass===!0;let m=a.width,T=a.height;E.length>0&&o===null&&(o=new Ve(m,T,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(m,T,{type:an,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(w=>w.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Pn(m,T),r===!0&&(c.format=yn,c.type=ai)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(m,T),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,m){if(p||M.toneMapping===vn&&E.length===0)return!1;if(S=m,m!==null){let T=m.width,N=m.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return b===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=vn,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=f,p=!0;let m=performance.now(),T=(m-R)/1e3;R=m;let N=a,w=o;for(let D=0;D<E.length;D++){let U=E[D];U.enabled!==!1&&(U.render(M,w,N,T),U.needsSwap!==!1&&(N=w,w=w===o?l:o))}if(_!==M.outputColorSpace||y!==M.toneMapping){_=M.outputColorSpace,y=M.toneMapping,d.defines={},qt.getTransfer(_)===te&&(d.defines.SRGB_TRANSFER="");let D=xp[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(S),M.render(u,g),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var jc=new Oe,th=new Pn(1,1),eh=new ts(1),nh=new qi,ih=new hr,sh=new Qi,Lc=[],Nc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Fc=new Float32Array(4);function Ui(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lc[s];if(r===void 0&&(r=new Float32Array(s),Lc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sa(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function Tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),ve(e,n)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Uc.set(n),i.uniformMatrix3fv(this.addr,!1,Uc),ve(e,n)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Dc.set(n),i.uniformMatrix4fv(this.addr,!1,Dc),ve(e,n)}}function Ep(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function ba(i){return i.version===0&&(i.compareFunction=Co,i.needsUpdate=!0),i}function Up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ba(th):r=jc,e.setTexture2D(t||r,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ih,s)}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ba(eh):r=sh,e.setTextureCube(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nh,s)}function zp(i){switch(i){case 5126:return yp;case 35664:return Mp;case 35665:return Sp;case 35666:return bp;case 35674:return Tp;case 35675:return Ap;case 35676:return wp;case 5124:case 35670:return Ep;case 35667:case 35671:return Rp;case 35668:case 35672:return Cp;case 35669:case 35673:return Ip;case 5125:return Pp;case 36294:return Lp;case 36295:return Np;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}function kp(i,t){i.uniform1fv(this.addr,t)}function Vp(i,t){let e=Ui(t,this.size,2);i.uniform2fv(this.addr,e)}function Gp(i,t){let e=Ui(t,this.size,3);i.uniform3fv(this.addr,e)}function Hp(i,t){let e=Ui(t,this.size,4);i.uniform4fv(this.addr,e)}function Wp(i,t){let e=Ui(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xp(i,t){let e=Ui(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qp(i,t){let e=Ui(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yp(i,t){i.uniform1iv(this.addr,t)}function Zp(i,t){i.uniform2iv(this.addr,t)}function Jp(i,t){i.uniform3iv(this.addr,t)}function $p(i,t){i.uniform4iv(this.addr,t)}function Kp(i,t){i.uniform1uiv(this.addr,t)}function Qp(i,t){i.uniform2uiv(this.addr,t)}function jp(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ba(th):a=jc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function nm(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ih,r[a])}function im(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ba(eh):a=sh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sm(i,t,e){let n=this.cache,s=t.length,r=Sa(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nh,r[a])}function rm(i){switch(i){case 5126:return kp;case 35664:return Vp;case 35665:return Gp;case 35666:return Hp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return Yp;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return $p;case 5125:return Kp;case 36294:return Qp;case 36295:return jp;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}var Xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zp(e.type)}},qo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}},Yo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Oc(i,t){i.seq.push(t),i.map[t.id]=t}function am(i,t,e){let n=i.name,s=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),a=Go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oc(e,c===void 0?new Xo(o,i,t):new qo(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Yo(o),Oc(e,d)),e=d}}}var Ni=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);am(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var om=37297,lm=0;function cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zc=new Bt;function hm(i){qt._getMatrix(zc,qt.workingColorSpace,i);let t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case Hi:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cm(i.getShaderSource(t),o)}else return r}function um(i,t){let e=hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dm={[ho]:"Linear",[uo]:"Reinhard",[fo]:"Cineon",[po]:"ACESFilmic",[go]:"AgX",[_o]:"Neutral",[mo]:"Custom"};function fm(i,t){let e=dm[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new Z;function pm(){qt.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function gm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _m(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xs(i){return i!==""}function Vc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(i){return i.replace(xm,vm)}function vm(i,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zo(e)}var ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(i){return i.replace(ym,Mm)}function Mm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sm={[as]:"SHADOWMAP_TYPE_PCF",[Ii]:"SHADOWMAP_TYPE_VSM"};function bm(i){return Sm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tm={[qn]:"ENVMAP_MODE_REFRACTION"};function Am(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wm={[co]:"ENVMAP_BLENDING_MULTIPLY",[lc]:"ENVMAP_BLENDING_MIX",[cc]:"ENVMAP_BLENDING_ADD"};function Em(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wm[i.combine]||"ENVMAP_BLENDING_NONE"}function Rm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Am(e),d=Em(e),u=mm(e),g=gm(r),_=s.createProgram(),y,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),p.length>0&&(p+=`
`)):(y=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),p=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==vn?fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,um("linearToOutputTexel",e.outputColorSpace),pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),a=Zo(a),a=Vc(a,e),a=Gc(a,e),o=Zo(o),o=Vc(o,e),o=Gc(o,e),a=Hc(a),o=Hc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=f+y+a,E=f+p+o,b=Bc(s,s.VERTEX_SHADER,S),R=Bc(s,s.FRAGMENT_SHADER,E);s.attachShader(_,b),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(R)||"",O=D.trim(),V=U.trim(),B=I.trim(),G=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,R);else{let X=kc(s,b,"vertex"),K=kc(s,R,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+X+`
`+K)}else O!==""?Ft("WebGLProgram: Program Info Log:",O):(V===""||B==="")&&(j=!1);j&&(w.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:B,prefix:p}})}s.deleteShader(b),s.deleteShader(R),m=new Ni(s,_),T=_m(s,_)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,om)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=R,this}var Cm=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $o(t),e.set(t,n)),n}},$o=class{constructor(t){this.id=Cm++,this.code=t,this.usedTimes=0}};function Im(i){return i===Yn||i===fs||i===ps}function Pm(i,t,e,n,s,r){let a=new Yi,o=new Jo,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,T,N,w,D,U){let I=w.fog,O=D.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=t.get(m.envMap||V,B),j=u[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Ft("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,nt=K!==void 0?K.length:0,ot=0;O.morphAttributes.position!==void 0&&(ot=1),O.morphAttributes.normal!==void 0&&(ot=2),O.morphAttributes.color!==void 0&&(ot=3);let yt,$,dt,vt;if(j){let gt=Sn[j];yt=gt.vertexShader,$=gt.fragmentShader}else{yt=m.vertexShader,$=m.fragmentShader;let gt=o.getVertexShaderStage(m),Gt=o.getFragmentShaderStage(m);o.update(m,gt,Gt),dt=gt.id,vt=Gt.id}let wt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,ne=D.isBatchedMesh===!0,Rt=!!m.map,It=!!m.matcap,At=!!G,Et=At&&G.isPMREMTexture===!0,Kt=!!m.aoMap,zt=!!m.lightMap,pe=!!m.bumpMap&&m.wireframe===!1,kt=!!m.normalMap,ce=!!m.displacementMap,de=!!m.emissiveMap,ye=!!m.metalnessMap,Te=!!m.roughnessMap,Pe=m.anisotropy>0,z=m.clearcoat>0,be=m.diffuseRoughness>0,jt=m.dispersion>0,ee=m.retroreflectivity>0,ht=m.iridescence>0,he=m.sheen>0,Lt=m.transmission>0,Ot=Pe&&!!m.anisotropyMap,A=z&&!!m.clearcoatMap,x=z&&!!m.clearcoatNormalMap,H=z&&!!m.clearcoatRoughnessMap,st=be&&!!m.diffuseRoughnessMap,tt=ht&&!!m.iridescenceMap,ct=ht&&!!m.iridescenceThicknessMap,L=he&&!!m.sheenColorMap,P=he&&!!m.sheenRoughnessMap,k=!!m.specularMap,Q=!!m.specularColorMap,ut=!!m.specularIntensityMap,C=Lt&&!!m.transmissionMap,q=Lt&&!!m.thicknessMap,et=!!m.gradientMap,rt=!!m.alphaMap,at=m.alphaTest>0,ft=!!m.alphaHash,Pt=!!m.extensions,it=vn;m.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=Et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:yt,fragmentShader:$,defines:m.defines,customVertexShaderID:dt,customFragmentShaderID:vt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:ne,batchingColor:ne&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:wt===null?i.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Rt,matcap:It,envMap:At,envMapMode:At&&G.mapping,envMapPMREM:Et,envMapMaxLod:Et?Vt.length-1:null,envMapSize:Et?Vt[0].width:null,aoMap:Kt,lightMap:zt,bumpMap:pe,normalMap:kt,displacementMap:ce,emissiveMap:de,normalMapObjectSpace:kt&&m.normalMapType===dc,normalMapTangentSpace:kt&&m.normalMapType===pa,packedNormalMap:kt&&m.normalMapType===pa&&Im(m.normalMap.format),metalnessMap:ye,roughnessMap:Te,anisotropy:Pe,anisotropyMap:Ot,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:be,diffuseRoughnessMap:st,dispersion:jt,retroreflection:ee,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:he,sheenColorMap:L,sheenRoughnessMap:P,specularMap:k,specularColorMap:Q,specularIntensityMap:ut,transmission:Lt,transmissionMap:C,thicknessMap:q,gradientMap:et,opaque:m.transparent===!1&&m.blending===Pi&&m.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:ft,combine:m.combine,mapUv:Rt&&g(m.map.channel),aoMapUv:Kt&&g(m.aoMap.channel),lightMapUv:zt&&g(m.lightMap.channel),bumpMapUv:pe&&g(m.bumpMap.channel),normalMapUv:kt&&g(m.normalMap.channel),displacementMapUv:ce&&g(m.displacementMap.channel),emissiveMapUv:de&&g(m.emissiveMap.channel),metalnessMapUv:ye&&g(m.metalnessMap.channel),roughnessMapUv:Te&&g(m.roughnessMap.channel),anisotropyMapUv:Ot&&g(m.anisotropyMap.channel),clearcoatMapUv:A&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:L&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:P&&g(m.sheenRoughnessMap.channel),specularMapUv:k&&g(m.specularMap.channel),specularColorMapUv:Q&&g(m.specularColorMap.channel),specularIntensityMapUv:ut&&g(m.specularIntensityMap.channel),transmissionMapUv:C&&g(m.transmissionMap.channel),thicknessMapUv:q&&g(m.thicknessMap.channel),alphaMapUv:rt&&g(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(kt||Pe),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Rt||rt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&kt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ot,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&m.map.isVideoTexture===!0&&qt.getTransfer(m.map.colorSpace)===te,decodeVideoTextureEmissive:de&&m.emissiveMap.isVideoTexture===!0&&qt.getTransfer(m.emissiveMap.colorSpace)===te,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===xn,flipSided:m.side===Be,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Pt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&m.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)T.push(N),T.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(p(T,m),f(T,m)),T.push(m.customProgramCacheKey),T.join()}function p(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function f(m,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let T=u[m.type],N;if(T){let w=Sn[T];N=Ac.clone(w.uniforms)}else N=m.uniforms;return N}function E(m,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new Rm(i,T,m,s),c.push(N),h.set(T,N)),N}function b(m){if(--m.usedTimes===0){let T=c.indexOf(m);c[T]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:M}}function Lm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,y,p,f){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:f},i[t]=S):(S.id=u.id,S.object=u,S.geometry=g,S.material=_,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=p,S.group=f),t++,S}function l(u,g,_,y,p,f,S){S.reversedDepth===!0&&(p=-p);let E=o(u,g,_,y,p,f);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(u,g,_,y,p,f){let S=o(u,g,_,y,p,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,g){e.length>1&&e.sort(u||Nm),n.length>1&&n.sort(g||Xc),s.length>1&&s.sort(g||Xc)}function d(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Dm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qc,i.set(n,[a])):s>=r.length?(a=new qc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Um(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Jt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Om=0;function Bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zm(i){let t=new Um,e=Fm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new oe,a=new oe;function o(c){let h=0,d=0,u=0,g=0,_=0,y=0,p=0,f=0,S=0,E=0,b=0,R=0,M=0,m=0,T=0,N=0;c.sort(Bm);for(let D=0,U=c.length;D<U;D++){let I=c[D],O=I.color,V=I.intensity,B=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Yn?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(I.isSunLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,K=e.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=G;let nt=X.getViewportCount();for(let ot=0;ot<nt;ot++)n.sunShadowMatrix[y+ot]=X.getMatrix(ot),n.sunShadowCascade[y+ot]=X._cascadeData[ot];y+=nt,_++}n.sun[g]=j,g++}else if(I.isDirectionalLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,K=e.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,R++}n.directional[p]=j,p++}else if(I.isSpotLight){let j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(O).multiplyScalar(V),j.distance=B,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[S]=j;let X=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,X.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[S]=X.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=G,m++}S++}else if(I.isRectAreaLight){let j=t.get(I);j.color.copy(O).multiplyScalar(V),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=j,E++}else if(I.isPointLight){let j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let X=I.shadow,K=e.get(I);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[f]=K,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=I.shadow.matrix,M++}n.point[f]=j,f++}else if(I.isHemisphereLight){let j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(V),j.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[b]=j,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let w=n.hash;(w.sunLength!==g||w.directionalLength!==p||w.pointLength!==f||w.spotLength!==S||w.rectAreaLength!==E||w.hemiLength!==b||w.numSunShadows!==_||w.numDirectionalShadows!==R||w.numPointShadows!==M||w.numSpotShadows!==m||w.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=p,n.spot.length=S,n.rectArea.length=E,n.point.length=f,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,w.sunLength=g,w.directionalLength=p,w.pointLength=f,w.spotLength=S,w.rectAreaLength=E,w.hemiLength=b,w.numSunShadows=_,w.numDirectionalShadows=R,w.numPointShadows=M,w.numSpotShadows=m,w.numSpotMaps=T,n.version=Om++)}function l(c,h){let d=0,u=0,g=0,_=0,y=0,p=0,f=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let b=c[S];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),d++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),u++}else if(b.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),_++}else if(b.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let R=n.point[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),g++}else if(b.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function Yc(i){let t=new zm(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function km(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yc(i),t.set(s,[o])):r>=a.length?(o=new Yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gm=`uniform sampler2D shadow_pass;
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
}`,Hm=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Wm=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Zc=new oe,_s=new Z,Ho=new Z;function Xm(i,t,e){let n=new ni,s=new Zt,r=new Zt,a=new le,o=new gr,l=new _r,c={},h=e.maxTextureSize,d={[Xn]:Be,[Be]:Xn,[xn]:xn},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Vm,fragmentShader:Gm}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new gn;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Je(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let f=this.type;this.render=function(M,m,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Hl&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let N=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ii),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=f!==this.type;I&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=M.length;O<V;O++){let B=M[O],G=B.shadow;if(G===void 0){Ft("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ii){if(B.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ve(s.x,s.y,{format:Yn,type:an,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Pn(s.x,s.y,$e),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=fn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ue,G.map.depthTexture.magFilter=ue}else B.isPointLight?(G.map=new vs(s.x),G.map.depthTexture=new ts(s.x,rn)):(G.map=new Ve(s.x,s.y),G.map.depthTexture=new Pn(s.x,s.y,rn)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=fn,this.type===as?(G.map.depthTexture.compareFunction=X?Ro:Eo,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ue,G.map.depthTexture.magFilter=ue);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,T);let nt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let ot=0;ot<K;ot++){let yt=G.getCamera(ot);if(B.isPointLight){let $=G.camera,dt=G.matrix,vt=B.distance||$.far;vt!==$.far&&($.far=vt,$.updateProjectionMatrix()),_s.setFromMatrixPosition(B.matrixWorld),$.position.copy(_s),Ho.copy($.position),Ho.add(Hm[ot]),$.up.copy(Wm[ot]),$.lookAt(Ho),$.updateMatrixWorld(),dt.makeTranslation(-_s.x,-_s.y,-_s.z),Zc.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Zc,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(G.map),i.clear());let $=G.getViewport(ot);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=G.getFrustum(ot),b(m,T,yt,B,nt,this.type)}G.isPointLightShadow!==!0&&this.type===Ii&&S(G,T),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(N,w,D)};function S(M,m){let T=t.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ve(s.x,s.y,{format:Yn,type:an}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,T,u,y,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,T,g,y,null)}function E(M,m,T,N){let w=null,D=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)w=D;else if(w=T.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=w.uuid,I=m.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let V=O[I];V===void 0&&(V=w.clone(),O[I]=V,m.addEventListener("dispose",R)),w=V}if(w.visible=m.visible,w.wireframe=m.wireframe,N===Ii?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:d[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=i.properties.get(w);U.light=T}return w}function b(M,m,T,N,w,D){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ii)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let O=t.update(M),V=M.material;if(Array.isArray(V)){let B=O.groups;for(let G=0,j=B.length;G<j;G++){let X=B[G],K=V[X.materialIndex];if(K&&K.visible){let nt=E(M,K,N,D);M.onBeforeShadow(i,M,m,T,O,nt,X),i.renderBufferDirect(T,null,O,nt,M,X),M.onAfterShadow(i,M,m,T,O,nt,X)}}}else if(V.visible){let B=E(M,V,N,D);M.onBeforeShadow(i,M,m,T,O,B,null),i.renderBufferDirect(T,null,O,B,M,null),M.onAfterShadow(i,M,m,T,O,B,null)}}let I=M.children;for(let O=0,V=I.length;O<V;O++)b(I[O],m,T,N,w,D)}function R(M){M.target.removeEventListener("dispose",R);for(let T in c){let N=c[T],w=M.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function qm(i,t){function e(){let C=!1,q=new le,et=null,rt=new le(0,0,0,0);return{setMask:function(at){et!==at&&!C&&(i.colorMask(at,at,at,at),et=at)},setLocked:function(at){C=at},setClear:function(at,ft,Pt,it,Vt){Vt===!0&&(at*=it,ft*=it,Pt*=it),q.set(at,ft,Pt,it),rt.equals(q)===!1&&(i.clearColor(at,ft,Pt,it),rt.copy(q))},reset:function(){C=!1,et=null,rt.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,et=null,rt=null,at=null;return{setReversed:function(ft){if(q!==ft){let Pt=t.get("EXT_clip_control");ft?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),q=ft;let it=at;at=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(ft){ft?lt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ft){et!==ft&&!C&&(i.depthMask(ft),et=ft)},setFunc:function(ft){if(q&&(ft=bc[ft]),rt!==ft){switch(ft){case Ks:i.depthFunc(i.NEVER);break;case Qs:i.depthFunc(i.ALWAYS);break;case js:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case tr:i.depthFunc(i.EQUAL);break;case er:i.depthFunc(i.GEQUAL);break;case nr:i.depthFunc(i.GREATER);break;case ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=ft}},setLocked:function(ft){C=ft},setClear:function(ft){at!==ft&&(at=ft,q&&(ft=1-ft),i.clearDepth(ft))},reset:function(){C=!1,et=null,rt=null,at=null,q=!1}}}function s(){let C=!1,q=null,et=null,rt=null,at=null,ft=null,Pt=null,it=null,Vt=null;return{setTest:function(Tt){C||(Tt?lt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Tt){q!==Tt&&!C&&(i.stencilMask(Tt),q=Tt)},setFunc:function(Tt,gt,Gt){(et!==Tt||rt!==gt||at!==Gt)&&(i.stencilFunc(Tt,gt,Gt),et=Tt,rt=gt,at=Gt)},setOp:function(Tt,gt,Gt){(ft!==Tt||Pt!==gt||it!==Gt)&&(i.stencilOp(Tt,gt,Gt),ft=Tt,Pt=gt,it=Gt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Vt!==Tt&&(i.clearStencil(Tt),Vt=Tt)},reset:function(){C=!1,q=null,et=null,rt=null,at=null,ft=null,Pt=null,it=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,_=[],y=null,p=!1,f=null,S=null,E=null,b=null,R=null,M=null,m=null,T=new Jt(0,0,0),N=0,w=!1,D=null,U=null,I=null,O=null,V=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let K=null,nt={},ot=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),$=new le().fromArray(ot),dt=new le().fromArray(yt);function vt(C,q,et,rt){let at=new Uint8Array(4),ft=i.createTexture();i.bindTexture(C,ft),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<et;Pt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(q+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ft}let wt={};wt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(bi),kt(!1),ce(io),lt(i.CULL_FACE),zt(ii);function lt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Nt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ne(C,q){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[C]===q?!1:(i.bindFramebuffer(C,q),u[C]=q,!0)}function Rt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function It(C,q){let et=_,rt=!1;if(C){et=g.get(q),et===void 0&&(et=[],g.set(q,et));let at=C.textures;if(et.length!==at.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Pt=at.length;ft<Pt;ft++)et[ft]=i.COLOR_ATTACHMENT0+ft;et.length=at.length,rt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,rt=!0);rt&&i.drawBuffers(et)}function At(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Et={[si]:i.FUNC_ADD,[Xl]:i.FUNC_SUBTRACT,[ql]:i.FUNC_REVERSE_SUBTRACT};Et[Yl]=i.MIN,Et[Zl]=i.MAX;let Kt={[Jl]:i.ZERO,[$l]:i.ONE,[Kl]:i.SRC_COLOR,[oo]:i.SRC_ALPHA,[ic]:i.SRC_ALPHA_SATURATE,[ec]:i.DST_COLOR,[jl]:i.DST_ALPHA,[Ql]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[nc]:i.ONE_MINUS_DST_COLOR,[tc]:i.ONE_MINUS_DST_ALPHA,[sc]:i.CONSTANT_COLOR,[rc]:i.ONE_MINUS_CONSTANT_COLOR,[ac]:i.CONSTANT_ALPHA,[oc]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(C,q,et,rt,at,ft,Pt,it,Vt,Tt){if(C===ii){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),C!==Wl){if(C!==f||Tt!==w){if((S!==si||R!==si)&&(i.blendEquation(i.FUNC_ADD),S=si,R=si),Tt)switch(C){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ao:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",C);break}else switch(C){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ro:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ao:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",C);break}E=null,b=null,M=null,m=null,T.set(0,0,0),N=0,f=C,w=Tt}return}at=at||q,ft=ft||et,Pt=Pt||rt,(q!==S||at!==R)&&(i.blendEquationSeparate(Et[q],Et[at]),S=q,R=at),(et!==E||rt!==b||ft!==M||Pt!==m)&&(i.blendFuncSeparate(Kt[et],Kt[rt],Kt[ft],Kt[Pt]),E=et,b=rt,M=ft,m=Pt),(it.equals(T)===!1||Vt!==N)&&(i.blendColor(it.r,it.g,it.b,Vt),T.copy(it),N=Vt),f=C,w=!1}function pe(C,q){C.side===xn?Nt(i.CULL_FACE):lt(i.CULL_FACE);let et=C.side===Be;q&&(et=!et),kt(et),C.blending===Pi&&C.transparent===!1?zt(ii):zt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;o.setTest(rt),rt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ye(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function ce(C){C!==Vl?(lt(i.CULL_FACE),C!==U&&(C===io?i.cullFace(i.BACK):C===Gl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),U=C}function de(C){C!==I&&(G&&i.lineWidth(C),I=C)}function ye(C,q,et){C?(lt(i.POLYGON_OFFSET_FILL),(O!==q||V!==et)&&(O=q,V=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Nt(i.POLYGON_OFFSET_FILL)}function Te(C){C?lt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Pe(C){C===void 0&&(C=i.TEXTURE0+B-1),K!==C&&(i.activeTexture(C),K=C)}function z(C,q,et){et===void 0&&(K===null?et=i.TEXTURE0+B-1:et=K);let rt=nt[et];rt===void 0&&(rt={type:void 0,texture:void 0},nt[et]=rt),(rt.type!==C||rt.texture!==q)&&(K!==et&&(i.activeTexture(et),K=et),i.bindTexture(C,q||wt[C]),rt.type=C,rt.texture=q)}function be(){let C=nt[K];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function ht(){try{i.texSubImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function he(){try{i.texSubImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function H(){try{i.texImage2D(...arguments)}catch(C){Dt("WebGLState:",C)}}function st(){try{i.texImage3D(...arguments)}catch(C){Dt("WebGLState:",C)}}function tt(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ct(C,q){d[C]!==q&&(i.pixelStorei(C,q),d[C]=q)}function L(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function P(C){dt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),dt.copy(C))}function k(C,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let rt=et.get(C);rt===void 0&&(rt=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,rt,rt),et.set(C,rt))}function Q(C,q,et){let at=c.get(q).get(C);l[at]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,et),l[at]=et)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,nt={},u={},l={},g=new WeakMap,_=[],y=null,p=!1,f=null,S=null,E=null,b=null,R=null,M=null,m=null,T=new Jt(0,0,0),N=0,w=!1,D=null,U=null,I=null,O=null,V=null,$.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Nt,bindFramebuffer:ne,getBoundFramebuffer:Rt,drawBuffers:It,useProgram:At,setBlending:zt,setMaterial:pe,setFlipSided:kt,setCullFace:ce,setLineWidth:de,setPolygonOffset:ye,setScissorTest:Te,activeTexture:Pe,bindTexture:z,unbindTexture:be,compressedTexImage2D:jt,compressedTexImage3D:ee,texImage2D:H,texImage3D:st,pixelStorei:ct,getParameter:tt,updateUBOMapping:k,uniformBlockBinding:Q,texStorage2D:A,texStorage3D:x,texSubImage2D:ht,texSubImage3D:he,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ot,scissor:L,viewport:P,reset:ut}}function Ym(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,d=new Set,u,g=new WeakMap,_=new Set,y=new FinalizationRegistry(A=>_.delete(A)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,x){return p?new OffscreenCanvas(A,x):Xi("canvas")}function S(A,x,H){let st=1,tt=Ot(A);if((tt.width>H||tt.height>H)&&(st=H/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let ct=Math.floor(st*tt.width),L=Math.floor(st*tt.height);u===void 0&&(u=f(ct,L));let P=x?f(ct,L):u;return P.width=ct,P.height=L,P.getContext("2d").drawImage(A,0,0,ct,L),Ft("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+L+")."),P}else return"data"in A&&Ft("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function E(A){return A.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,x,H,st,tt,ct=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let L;st&&(L=t.get("EXT_texture_norm16"),L||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=x;if(x===i.RED&&(H===i.FLOAT&&(P=i.R32F),H===i.HALF_FLOAT&&(P=i.R16F),H===i.UNSIGNED_BYTE&&(P=i.R8),H===i.UNSIGNED_SHORT&&L&&(P=L.R16_EXT),H===i.SHORT&&L&&(P=L.R16_SNORM_EXT)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(P=i.R8UI),H===i.UNSIGNED_SHORT&&(P=i.R16UI),H===i.UNSIGNED_INT&&(P=i.R32UI),H===i.BYTE&&(P=i.R8I),H===i.SHORT&&(P=i.R16I),H===i.INT&&(P=i.R32I)),x===i.RG&&(H===i.FLOAT&&(P=i.RG32F),H===i.HALF_FLOAT&&(P=i.RG16F),H===i.UNSIGNED_BYTE&&(P=i.RG8),H===i.UNSIGNED_SHORT&&L&&(P=L.RG16_EXT),H===i.SHORT&&L&&(P=L.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(P=i.RG8UI),H===i.UNSIGNED_SHORT&&(P=i.RG16UI),H===i.UNSIGNED_INT&&(P=i.RG32UI),H===i.BYTE&&(P=i.RG8I),H===i.SHORT&&(P=i.RG16I),H===i.INT&&(P=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(P=i.RGB8UI),H===i.UNSIGNED_SHORT&&(P=i.RGB16UI),H===i.UNSIGNED_INT&&(P=i.RGB32UI),H===i.BYTE&&(P=i.RGB8I),H===i.SHORT&&(P=i.RGB16I),H===i.INT&&(P=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),H===i.UNSIGNED_INT&&(P=i.RGBA32UI),H===i.BYTE&&(P=i.RGBA8I),H===i.SHORT&&(P=i.RGBA16I),H===i.INT&&(P=i.RGBA32I)),x===i.RGB&&(H===i.UNSIGNED_SHORT&&L&&(P=L.RGB16_EXT),H===i.SHORT&&L&&(P=L.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),x===i.RGBA){let k=ct?Hi:qt.getTransfer(tt);H===i.FLOAT&&(P=i.RGBA32F),H===i.HALF_FLOAT&&(P=i.RGBA16F),H===i.UNSIGNED_BYTE&&(P=k===te?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&L&&(P=L.RGBA16_EXT),H===i.SHORT&&L&&(P=L.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return(P===i.R16F||P===i.R32F||P===i.RG16F||P===i.RG32F||P===i.RGBA16F||P===i.RGBA32F)&&t.get("EXT_color_buffer_float"),P}function m(A,x){let H;return A?x===null||x===rn||x===ai?H=i.DEPTH24_STENCIL8:x===$e?H=i.DEPTH32F_STENCIL8:x===Li&&(H=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===ai?H=i.DEPTH_COMPONENT24:x===$e?H=i.DEPTH_COMPONENT32F:x===Li&&(H=i.DEPTH_COMPONENT16),H}function T(A,x){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==ue&&A.minFilter!==Fe?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function N(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),y.register(A,x,x)}function w(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function D(A){I(A.target)}function U(A){O(A.target)}function I(A){A.removeEventListener("dispose",D),w(A),B(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function O(A){A.removeEventListener("dispose",U),w(A),j(A)}function V(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):I(x))}_.clear(),d.clear()}function B(A){let x=n.get(A);if(x.__webglInit===void 0)return;let H=A.source,st=g.get(H);if(st){let tt=st[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(A),Object.keys(st).length===0&&g.delete(H)}n.remove(A)}function G(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let H=A.source,st=g.get(H);delete st[x.__cacheKey],a.memory.textures--}function j(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&I(H),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let ct=0;ct<x.__webglFramebuffer[tt].length;ct++)i.deleteFramebuffer(x.__webglFramebuffer[tt][ct]);else i.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[tt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=A.textures;for(let tt=0,ct=st.length;tt<ct;tt++){let L=n.get(st[tt]);L.__webglTexture&&(i.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(st[tt])}n.remove(A)}let X=0;function K(){X=0}function nt(){return X}function ot(A){X=A}function yt(){let A=X;return A>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function dt(A,x){let H=n.get(A);if(A.isVideoTexture&&he(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let st=A.image;if(st===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(H,A,x);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function vt(A,x){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){zt(H,A,x);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function wt(A,x){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){zt(H,A,x);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function lt(A,x){let H=n.get(A);if(A.version>0&&H.__version!==A.version){pe(H,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}let Nt={[sr]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},ne={[ue]:i.NEAREST,[Pr]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Rt={[pc]:i.NEVER,[Co]:i.ALWAYS,[mc]:i.LESS,[Eo]:i.LEQUAL,[gc]:i.EQUAL,[Ro]:i.GEQUAL,[_c]:i.GREATER,[xc]:i.NOTEQUAL};function It(A,x){let H=x.magFilter,st=x.minFilter;if(x.type===$e&&x.format!==fn&&x.format!==yn&&t.has("OES_texture_float_linear")===!1&&((H!==ue||st!==ue&&st!==Pr)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ue,st=st!==ue&&st!==Fe&&x.mipmaps.length>0?Pr:ue),i.texParameteri(A,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ne[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ne[st]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ue||x.minFilter!==vo&&x.minFilter!==ri||x.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function At(A,x){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",D),N(x));let st=x.source,tt=g.get(st);tt===void 0&&(tt={},g.set(st,tt));let ct=$(x);if(ct!==A.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[ct].usedTimes++;let L=tt[A.__cacheKey];L!==void 0&&(tt[A.__cacheKey].usedTimes--,L.usedTimes===0&&G(x)),A.__cacheKey=ct,A.__webglTexture=tt[ct].texture}return H}function Et(A,x,H){return Math.floor(Math.floor(A/H)/x)}function Kt(A,x,H,st){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,H,st,x.data);else{ct.sort((ut,C)=>ut.start-C.start);let L=0;for(let ut=1;ut<ct.length;ut++){let C=ct[L],q=ct[ut],et=C.start+C.count,rt=Et(q.start,x.width,4),at=Et(C.start,x.width,4);q.start<=et+1&&rt===at&&Et(q.start+q.count-1,x.width,4)===rt?C.count=Math.max(C.count,q.start+q.count-C.start):(++L,ct[L]=q)}ct.length=L+1;let P=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),Q=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ut=0,C=ct.length;ut<C;ut++){let q=ct[ut],et=Math.floor(q.start/4),rt=Math.ceil(q.count/4),at=et%x.width,ft=Math.floor(et/x.width),Pt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,at,ft,Pt,it,H,st,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,P),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q)}}function zt(A,x,H){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let tt=At(A,x),ct=x.source;e.bindTexture(st,A.__webglTexture,i.TEXTURE0+H);let L=n.get(ct);if(ct.version!==L.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let it=qt.getPrimaries(qt.workingColorSpace),Vt=x.colorSpace===Nn?null:qt.getPrimaries(x.colorSpace),Tt=x.colorSpace===Nn||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let k=S(x.image,!1,s.maxTextureSize);k=Lt(x,k);let Q=r.convert(x.format,x.colorSpace),ut=r.convert(x.type),C=M(x.internalFormat,Q,ut,x.normalized,x.colorSpace,x.isVideoTexture);It(st,x);let q,et=x.mipmaps,rt=x.isVideoTexture!==!0,at=L.__version===void 0||tt===!0,ft=ct.dataReady,Pt=T(x,k);if(x.isDepthTexture)C=m(x.format===yn,x.type),at&&(rt?e.texStorage2D(i.TEXTURE_2D,1,C,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,Q,ut,null));else if(x.isDataTexture)if(et.length>0){rt&&at&&e.texStorage2D(i.TEXTURE_2D,Pt,C,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)q=et[it],rt?ft&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,Q,ut,q.data):e.texImage2D(i.TEXTURE_2D,it,C,q.width,q.height,0,Q,ut,q.data);x.generateMipmaps=!1}else rt?(at&&e.texStorage2D(i.TEXTURE_2D,Pt,C,k.width,k.height),ft&&Kt(x,k,Q,ut)):e.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,Q,ut,k.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,C,et[0].width,et[0].height,k.depth);for(let it=0,Vt=et.length;it<Vt;it++)if(q=et[it],x.format!==on)if(Q!==null)if(rt){if(ft)if(x.layerUpdates.size>0){let Tt=Fo(q.width,q.height,x.format,x.type);for(let gt of x.layerUpdates){let Gt=q.data.subarray(gt*Tt/q.data.BYTES_PER_ELEMENT,(gt+1)*Tt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,q.width,q.height,1,Q,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,k.depth,Q,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,C,q.width,q.height,k.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,k.depth,Q,ut,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,C,q.width,q.height,k.depth,0,Q,ut,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&at&&e.texStorage2D(i.TEXTURE_2D,Pt,C,et[0].width,et[0].height);for(let it=0,Vt=et.length;it<Vt;it++)q=et[it],x.format!==on?Q!==null?rt?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,Q,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,C,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ft&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,Q,ut,q.data):e.texImage2D(i.TEXTURE_2D,it,C,q.width,q.height,0,Q,ut,q.data)}else if(x.isDataArrayTexture)if(rt){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,C,k.width,k.height,k.depth),ft)if(x.layerUpdates.size>0){let it=Fo(k.width,k.height,x.format,x.type);for(let Vt of x.layerUpdates){let Tt=k.data.subarray(Vt*it/k.data.BYTES_PER_ELEMENT,(Vt+1)*it/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,k.width,k.height,1,Q,ut,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Q,ut,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,k.width,k.height,k.depth,0,Q,ut,k.data);else if(x.isData3DTexture)rt?(at&&e.texStorage3D(i.TEXTURE_3D,Pt,C,k.width,k.height,k.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Q,ut,k.data)):e.texImage3D(i.TEXTURE_3D,0,C,k.width,k.height,k.depth,0,Q,ut,k.data);else if(x.isFramebufferTexture){if(at)if(rt)e.texStorage2D(i.TEXTURE_2D,Pt,C,k.width,k.height);else{let it=k.width,Vt=k.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,C,it,Vt,0,Q,ut,null),it>>=1,Vt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==it){it.appendChild(k),d.add(x),it.onpaint=Gt=>{let me=Gt.changedElements;for(let Ke of d)me.includes(Ke.image)&&(Ke.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize(k)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;it.requestPaint();return}let Tt=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(Tt===0||gt===0)return;(at||A.__width!==Tt||A.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,k,{width:Tt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&at){let it=Ot(et[0]);e.texStorage2D(i.TEXTURE_2D,Pt,C,it.width,it.height)}for(let it=0,Vt=et.length;it<Vt;it++)q=et[it],rt?ft&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Q,ut,q):e.texImage2D(i.TEXTURE_2D,it,C,Q,ut,q);x.generateMipmaps=!1}else if(rt){if(at){let it=Ot(k);e.texStorage2D(i.TEXTURE_2D,Pt,C,it.width,it.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,ut,k)}else e.texImage2D(i.TEXTURE_2D,0,C,Q,ut,k);E(x)&&x.mipmapsAutoUpdate===!0&&b(st),L.__version=ct.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function pe(A,x,H){if(x.image.length!==6)return;let st=At(A,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let ct=n.get(tt);if(tt.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let L=qt.getPrimaries(qt.workingColorSpace),P=x.colorSpace===Nn?null:qt.getPrimaries(x.colorSpace),k=x.colorSpace===Nn||L===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let Q=x.isCompressedTexture||x.image[0].isCompressedTexture,ut=x.image[0]&&x.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++)!Q&&!ut?C[gt]=S(x.image[gt],!0,s.maxCubemapSize):C[gt]=ut?x.image[gt].image:x.image[gt],C[gt]=Lt(x,C[gt]);let q=C[0],et=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),at=M(x.internalFormat,et,rt,x.normalized,x.colorSpace),ft=x.isVideoTexture!==!0,Pt=ct.__version===void 0||st===!0,it=tt.dataReady,Vt=T(x,q);It(i.TEXTURE_CUBE_MAP,x);let Tt;if(x.isDepthTexture){if(at=m(x.format===yn,x.type),Pt)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,q.width,q.height,0,et,rt,null)}else if(Q){ft&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,at,q.width,q.height);for(let gt=0;gt<6;gt++){Tt=C[gt].mipmaps;for(let Gt=0;Gt<Tt.length;Gt++){let me=Tt[Gt];x.format!==on?et!==null?ft?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,me.width,me.height,et,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,at,me.width,me.height,0,me.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,me.width,me.height,et,rt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,at,me.width,me.height,0,et,rt,me.data)}}}else{if(Tt=x.mipmaps,ft&&Pt){Tt.length>0&&Vt++;let gt=Ot(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,at,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(ut){ft?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,et,rt,C[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,C[gt].width,C[gt].height,0,et,rt,C[gt].data);for(let Gt=0;Gt<Tt.length;Gt++){let Ke=Tt[Gt].image[gt].image;ft?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,Ke.width,Ke.height,et,rt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,at,Ke.width,Ke.height,0,et,rt,Ke.data)}}else{ft?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,et,rt,C[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,at,et,rt,C[gt]);for(let Gt=0;Gt<Tt.length;Gt++){let me=Tt[Gt];ft?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,et,rt,me.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,at,et,rt,me.image[gt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ct.__version=tt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function kt(A,x,H,st,tt,ct){let L=r.convert(H.format,H.colorSpace),P=r.convert(H.type),k=M(H.internalFormat,L,P,H.normalized,H.colorSpace),Q=n.get(x),ut=n.get(H);if(ut.__renderTarget=x,!Q.__hasExternalTextures){let C=Math.max(1,x.width>>ct),q=Math.max(1,x.height>>ct);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,k,C,q,x.depth,0,L,P,null):e.texImage2D(tt,ct,k,C,q,0,L,P,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,ut.__webglTexture,0,ee(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,ut.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(A,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let st=x.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ct=m(x.stencilBuffer,tt),L=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),ct,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ct,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,A)}else{let st=x.textures;for(let tt=0;tt<st.length;tt++){let ct=st[tt],L=r.convert(ct.format,ct.colorSpace),P=r.convert(ct.type),k=M(ct.internalFormat,L,P,ct.normalized,ct.colorSpace);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(x),k,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(x),k,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,k,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(A,x,H){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(x.depthTexture);tt.__renderTarget=x;let ct=st?x.depthTexture.image[0]:x.depthTexture.image;(!tt.__webglTexture||ct.width!==x.width||ct.height!==x.height)&&(ct.width=x.width,ct.height=x.height,x.depthTexture.needsUpdate=!0),st?lt(x.depthTexture,0):dt(x.depthTexture,0);let L=tt.__webglTexture,P=ee(x),k=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Q=x.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,k,L,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,Q,k,L,0);else if(x.depthTexture.format===yn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,k,L,0,P):i.framebufferTexture2D(i.FRAMEBUFFER,Q,k,L,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(A){let x=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=st}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)de(x.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?de(x.__webglFramebuffer[0],A,0):de(x.__webglFramebuffer,A,0);else if(H){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),ce(x.__webglDepthbuffer[st],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ce(x.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(A,x,H){let st=n.get(A);x!==void 0&&kt(st.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ye(A)}function Pe(A){let x=A.texture,H=n.get(A),st=n.get(x);A.addEventListener("dispose",U),N(A);let tt=A.textures,ct=A.isWebGLCubeRenderTarget===!0,L=tt.length>1;if(L||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),ct){H.__webglFramebuffer=[];for(let P=0;P<6;P++)if(x.mipmaps.length>0){H.__webglFramebuffer[P]=[];for(let k=0;k<x.mipmaps.length;k++)H.__webglFramebuffer[P][k]=i.createFramebuffer()}else H.__webglFramebuffer[P]=i.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let P=0;P<x.mipmaps.length;P++)H.__webglFramebuffer[P]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(L)for(let P=0,k=tt.length;P<k;P++){let Q=n.get(tt[P]);Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ht(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let P=0;P<tt.length;P++){let k=tt[P];H.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[P]);let Q=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),C=M(k.internalFormat,Q,ut,k.normalized,k.colorSpace,A.isXRRenderTarget===!0),q=ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,H.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),It(i.TEXTURE_CUBE_MAP,x);for(let P=0;P<6;P++)if(x.mipmaps.length>0)for(let k=0;k<x.mipmaps.length;k++)kt(H.__webglFramebuffer[P][k],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,k);else kt(H.__webglFramebuffer[P],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);E(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(L){for(let P=0,k=tt.length;P<k;P++){let Q=tt[P],ut=n.get(Q),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,ut.__webglTexture),It(C,Q),kt(H.__webglFramebuffer,A,Q,i.COLOR_ATTACHMENT0+P,C,0),E(Q)&&b(C)}e.unbindTexture()}else{let P=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,st.__webglTexture),It(P,x),x.mipmaps.length>0)for(let k=0;k<x.mipmaps.length;k++)kt(H.__webglFramebuffer[k],A,x,i.COLOR_ATTACHMENT0,P,k);else kt(H.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,P,0);E(x)?b(P):x.mipmaps.length>0&&i.texParameteri(P,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ye(A)}function z(A){let x=A.textures;for(let H=0,st=x.length;H<st;H++){let tt=x[H];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let ct=R(A),L=n.get(tt).__webglTexture;e.bindTexture(ct,L),b(ct),e.unbindTexture()}}}let be=[];function jt(A){if(A.samples>0){if(ht(A)===!1){let x=A.textures,H=A.width,st=A.height,tt=i.COLOR_BUFFER_BIT,ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(A),P=x.length>1;if(P)for(let Q=0;Q<x.length;Q++)e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let Q=0;Q<x.length;Q++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[Q]);let ut=n.get(x[Q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,tt,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+Q),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&be.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let Q=0;Q<x.length;Q++){e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,L.__webglColorRenderbuffer[Q]);let ut=n.get(x[Q]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ee(A){return Math.min(s.maxSamples,A.samples)}function ht(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function he(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Lt(A,x){let H=A.colorSpace,st=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Gi&&H!==Nn&&(qt.getTransfer(H)===te?(st!==on||tt!==He)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),x}function Ot(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=K,this.getTextureUnits=nt,this.setTextureUnits=ot,this.setTexture2D=dt,this.setTexture2DArray=vt,this.setTexture3D=wt,this.setTextureCube=lt,this.rebindTextures=Te,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=ht,this.dispose=V}function Zm(i,t){function e(n,s=Nn){let r,a=qt.getTransfer(s);if(n===He)return i.UNSIGNED_BYTE;if(n===Nr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===So)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yo)return i.BYTE;if(n===Mo)return i.SHORT;if(n===Li)return i.UNSIGNED_SHORT;if(n===Lr)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===Ao)return i.RGB;if(n===on)return i.RGBA;if(n===fn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===wo)return i.RED;if(n===Ur)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===Fr)return i.RG_INTEGER;if(n===Or)return i.RGBA_INTEGER;if(n===cs||n===hs||n===us||n===ds)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Br||n===zr||n===kr||n===Vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gr||n===Hr||n===Wr||n===Xr||n===qr||n===fs||n===Yr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gr||n===Hr)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fs)return r.COMPRESSED_RG11_EAC;if(n===Yr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zr||n===Jr||n===$r||n===Kr||n===Qr||n===jr||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$r)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jr)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===da||n===ps||n===fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ps)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`,Ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new es(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:Jm,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qo=class extends pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,g=null,_=null,y=typeof XRWebGLBinding!="undefined",p=new Ko,f={},S=e.getContextAttributes(),E=null,b=null,R=[],M=[],m=new Zt,T=null,N=null,w=new De;w.viewport=new le;let D=new De;D.viewport=new le;let U=[w,D],I=new Cr,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let dt=R[$];return dt===void 0&&(dt=new wi,R[$]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function($){let dt=R[$];return dt===void 0&&(dt=new wi,R[$]=dt),dt.getGripSpace()},this.getHand=function($){let dt=R[$];return dt===void 0&&(dt=new wi,R[$]=dt),dt.getHandSpace()};function B($){let dt=M.indexOf($.inputSource);if(dt===-1)return;let vt=R[dt];vt!==void 0&&(vt.update($.inputSource,$.frame,c||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let $=0;$<R.length;$++){let dt=M[$];dt!==null&&(M[$]=null,R[$].disconnect(dt))}O=null,V=null,p.reset();for(let $ in f)delete f[$];if(t.setRenderTarget(E),g=null,u=null,d=null,s=null,b=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,wt=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=S.stencil?yn:fn,wt=S.stencil?ai:rn);let Nt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ve(u.textureWidth,u.textureHeight,{format:on,type:He,depthTexture:new Pn(u.textureWidth,u.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new Ve(g.framebufferWidth,g.framebufferHeight,{format:on,type:He,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j($){for(let dt=0;dt<$.removed.length;dt++){let vt=$.removed[dt],wt=M.indexOf(vt);wt>=0&&(M[wt]=null,R[wt].disconnect(vt))}for(let dt=0;dt<$.added.length;dt++){let vt=$.added[dt],wt=M.indexOf(vt);if(wt===-1){for(let Nt=0;Nt<R.length;Nt++)if(Nt>=M.length){M.push(vt),wt=Nt;break}else if(M[Nt]===null){M[Nt]=vt,wt=Nt;break}if(wt===-1)break}let lt=R[wt];lt&&lt.connect(vt)}}function X($,dt){dt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(dt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let dt=$.near,vt=$.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),I.near=D.near=w.near=dt,I.far=D.far=w.far=vt,(O!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,V=I.far),I.layers.mask=$.layers.mask|6,w.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let wt=$.parent,lt=I.cameras;X(I,wt);for(let Nt=0;Nt<lt.length;Nt++)X(lt[Nt],wt);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),K($,I,wt)};function K($,dt,vt){vt===null?$.matrix.copy(dt.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(dt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(dt.projectionMatrix),$.projectionMatrixInverse.copy(dt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=or*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function($){return f[$]};let nt=null;function ot($,dt){if(h=dt.getViewerPose(c||a),_=dt,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let wt=!1;vt.length!==I.cameras.length&&(I.cameras.length=0,wt=!0);for(let Rt=0;Rt<vt.length;Rt++){let It=vt[Rt],At=null;if(g!==null)At=g.getViewport(It);else{let Kt=d.getViewSubImage(u,It);At=Kt.viewport,Rt===0&&(t.setRenderTargetTextures(b,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(b))}let Et=U[Rt];Et===void 0&&(Et=new De,Et.layers.enable(Rt),Et.viewport=new le,U[Rt]=Et),Et.matrix.fromArray(It.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(It.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(At.x,At.y,At.width,At.height),Rt===0&&(I.matrix.copy(Et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),wt===!0&&I.cameras.push(Et)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Rt=d.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(lt&&lt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<vt.length;Rt++){let It=vt[Rt].camera;if(It){let At=f[It];At||(At=new es,f[It]=At);let Et=d.getCameraImage(It);At.sourceTexture=Et}}}}for(let vt=0;vt<R.length;vt++){let wt=M[vt],lt=R[vt];wt!==null&&lt!==void 0&&lt.update(wt,dt,c||a)}nt&&nt($,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),_=null}let yt=new Jc;yt.setAnimationLoop(ot),this.setAnimationLoop=function($){nt=$},this.dispose=function(){}}},Km=new oe,rh=new Bt;rh.set(-1,0,0,0,1,0,0,0,1);function Qm(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,No(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,E,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,S,E):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Be&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Be&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=t.get(f),E=S.envMap,b=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rh),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,E){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=E*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,S){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let S=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(i,t,e,n){let s={},r={};function a(S,E){let b=E.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,E){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(S,R);let M=t.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let E=i.createBuffer(),b=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],b=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,m=b.length;M<m;M++){let T=b[M];if(Array.isArray(T))for(let N=0,w=T.length;N<w;N++)h(T[N],M,N,R);else h(T,M,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,b,R){if(u(S,E,b,R)===!0){let M=S.__offset,m=S.value;if(Array.isArray(m)){let T=0;for(let N=0;N<m.length;N++){let w=m[N],D=y(w,!0);d(w,S.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function d(S,E,b){typeof S=="number"||typeof S=="boolean"?E[b]=S:S.isMatrix3?(E[b]=S.elements[0],E[b+1]=S.elements[1],E[b+2]=S.elements[2],E[b+3]=0,E[b+4]=S.elements[3],E[b+5]=S.elements[4],E[b+6]=S.elements[5],E[b+7]=0,E[b+8]=S.elements[6],E[b+9]=S.elements[7],E[b+10]=S.elements[8],E[b+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-b),b):S.toArray(E,b)}function u(S,E,b,R){let M=S.value,m=E+"_"+b;if(Array.isArray(M)){R[m]===void 0&&(R[m]=[]);let T=R[m],N=!1;for(let w=0;w<M.length;w++)g(M[w],T,w)===!0&&(N=!0);return N}return g(M,R,m)}function g(S,E,b){if(E[b]===void 0)return typeof S=="number"||typeof S=="boolean"?E[b]=S:ArrayBuffer.isView(S)?E[b]=S.slice():E[b]=S.clone(),!0;{let R=E[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return E[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function _(S){let E=S.uniforms,b=0,R=16;for(let m=0,T=E.length;m<T;m++){let N=Array.isArray(E[m])?E[m]:[E[m]];for(let w=0,D=N.length;w<D;w++){let U=N[w],I=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(E[m])||Array.isArray(U.value),V=b;for(let G=0,j=I.length;G<j;G++){let X=I[G],K=y(X,O),nt=b%R,ot=nt%K.boundary,yt=nt+ot;b+=ot,yt!==0&&R-yt<K.storage&&(b+=R-yt),G===0&&(V=b),b+=K.storage}let B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((b-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let M=b%R;return M>0&&(b+=R-M),S.__size=b,S.__cache={},this}function y(S,E){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let E=S.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:f}}var tg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function eg(){return Mn===null&&(Mn=new fr(tg,16,16,Yn,an),Mn.name="DFG_LUT",Mn.minFilter=Fe,Mn.magFilter=Fe,Mn.wrapS=un,Mn.wrapT=un,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Ma=class{constructor(t={}){let{canvas:e=yc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:g=He}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=g,p=new Set([Or,Fr,Ur]),f=new Set([He,rn,Li,ai,Nr,Dr]),S=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,m=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,U=null,I=null,O=null,V=null;this._outputColorSpace=Ne;let B=0,G=0,j=null,X=-1,K=null,nt=new le,ot=new le,yt=null,$=new Jt(0),dt=0,vt=e.width,wt=e.height,lt=1,Nt=null,ne=null,Rt=new le(0,0,vt,wt),It=new le(0,0,vt,wt),At=!1,Et=new ni,Kt=new pr,zt=!1,pe=!1,kt=new oe,ce=new Z,de=new le,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Pe(){return j===null?lt:1}let z=n;function be(v,F){return e.getContext(v,F)}let jt,ee,ht,he,Lt,Ot,A,x,H,st,tt,ct,L,P,k,Q,ut,C,q,et,rt,at,ft;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),z===null){let F="webgl2";if(z=be(F,v),z===null)throw be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(v){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+v.message),v}function Pt(){jt=new dp(z),jt.init(),rt=new Zm(z,jt),ee=new ep(z,jt,t,rt),ht=new qm(z,jt),ee.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),I=z.createFramebuffer(),O=z.createFramebuffer(),V=z.createFramebuffer(),he=new mp(z),Lt=new Lm,Ot=new Ym(z,jt,ht,Lt,ee,rt,he),A=new up(w),x=new fu(z),at=new jf(z,x),H=new fp(z,x,he,at),st=new _p(z,H,x,at,he),C=new gp(z,ee,Ot),k=new np(Lt),tt=new Pm(w,A,jt,ee,at,k),ct=new Qm(w,Lt),L=new Dm,P=new km(jt),ut=new Qf(w,A,ht,st,_,l),Q=new Xm(w,st,ee),ft=new jm(z,he,ee,ht),q=new tp(z,jt,he),et=new pp(z,jt,he),he.programs=tt.programs,w.capabilities=ee,w.extensions=jt,w.properties=Lt,w.renderLists=L,w.shadowMap=Q,w.state=ht,w.info=he}y!==He&&(N=new vp(y,e.width,e.height,o,s,r));let it=new Qo(w,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let v=jt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=jt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(v){v===void 0||v===lt||(lt=v,this.setSize(vt,wt,!1))},this.getSize=function(v){return v.set(vt,wt)},this.setSize=function(v,F,J=!0){if(it.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,wt=F,e.width=Math.floor(v*lt),e.height=Math.floor(F*lt),J===!0&&(e.style.width=v+"px",e.style.height=F+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(vt*lt,wt*lt).floor()},this.setDrawingBufferSize=function(v,F,J){vt=v,wt=F,lt=J,e.width=Math.floor(v*J),e.height=Math.floor(F*J),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,F)},this.setEffects=function(v){if(y===He){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let F=0;F<v.length;F++)if(v[F].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(nt)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,F,J,W){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,F,J,W),ht.viewport(nt.copy(Rt).multiplyScalar(Pe()).round())},this.getScissor=function(v){return v.copy(It)},this.setScissor=function(v,F,J,W){v.isVector4?It.set(v.x,v.y,v.z,v.w):It.set(v,F,J,W),ht.scissor(ot.copy(It).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(v){ht.setScissorTest(At=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ne=v},this.getClearColor=function(v){return v.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,J=!0){let W=0;if(v){let Y=!1;if(j!==null){let pt=j.texture.format;Y=p.has(pt)}if(Y){let pt=j.texture.type,Mt=f.has(pt),mt=ut.getClearColor(),xt=ut.getClearAlpha(),Ct=mt.r,Ut=mt.g,Xt=mt.b;Mt?(S[0]=Ct,S[1]=Ut,S[2]=Xt,S[3]=xt,z.clearBufferuiv(z.COLOR,0,S)):(E[0]=Ct,E[1]=Ut,E[2]=Xt,E[3]=xt,z.clearBufferiv(z.COLOR,0,E))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),N!==null&&N.dispose(),ut.dispose(),L.dispose(),P.dispose(),Ot.dispose(),Lt.dispose(),A.dispose(),st.dispose(),H.dispose(),at.dispose(),ft.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",ol),it.removeEventListener("sessionend",ll),Zn.stop()};function Vt(v){v.preventDefault(),Po("WebGLRenderer: Context Lost."),D=!0}function Tt(){Po("WebGLRenderer: Context Restored."),D=!1;let v=he.autoReset,F=Q.enabled,J=Q.autoUpdate,W=Q.needsUpdate,Y=Q.type;Pt(),he.autoReset=v,Q.enabled=F,Q.autoUpdate=J,Q.needsUpdate=W,Q.type=Y}function gt(v){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Gt(v){let F=v.target;F.removeEventListener("dispose",Gt),me(F)}function me(v){Ke(v),Lt.remove(v)}function Ke(v){let F=Lt.get(v).programs;F!==void 0&&(F.forEach(function(J){tt.releaseProgram(J)}),(v.isShaderMaterial||v.isNodeMaterial)&&tt.releaseShaderCache(v))}this.renderBufferDirect=function(v,F,J,W,Y,pt){F===null&&(F=ye);let Mt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=Th(v,F,J,W,Y);ht.setMaterial(W,Mt);let xt=J.index,Ct=1;if(W.wireframe===!0){if(xt=H.getWireframeAttribute(J),xt===void 0)return;Ct=2}let Ut=J.drawRange,Xt=J.attributes.position,bt=Ut.start*Ct,Wt=(Ut.start+Ut.count)*Ct;pt!==null&&(bt=Math.max(bt,pt.start*Ct),Wt=Math.min(Wt,(pt.start+pt.count)*Ct)),xt!==null?(bt=Math.max(bt,0),Wt=Math.min(Wt,xt.count)):Xt!=null&&(bt=Math.max(bt,0),Wt=Math.min(Wt,Xt.count));let fe=Wt-bt;if(fe<0||fe===1/0)return;at.setup(Y,W,mt,J,xt);let se,ie=q;if(xt!==null&&(se=x.get(xt),ie=et,ie.setIndex(se)),Y.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*Pe()),ie.setMode(z.LINES)):ie.setMode(z.TRIANGLES);else if(Y.isLine){let Ae=W.linewidth;Ae===void 0&&(Ae=1),ht.setLineWidth(Ae*Pe()),Y.isLineSegments?ie.setMode(z.LINES):Y.isLineLoop?ie.setMode(z.LINE_LOOP):ie.setMode(z.LINE_STRIP)}else Y.isPoints?ie.setMode(z.POINTS):Y.isSprite&&ie.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ae=Y._multiDrawStarts,St=Y._multiDrawCounts,Le=Y._multiDrawCount,Qt=xt?x.get(xt).bytesPerElement:1,Jn=Lt.get(W).currentProgram.getUniforms();for(let we=0;we<Le;we++)Jn.setValue(z,"_gl_DrawID",we),ie.render(Ae[we]/Qt,St[we])}else if(Y.isInstancedMesh)ie.renderInstances(bt,fe,Y.count);else if(J.isInstancedBufferGeometry){let Ae=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,St=Math.min(J.instanceCount,Ae);ie.renderInstances(bt,fe,St)}else ie.render(bt,fe)};function al(v,F,J,W){U!==null&&v.isNodeMaterial&&U.setObject(W,v),zt===!0&&k.setState(v,J,!1),v.transparent===!0&&v.side===xn&&v.forceSinglePass===!1?(v.side=Be,v.needsUpdate=!0,Fi(v,F,W),v.side=Xn,v.needsUpdate=!0,Fi(v,F,W),v.side=xn):Fi(v,F,W)}this.compile=function(v,F,J=null){J===null&&(J=v),U!==null&&U.renderStart(v,F,J),M=P.get(J),M.init(F),T.push(M),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),v!==J&&v.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),pe=this.localClippingEnabled,zt=k.init(this.clippingPlanes,pe),zt===!0&&k.setGlobalState(this.clippingPlanes,F),U!==null&&Q.render(M.state.shadowsArray,J,F);let W=new Set;return v.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pt=Y.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let mt=pt[Mt];al(mt,J,F,Y),W.add(mt)}else al(pt,J,F,Y),W.add(pt)}),M=T.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(v,F,J=null){let W=this.compile(v,F,J);return new Promise(Y=>{function pt(){if(W.forEach(function(Mt){let xt=Lt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&W.delete(Mt)}),W.size===0){Y(v);return}setTimeout(pt,10)}jt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let wa=null;function Sh(v){wa&&wa(v)}function ol(){Zn.stop()}function ll(){Zn.start()}let Zn=new Jc;Zn.setAnimationLoop(Sh),typeof self!="undefined"&&Zn.setContext(self),this.setAnimationLoop=function(v){wa=v,it.setAnimationLoop(v),v===null?Zn.stop():Zn.start()},it.addEventListener("sessionstart",ol),it.addEventListener("sessionend",ll),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(v,F);let J=it.enabled===!0&&it.isPresenting===!0,W=N!==null&&(j===null||J)&&N.begin(w,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),v.isScene===!0&&v.onBeforeRender(w,v,F,j),M=P.get(v,T.length),M.init(F),M.state.textureUnits=Ot.getTextureUnits(),T.push(M),kt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Kt.setFromArrayCamera(F):Et.setFromProjectionMatrix(kt,qe,F.reversedDepth),pe=this.localClippingEnabled,zt=k.init(this.clippingPlanes,pe),R=L.get(v,m.length),R.init(),m.push(R),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Mt=w.xr.getDepthSensingMesh();Mt!==null&&Ea(Mt,F,-1/0,w.sortObjects)}Ea(v,F,0,w.sortObjects),R.finish(),U!==null&&U.updateLights(M.state.lightsArray),w.sortObjects===!0&&R.sort(Nt,ne),Te=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Te&&ut.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),zt===!0&&k.beginShadows();let Y=M.state.shadowsArray;if(Q.render(Y,v,F),zt===!0&&k.endShadows(),(W&&N.hasRenderPass())===!1){let Mt=R.opaque,mt=R.transmissive;if(M.setupLights(),F.isArrayCamera){let xt=F.cameras;if(mt.length>0)for(let Ct=0,Ut=xt.length;Ct<Ut;Ct++){let Xt=xt[Ct];hl(Mt,mt,v,Xt)}Te&&ut.render(v);for(let Ct=0,Ut=xt.length;Ct<Ut;Ct++){let Xt=xt[Ct];cl(R,v,Xt,Xt.viewport)}}else mt.length>0&&hl(Mt,mt,v,F),Te&&ut.render(v),cl(R,v,F)}j!==null&&G===0&&(Ot.updateMultisampleRenderTarget(j),Ot.updateRenderTargetMipmap(j)),W&&N.end(w),v.isScene===!0&&v.onAfterRender(w,v,F),at.resetDefaultState(),X=-1,K=null,T.pop(),T.length>0?(M=T[T.length-1],Ot.setTextureUnits(M.state.textureUnits),zt===!0&&k.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,U!==null&&U.renderEnd()};function Ea(v,F,J,W){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)J=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(F);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let Mt=F.isArrayCamera?Kt:Et;if(!v.frustumCulled||v.intersectsFrustum(Mt)){W&&de.setFromMatrixPosition(v.matrixWorld).applyMatrix4(kt);let mt=st.update(v),xt=v.material;xt.visible&&R.push(v,mt,xt,J,de.z,null,F)}}else if(v.isMesh||v.isLine||v.isPoints){let Mt=F.isArrayCamera?Kt:Et;if(!v.frustumCulled||v.intersectsFrustum(Mt)){let mt=st.update(v),xt=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),de.copy(v.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),de.copy(mt.boundingSphere.center)),de.applyMatrix4(v.matrixWorld).applyMatrix4(kt)),Array.isArray(xt)){let Ct=mt.groups;for(let Ut=0,Xt=Ct.length;Ut<Xt;Ut++){let bt=Ct[Ut],Wt=xt[bt.materialIndex];Wt&&Wt.visible&&R.push(v,mt,Wt,J,de.z,bt,F)}}else xt.visible&&R.push(v,mt,xt,J,de.z,null,F)}}}let pt=v.children;for(let Mt=0,mt=pt.length;Mt<mt;Mt++)Ea(pt[Mt],F,J,W)}function cl(v,F,J,W){let{opaque:Y,transmissive:pt,transparent:Mt}=v;M.setupLightsView(J),zt===!0&&k.setGlobalState(w.clippingPlanes,J),W&&ht.viewport(nt.copy(W)),Y.length>0&&Ss(Y,F,J),pt.length>0&&Ss(pt,F,J),Mt.length>0&&Ss(Mt,F,J),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function hl(v,F,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let bt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new Ve(1,1,{generateMipmaps:!0,type:bt?an:He,minFilter:ri,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let pt=M.state.transmissionRenderTarget[W.id],Mt=W.viewport||nt;pt.setSize(Mt.z*w.transmissionResolutionScale,Mt.w*w.transmissionResolutionScale);let mt=w.getRenderTarget(),xt=w.getActiveCubeFace(),Ct=w.getActiveMipmapLevel();w.setRenderTarget(pt),w.getClearColor($),dt=w.getClearAlpha(),dt<1&&w.setClearColor(16777215,.5),w.clear(),Te&&ut.render(J);let Ut=w.toneMapping;w.toneMapping=vn;let Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),zt===!0&&k.setGlobalState(w.clippingPlanes,W),Ss(v,J,W),Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Wt=0,fe=F.length;Wt<fe;Wt++){let se=F[Wt],{object:ie,geometry:Ae,material:St,group:Le}=se;if(St.side===xn&&ie.layers.test(W.layers)){let Qt=St.side;St.side=Be,St.needsUpdate=!0,ul(ie,J,W,Ae,St,Le),St.side=Qt,St.needsUpdate=!0,bt=!0}}bt===!0&&(Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt))}w.setRenderTarget(mt,xt,Ct),w.setClearColor($,dt),Xt!==void 0&&(W.viewport=Xt),w.toneMapping=Ut}function Ss(v,F,J){let W=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,pt=v.length;Y<pt;Y++){let Mt=v[Y],{object:mt,geometry:xt,group:Ct}=Mt,Ut=Mt.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),mt.layers.test(J.layers)&&ul(mt,F,J,xt,Ut,Ct)}}function ul(v,F,J,W,Y,pt){U!==null&&Y.isNodeMaterial&&U.setObject(v,Y),v.onBeforeRender(w,F,J,W,Y,pt),v.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),Y.onBeforeRender(w,F,J,W,v,pt),Y.transparent===!0&&Y.side===xn&&Y.forceSinglePass===!1?(Y.side=Be,Y.needsUpdate=!0,w.renderBufferDirect(J,F,W,Y,v,pt),Y.side=Xn,Y.needsUpdate=!0,w.renderBufferDirect(J,F,W,Y,v,pt),Y.side=xn):w.renderBufferDirect(J,F,W,Y,v,pt),v.onAfterRender(w,F,J,W,Y,pt)}function dl(v){let F=0;for(let J of v)J.texture!==null&&F++;return F}function Fi(v,F,J){F.isScene!==!0&&(F=ye);let W=Lt.get(v),Y=M.state.lights,pt=M.state.shadowsArray,Mt=Y.state.version,mt=tt.getParameters(v,Y.state,pt,F,J,M.state.lightProbeGridArray),xt=tt.getProgramCacheKey(mt),Ct=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Ut=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;W.envMap=A.get(v.envMap||W.environment,Ut),W.envMapRotation=W.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,Ct===void 0&&(v.addEventListener("dispose",Gt),Ct=new Map,W.programs=Ct,W.programVariants=new Map);let Xt=Ct.get(xt);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===Mt)return pl(v,mt),Xt}else mt.uniforms=tt.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,J,mt),v.onBeforeCompile(mt,w),Xt=tt.acquireProgram(mt,xt),Ct.set(xt,Xt),W.uniforms=mt.uniforms;let bt=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(bt.clippingPlanes=k.uniform),pl(v,mt),W.needsLights=wh(v),W.lightsStateVersion=Mt,W.needsLights&&(bt.ambientLightColor.value=Y.state.ambient,bt.sunLights.value=Y.state.sun,bt.sunLightShadows.value=Y.state.sunShadow,bt.directionalLights.value=Y.state.directional,bt.directionalLightShadows.value=Y.state.directionalShadow,bt.spotLights.value=Y.state.spot,bt.spotLightShadows.value=Y.state.spotShadow,bt.rectAreaLights.value=Y.state.rectArea,bt.ltc_1.value=Y.state.rectAreaLTC1,bt.ltc_2.value=Y.state.rectAreaLTC2,bt.pointLights.value=Y.state.point,bt.pointLightShadows.value=Y.state.pointShadow,bt.hemisphereLights.value=Y.state.hemi,bt.sunShadowMatrix.value=Y.state.sunShadowMatrix,bt.sunShadowCascade.value=Y.state.sunShadowCascade,bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,bt.spotLightMatrix.value=Y.state.spotLightMatrix,bt.spotLightMap.value=Y.state.spotLightMap,bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=dl(M.state.lightProbeGridArray),W.currentProgram=Xt,W.uniformsList=null,Xt}function bh(v,F,J,W,Y){let pt=Lt.get(v),Mt=pt.currentProgram.id+","+W+","+Y,mt=pt.programVariants.get(Mt);return mt===void 0?(mt=Fi(v,F,J),pt.programVariants.set(Mt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=W,pt.toneMapping=Y),mt}function fl(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=Ni.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function pl(v,F){let J=Lt.get(v);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Th(v,F,J,W,Y){F.isScene!==!0&&(F=ye),Ot.resetTextureUnits();let pt=F.fog,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,mt=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qt.workingColorSpace,xt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ct=A.get(W.envMap||Mt,xt),Ut=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),bt=!!J.morphAttributes.position,Wt=!!J.morphAttributes.normal,fe=!!J.morphAttributes.color,se=vn;W.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(se=w.toneMapping);let ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ae=ie!==void 0?ie.length:0,St=Lt.get(W),Le=M.state.lights;if(zt===!0&&(pe===!0||v!==K)){let re=v===K&&W.id===X;k.setState(W,v,re)}let Qt=!1,Jn=!1;W.version===St.__version?St.needsLights&&St.lightsStateVersion!==Le.state.version||Y.isBatchedMesh&&St.batching===!1||!Y.isBatchedMesh&&St.batching===!0||Y.isBatchedMesh&&St.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&St.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&St.instancing===!1||!Y.isInstancedMesh&&St.instancing===!0||Y.isSkinnedMesh&&St.skinning===!1||!Y.isSkinnedMesh&&St.skinning===!0||Y.isInstancedMesh&&St.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&St.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&St.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&St.instancingMorph===!1&&Y.morphTexture!==null||St.envMap!==Ct||W.fog===!0&&St.fog!==pt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==k.numPlanes||St.numIntersection!==k.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==Xt||St.morphTargets!==bt||St.morphNormals!==Wt||St.morphColors!==fe||St.morphTargetsCount!==Ae||St.numLightProbeGrids!==dl(M.state.lightProbeGridArray)?Qt=!0:(St.outputColorSpace!==mt||St.toneMapping!==se)&&(Jn=!0):(Qt=!0,St.__version=W.version);let we=St.currentProgram;(Qt===!0||Jn===!0)&&(we=Jn===!0?bh(W,F,Y,mt,se):Fi(W,F,Y),U&&W.isNodeMaterial&&U.onUpdateProgram(W,we,St));let bs=!1,Dn=!1,$n=!1,$t=we.getUniforms(),Me=St.uniforms;if(ht.useProgram(we.program)&&(bs=!0,Dn=!0,$n=!0),W.id!==X&&(X=W.id,Dn=!0),bs||K!==v){ht.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),$t.setValue(z,"projectionMatrix",v.projectionMatrix),$t.setValue(z,"viewMatrix",v.matrixWorldInverse);let _e=$t.map.cameraPosition;_e!==void 0&&_e.setValue(z,ce.setFromMatrixPosition(v.matrixWorld)),ee.logarithmicDepthBuffer&&$t.setValue(z,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&$t.setValue(z,"isOrthographic",v.isOrthographicCamera===!0),K!==v&&(K=v,Dn=!0,$n=!0)}if(St.needsLights&&(Le.state.sunShadowMap.length>0&&$t.setValue(z,"sunShadowMap",Le.state.sunShadowMap,Ot),Le.state.directionalShadowMap.length>0&&$t.setValue(z,"directionalShadowMap",Le.state.directionalShadowMap,Ot),Le.state.spotShadowMap.length>0&&$t.setValue(z,"spotShadowMap",Le.state.spotShadowMap,Ot),Le.state.pointShadowMap.length>0&&$t.setValue(z,"pointShadowMap",Le.state.pointShadowMap,Ot)),Y.isSkinnedMesh){$t.setOptional(z,Y,"bindMatrix"),$t.setOptional(z,Y,"bindMatrixInverse");let re=Y.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),$t.setValue(z,"boneTexture",re.boneTexture,Ot))}Y.isBatchedMesh&&($t.setOptional(z,Y,"batchingTexture"),$t.setValue(z,"batchingTexture",Y._matricesTexture,Ot),$t.setOptional(z,Y,"batchingIdTexture"),$t.setValue(z,"batchingIdTexture",Y._indirectTexture,Ot),$t.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&$t.setValue(z,"batchingColorTexture",Y._colorsTexture,Ot));let Qe=J.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&C.update(Y,J,we),(Dn||St.receiveShadow!==Y.receiveShadow)&&(St.receiveShadow=Y.receiveShadow,$t.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Me.envMapIntensity.value=F.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=eg()),Dn){if($t.setValue(z,"toneMappingExposure",w.toneMappingExposure),St.needsLights&&Ah(Me,$n),pt&&W.fog===!0&&ct.refreshFogUniforms(Me,pt),ct.refreshMaterialUniforms(Me,W,lt,wt,M.state.transmissionRenderTarget[v.id]),St.needsLights&&St.numLightProbeGrids>0){let re=b,_e=0;for(let ln of M.state.lightProbeGridArray)ln.texture!==null&&(re.textures[_e]=ln.texture,re.min[_e]=ln.boundingBox.min,re.max[_e]=ln.boundingBox.max,re.resolution[_e]=ln.resolution,re.intensity[_e]=ln.intensity,_e++);for(let ln in re)re[ln].length=_e;Me.probesSH.value=re.textures,Me.probesMin.value=re.min,Me.probesMax.value=re.max,Me.probesResolution.value=re.resolution,Me.probesIntensity.value=re.intensity}Ni.upload(z,fl(St),Me,Ot)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ni.upload(z,fl(St),Me,Ot),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&$t.setValue(z,"center",Y.center),$t.setValue(z,"modelViewMatrix",Y.modelViewMatrix),$t.setValue(z,"normalMatrix",Y.normalMatrix),$t.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let re=W.uniformsGroups;for(let _e=0,ln=re.length;_e<ln;_e++){let gl=re[_e];ft.update(gl,we),ft.bind(gl,we)}}return we}function Ah(v,F){v.ambientLightColor.needsUpdate=F,v.sunLights.needsUpdate=F,v.sunLightShadows.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function wh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,F,J){let W=Lt.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(v.texture).__webglTexture=F,Lt.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let J=Lt.get(v);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(v,F=0,J=0){j=v,B=F,G=J;let W=null,Y=!1,pt=!1;if(v){let mt=Lt.get(v);if(mt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(z.FRAMEBUFFER,mt.__webglFramebuffer),nt.copy(v.viewport),ot.copy(v.scissor),yt=v.scissorTest,ht.viewport(nt),ht.scissor(ot),ht.setScissorTest(yt),X=-1;return}else if(mt.__webglFramebuffer===void 0)Ot.setupRenderTarget(v);else if(mt.__hasExternalTextures)Ot.rebindTextures(v,Lt.get(v.texture).__webglTexture,Lt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ut=v.depthTexture;if(mt.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(v.width!==Ut.image.width||v.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(v)}}let xt=v.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(pt=!0);let Ct=Lt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ct[F])?W=Ct[F][J]:W=Ct[F],Y=!0):v.samples>0&&Ot.useMultisampledRTT(v)===!1?W=Lt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ct)?W=Ct[J]:W=Ct,nt.copy(v.viewport),ot.copy(v.scissor),yt=v.scissorTest}else nt.copy(Rt).multiplyScalar(lt).round(),ot.copy(It).multiplyScalar(lt).round(),yt=At;if(J!==0&&(W=I),ht.bindFramebuffer(z.FRAMEBUFFER,W)&&ht.drawBuffers(v,W),ht.viewport(nt),ht.scissor(ot),ht.setScissorTest(yt),Y){let mt=Lt.get(v.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,J)}else if(pt){let mt=F;for(let xt=0;xt<v.textures.length;xt++){let Ct=Lt.get(v.textures[xt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,J,mt)}}else if(v!==null&&J!==0){let mt=Lt.get(v.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,J)}X=-1};function ml(v){let F=Lt.get(v);return(F.__readFormat!==v.format||F.__readType!==v.type)&&(F.__readFormat=v.format,F.__readType=v.type,F.__formatReadable=ee.textureFormatReadable(v.format),F.__typeReadable=ee.textureTypeReadable(v.type)),F}this.readRenderTargetPixels=function(v,F,J,W,Y,pt,Mt,mt=0){if(!(v&&v.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,xt);try{let Ut=v.textures[mt],Xt=Ut.format,bt=Ut.type;v.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let Wt=ml(Ut);if(Wt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=v.width-W&&J>=0&&J<=v.height-Y&&z.readPixels(F,J,W,Y,rt.convert(Xt),rt.convert(bt),pt)}finally{ht.bindFramebuffer(z.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(v,F,J,W,Y,pt,Mt,mt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(F>=0&&F<=v.width-W&&J>=0&&J<=v.height-Y){let Ct=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,xt);let Ut=v.textures[mt],Xt=Ut.format,bt=Ut.type;v.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let Wt=ml(Ut);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(F,J,W,Y,rt.convert(Xt),rt.convert(bt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(z.READ_FRAMEBUFFER,Ct);let se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sc(z,se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(fe),z.deleteSync(se),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,J=0){let W=Math.pow(2,-J),Y=Math.floor(v.image.width*W),pt=Math.floor(v.image.height*W),Mt=F!==null?F.x:0,mt=F!==null?F.y:0;Ot.setTexture2D(v,0),ht.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Mt,mt,Y,pt),ht.unbindTexture()},this.copyTextureToTexture=function(v,F,J=null,W=null,Y=0,pt=0){let Mt,mt,xt,Ct,Ut,Xt,bt,Wt,fe,se=v.isCompressedTexture?v.mipmaps[pt]:v.image;if(J!==null)Mt=J.max.x-J.min.x,mt=J.max.y-J.min.y,xt=J.isBox3?J.max.z-J.min.z:1,Ct=J.min.x,Ut=J.min.y,Xt=J.isBox3?J.min.z:0;else{let $t=Math.pow(2,-Y);Mt=Math.floor(v.width*$t),mt=Math.floor(v.height*$t),v.isDataArrayTexture?xt=se.depth:v.isData3DTexture?xt=Math.floor(se.depth*$t):xt=1,Ct=0,Ut=0,Xt=0}W!==null?(bt=W.x,Wt=W.y,fe=W.z):(bt=0,Wt=0,fe=0);let ie=rt.convert(F.format),Ae=rt.convert(F.type),St;F.isData3DTexture?(Ot.setTexture3D(F,0),St=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ot.setTexture2DArray(F,0),St=z.TEXTURE_2D_ARRAY):(Ot.setTexture2D(F,0),St=z.TEXTURE_2D),ht.activeTexture(z.TEXTURE0),ht.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Le=ht.getParameter(z.UNPACK_ROW_LENGTH),Qt=ht.getParameter(z.UNPACK_IMAGE_HEIGHT),Jn=ht.getParameter(z.UNPACK_SKIP_PIXELS),we=ht.getParameter(z.UNPACK_SKIP_ROWS),bs=ht.getParameter(z.UNPACK_SKIP_IMAGES);ht.pixelStorei(z.UNPACK_ROW_LENGTH,se.width),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se.height),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,Ct),ht.pixelStorei(z.UNPACK_SKIP_ROWS,Ut),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);let Dn=v.isDataArrayTexture||v.isData3DTexture,$n=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let $t=Lt.get(v),Me=Lt.get(F),Qe=Lt.get($t.__renderTarget),re=Lt.get(Me.__renderTarget);ht.bindFramebuffer(z.READ_FRAMEBUFFER,Qe.__webglFramebuffer),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let _e=0;_e<xt;_e++)Dn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(v).__webglTexture,Y,Xt+_e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,pt,fe+_e)),z.blitFramebuffer(Ct,Ut,Ct+Mt,Ut+mt,bt,Wt,bt+Mt,Wt+mt,z.DEPTH_BUFFER_BIT,z.NEAREST);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||v.isRenderTargetTexture||Lt.has(v)){let $t=Lt.get(v),Me=Lt.get(F);ht.bindFramebuffer(z.READ_FRAMEBUFFER,O),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let Qe=0;Qe<xt;Qe++)Dn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.__webglTexture,Y,Xt+Qe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$t.__webglTexture,Y),$n?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Me.__webglTexture,pt,fe+Qe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,pt),Y!==0?z.blitFramebuffer(Ct,Ut,Ct+Mt,Ut+mt,bt,Wt,bt+Mt,Wt+mt,z.COLOR_BUFFER_BIT,z.NEAREST):$n?z.copyTexSubImage3D(St,pt,bt,Wt,fe+Qe,Ct,Ut,Mt,mt):z.copyTexSubImage2D(St,pt,bt,Wt,Ct,Ut,Mt,mt);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $n?v.isDataTexture||v.isData3DTexture?z.texSubImage3D(St,pt,bt,Wt,fe,Mt,mt,xt,ie,Ae,se.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(St,pt,bt,Wt,fe,se.width,se.height,xt,ie,se.data):z.texSubImage3D(St,pt,bt,Wt,fe,Mt,mt,xt,ie,Ae,se):v.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,bt,Wt,Mt,mt,ie,Ae,se.data):v.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,bt,Wt,se.width,se.height,ie,se.data):z.texSubImage2D(z.TEXTURE_2D,pt,bt,Wt,Mt,mt,ie,Ae,se);ht.pixelStorei(z.UNPACK_ROW_LENGTH,Le),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,Jn),ht.pixelStorei(z.UNPACK_SKIP_ROWS,we),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,bs),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(St),ht.unbindTexture()},this.initRenderTarget=function(v){Lt.get(v).__webglFramebuffer===void 0&&Ot.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ot.setTextureCube(v,0):v.isData3DTexture?Ot.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ot.setTexture2DArray(v,0):Ot.setTexture2D(v,0),ht.unbindTexture()},this.resetState=function(){B=0,G=0,j=null,ht.reset(),at.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};function jo(i){let t=(1+Math.sqrt(5))/2,e=[];[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].forEach(s=>{let r=Math.hypot(s[0],s[1],s[2]);e.push(s[0]/r,s[1]/r,s[2]/r)});let n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];for(let s=0;s<i;s++){let r=new Map,a=[],o=(l,c)=>{let h=l<c?l*1e6+c:c*1e6+l,d=r.get(h);if(d!==void 0)return d;let u=e[l*3]+e[c*3],g=e[l*3+1]+e[c*3+1],_=e[l*3+2]+e[c*3+2],y=Math.hypot(u,g,_);return d=e.length/3,e.push(u/y,g/y,_/y),r.set(h,d),d};for(let l=0;l<n.length;l+=3){let c=n[l],h=n[l+1],d=n[l+2],u=o(c,h),g=o(h,d),_=o(d,c);a.push(c,u,_,h,g,u,d,_,g,u,g,_)}n=a}return{pos:new Float32Array(e),tri:new Uint32Array(n)}}var ys=class{constructor(t){let e=t.tri,n=e.length/3,s=t.pos.length/3,r=new Int32Array(s).fill(-1),a=new Float32Array(s*3),o=0,l=s>65535?new Uint32Array(n*3):new Uint16Array(n*3),c=Math.ceil(n/256),h=new Int32Array(c+1);for(let E=0;E<n;E++){E%256===0&&(h[E/256]=o);for(let b=0;b<3;b++){let R=e[E*3+b],M=r[R];M<0&&(M=r[R]=o++,a[M*3]=t.pos[R*3],a[M*3+1]=t.pos[R*3+1],a[M*3+2]=t.pos[R*3+2]),l[E*3+b]=M}}h[c]=o,Object.assign(this,{N:s,T:n,C:c,VS:h,idx:l,pos:a,base:a.slice(),nor:new Float32Array(s*3),FN:new Float32Array(n*3),box:new Float32Array(c*6)});let d=this.TS=new Int32Array(s+1);for(let E=0;E<l.length;E++)d[l[E]+1]++;for(let E=0;E<s;E++)d[E+1]+=d[E];let u=d.slice(0,s),g=this.TT=new Int32Array(l.length);for(let E=0;E<n;E++)for(let b=0;b<3;b++)g[u[l[E*3+b]]++]=E;let _=this.NS=new Int32Array(s+1),y=new Int32Array(l.length*2),p=new Int32Array(s).fill(-1),f=0;for(let E=0;E<s;E++){_[E]=f;for(let b=d[E];b<d[E+1];b++)for(let R=0;R<3;R++){let M=l[g[b]*3+R];M!==E&&p[M]!==E&&(p[M]=E,y[f++]=M)}}_[s]=f,this.NB=y.slice(0,f),this.sv=new Int32Array(s),this.st=new Int32Array(n),this.sc=new Int32Array(c),this.stamp=0,this.mk=new Uint8Array(s),this.moved=[],this.ids=new Int32Array(s),this.ws=new Float32Array(s),this.dirtyP=new Uint8Array(c),this.dirtyN=new Uint8Array(c),this.og=null,this.os=null,this.stroke=0,this.all();let S=0;for(let E=0;E<a.length;E++)S=Math.max(S,Math.abs(a[E]));this.size=S*2}all(){for(let t=0;t<this.T;t++)this.face(t);for(let t=0;t<this.N;t++)this.vnor(t);for(let t=0;t<this.C;t++)this.refit(t);this.dirtyP.fill(1),this.dirtyN.fill(1)}face(t){let e=this.idx,n=this.pos,s=e[t*3]*3,r=e[t*3+1]*3,a=e[t*3+2]*3,o=n[r]-n[s],l=n[r+1]-n[s+1],c=n[r+2]-n[s+2],h=n[a]-n[s],d=n[a+1]-n[s+1],u=n[a+2]-n[s+2],g=this.FN;g[t*3]=l*u-c*d,g[t*3+1]=c*h-o*u,g[t*3+2]=o*d-l*h}vnor(t){let e=this.FN,n=this.TT,s=0,r=0,a=0;for(let c=this.TS[t],h=this.TS[t+1];c<h;c++){let d=n[c]*3;s+=e[d],r+=e[d+1],a+=e[d+2]}let o=Math.sqrt(s*s+r*r+a*a)||1,l=this.nor;l[t*3]=s/o,l[t*3+1]=r/o,l[t*3+2]=a/o}refit(t){let e=this.idx,n=this.pos,s=this.box,r=1e9,a=1e9,o=1e9,l=-1e9,c=-1e9,h=-1e9;for(let u=t*256*3,g=Math.min(this.T,(t+1)*256)*3;u<g;u++){let _=e[u]*3,y=n[_],p=n[_+1],f=n[_+2];y<r&&(r=y),y>l&&(l=y),p<a&&(a=p),p>c&&(c=p),f<o&&(o=f),f>h&&(h=f)}let d=t*6;s[d]=r,s[d+1]=a,s[d+2]=o,s[d+3]=l,s[d+4]=c,s[d+5]=h}touch(t){this.mk[t]||(this.mk[t]=1,this.moved.push(t))}grow(){let t=this.TS,e=this.TT,n=this.moved,s=++this.stamp;for(let r=0;r<n.length;r++)for(let a=t[n[r]];a<t[n[r]+1];a++){let o=e[a]>>8;this.sc[o]!==s&&(this.sc[o]=s,this.refit(o))}}growIds(t){let e=this.TS,n=this.TT,s=this.ids,r=++this.stamp;for(let a=0;a<t;a++)for(let o=e[s[a]];o<e[s[a]+1];o++){let l=n[o]>>8;this.sc[l]!==r&&(this.sc[l]=r,this.refit(l))}}commit(){let t=this.moved;if(!t.length)return!1;this.grow();let e=this.TS,n=this.TT,s=this.idx,r=++this.stamp,a=[],o=this.C;for(let l=0;l<t.length;l++){let c=t[l];this.mk[c]=0,this.dirtyP[this.chunkOf(c)]=1;for(let h=e[c];h<e[c+1];h++){let d=n[h];if(this.st[d]!==r){this.st[d]=r,this.face(d);for(let u=0;u<3;u++){let g=s[d*3+u];this.sv[g]!==r&&(this.sv[g]=r,a.push(g))}}}}for(let l=0;l<a.length;l++)this.vnor(a[l]),this.dirtyN[this.chunkOf(a[l])]=1;return this.moved.length=0,o>0}chunkOf(t){let e=this.VS,n=0,s=this.C-1;for(;n<s;){let r=n+s+1>>1;e[r]<=t?n=r:s=r-1}return n}runs(t){let e=this.VS,n=[],s=-1;for(let r=0;r<=this.C;r++)r<this.C&&t[r]?(t[r]=0,s<0&&(s=r)):s>=0&&(e[r]>e[s]&&n.push([e[s],e[r]-e[s]]),s=-1);return n}pick(t,e,n,s,r,a){let o=this.box,l=this.idx,c=this.pos,h=1/s,d=1/r,u=1/a,g=[],_=1e9,y=-1,p=0,f=0;for(let N=0,w=0;N<this.C;N++,w+=6){let D=(o[w]-t)*h,U=(o[w+3]-t)*h,I=Math.min(D,U),O=Math.max(D,U);D=(o[w+1]-e)*d,U=(o[w+4]-e)*d,I=Math.max(I,Math.min(D,U)),O=Math.min(O,Math.max(D,U)),D=(o[w+2]-n)*u,U=(o[w+5]-n)*u,I=Math.max(I,Math.min(D,U)),O=Math.min(O,Math.max(D,U)),O>=I&&O>0&&g.push([I,N])}g.sort((N,w)=>N[0]-w[0]);for(let[N,w]of g){if(N>_)break;for(let D=w*256,U=Math.min(this.T,D+256);D<U;D++){let I=l[D*3]*3,O=l[D*3+1]*3,V=l[D*3+2]*3,B=c[I],G=c[I+1],j=c[I+2],X=c[O]-B,K=c[O+1]-G,nt=c[O+2]-j,ot=c[V]-B,yt=c[V+1]-G,$=c[V+2]-j,dt=r*$-a*yt,vt=a*ot-s*$,wt=s*yt-r*ot,lt=X*dt+K*vt+nt*wt;if(lt<1e-14)continue;let Nt=1/lt,ne=t-B,Rt=e-G,It=n-j,At=Nt*(ne*dt+Rt*vt+It*wt);if(At<0||At>1)continue;let Et=Rt*nt-It*K,Kt=It*X-ne*nt,zt=ne*K-Rt*X,pe=Nt*(s*Et+r*Kt+a*zt);if(pe<0||At+pe>1)continue;let kt=Nt*(ot*Et+yt*Kt+$*zt);kt>1e-6&&kt<_&&(_=kt,y=D,p=At,f=pe)}}if(y<0)return null;let S=this.nor,E=l[y*3]*3,b=l[y*3+1]*3,R=l[y*3+2]*3,M=1-p-f,m=[0,1,2].map(N=>S[E+N]*M+S[b+N]*p+S[R+N]*f),T=Math.hypot(m[0],m[1],m[2])||1;return{p:[t+s*_,e+r*_,n+a*_],n:[m[0]/T,m[1]/T,m[2]/T],t:_}}near(t,e,n,s){let r=this.box,a=this.pos,o=this.VS,l=s*s,c=this.ids,h=this.ws,d=0;for(let u=0,g=0;u<this.C;u++,g+=6){let _=t<r[g]?r[g]-t:t>r[g+3]?t-r[g+3]:0,y=e<r[g+1]?r[g+1]-e:e>r[g+4]?e-r[g+4]:0,p=n<r[g+2]?r[g+2]-n:n>r[g+5]?n-r[g+5]:0;if(!(_*_+y*y+p*p>l))for(let f=o[u],S=f*3;f<o[u+1];f++,S+=3){let E=a[S]-t,b=a[S+1]-e,R=a[S+2]-n,M=E*E+b*b+R*R;M<l&&(c[d]=f,h[d++]=Math.sqrt(M)/s)}}return d}begin(){this.og||(this.og=new Float32Array(this.N*3),this.os=new Int32Array(this.N),this.lay=new Float32Array(this.N)),this.stroke++,this.used=[]}keep(t){if(this.os[t]===this.stroke)return;this.os[t]=this.stroke;let e=t*3;this.og[e]=this.pos[e],this.og[e+1]=this.pos[e+1],this.og[e+2]=this.pos[e+2],this.lay[t]=0,this.used.push(t)}back(){let t=this.used,e=this.pos,n=this.og;for(let s=0;s<t.length;s++){let r=t[s],a=r*3;e[a]=n[a],e[a+1]=n[a+1],e[a+2]=n[a+2],this.touch(r)}this.grow()}reset(){this.pos.set(this.base),this.moved.length=0,this.mk.fill(0),this.all()}};var ch=i=>i>=1?0:1-i*i*(3-2*i),tl=i=>{let t=1-i;return t*t*t*t},bn=[0,.5,1],li=[.877,.142,.117],Ie=[1,.95,.005],We=[.883,.636,1],Se=[.75,.75,.75],ng=[1,.39,.39],Ms="Sculpt something first, then use it on that detail.",ah={Draw:{k:"draw",c:bn},"Draw Sharp":{k:"draw",c:bn,f:tl,m:-1.6},Clay:{k:"clay",c:bn,h:.5,m:.8,up:.12},"Clay Strips":{k:"clay",c:bn,sq:1,up:.2},"Clay Thumb":{k:"clay",c:bn,h:.4,up:.16,drag:.1},Layer:{k:"layer",c:bn,h:.35},"Inflate/Deflate":{k:"inflate",c:bn},Blob:{k:"draw",c:bn,blow:.1,m:1.1},"Crease Sharp":{k:"crease",c:bn},"Crease Polish":{k:"crease",c:bn,m:.7,pinch:.5,sm:1},Smooth:{k:"smooth",c:li},"Flatten/Contrast":{k:"plane",c:li,m:2},"Fill/Deepen":{k:"plane",c:li,side:-1,m:1.4},"Scrape/Fill":{k:"plane",c:li,side:1,m:1.4},Trim:{k:"plane",c:li,side:1,h:.6,low:.12,m:1.4},Plateau:{k:"plane",c:li,h:.5,low:-.06,m:1.6},"Scrape Multiplane":{k:"multi",c:li,m:1.4},"Pinch/Magnify":{k:"pinch",c:Ie,note:"It pulls the surface together. "+Ms},Grab:{k:"grab",c:Ie,r:1.25},"Grab 2D":{k:"grab",c:Ie,flat:1},"Grab Silhouette":{k:"grab",c:Ie,r:1.2},"Elastic Grab":{k:"grab",c:Ie,r:2.4,f:tl},"Snake Hook":{k:"hook",c:Ie,pinch:.05},"Elastic Snake Hook":{k:"hook",c:Ie,r:1.5},Pull:{k:"hook",c:Ie,m:.6},Thumb:{k:"grab",c:Ie,tan:1},Nudge:{k:"nudge",c:Ie},Twist:{k:"twist",c:Ie,note:"Drag left or right. A round ball looks the same when it turns: s"+Ms.slice(1)},Pose:{k:"grab",c:Ie,r:3},Boundary:{k:"edge",c:Ie,r:2.2,note:"In Blender it works on the open edges of a mesh. This ball has none, so here it moves the area under the brush."},"Relax Slide":{k:"relax",c:Ie,note:"It evens out the surface without changing its shape, so the change is small."},"Relax Pinch":{k:"relax",c:Ie,pinch:.06,note:"It gathers the mesh without changing its shape, so the change is small."},"Scene Project":{k:"none",c:Ie,note:"It projects onto the other objects in a scene, and this scene has only one."},Density:{k:"smooth",c:Se,m:.7,note:"It thins out detail. "+Ms},"Erase Multires Displacement":{k:"erase",c:Se,note:Ms},"Smear Multires Displacement":{k:"smear3",c:Se,note:Ms},Mask:{k:"mask",c:Se,h:.5,note:"The dark part is protected from the other brushes. Hold Ctrl to clear it."},"Face Set Paint":{k:"set",c:Se},"Bend/Twist Cloth":{k:"twist",c:We,r:1.6,fold:.5},"Stretch/Move Cloth":{k:"grab",c:We,r:2.2,fold:.5},"Bend Boundary Cloth":{k:"edge",c:We,r:2,bend:1,note:"In Blender it works on the open edges of a mesh. This ball has none, so here it bends the area under the brush: drag left or right."},"Twist Boundary Cloth":{k:"edge",c:We,r:2,twist:1,fold:.5,note:"In Blender it works on the open edges of a mesh. This ball has none, so here it twists the area under the brush: drag left or right."},"Drag Cloth":{k:"nudge",c:We,fold:1,m:1.3},"Push Cloth":{k:"draw",c:We,m:-1.2,fold:.5},"Inflate Cloth":{k:"inflate",c:We,fold:1},"Expand/Contract Cloth":{k:"inflate",c:We,fold:2.4,m:.7},"Grab Cloth":{k:"grab",c:We,r:1.3,fold:1},"Grab Planar Cloth":{k:"grab",c:We,r:1.3,fold:1,tan:1},"Grab Random Cloth":{k:"grab",c:We,r:1.5,fold:2.2},"Pinch Folds Cloth":{k:"pinch",c:We,line:1,lift:.05},"Pinch Point Cloth":{k:"pinch",c:We,fold:1,lift:.03},"Paint Hard":{k:"paint",c:Se,h:.8,a:.5},"Paint Hard Pressure":{k:"paint",c:Se,h:.8,a:.3},"Paint Soft":{k:"paint",c:Se,a:.28},"Paint Soft Pressure":{k:"paint",c:Se,a:.18},"Paint Square":{k:"paint",c:Se,sq:1,h:.8,a:.5},Airbrush:{k:"paint",c:Se,f:tl,a:.16},"Paint Blend":{k:"paint",c:Se,h:.4,a:.16,pre:1},"Blend Hard":{k:"paint",c:Se,h:.8,a:.22,pre:1,ink:1},"Blend Soft":{k:"paint",c:Se,a:.14,pre:1,ink:1},"Blend Square":{k:"paint",c:Se,sq:1,h:.4,a:.2,pre:1,ink:1},Blur:{k:"blur",c:Se,pre:1},Smear:{k:"smear",c:Se,pre:1},Sharpen:{k:"sharp",c:Se,pre:1}},hh={k:"stamp",c:ng};function nl(i,t){return t?Object.assign({alpha:t},hh):ah[i.trim()]||ah.Draw}var Ta=i=>i.map(t=>Math.pow(t/255,2.2)),ig=[Ta([255,166,92]),Ta([128,214,128])],oh=[[255,120,105],[255,222,110],[130,205,125],[110,175,250],[205,145,240]].map(i=>Ta(i).map(t=>t*.72+.28)),lh=[[160,226,120],[120,190,250],[250,170,120],[230,150,230],[250,226,120],[120,226,214]].map(Ta);function uh(i){i.rgb||(i.rgb=new Uint8Array(i.N*4).fill(255),i.ink=new Float32Array(i.N*3).fill(1),i.mask=new Float32Array(i.N),i.set=new Uint8Array(i.N),i.dirtyC=new Uint8Array(i.C),i.inked=!1,i.sets=0)}function dh(i,t){let e=t*3,n=1-.72*i.mask[t],s=i.set[t]?lh[(i.set[t]-1)%lh.length]:null;for(let r=0;r<3;r++)i.rgb[t*4+r]=Math.round(255*Math.min(1,Math.max(0,i.ink[e+r]))*n*(s?s[r]:1));i.dirtyC[i.chunkOf(t)]=1,i.changedC=!0}function fh(i){i.rgb&&(i.rgb.fill(255),i.ink.fill(1),i.mask.fill(0),i.set.fill(0),i.inked=!1,i.sets=0,i.dirtyC.fill(1),i.changedC=!0)}function ph(i){if(i.inked)return;i.inked=!0;let t=i.pos,e=i.size;for(let n=0;n<i.N;n++){let s=(t[n*3]*.8+t[n*3+2]*.6)/e*11+100,r=oh[Math.floor(s)%oh.length];for(let a=0;a<3;a++)i.ink[n*3+a]=r[a];dh(i,n)}}function il(i,t,e,n,s,r){let a=i.near(e[0],e[1],e[2],n),o=i.ids,l=i.ws,c=i.nor,h=i.pos,d=t.f||ch,u=t.h||0,g=0,_=0,y=0,p=0,f=0,S=0,E=0,b;for(let D=0;D<a;D++){let U=o[D]*3;b=l[D]=d(u?Math.max(0,(l[D]-u)/(1-u)):l[D]),!(c[U]*s[0]+c[U+1]*s[1]+c[U+2]*s[2]<=0)&&(g+=c[U]*b,_+=c[U+1]*b,y+=c[U+2]*b,p+=h[U]*b,f+=h[U+1]*b,S+=h[U+2]*b,E+=b)}let R=Math.hypot(g,_,y)||1,M={n:a,N:E?[g/R,_/R,y/R]:s,C:E?[p/E,f/E,S/E]:e},m=r||[0,0,0],T=m[0]*M.N[0]+m[1]*M.N[1]+m[2]*M.N[2],N=[m[0]-M.N[0]*T,m[1]-M.N[1]*T,m[2]-M.N[2]*T],w=Math.hypot(N[0],N[1],N[2]);if(w<1e-9&&(N=Math.abs(M.N[0])<.8?[0,M.N[2],-M.N[1]]:[-M.N[2],0,M.N[0]],w=Math.hypot(N[0],N[1],N[2])||1),M.T=[N[0]/w,N[1]/w,N[2]/w],M.S=[M.N[1]*M.T[2]-M.N[2]*M.T[1],M.N[2]*M.T[0]-M.N[0]*M.T[2],M.N[0]*M.T[1]-M.N[1]*M.T[0]],t.sq&&t.k==="paint")for(let D=0;D<a;D++){let U=o[D]*3,I=h[U]-e[0],O=h[U+1]-e[1],V=h[U+2]-e[2],B=Math.abs(I*M.T[0]+O*M.T[1]+V*M.T[2]),G=Math.abs(I*M.S[0]+O*M.S[1]+V*M.S[2]);l[D]=Math.max(B,G)<n*.72?1:0}return M}var el=(i,t,e,n)=>Math.sin(i*n+Math.sin(e*n*.7)*1.6)*Math.cos(e*n*.9+Math.sin(t*n*.8)*1.4);function sl(i,t,e,n,s,r,a){if(t.k==="none")return 0;t.r&&(n*=t.r);let o=il(i,t,e,n,r,a),l=o.n,c=i.ids,h=i.ws,d=i.pos,u=i.nor,g=t.k,_=Math.abs(s),y=o.N[0],p=o.N[1],f=o.N[2],S=t.m||1,E=i.mask;if(!l)return 0;if(E&&g!=="mask"&&g!=="paint"&&g!=="set")for(let N=0;N<l;N++)h[N]*=1-E[c[N]];if(g==="paint"||g==="mask"||g==="set"||g==="blur"||g==="smear"||g==="sharp")return sg(i,t,o,s,a);let b=g==="smooth"?Math.round(Math.min(14,6*Math.max(1,l/300))*Math.max(1,_)):g==="relax"?3:t.sm||0,R=5.5/n,M=Math.hypot(a[0],a[1],a[2]);for(let N=0;N<l;N++){let w=h[N];if(w<=0)continue;let D=c[N],U=D*3;g==="layer"&&i.keep(D);let I=d[U],O=d[U+1],V=d[U+2],B,G,j,X,K,nt,ot=t.fold?1+t.fold*.8*el(I,O,V,R):1;switch(g){case"draw":B=s*S*n*.11*w*ot,I+=y*B,O+=p*B,V+=f*B,t.blow&&(I+=(I-e[0])*t.blow*w*s,O+=(O-e[1])*t.blow*w*s,V+=(V-e[2])*t.blow*w*s);break;case"clay":G=s*S*n*(t.up||.2),nt=(I-o.C[0])*y+(O-o.C[1])*p+(V-o.C[2])*f-G,(s>=0?nt<0:nt>0)&&(B=-nt*.35*Math.sqrt(w),I+=y*B,O+=p*B,V+=f*B),t.drag&&(B=t.drag*_*w,I+=a[0]*B,O+=a[1]*B,V+=a[2]*B);break;case"layer":i.lay[D]=Math.max(i.lay[D],w),B=i.lay[D]*s*n*.5,I=i.og[U]+y*B,O=i.og[U+1]+p*B,V=i.og[U+2]+f*B,I=d[U]+(I-d[U])*.5,O=d[U+1]+(O-d[U+1])*.5,V=d[U+2]+(V-d[U+2])*.5;break;case"inflate":B=s*S*n*.09*w*ot,I+=u[U]*B,O+=u[U+1]*B,V+=u[U+2]*B;break;case"crease":case"pinch":{g==="crease"&&(B=-s*S*n*.09*w,I+=y*B,O+=p*B,V+=f*B),j=e[0]-I,X=e[1]-O,K=e[2]-V,nt=j*y+X*p+K*f,j-=y*nt,X-=p*nt,K-=f*nt,t.line&&(nt=j*o.S[0]+X*o.S[1]+K*o.S[2],j=o.S[0]*nt,X=o.S[1]*nt,K=o.S[2]*nt),B=g==="crease"?.16*(t.pinch||1)*s*w:.14*s*w,B*=ot,I+=j*B,O+=X*B,V+=K*B,t.lift&&(B=t.lift*n*s*w*w*ot,I+=y*B,O+=p*B,V+=f*B);break}case"plane":if(nt=(I-o.C[0])*y+(O-o.C[1])*p+(V-o.C[2])*f+(t.low||0)*n,t.side&&nt*t.side<0)break;B=-nt*Math.min(.9,.3*Math.abs(s)*S)*Math.sign(s)*w,I+=y*B,O+=p*B,V+=f*B;break;case"multi":{nt=(I-o.C[0])*o.S[0]+(O-o.C[1])*o.S[1]+(V-o.C[2])*o.S[2],G=(I-o.C[0])*y+(O-o.C[1])*p+(V-o.C[2])*f+Math.abs(nt)*.5-n*.1,G>0&&(B=-G*Math.min(.9,.3*Math.abs(s)*S)*w,I+=y*B,O+=p*B,V+=f*B);break}case"hook":B=Math.min(1,2*_)*S*Math.pow(w,1/Math.max(1,2*_)),I+=a[0]*B,O+=a[1]*B,V+=a[2]*B,t.pinch&&(I+=(e[0]-I)*t.pinch*w,O+=(e[1]-O)*t.pinch*w,V+=(e[2]-V)*t.pinch*w);break;case"nudge":nt=a[0]*y+a[1]*p+a[2]*f,B=S*Math.min(1,_)*Math.pow(w,1/Math.max(1,_)),I+=(a[0]-y*nt)*B,O+=(a[1]-p*nt)*B,V+=(a[2]-f*nt)*B,t.fold&&(B=M*.22*_*w*el(I,O,V,R),I+=y*B,O+=p*B,V+=f*B);break;case"relax":t.pinch&&(j=e[0]-I,X=e[1]-O,K=e[2]-V,nt=j*y+X*p+K*f,B=t.pinch*_*w,I+=(j-y*nt)*B,O+=(X-p*nt)*B,V+=(K-f*nt)*B);break;case"erase":B=Math.min(1.9,_)*w*.5,I+=(i.base[U]-I)*B,O+=(i.base[U+1]-O)*B,V+=(i.base[U+2]-V)*B;break;case"smear3":{let yt=mh(i,D,a),$=yt*3;if(yt<0)break;B=Math.min(1,w*.6*_),I+=(d[$]-i.base[$]-I+i.base[U])*B,O+=(d[$+1]-i.base[$+1]-O+i.base[U+1])*B,V+=(d[$+2]-i.base[$+2]-V+i.base[U+2])*B;break}}d[U]=I,d[U+1]=O,d[U+2]=V,i.touch(D)}let m=i.NS,T=i.NB;for(let N=0;N<b;N++)for(let w=0;w<l;w++){if(h[w]<=0)continue;let D=c[w],U=D*3,I=m[D],O=m[D+1],V=O-I||1,B=0,G=0,j=0;for(let yt=I;yt<O;yt++){let $=T[yt]*3;B+=d[$],G+=d[$+1],j+=d[$+2]}let X=B/V-d[U],K=G/V-d[U+1],nt=j/V-d[U+2],ot=g==="smooth"?Math.min(1,1.2*S*Math.abs(s)*h[w]):.4*Math.min(2,_)*h[w];if(g==="relax"){let yt=X*u[U]+K*u[U+1]+nt*u[U+2];X-=u[U]*yt,K-=u[U+1]*yt,nt-=u[U+2]*yt}d[U]+=X*ot,d[U+1]+=K*ot,d[U+2]+=nt*ot}return i.growIds(l),l}function mh(i,t,e){let n=i.pos,s=t*3,r=0,a=-1;for(let o=i.NS[t];o<i.NS[t+1];o++){let l=i.NB[o]*3,c=n[l]-n[s],h=n[l+1]-n[s+1],d=n[l+2]-n[s+2],u=-(c*e[0]+h*e[1]+d*e[2])/(Math.sqrt(c*c+h*h+d*d)||1);u>r&&(r=u,a=i.NB[o])}return a}function sg(i,t,e,n,s){let r=e.n,a=i.ids,o=i.ws,l=i.ink,c=t.k,h=Math.abs(n);if(c==="paint"&&(i.inked=!0),c==="blur"||c==="smear"||c==="sharp")for(let d=0;d<(c==="sharp"?1:Math.round(4*Math.max(1,h)));d++){let u=new Float32Array(r*3);for(let g=0;g<r;g++){let _=a[g],y=i.NS[_],p=i.NS[_+1];if(c==="smear"){let f=mh(i,_,s);for(let S=0;S<3;S++)u[g*3+S]=l[(f<0?_:f)*3+S];continue}for(let f=y;f<p;f++)for(let S=0;S<3;S++)u[g*3+S]+=l[i.NB[f]*3+S]/(p-y)}for(let g=0;g<r;g++){let _=a[g]*3,y=o[g]*(c==="sharp"?h:Math.min(1,h));for(let p=0;p<3;p++){let f=l[_+p];l[_+p]=c==="sharp"?Math.min(1,Math.max(.02,f+(f-u[g*3+p])*y*1.5)):f+(u[g*3+p]-f)*y}}}else for(let d=0;d<r;d++){let u=a[d],g=u*3,_=o[d];if(!(_<=0))if(c==="mask")i.mask[u]=Math.min(1,Math.max(0,i.mask[u]+.5*n*_));else if(c==="set")_>.1&&(i.set[u]=n<0?0:i.sets);else{let y=Math.min(1,t.a*_*1.5*h),p=n<0?[1,1,1]:ig[t.ink||0];for(let f=0;f<3;f++)l[g+f]+=(p[f]-l[g+f])*y}}for(let d=0;d<r;d++)dh(i,a[d]);return r}function gh(i,t,e,n,s){i.begin();let r=n*(t.r||1),a;{let o=il(i,t,e,r,s,null);a={ids:Array.from(i.ids.subarray(0,o.n)),ws:Array.from(i.ws.subarray(0,o.n)),N:o.N,C:e},t.flat&&(a.ws=a.ids.map(l=>{let c=l*3,h=i.pos[c]-e[0],d=i.pos[c+1]-e[1],u=i.pos[c+2]-e[2],g=h*s[0]+d*s[1]+u*s[2];return ch(Math.sqrt(Math.max(0,h*h+d*d+u*u-g*g))/r)}))}return i.mask&&(a.ws=a.ws.map((o,l)=>o*(1-i.mask[a.ids[l]]))),a.ids.forEach(o=>i.keep(o)),a.p=e,a.R=r,a}function _h(i,t,e,n,s){let r=i.pos,a=i.og,o=e.N,l=n;if(t.tan){let u=n[0]*o[0]+n[1]*o[1]+n[2]*o[2];l=[n[0]-o[0]*u,n[1]-o[1]*u,n[2]-o[2]*u]}let c=Math.hypot(l[0],l[1],l[2]),h=t.k==="twist"||t.twist,d=5.5/e.R;if(t.bend){let u=s*e.R*.5;l=[o[0]*u,o[1]*u,o[2]*u]}for(let u=0;u<e.ids.length;u++){let g=e.ids[u],_=g*3,y=e.ws[u],p=a[_],f=a[_+1],S=a[_+2],E=p,b=f,R=S;if(h){let M=s*y,m=Math.cos(M),T=Math.sin(M),N=p-e.C[0],w=f-e.C[1],D=S-e.C[2],U=(N*o[0]+w*o[1]+D*o[2])*(1-m);E=e.C[0]+N*m+(o[1]*D-o[2]*w)*T+o[0]*U,b=e.C[1]+w*m+(o[2]*N-o[0]*D)*T+o[1]*U,R=e.C[2]+D*m+(o[0]*w-o[1]*N)*T+o[2]*U}else E+=l[0]*y,b+=l[1]*y,R+=l[2]*y;if(t.fold){let M=t.fold*.22*Math.min(e.R*.5,h?Math.abs(s)*e.R*.3:c)*y*(1-y)*2*el(p,f,S,d);E+=o[0]*M,b+=o[1]*M,R+=o[2]*M}r[_]=E,r[_+1]=b,r[_+2]=R,i.touch(g)}i.grow()}function xh(i,t,e,n,s,r,a,o,l){i.back();let c=il(i,hh,e,n,r,null),h=i.pos,d=i.nor,u=i.ids,g=Math.cos(l),_=Math.sin(l),y=t[Math.max(0,Math.min(t.length-1,Math.floor(Math.log2(t[0].size*Math.sqrt(3.14/Math.max(1,c.n))/2)+.6)))],p=y.size,f=y.data,S=0;for(let E=0;E<c.n;E++){let b=u[E],R=b*3;if(d[R]*r[0]+d[R+1]*r[1]+d[R+2]*r[2]<=.02)continue;let M=h[R]-e[0],m=h[R+1]-e[1],T=h[R+2]-e[2],N=(M*a[0]+m*a[1]+T*a[2])/n,w=(M*o[0]+m*o[1]+T*o[2])/n,D=(N*g+w*_)*.5+.5,U=(w*g-N*_)*.5+.5;if(D<0||U<0||D>1||U>1)continue;let I=D*(p-1),O=(1-U)*(p-1),V=Math.min(p-2,I|0),B=Math.min(p-2,O|0),G=I-V,j=O-B,X=B*p+V,K=((f[X]*(1-G)+f[X+1]*G)*(1-j)+(f[X+p]*(1-G)+f[X+p+1]*G)*j)/255,nt=Math.sqrt(N*N+w*w);if(nt>.9&&(K*=Math.max(0,(1-nt)*10)),i.mask&&(K*=1-i.mask[b]),K<.004)continue;i.keep(b);let ot=K*s*Math.min(n,i.size*.09)*.3;h[R]+=c.N[0]*ot,h[R+1]+=c.N[1]*ot,h[R+2]+=c.N[2]*ot,i.touch(b),S++}return i.grow(),S}var rl={az:160,alphas:["studio_alphas_crack_burst","studio_alphas_hairline_cracks","studio_alphas_split_crack","studio_alphas_bricks","studio_alphas_dot_grid","studio_alphas_knurl","studio_alphas_waves","studio_alphas_hex_bolt","studio_alphas_rivet_ring","studio_alphas_rivet_row","studio_alphas_round_rivet","studio_alphas_dragon_scales","studio_alphas_fine_scales","studio_alphas_fish_scales","studio_alphas_hex_plates","studio_alphas_cross_stitch","studio_alphas_dashed_seam","studio_alphas_slanted_stitch","studio_alphas_zigzag_stitch"]};var vh="data:image/webp;base64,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";function yh(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#1b1a19",e.fillRect(0,0,256,256);let n=e.createRadialGradient(256*.42,256*.36,256*.02,256*.5,256*.5,256*.5);n.addColorStop(0,"#f2efea"),n.addColorStop(.28,"#cfcac3"),n.addColorStop(.62,"#8f8a84"),n.addColorStop(.88,"#4a4744"),n.addColorStop(1,"#2a2826"),e.fillStyle=n,e.beginPath(),e.arc(256/2,256/2,256/2,0,7),e.fill(),n=e.createRadialGradient(256*.7,256*.78,0,256*.7,256*.78,256*.32),n.addColorStop(0,"rgba(150,175,210,.28)"),n.addColorStop(1,"rgba(150,175,210,0)"),e.fillStyle=n,e.beginPath(),e.arc(256/2,256/2,256/2,0,7),e.fill();let s=new ji(t);return s.colorSpace=Ne,s}function Mh(i){let t=i.canvas,e=i.box,n=i.clay,s=new Ma({canvas:t,antialias:!0,alpha:!i.background});i.background!==void 0&&s.setClearColor(i.background,1);let r=new Zi,a=new De(30,1,.1,50),o=new Cn;r.add(o);let l=new gn,c=new Ue(n.pos,3),h=new Ue(n.nor,3);c.setUsage(ms),h.setUsage(ms),l.setAttribute("position",c),l.setAttribute("normal",h),l.setIndex(new Ue(n.idx,1));let d=null;i.colours&&(uh(n),d=new Ue(n.rgb,4,!0),d.setUsage(ms),l.setAttribute("color",d));let u=new Je(l,new is({matcap:i.matcap,vertexColors:!!d}));u.frustumCulled=!1,o.add(u),i.pose(o,a);let g=o.quaternion.clone(),_="http://www.w3.org/2000/svg",y=document.createElementNS(_,"svg");y.setAttribute("class","bb-ring"),y.setAttribute("aria-hidden","true");let p=document.createElementNS(_,"path"),f=document.createElementNS(_,"path"),S=document.createElementNS(_,"circle");S.setAttribute("r",i.dot||2),[p,f,S].forEach(L=>y.appendChild(L)),t.parentNode.insertBefore(y,t.nextSibling);let E=!1,b={name:"",def:null,strength:.5,alpha:null},R=1,M=1,m=!1,T=0,N=1,w=1,D=!1;function U(){if(n.commit()||i._all){let L=i._all;i._all=!1;let P=n.runs(n.dirtyP),k=n.runs(n.dirtyN);L||(P.forEach(Q=>c.addUpdateRange(Q[0]*3,Q[1]*3)),k.forEach(Q=>h.addUpdateRange(Q[0]*3,Q[1]*3))),c.needsUpdate=h.needsUpdate=!0,m=!0}d&&n.changedC&&(n.changedC=!1,n.runs(n.dirtyC).forEach(L=>d.addUpdateRange(L[0]*4,L[1]*4)),d.needsUpdate=!0,m=!0)}function I(){m=!1,D||s.render(r,a)}function O(){m=!0,T||(T=requestAnimationFrame(x))}function V(L){w=L,s.setPixelRatio(L),s.setSize(R,M,!1)}function B(){let L=Math.max(1,t.clientWidth||i.w),P=Math.max(1,t.clientHeight||i.h),k=t.getBoundingClientRect(),Q=k.width?k.width/L:1;R=L,M=P,N=Math.min(1.5,window.devicePixelRatio||1)*Q,i.lens(a,L/P),V(N),lt(),I()}let G=new Z,j=new Ze,X=new Z,K=new Z,nt=new oe,ot=new oe,yt=null;function $(L,P){return G.set((L-yt.left)/yt.width*2-1,-((P-yt.top)/yt.height)*2+1,.5).applyMatrix4(a.projectionMatrixInverse).applyMatrix4(a.matrixWorld),X.setFromMatrixPosition(a.matrixWorld),o.updateMatrixWorld(),nt.copy(o.matrixWorld).invert(),G.applyMatrix4(nt),X.applyMatrix4(nt),G.sub(X).normalize(),G}function dt(L,P){let k=$(L,P),Q=n.pick(X.x,X.y,X.z,k.x||1e-12,k.y||1e-12,k.z||1e-12);return Q?(Q.view=[-k.x,-k.y,-k.z],Q.depth=vt(Q.p),Q.R=i.radius(Q.depth,a),Q.px=Q.R*a.projectionMatrix.elements[5]*yt.height/2/Q.depth,Q):null}function vt(L){return-K.set(L[0],L[1],L[2]).applyMatrix4(o.matrixWorld).applyMatrix4(a.matrixWorldInverse).z}function wt(){ot.copy(a.matrixWorldInverse).multiply(o.matrixWorld);let L=ot.elements;return{r:[L[0],L[4],L[8]],u:[L[1],L[5],L[9]]}}function lt(){E&&(E=!1,y.style.display="none")}function Nt(L,P,k){let Q=L.n,ut=Math.abs(Q[0])<.8?[0,Q[2],-Q[1]]:[-Q[2],0,Q[0]],C=Math.hypot(ut[0],ut[1],ut[2]),q=ut.map(at=>at/C),et=[Q[1]*q[2]-Q[2]*q[1],Q[2]*q[0]-Q[0]*q[2],Q[0]*q[1]-Q[1]*q[0]],rt="";for(let at=0;at<k;at++){let ft=at/k*Math.PI*2,Pt=Math.cos(ft)*P,it=Math.sin(ft)*P;K.set(L.p[0]+q[0]*Pt+et[0]*it,L.p[1]+q[1]*Pt+et[1]*it,L.p[2]+q[2]*Pt+et[2]*it).applyMatrix4(ot),rt+=(at?"L":"M")+((K.x+1)/2*R).toFixed(1)+" "+((1-K.y)/2*M).toFixed(1)}return rt+"Z"}function ne(L,P){if(!L){lt(),t.style.cursor="";return}ot.copy(a.projectionMatrix).multiply(a.matrixWorldInverse).multiply(o.matrixWorld),P=P||L.R,p.setAttribute("d",Nt(L,P,40)),i.inner&&f.setAttribute("d",Nt(L,P*b.strength,28)),K.set(L.p[0],L.p[1],L.p[2]).applyMatrix4(ot),S.setAttribute("cx",((K.x+1)/2*R).toFixed(1)),S.setAttribute("cy",((1-K.y)/2*M).toFixed(1)),E||(E=!0,y.style.display="block"),t.style.cursor!=="none"&&(t.style.cursor="none")}function Rt(){let L=i.ringColour?b.def.c.map(P=>Math.round(P*255)):[255,255,255];y.style.setProperty("--rc","rgb("+L+")")}let It=0,At=[],Et=null,Kt=null,zt=null,pe=1,kt=null,ce=null,de=0,ye=0,Te=0,Pe=0,z=null,be=null,jt=0,ee=0,ht=4;function he(L){let P=Kt?[L.p[0]-Kt[0],L.p[1]-Kt[1],L.p[2]-Kt[2]]:[0,0,0];sl(n,zt,L.p,L.R,pe*b.strength*(i.gain||1),L.view,P),Kt=L.p}function Lt(){let L=performance.now(),P=null;for(;At.length;){let k=At[0];if(!Et){Et={x:k.x,y:k.y},At.shift(),P=dt(Et.x,Et.y),P&&(ht=Math.max(1.5,P.px*.22),he(P));continue}let Q=k.x-Et.x,ut=k.y-Et.y,C=Math.hypot(Q,ut),q=At.length>24?ht*2:ht;if(C<q){At.shift();continue}Et.x+=Q/C*q,Et.y+=ut/C*q;let et=dt(Et.x,Et.y);if(et?(ht=Math.max(1.5,et.px*.22),P=et,zt.k==="hook"||zt.k==="nudge"||zt.k.indexOf("smear")===0?Ot(et):he(et)):Kt=null,performance.now()-L>11)break}return P}function Ot(L){if(!Kt){Kt=L.p;return}if(zt.k!=="hook"){he(L);return}let P=Kt,k=vt(P),Q=A(Et.x,Et.y,k),ut=[Q[0]-P[0],Q[1]-P[1],Q[2]-P[2]];sl(n,zt,P,L.R,b.strength,L.view,ut),Kt=Q}function A(L,P,k){let Q=$(L,P).clone(),ut=X.clone(),C=k/vt([ut.x+Q.x,ut.y+Q.y,ut.z+Q.z]);return[ut.x+Q.x*C,ut.y+Q.y*C,ut.z+Q.z*C]}function x(L){T=0,yt=t.getBoundingClientRect();let P=performance.now(),k=null,Q=0;if(It===2&&At.length){let q=At[At.length-1];At.length=0,j.setFromAxisAngle(G.set(0,1,0),(q.x-de)*.008),o.quaternion.premultiply(j),j.setFromAxisAngle(G.set(1,0,0),(q.y-ye)*.008),o.quaternion.premultiply(j),de=q.x,ye=q.y,o.updateMatrixWorld(),m=!0}else if(It===1&&kt&&At.length){let q=At[At.length-1];At.length=0;let et=A(q.x,q.y,kt.dep),rt=[et[0]-kt.p0[0],et[1]-kt.p0[1],et[2]-kt.p0[2]];{let at=b.strength<.5?b.strength*2:1+(b.strength-.5)*.6;_h(n,zt,kt,rt.map(ft=>ft*at),(q.x-Te)*.012*pe*at)}k=ce,zt.k!=="twist"&&!zt.twist&&!zt.bend&&(k=Object.assign({},ce,{p:[ce.p[0]+rt[0],ce.p[1]+rt[1],ce.p[2]+rt[2]]})),Q=kt.R}else if(It===1&&zt.k==="stamp"&&At.length){let q=At[At.length-1];At.length=0;let et=q.x-Te,rt=Pe-q.y,at=Math.hypot(et,rt);if(Q=ce.R*Math.max(1,at/ce.px),b.alpha){let ft=wt();xh(n,b.alpha,ce.p,Q,pe*b.strength,ce.view,ft.r,ft.u,at>6?Math.atan2(rt,et):0)}k=ce}else It===1&&!kt&&zt.k!=="stamp"?(k=Lt(),!k&&Et&&(k=dt(Et.x,Et.y))):!It&&z&&(k=dt(z.x,z.y),z=null,ne(k),k=null);k?ne(k,Q||k.R*(zt.r||1)):It===2&&lt(),U();let ut=performance.now()-P,C=m;if(m&&I(),It&&C){let q=ee?L-ee:0;ee=L,q>30&&q<700&&ut<q*.5?++jt>3&&w>N*.45&&(jt=0,V(Math.max(N*.45,w*.72)),I()):q&&(jt=Math.max(0,jt-1))}At.length&&!T&&(T=requestAnimationFrame(x))}function H(L){let P=L.getCoalescedEvents?L.getCoalescedEvents():[];It===1&&!kt&&P.length>1?P.forEach(k=>At.push({x:k.clientX,y:k.clientY})):At.push({x:L.clientX,y:L.clientY}),At.length>200&&At.splice(1,At.length-100),T||(T=requestAnimationFrame(x))}function st(L,P){yt=t.getBoundingClientRect();let k=dt(L.clientX,L.clientY);return de=Te=L.clientX,ye=Pe=L.clientY,At=[],Et=Kt=kt=null,ee=jt=0,k?(zt=L.shiftKey?nl("Smooth"):b.def,pe=L.ctrlKey||L.metaKey||i.invert&&i.invert()?-1:1,It=1,ce=k,e.classList.add("sculpting"),n.begin(),zt.pre&&ph(n),zt.k==="set"&&n.sets++,["grab","twist","edge"].indexOf(zt.k)>=0?(kt=gh(n,zt,k.p,k.R,k.view),kt.dep=k.depth,kt.p0=k.p):H(L),i.onStroke&&i.onStroke(!0),i.onUse&&!P&&i.onUse(),k):(It=2,e.classList.add("turning"),lt(),k)}function tt(){if(!It)return;let L=It;for(let P=0;P<400&&At.length&&It===1;P++)cancelAnimationFrame(T),x(performance.now());It=0,kt=null,At=[],e.classList.remove("sculpting","turning"),w!==N&&(V(N),I()),L!==2&&i.onStroke&&i.onStroke(!1)}if(t.addEventListener("pointerdown",function(L){if(!(L.button>1||It||i.canStart&&!i.canStart(L))){L.button===1&&L.preventDefault(),be=L.pointerId;try{t.setPointerCapture(be)}catch{}L.button===1?(It=2,At=[],de=L.clientX,ye=L.clientY,e.classList.add("turning"),lt()):st(L)}}),t.addEventListener("pointermove",function(L){if(It){L.pointerId===be&&H(L);return}L.pointerType!=="touch"&&(z={x:L.clientX,y:L.clientY},T||(T=requestAnimationFrame(x)))}),["pointerup","pointercancel","lostpointercapture"].forEach(L=>t.addEventListener(L,function(P){P.pointerId===be&&(tt(),P.pointerType==="touch"&&lt())})),t.addEventListener("pointerleave",function(){It||(z=null,lt())}),t.addEventListener("contextmenu",function(L){L.preventDefault()}),i.scrollPast&&t.addEventListener("touchstart",function(L){let P=L.touches[0];i.canStart&&!i.canStart(L)||(yt=t.getBoundingClientRect(),L.touches.length===1&&dt(P.clientX,P.clientY)&&L.preventDefault())},{passive:!1}),t.addEventListener("webglcontextlost",function(L){L.preventDefault(),D=!0}),t.addEventListener("webglcontextrestored",function(){D=!1,i._all=!0,c.needsUpdate=h.needsUpdate=!0,O()}),window.ResizeObserver){let L=!0;new ResizeObserver(function(){if(L){L=!1;return}B()}).observe(i.watch||e)}else window.addEventListener("resize",B);let ct={setBrush(L,P){b.name=L,b.def=nl(L,P),b.alpha=null,Rt(),P&&i.alpha&&i.alpha(P,k=>{b.def.alpha===P&&(b.alpha=k)})},setStrength(L){b.strength=L},resize:B,end:tt,show(L){if(It)return;if(!L){lt();return}yt=t.getBoundingClientRect();let P=i.cx?[i.cx/i.w,i.cy/i.h]:[.5,.5],k=dt(yt.left+yt.width*P[0],yt.top+yt.height*P[1]);k&&ne(k,k.R*(b.def.r||1))},note(){return b.def.note||""},reset(){tt(),n.reset(),d&&fh(n),o.quaternion.copy(g),o.updateMatrixWorld(),i._all=!0,lt(),U(),I()},ready(){return!b.def.alpha||!!b.alpha},_stroke(L,P,k){let Q=t.getBoundingClientRect(),ut=C=>({clientX:Q.left+Q.width*(L[0]+(P[0]-L[0])*C),clientY:Q.top+Q.height*(L[1]+(P[1]-L[1])*C),pointerId:-1});st(ut(0),!0);for(let C=1;C<=(k||12);C++)H(ut(C/(k||12))),cancelAnimationFrame(T),x(performance.now());tt()},_mark(){this._m=n.pos.slice(),this._k=n.rgb?n.rgb.slice():null},_since(){let L=0;for(let P=0;P<n.pos.length;P++)L=Math.max(L,Math.abs(n.pos[P]-this._m[P]));return L},_work(){let L=0;for(let P=0;P<n.pos.length;P+=3)L+=Math.hypot(n.pos[P]-this._m[P],n.pos[P+1]-this._m[P+1],n.pos[P+2]-this._m[P+2]);return L},_ink(){let L=0;if(this._k)for(let P=0;P<n.rgb.length;P++)L+=Math.abs(n.rgb[P]-this._k[P])/255;return L},_dbg(){let L=0;for(let P=0;P<n.pos.length;P+=3){let k=Math.hypot(n.pos[P],n.pos[P+1],n.pos[P+2])-Math.hypot(n.base[P],n.base[P+1],n.base[P+2]);Math.abs(k)>Math.abs(L)&&(L=k)}return L},_tinted(){let L=0;if(this._k)for(let P=0;P<n.rgb.length;P++)n.rgb[P]!==this._k[P]&&L++;return L},_moved(){let L=0;for(let P=0;P<n.pos.length;P++)L=Math.max(L,Math.abs(n.pos[P]-n.base[P]));return L},_bad(){let L=0;for(let P=0;P<n.pos.length;P++)(!isFinite(n.pos[P])||!isFinite(n.nor[P]))&&L++;return L},_verts:n.N,_ratio(){return[w,N]},_gl(){let L=s.getContext(),P=L.getExtension("WEBGL_debug_renderer_info");return L.getParameter(P?P.UNMASKED_RENDERER_WEBGL:L.RENDERER)}};return ct.setBrush(i.brush||"Draw"),B(),ct}function og(i,t,e){e=e||{};let n=.24,s=Mh({canvas:t,box:i,clay:new ys(jo(6)),matcap:yh(),brush:e.brush,invert:e.invertDefault,onUse:e.onUse,onStroke:e.onStroke,dot:0,pose(r,a){r.rotation.set(.35,-.5,0),r.updateMatrixWorld(),a.position.set(0,0,4.6)},lens(r,a){r.aspect=a,r.position.z=a<1?4.6/a*.9:4.6,r.updateProjectionMatrix(),r.updateMatrixWorld()},radius(){return n}});return s.setSize=r=>{n=r},s}function lg(i,t){let e=new Image;e.onload=function(){t(e)},e.src=i}function Aa(i){let t=i.px,e=window.matchMedia&&matchMedia("(pointer:coarse)").matches,n=Mh(Object.assign({},i,{clay:new ys(jo(e?6:7)),matcap:yh(),colours:!0,background:4144959,gain:2,inner:!0,ringColour:!0,scrollPast:!0,pose(s,r){s.rotation.set(.35,-.5,0),s.updateMatrixWorld(),r.position.set(0,0,4.6)},lens(s){s.aspect=i.w/i.h,s.setViewOffset(i.w,i.h,i.w/2-i.cx,i.h/2-i.cy,i.w,i.h),s.updateMatrixWorld()},radius(s,r){return t*s*2/(r.projectionMatrix.elements[5]*i.h)},alpha(s,r){let a=rl.alphas.indexOf(s),o=rl.az;if(a<0)return;let l=function(c){let h=document.createElement("canvas");h.width=h.height=o;let d=h.getContext("2d");d.drawImage(c,0,a*o,o,o,0,0,o,o);let u=d.getImageData(0,0,o,o).data,g=new Uint8Array(o*o);for(let y=0;y<g.length;y++)g[y]=u[y*4];let _=[{size:o,data:g}];for(let y=0;y<3;y++){let p=_[y],f=p.size>>1,S=new Uint8Array(f*f);for(let E=0;E<f;E++)for(let b=0;b<f;b++){let R=(E*p.size+b)*2;S[E*f+b]=(p.data[R]+p.data[R+1]+p.data[R+p.size]+p.data[R+p.size+1])/4}_.push({size:f,data:S})}r(_)};Aa.sheet?l(Aa.sheet):lg(vh,function(c){Aa.sheet=c,l(c)})}}));return n.setPx=s=>{t=s},n}window.BBSculpt={mount:og,mountStage:Aa};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
