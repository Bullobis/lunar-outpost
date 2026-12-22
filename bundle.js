(()=>{var Xo="160";var wu=0,Xc=1,Tu=2;var Nh=1,qo=2,On=3,En=0,Pt=1,vt=2;var Qn=0,is=1,kn=2,qc=3,Yc=4,Au=5,Mi=100,Ru=101,Cu=102,$c=103,Kc=104,Pu=200,Iu=201,Lu=202,Nu=203,lo=204,ho=205,Du=206,Uu=207,Ou=208,Fu=209,Bu=210,zu=211,ku=212,Hu=213,Vu=214,Gu=0,Wu=1,Xu=2,Or=3,qu=4,Yu=5,$u=6,Ku=7,Dh=0,Zu=1,ju=2,ei=0,Ju=1,Qu=2,ed=3,Yo=4,td=5,nd=6,Zc="attached",id="detached",Uh=300,as=301,os=302,uo=303,fo=304,ua=306,tn=1e3,Yt=1001,ks=1002,Mt=1003,Fr=1004;var Us=1005;var qt=1006,$o=1007;var wn=1008;var ti=1009,sd=1010,rd=1011,Ko=1012,Oh=1013,jn=1014,Bn=1015,Hs=1016,Fh=1017,Bh=1018,Ei=1020,ad=1021,cn=1023,od=1024,cd=1025,wi=1026,cs=1027,ld=1028,zh=1029,hd=1030,kh=1031,Hh=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,jc=35840,Jc=35841,Qc=35842,el=35843,Vh=36196,tl=37492,nl=37496,il=37808,sl=37809,rl=37810,al=37811,ol=37812,cl=37813,ll=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,Na=36492,xl=36494,_l=36495,ud=36283,yl=36284,vl=36285,Ml=36286;var ls=2300,Ai=2301,Da=2302,bl=2400,Sl=2401,El=2402,dd=2500;var Gh=0,da=1,Qs=2,Wh=3e3,Ti=3001,fd=3200,pd=3201,Xh=0,md=1,$t="",Qe="srgb",bt="srgb-linear",Zo="display-p3",fa="display-p3-linear",Br="linear",lt="srgb",zr="rec709",kr="p3";var Di=7680;var wl=519,gd=512,xd=513,_d=514,qh=515,yd=516,vd=517,Md=518,bd=519,po=35044;var Tl="300 es",mo=1035,zn=2e3,Hr=2001,ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,Os=Math.PI/180,hs=180/Math.PI;function xn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[r&255]+Ut[r>>8&255]+Ut[r>>16&255]+Ut[r>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function jo(r,e){return(r%e+e)%e}function Sd(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Ed(r,e,t){return r!==e?(t-r)/(e-r):0}function Fs(r,e,t){return(1-t)*r+t*e}function wd(r,e,t,n){return Fs(r,e,1-Math.exp(-t*n))}function Td(r,e=1){return e-Math.abs(jo(r,e*2)-e)}function Ad(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Rd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Cd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Pd(r,e){return r+Math.random()*(e-r)}function Id(r){return r*(.5-Math.random())}function Ld(r){r!==void 0&&(Al=r);let e=Al+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nd(r){return r*Os}function Dd(r){return r*hs}function go(r){return(r&r-1)===0&&r!==0}function Ud(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Vr(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Od(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),x=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*x,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*x,o*l);break;case"ZYZ":r.set(c*x,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function it(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Yh={DEG2RAD:Os,RAD2DEG:hs,generateUUID:xn,clamp:Ft,euclideanModulo:jo,mapLinear:Sd,inverseLerp:Ed,lerp:Fs,damp:wd,pingpong:Td,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Id,seededRandom:Ld,degToRad:Nd,radToDeg:Dd,isPowerOfTwo:go,ceilPowerOfTwo:Ud,floorPowerOfTwo:Vr,setQuaternionFromProperEuler:Od,normalize:it,denormalize:Sn},pe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],_=i[1],y=i[4],M=i[7],R=i[2],T=i[5],E=i[8];return s[0]=a*g+o*_+c*R,s[3]=a*m+o*y+c*T,s[6]=a*p+o*M+c*E,s[1]=l*g+h*_+u*R,s[4]=l*m+h*y+u*T,s[7]=l*p+h*M+u*E,s[2]=d*g+f*_+x*R,s[5]=d*m+f*y+x*T,s[8]=d*p+f*M+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,f=l*s-a*c,x=t*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*s-o*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new Xe;function $h(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Vs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fd(){let r=Vs("canvas");return r.style.display="block",r}var Rl={};function Bs(r){r in Rl||(Rl[r]=!0,console.warn(r))}var Cl=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Pl=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rr={[bt]:{transfer:Br,primaries:zr,toReference:r=>r,fromReference:r=>r},[Qe]:{transfer:lt,primaries:zr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[fa]:{transfer:Br,primaries:kr,toReference:r=>r.applyMatrix3(Pl),fromReference:r=>r.applyMatrix3(Cl)},[Zo]:{transfer:lt,primaries:kr,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Pl),fromReference:r=>r.applyMatrix3(Cl).convertLinearToSRGB()}},Bd=new Set([bt,fa]),Je={enabled:!0,_workingColorSpace:bt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Bd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=rr[e].toReference,i=rr[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return rr[r].primaries},getTransfer:function(r){return r===$t?Br:rr[r].transfer}};function ss(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Oa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ui,Gr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=Vs("canvas")),Ui.width=e.width,Ui.height=e.height;let n=Ui.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ss(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=xn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Fa(i[a].image)):s.push(Fa(i[a]))}else s=Fa(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Fa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,It=class r extends ni{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Yt,i=Yt,s=qt,a=wn,o=cn,c=ti,l=r.DEFAULT_ANISOTROPY,h=$t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=xn(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Bs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ti?Qe:$t),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case Yt:e.x=e.x<0?0:1;break;case ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case Yt:e.y=e.y<0?0:1;break;case ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Bs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qe?Ti:Wh}set encoding(e){Bs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ti?Qe:$t}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Uh;It.DEFAULT_ANISOTROPY=1;var st=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(f+1)/2,R=(p+1)/2,T=(h+d)/4,E=(u+g)/4,C=(x+m)/4;return y>M&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=E/n):M>R?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=C/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=E/s,i=C/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xo=class extends ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Bs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ti?Qe:$t),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends xo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _o=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=Yt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],x=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=1-o,p=c*d+l*f+h*x+u*g,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,p*_);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let M=o*_;if(c=c*m+d*M,l=l*m+f*M,h=h*m+x*M,u=u*m+g*M,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],x=s[a+3];return e[t]=o*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-o*f,e[t+2]=l*x+h*f+o*d-c*u,e[t+3]=h*x-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),x=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new P,Il=new nn,Zt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(s,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),or.subVectors(this.max,ws),Oi.subVectors(e.a,ws),Fi.subVectors(e.b,ws),Bi.subVectors(e.c,ws),qn.subVectors(Fi,Oi),Yn.subVectors(Bi,Fi),gi.subVectors(Oi,Bi);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-gi.z,gi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,gi.z,0,-gi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-gi.y,gi.x,0];return!za(t,Oi,Fi,Bi,or)||(t=[1,0,0,0,1,0,0,0,1],!za(t,Oi,Fi,Bi,or))?!1:(cr.crossVectors(qn,Yn),t=[cr.x,cr.y,cr.z],za(t,Oi,Fi,Bi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,ar=new Zt,Oi=new P,Fi=new P,Bi=new P,qn=new P,Yn=new P,gi=new P,ws=new P,or=new P,cr=new P,xi=new P;function za(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){xi.fromArray(r,s);let o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Hd=new Zt,Ts=new P,ka=new P,sn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(ka)),this.expandByPoint(Ts.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new P,Ha=new P,lr=new P,$n=new P,Va=new P,hr=new P,Ga=new P,us=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ha.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(Ha);let s=e.distanceTo(t)*.5,a=-this.direction.dot(lr),o=$n.dot(this.direction),c=-$n.dot(lr),l=$n.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*c-o,d=a*o-c,x=s*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ha).addScaledVector(lr,d),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),i=In.dot(In)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,s){Va.subVectors(t,e),hr.subVectors(n,e),Ga.crossVectors(Va,hr);let a=this.direction.dot(Ga),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,e);let c=o*this.direction.dot(hr.crossVectors($n,hr));if(c<0)return null;let l=o*this.direction.dot(Va.cross($n));if(l<0||c+l>a)return null;let h=-o*$n.dot(Ga);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,f,x,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,f,x,g,m)}set(e,t,n,i,s,a,o,c,l,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d+g*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,f=a*l,x=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Gd)}lookAt(e,t,n){let i=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Kn.crossVectors(n,Qt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Kn.crossVectors(n,Qt)),Kn.normalize(),ur.crossVectors(Qt,Kn),i[0]=Kn.x,i[4]=ur.x,i[8]=Qt.x,i[1]=Kn.y,i[5]=ur.y,i[9]=Qt.y,i[2]=Kn.z,i[6]=ur.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],_=n[3],y=n[7],M=n[11],R=n[15],T=i[0],E=i[4],C=i[8],v=i[12],b=i[1],I=i[5],D=i[9],Y=i[13],L=i[2],F=i[6],W=i[10],K=i[14],q=i[3],X=i[7],Z=i[11],ee=i[15];return s[0]=a*T+o*b+c*L+l*q,s[4]=a*E+o*I+c*F+l*X,s[8]=a*C+o*D+c*W+l*Z,s[12]=a*v+o*Y+c*K+l*ee,s[1]=h*T+u*b+d*L+f*q,s[5]=h*E+u*I+d*F+f*X,s[9]=h*C+u*D+d*W+f*Z,s[13]=h*v+u*Y+d*K+f*ee,s[2]=x*T+g*b+m*L+p*q,s[6]=x*E+g*I+m*F+p*X,s[10]=x*C+g*D+m*W+p*Z,s[14]=x*v+g*Y+m*K+p*ee,s[3]=_*T+y*b+M*L+R*q,s[7]=_*E+y*I+M*F+R*X,s[11]=_*C+y*D+M*W+R*Z,s[15]=_*v+y*Y+M*K+R*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*f-n*c*f)+g*(+t*c*f-t*l*d+s*a*d-i*a*f+i*l*h-s*c*h)+m*(+t*l*u-t*o*f-s*a*u+n*a*f+s*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],_=u*m*l-g*d*l+g*c*f-o*m*f-u*c*p+o*d*p,y=x*d*l-h*m*l-x*c*f+a*m*f+h*c*p-a*d*p,M=h*g*l-x*u*l+x*o*f-a*g*f-h*o*p+a*u*p,R=x*u*c-h*g*c-x*o*d+a*g*d+h*o*m-a*u*m,T=t*_+n*y+i*M+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=_*E,e[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*E,e[2]=(o*m*s-g*c*s+g*i*l-n*m*l-o*i*p+n*c*p)*E,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*f-n*c*f)*E,e[4]=y*E,e[5]=(h*m*s-x*d*s+x*i*f-t*m*f-h*i*p+t*d*p)*E,e[6]=(x*c*s-a*m*s-x*i*l+t*m*l+a*i*p-t*c*p)*E,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*f+t*c*f)*E,e[8]=M*E,e[9]=(x*u*s-h*g*s-x*n*f+t*g*f+h*n*p-t*u*p)*E,e[10]=(a*g*s-x*o*s+x*n*l-t*g*l-a*n*p+t*o*p)*E,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*f-t*o*f)*E,e[12]=R*E,e[13]=(h*g*i-x*u*i+x*n*d-t*g*d-h*n*m+t*u*m)*E,e[14]=(x*o*i-a*g*i-x*n*c+t*g*c+a*n*m-t*o*m)*E,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,f=s*h,x=s*u,g=a*h,m=a*u,p=o*u,_=c*l,y=c*h,M=c*u,R=n.x,T=n.y,E=n.z;return i[0]=(1-(g+p))*R,i[1]=(f+M)*R,i[2]=(x-y)*R,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(d+p))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(x+y)*E,i[9]=(m-_)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=zi.set(i[0],i[1],i[2]).length(),a=zi.set(i[4],i[5],i[6]).length(),o=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);let l=1/s,h=1/a,u=1/o;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=zn){let c=this.elements,l=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,x;if(o===zn)f=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Hr)f=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=zn){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*l,f=(n+i)*h,x,g;if(o===zn)x=(a+s)*u,g=-2*u;else if(o===Hr)x=s*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new P,mn=new Oe,Vd=new P(0,0,0),Gd=new P(1,1,1),Kn=new P,ur=new P,Qt=new P,Ll=new Oe,Nl=new nn,ds=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,Dl=new P,ki=new nn,Ln=new Oe,dr=new P,As=new P,Xd=new P,qd=new nn,Ul=new P(1,0,0),Ol=new P(0,1,0),Fl=new P(0,0,1),Yd={type:"added"},$d={type:"removed"},ft=class r extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new ds,n=new nn,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Xe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Ul,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ul,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(As,dr,this.up):Ln.lookAt(dr,As,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Ln),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Yd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,Nn=new P,Wa=new P,Dn=new P,Hi=new P,Vi=new P,Bl=new P,Xa=new P,qa=new P,Ya=new P,fr=!1,Si=class r{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){gn.subVectors(i,t),Nn.subVectors(n,t),Wa.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Nn),c=gn.dot(Wa),l=Nn.dot(Nn),h=Nn.dot(Wa),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,x=(a*h-o*c)*d;return s.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getUV(e,t,n,i,s,a,o,c){return fr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fr=!0),this.getInterpolation(e,t,n,i,s,a,o,c)}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Nn.subVectors(e,t),gn.cross(Nn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),gn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return fr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Hi.subVectors(i,n),Vi.subVectors(s,n),Xa.subVectors(e,n);let c=Hi.dot(Xa),l=Vi.dot(Xa);if(c<=0&&l<=0)return t.copy(n);qa.subVectors(e,i);let h=Hi.dot(qa),u=Vi.dot(qa);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Hi,a);Ya.subVectors(e,s);let f=Hi.dot(Ya),x=Vi.dot(Ya);if(x>=0&&f<=x)return t.copy(s);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Vi,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Bl.subVectors(s,i),o=(u-h)/(u-h+(f-x)),t.copy(i).addScaledVector(Bl,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},pr={h:0,s:0,l:0};function $a(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=jo(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$a(a,s,e+1/3),this.g=$a(a,s,e),this.b=$a(a,s,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=Qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qe){let n=Kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qe){return Je.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Ft(Ot.r*255,0,255))*65536+Math.round(Ft(Ot.g*255,0,255))*256+Math.round(Ft(Ot.b*255,0,255))}getHexString(e=Qe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,i=Ot.g,s=Ot.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Qe){Je.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,i=Ot.b;return e!==Qe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(pr);let n=Fs(Zn.h,pr.h,t),i=Fs(Zn.s,pr.s,t),s=Fs(Zn.l,pr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Te;Te.NAMES=Kh;var Kd=0,jt=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=is,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=ho,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pt=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new P,mr=new pe,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=po,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}};var Yr=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $r=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Zd=0,on=new Oe,Ka=new ft,Gi=new P,en=new Zt,Rs=new Zt,Rt=new P,ht=class r extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($h(e)?$r:Yr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(en.min,Rs.min),en.expandByPoint(Rt),Rt.addVectors(en.max,Rs.max),en.expandByPoint(Rt)):(en.expandByPoint(Rs.min),en.expandByPoint(Rs.max))}en.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Rt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Rt.fromBufferAttribute(o,l),c&&(Gi.fromBufferAttribute(e,l),Rt.add(Gi)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new P,h[b]=new P;let u=new P,d=new P,f=new P,x=new pe,g=new pe,m=new pe,p=new P,_=new P;function y(b,I,D){u.fromArray(i,b*3),d.fromArray(i,I*3),f.fromArray(i,D*3),x.fromArray(a,b*2),g.fromArray(a,I*2),m.fromArray(a,D*2),d.sub(u),f.sub(u),g.sub(x),m.sub(x);let Y=1/(g.x*m.y-m.x*g.y);isFinite(Y)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(Y),_.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(Y),l[b].add(p),l[I].add(p),l[D].add(p),h[b].add(_),h[I].add(_),h[D].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let b=0,I=M.length;b<I;++b){let D=M[b],Y=D.start,L=D.count;for(let F=Y,W=Y+L;F<W;F+=3)y(n[F+0],n[F+1],n[F+2])}let R=new P,T=new P,E=new P,C=new P;function v(b){E.fromArray(s,b*3),C.copy(E);let I=l[b];R.copy(I),R.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(C,I);let Y=T.dot(h[b])<0?-1:1;c[b*4]=R.x,c[b*4+1]=R.y,c[b*4+2]=R.z,c[b*4+3]=Y}for(let b=0,I=M.length;b<I;++b){let D=M[b],Y=D.start,L=D.count;for(let F=Y,W=Y+L;F<W;F+=3)v(n[F+0]),v(n[F+1]),v(n[F+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=new Oe,_i=new us,gr=new sn,kl=new P,Wi=new P,Xi=new P,qi=new P,Za=new P,xr=new P,_r=new pe,yr=new pe,vr=new pe,Hl=new P,Vl=new P,Gl=new P,Mr=new P,br=new P,Me=class extends ft{constructor(e=new ht,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){xr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Za.fromBufferAttribute(u,e),a?xr.addScaledVector(Za,h):xr.addScaledVector(Za.sub(t),h))}t.add(xr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),_i.copy(e.ray).recast(e.near),!(gr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(gr,kl)===null||_i.origin.distanceToSquared(kl)>(e.far-e.near)**2))&&(zl.copy(s).invert(),_i.copy(e.ray).applyMatrix4(zl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,R=y;M<R;M+=3){let T=o.getX(M),E=o.getX(M+1),C=o.getX(M+2);i=Sr(this,p,e,n,l,h,u,T,E,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);i=Sr(this,a,e,n,l,h,u,_,y,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,R=y;M<R;M+=3){let T=M,E=M+1,C=M+2;i=Sr(this,p,e,n,l,h,u,T,E,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let _=m,y=m+1,M=m+2;i=Sr(this,a,e,n,l,h,u,_,y,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function jd(r,e,t,n,i,s,a,o){let c;if(e.side===Pt?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===En,o),c===null)return null;br.copy(o),br.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(br);return l<t.near||l>t.far?null:{distance:l,point:br.clone(),object:r}}function Sr(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,Wi),r.getVertexPosition(c,Xi),r.getVertexPosition(l,qi);let h=jd(r,e,t,n,Wi,Xi,qi,Mr);if(h){i&&(_r.fromBufferAttribute(i,o),yr.fromBufferAttribute(i,c),vr.fromBufferAttribute(i,l),h.uv=Si.getInterpolation(Mr,Wi,Xi,qi,_r,yr,vr,new pe)),s&&(_r.fromBufferAttribute(s,o),yr.fromBufferAttribute(s,c),vr.fromBufferAttribute(s,l),h.uv1=Si.getInterpolation(Mr,Wi,Xi,qi,_r,yr,vr,new pe),h.uv2=h.uv1),a&&(Hl.fromBufferAttribute(a,o),Vl.fromBufferAttribute(a,c),Gl.fromBufferAttribute(a,l),h.normal=Si.getInterpolation(Mr,Wi,Xi,qi,Hl,Vl,Gl,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};Si.getNormal(Wi,Xi,qi,u.normal),h.face=u}return h}var ii=class r extends ht{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,i,a,2),x("x","z","y",1,-1,e,n,-t,i,a,3),x("x","y","z",1,-1,e,t,n,i,s,4),x("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function x(g,m,p,_,y,M,R,T,E,C,v){let b=M/E,I=R/C,D=M/2,Y=R/2,L=T/2,F=E+1,W=C+1,K=0,q=0,X=new P;for(let Z=0;Z<W;Z++){let ee=Z*I-Y;for(let ce=0;ce<F;ce++){let V=ce*b-D;X[g]=V*_,X[m]=ee*y,X[p]=L,l.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(ce/E),u.push(1-Z/C),K+=1}}for(let Z=0;Z<C;Z++)for(let ee=0;ee<E;ee++){let ce=d+ee+F*Z,V=d+ee+F*(Z+1),$=d+(ee+1)+F*(Z+1),he=d+(ee+1)+F*Z;c.push(ce,V,he),c.push(V,$,he),q+=6}o.addGroup(f,q,v),f+=q,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(r){let e={};for(let t=0;t<r.length;t++){let n=fs(r[t]);for(let i in n)e[i]=n[i]}return e}function Jd(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Zh(r){return r.getRenderTarget()===null?r.outputColorSpace:Je.workingColorSpace}var Qd={clone:fs,merge:Xt},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Kr=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yt=class extends Kr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yi=-90,$i=1,yo=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Yi,$i,e,t);i.layers=this.layers,this.add(i);let s=new yt(Yi,$i,e,t);s.layers=this.layers,this.add(s);let a=new yt(Yi,$i,e,t);a.layers=this.layers,this.add(a);let o=new yt(Yi,$i,e,t);o.layers=this.layers,this.add(o);let c=new yt(Yi,$i,e,t);c.layers=this.layers,this.add(c);let l=new yt(Yi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zr=class extends It{constructor(e,t,n,i,s,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:as,super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vo=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Bs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ti?Qe:$t),this.texture=new Zr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:Qn});s.uniforms.tEquirect.value=t;let a=new Me(i,s),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=qt),new yo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ja=new P,nf=new P,sf=new Xe,Fn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ja.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sf.getNormalMatrix(e),i=this.coplanarPoint(ja).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new sn,Er=new P,Gs=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,s=new Fn,a=new Fn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],x=i[9],g=i[10],m=i[11],p=i[12],_=i[13],y=i[14],M=i[15];if(n[0].setComponents(c-s,d-l,m-f,M-p).normalize(),n[1].setComponents(c+s,d+l,m+f,M+p).normalize(),n[2].setComponents(c+a,d+h,m+x,M+_).normalize(),n[3].setComponents(c-a,d-h,m-x,M-_).normalize(),n[4].setComponents(c-o,d-u,m-g,M-y).normalize(),t===zn)n[5].setComponents(c+o,d+u,m+g,M+y).normalize();else if(t===Hr)n[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Er.x=i.normal.x>0?e.max.x:e.min.x,Er.y=i.normal.y>0?e.max.y:e.min.y,Er.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Er)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function rf(r,e){let t=e.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,d=l.usage,f=u.byteLength,x=r.createBuffer();r.bindBuffer(h,x),r.bufferData(h,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=r.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=r.SHORT;else if(u instanceof Uint32Array)g=r.UNSIGNED_INT;else if(u instanceof Int32Array)g=r.INT;else if(u instanceof Int8Array)g=r.BYTE;else if(u instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function s(l,h,u){let d=h.array,f=h._updateRange,x=h.updateRanges;if(r.bindBuffer(u,l),f.count===-1&&x.length===0&&r.bufferSubData(u,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let p=x[g];t?r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(r.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Ri=class r extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let y=0;y<l;y++){let M=y*u-s;x.push(M,-_,0),g.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let y=_+l*p,M=_+l*(p+1),R=_+1+l*(p+1),T=_+1+l*p;f.push(y,M,T),f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new je(x,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Cf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,If=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Bf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,rp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ap=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Wp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,em=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Im=`#define TOON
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
}`,Lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Nm=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Um=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Bm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ze={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:cf,alphamap_pars_fragment:lf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:xf,bsdfs:_f,iridescence_fragment:yf,bumpmap_pars_fragment:vf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:Ef,color_fragment:wf,color_pars_fragment:Tf,color_pars_vertex:Af,color_vertex:Rf,common:Cf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:If,displacementmap_pars_vertex:Lf,displacementmap_vertex:Nf,emissivemap_fragment:Df,emissivemap_pars_fragment:Uf,colorspace_fragment:Of,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:kf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Gf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_fragment:$f,lightmap_pars_fragment:Kf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:jf,lights_pars_begin:Jf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:cp,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:_p,morphcolor_vertex:yp,morphnormal_vertex:vp,morphtarget_pars_vertex:Mp,morphtarget_vertex:bp,normal_fragment_begin:Sp,normal_fragment_maps:Ep,normal_pars_fragment:wp,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Lp,opaque_fragment:Np,packing:Dp,premultiplied_alpha_fragment:Up,project_vertex:Op,dithering_fragment:Fp,dithering_pars_fragment:Bp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:$p,specularmap_fragment:Kp,specularmap_pars_fragment:Zp,tonemapping_fragment:jp,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:cm,cube_vert:lm,cube_frag:hm,depth_vert:um,depth_frag:dm,distanceRGBA_vert:fm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:ym,meshbasic_frag:vm,meshlambert_vert:Mm,meshlambert_frag:bm,meshmatcap_vert:Sm,meshmatcap_frag:Em,meshnormal_vert:wm,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Im,meshtoon_frag:Lm,points_vert:Nm,points_frag:Dm,shadow_vert:Um,shadow_frag:Om,sprite_vert:Fm,sprite_frag:Bm},se={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},bn={basic:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Xt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Xt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Xt([se.points,se.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Xt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Xt([se.common,se.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Xt([se.sprite,se.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Xt([se.common,se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Xt([se.lights,se.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};bn.physical={uniforms:Xt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var wr={r:0,b:0,g:0};function zm(r,e,t,n,i,s,a){let o=new Te(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function x(m,p){let _=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?g(o,c):y&&y.isColor&&(g(y,1),_=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ua)?(h===void 0&&(h=new Me(new ii(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:fs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Je.getTransfer(y.colorSpace)!==lt,(u!==y||d!==y.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new Ri(2,2),new _n({name:"BackgroundMaterial",uniforms:fs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Je.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,p){m.getRGB(wr,Zh(r)),n.buffers.color.setClear(wr.r,wr.g,wr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:x}}function km(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=m(null),l=c,h=!1;function u(L,F,W,K,q){let X=!1;if(a){let Z=g(K,W,F);l!==Z&&(l=Z,f(l.object)),X=p(L,K,W,q),X&&_(L,K,W,q)}else{let Z=F.wireframe===!0;(l.geometry!==K.id||l.program!==W.id||l.wireframe!==Z)&&(l.geometry=K.id,l.program=W.id,l.wireframe=Z,X=!0)}q!==null&&t.update(q,r.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,C(L,F,W,K),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function f(L){return n.isWebGL2?r.bindVertexArray(L):s.bindVertexArrayOES(L)}function x(L){return n.isWebGL2?r.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function g(L,F,W){let K=W.wireframe===!0,q=o[L.id];q===void 0&&(q={},o[L.id]=q);let X=q[F.id];X===void 0&&(X={},q[F.id]=X);let Z=X[K];return Z===void 0&&(Z=m(d()),X[K]=Z),Z}function m(L){let F=[],W=[],K=[];for(let q=0;q<i;q++)F[q]=0,W[q]=0,K[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:K,object:L,attributes:{},index:null}}function p(L,F,W,K){let q=l.attributes,X=F.attributes,Z=0,ee=W.getAttributes();for(let ce in ee)if(ee[ce].location>=0){let $=q[ce],he=X[ce];if(he===void 0&&(ce==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),ce==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),$===void 0||$.attribute!==he||he&&$.data!==he.data)return!0;Z++}return l.attributesNum!==Z||l.index!==K}function _(L,F,W,K){let q={},X=F.attributes,Z=0,ee=W.getAttributes();for(let ce in ee)if(ee[ce].location>=0){let $=X[ce];$===void 0&&(ce==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),ce==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let he={};he.attribute=$,$&&$.data&&(he.data=$.data),q[ce]=he,Z++}l.attributes=q,l.attributesNum=Z,l.index=K}function y(){let L=l.newAttributes;for(let F=0,W=L.length;F<W;F++)L[F]=0}function M(L){R(L,0)}function R(L,F){let W=l.newAttributes,K=l.enabledAttributes,q=l.attributeDivisors;W[L]=1,K[L]===0&&(r.enableVertexAttribArray(L),K[L]=1),q[L]!==F&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,F),q[L]=F)}function T(){let L=l.newAttributes,F=l.enabledAttributes;for(let W=0,K=F.length;W<K;W++)F[W]!==L[W]&&(r.disableVertexAttribArray(W),F[W]=0)}function E(L,F,W,K,q,X,Z){Z===!0?r.vertexAttribIPointer(L,F,W,q,X):r.vertexAttribPointer(L,F,W,K,q,X)}function C(L,F,W,K){if(n.isWebGL2===!1&&(L.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let q=K.attributes,X=W.getAttributes(),Z=F.defaultAttributeValues;for(let ee in X){let ce=X[ee];if(ce.location>=0){let V=q[ee];if(V===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let $=V.normalized,he=V.itemSize,xe=t.get(V);if(xe===void 0)continue;let me=xe.buffer,Ie=xe.type,Fe=xe.bytesPerElement,Re=n.isWebGL2===!0&&(Ie===r.INT||Ie===r.UNSIGNED_INT||V.gpuType===Oh);if(V.isInterleavedBufferAttribute){let Ze=V.data,B=Ze.stride,Ht=V.offset;if(Ze.isInstancedInterleavedBuffer){for(let be=0;be<ce.locationSize;be++)R(ce.location+be,Ze.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Ze.meshPerAttribute*Ze.count)}else for(let be=0;be<ce.locationSize;be++)M(ce.location+be);r.bindBuffer(r.ARRAY_BUFFER,me);for(let be=0;be<ce.locationSize;be++)E(ce.location+be,he/ce.locationSize,Ie,$,B*Fe,(Ht+he/ce.locationSize*be)*Fe,Re)}else{if(V.isInstancedBufferAttribute){for(let Ze=0;Ze<ce.locationSize;Ze++)R(ce.location+Ze,V.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ze=0;Ze<ce.locationSize;Ze++)M(ce.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,me);for(let Ze=0;Ze<ce.locationSize;Ze++)E(ce.location+Ze,he/ce.locationSize,Ie,$,he*Fe,he/ce.locationSize*Ze*Fe,Re)}}else if(Z!==void 0){let $=Z[ee];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(ce.location,$);break;case 3:r.vertexAttrib3fv(ce.location,$);break;case 4:r.vertexAttrib4fv(ce.location,$);break;default:r.vertexAttrib1fv(ce.location,$)}}}}T()}function v(){D();for(let L in o){let F=o[L];for(let W in F){let K=F[W];for(let q in K)x(K[q].object),delete K[q];delete F[W]}delete o[L]}}function b(L){if(o[L.id]===void 0)return;let F=o[L.id];for(let W in F){let K=F[W];for(let q in K)x(K[q].object),delete K[q];delete F[W]}delete o[L.id]}function I(L){for(let F in o){let W=o[F];if(W[L.id]===void 0)continue;let K=W[L.id];for(let q in K)x(K[q].object),delete K[q];delete W[L.id]}}function D(){Y(),h=!0,l!==c&&(l=c,f(l.object))}function Y(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:D,resetDefaultState:Y,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:M,disableUnusedAttributes:T}}function Hm(r,e,t,n){let i=n.isWebGL2,s;function a(h){s=h}function o(h,u){r.drawArrays(s,h,u),t.update(u,s,1)}function c(h,u,d){if(d===0)return;let f,x;if(i)f=r,x="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](s,h,u,d),t.update(u,s,d)}function l(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(s,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];t.update(x,s,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Vm(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=s(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),p=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,M=a||e.has("OES_texture_float"),R=y&&M,T=a?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:R,maxSamples:T}}function Gm(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Fn,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||x===null||x.length===0||s&&!m)s?h(null):l();else{let _=s?0:n,y=_*4,M=p.clippingState||null;c.value=M,M=h(x,d,y,f);for(let R=0;R!==y;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==g;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Wm(r){let e=new WeakMap;function t(a,o){return o===uo?a.mapping=as:o===fo&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===uo||o===fo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new vo(c.height/2);return l.fromEquirectangularTexture(r,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ps=class extends Kr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ts=4,Wl=[.125,.215,.35,.446,.526,.582],bi=20,Ja=new ps,Xl=new Te,Qa=null,eo=0,to=0,vi=(1+Math.sqrt(5))/2,Ki=1/vi,ql=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,vi,Ki),new P(0,vi,-Ki),new P(Ki,0,vi),new P(-Ki,0,vi),new P(vi,Ki,0),new P(-vi,Ki,0)],jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Qa=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qa,eo,to),e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qa=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Hs,format:cn,colorSpace:bt,depthBuffer:!1},i=Yl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yl(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(s)),this._blurMaterial=qm(s,e,t)}return i}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,Ja)}_sceneToCubeUV(e,t,n,i){let o=new yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xl),h.toneMapping=ei,h.autoClear=!1;let f=new pt({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),x=new Me(new ii,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Xl),g=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let y=this._cubeSize;Tr(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),g&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===as||e.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$l());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Tr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ja)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=ql[(i-1)%ql.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):bi;m>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);let p=[],_=0;for(let E=0;E<bi;++E){let C=E/g,v=Math.exp(-C*C/2);p.push(v),E===0?_+=v:E<m&&(_+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let M=this._sizeLods[i],R=3*M*(i>y-ts?i-y+ts:0),T=4*(this._cubeSize-M);Tr(t,R,T,3*M,2*M),c.setRenderTarget(t),c.render(u,Ja)}};function Xm(r){let e=[],t=[],n=[],i=r,s=r-ts+1+Wl.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>r-ts?c=Wl[a-r+ts-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,_=new Float32Array(g*x*f),y=new Float32Array(m*x*f),M=new Float32Array(p*x*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,v=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(v,g*x*T),y.set(d,m*x*T);let b=[T,T,T,T,T,T];M.set(b,p*x*T)}let R=new ht;R.setAttribute("position",new tt(_,g)),R.setAttribute("uv",new tt(y,m)),R.setAttribute("faceIndex",new tt(M,p)),e.push(R),i>ts&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yl(r,e,t){let n=new Hn(r,e,t);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function qm(r,e,t){let n=new Float32Array(bi),i=new P(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function $l(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Kl(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Jo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ym(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===uo||c===fo,h=c===as||c===os;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new jr(r)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new jr(r));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",s),d.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $m(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Km(r,e,t,n){let i={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)e.update(d[x],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let g=f[x];for(let m=0,p=g.length;m<p;m++)e.update(g[m],r.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let y=0,M=_.length;y<M;y+=3){let R=_[y+0],T=_[y+1],E=_[y+2];d.push(R,T,T,E,E,R)}}else if(x!==void 0){let _=x.array;g=x.version;for(let y=0,M=_.length/3-1;y<M;y+=3){let R=y+0,T=y+1,E=y+2;d.push(R,T,T,E,E,R)}}else return;let m=new($h(d)?$r:Yr)(d,1);m.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Zm(r,e,t,n){let i=n.isWebGL2,s;function a(f){s=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,x){r.drawElements(s,x,o,f*c),t.update(x,s,1)}function u(f,x,g){if(g===0)return;let m,p;if(i)m=r,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,x,o,f*c,g),t.update(x,s,g)}function d(f,x,g){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/c,x[p]);else{m.multiDrawElementsWEBGL(s,x,0,o,f,0,g);let p=0;for(let _=0;_<g;_++)p+=x[_];t.update(p,s,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function jm(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jm(r,e){return r[0]-e[0]}function Qm(r,e){return Math.abs(e[1])-Math.abs(r[1])}function eg(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new st,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,g=s.get(h);if(g===void 0||g.count!==x){let L=function(){D.dispose(),s.delete(h),h.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],C=0;_===!0&&(C=1),y===!0&&(C=2),M===!0&&(C=3);let v=h.attributes.position.count*C,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*b*4*x),D=new Xr(I,v,b,x);D.type=Bn,D.needsUpdate=!0;let Y=C*4;for(let F=0;F<x;F++){let W=R[F],K=T[F],q=E[F],X=v*b*4*F;for(let Z=0;Z<W.count;Z++){let ee=Z*Y;_===!0&&(a.fromBufferAttribute(W,Z),I[X+ee+0]=a.x,I[X+ee+1]=a.y,I[X+ee+2]=a.z,I[X+ee+3]=0),y===!0&&(a.fromBufferAttribute(K,Z),I[X+ee+4]=a.x,I[X+ee+5]=a.y,I[X+ee+6]=a.z,I[X+ee+7]=0),M===!0&&(a.fromBufferAttribute(q,Z),I[X+ee+8]=a.x,I[X+ee+9]=a.y,I[X+ee+10]=a.z,I[X+ee+11]=q.itemSize===4?a.w:1)}}g={count:x,texture:D,size:new pe(v,b)},s.set(h,g),h.addEventListener("dispose",L)}let m=0;for(let _=0;_<d.length;_++)m+=d[_];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(r,"morphTargetBaseInfluence",p),u.getUniforms().setValue(r,"morphTargetInfluences",d),u.getUniforms().setValue(r,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==f){x=[];for(let y=0;y<f;y++)x[y]=[y,0];n[h.id]=x}for(let y=0;y<f;y++){let M=x[y];M[0]=y,M[1]=d[y]}x.sort(Qm);for(let y=0;y<8;y++)y<f&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Jm);let g=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let M=o[y],R=M[0],T=M[1];R!==Number.MAX_SAFE_INTEGER&&T?(g&&h.getAttribute("morphTarget"+y)!==g[R]&&h.setAttribute("morphTarget"+y,g[R]),m&&h.getAttribute("morphNormal"+y)!==m[R]&&h.setAttribute("morphNormal"+y,m[R]),i[y]=T,p+=T):(g&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),i[y]=0)}let _=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(r,"morphTargetBaseInfluence",_),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:c}}function tg(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Jr=class extends It{constructor(e,t,n,i,s,a,o,c,l,h){if(h=h!==void 0?h:wi,h!==wi&&h!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=jn),n===void 0&&h===cs&&(n=Ei),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mt,this.minFilter=c!==void 0?c:Mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jh=new It,Qh=new Jr(1,1);Qh.compareFunction=qh;var eu=new Xr,tu=new _o,nu=new Zr,Zl=[],jl=[],Jl=new Float32Array(16),Ql=new Float32Array(9),eh=new Float32Array(4);function Ms(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Zl[i];if(s===void 0&&(s=new Float32Array(i),Zl[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function St(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Et(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function pa(r,e){let t=jl[e];t===void 0&&(t=new Int32Array(e),jl[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function ng(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ig(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2fv(this.addr,e),Et(t,e)}}function sg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;r.uniform3fv(this.addr,e),Et(t,e)}}function rg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4fv(this.addr,e),Et(t,e)}}function ag(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;eh.set(n),r.uniformMatrix2fv(this.addr,!1,eh),Et(t,n)}}function og(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Ql.set(n),r.uniformMatrix3fv(this.addr,!1,Ql),Et(t,n)}}function cg(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Jl.set(n),r.uniformMatrix4fv(this.addr,!1,Jl),Et(t,n)}}function lg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function hg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2iv(this.addr,e),Et(t,e)}}function ug(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3iv(this.addr,e),Et(t,e)}}function dg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4iv(this.addr,e),Et(t,e)}}function fg(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function pg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;r.uniform2uiv(this.addr,e),Et(t,e)}}function mg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;r.uniform3uiv(this.addr,e),Et(t,e)}}function gg(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;r.uniform4uiv(this.addr,e),Et(t,e)}}function xg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?Qh:Jh;t.setTexture2D(e||s,i)}function _g(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tu,i)}function yg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nu,i)}function vg(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||eu,i)}function Mg(r){switch(r){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(r,e){r.uniform1fv(this.addr,e)}function Sg(r,e){let t=Ms(e,this.size,2);r.uniform2fv(this.addr,t)}function Eg(r,e){let t=Ms(e,this.size,3);r.uniform3fv(this.addr,t)}function wg(r,e){let t=Ms(e,this.size,4);r.uniform4fv(this.addr,t)}function Tg(r,e){let t=Ms(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ag(r,e){let t=Ms(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Rg(r,e){let t=Ms(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Cg(r,e){r.uniform1iv(this.addr,e)}function Pg(r,e){r.uniform2iv(this.addr,e)}function Ig(r,e){r.uniform3iv(this.addr,e)}function Lg(r,e){r.uniform4iv(this.addr,e)}function Ng(r,e){r.uniform1uiv(this.addr,e)}function Dg(r,e){r.uniform2uiv(this.addr,e)}function Ug(r,e){r.uniform3uiv(this.addr,e)}function Og(r,e){r.uniform4uiv(this.addr,e)}function Fg(r,e,t){let n=this.cache,i=e.length,s=pa(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Jh,s[a])}function Bg(r,e,t){let n=this.cache,i=e.length,s=pa(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tu,s[a])}function zg(r,e,t){let n=this.cache,i=e.length,s=pa(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||nu,s[a])}function kg(r,e,t){let n=this.cache,i=e.length,s=pa(t,i);St(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||eu,s[a])}function Hg(r){switch(r){case 5126:return bg;case 35664:return Sg;case 35665:return Eg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return Ng;case 36294:return Dg;case 36295:return Ug;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}var Mo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}},bo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hg(t.type)}},So=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},no=/(\w+)(\])?(\[|\.)?/g;function th(r,e){r.seq.push(e),r.map[e.id]=e}function Vg(r,e,t){let n=r.name,i=n.length;for(no.lastIndex=0;;){let s=no.exec(n),a=no.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){th(t,l===void 0?new Mo(o,r,e):new bo(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new So(o),th(t,u)),t=u}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);Vg(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function nh(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Gg=37297,Wg=0;function Xg(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function qg(r){let e=Je.getPrimaries(Je.workingColorSpace),t=Je.getPrimaries(r),n;switch(e===t?n="":e===kr&&t===zr?n="LinearDisplayP3ToLinearSRGB":e===zr&&t===kr&&(n="LinearSRGBToLinearDisplayP3"),r){case bt:case fa:return[n,"LinearTransferOETF"];case Qe:case Zo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function ih(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Xg(r.getShaderSource(e),a)}else return i}function Yg(r,e){let t=qg(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $g(r,e){let t;switch(e){case Ju:t="Linear";break;case Qu:t="Reinhard";break;case ed:t="OptimizedCineon";break;case Yo:t="ACESFilmic";break;case nd:t="AgX";break;case td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Kg(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ns).join(`
`)}function Zg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ns).join(`
`)}function jg(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jg(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ns(r){return r!==""}function sh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(r){return r.replace(Qg,t0)}var e0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function t0(r,e){let t=ze[e];if(t===void 0){let n=e0.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eo(t)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(r){return r.replace(n0,i0)}function i0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function oh(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function s0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===qo?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function r0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function o0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case ju:e="ENVMAP_BLENDING_ADD";break}return e}function c0(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function l0(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=s0(t),l=r0(t),h=a0(t),u=o0(t),d=c0(t),f=t.isWebGL2?"":Kg(t),x=Zg(t),g=jg(s),m=i.createProgram(),p,_,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ns).join(`
`),p.length>0&&(p+=`
`),_=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ns).join(`
`),_.length>0&&(_+=`
`)):(p=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),_=[f,oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?ze.tonemapping_pars_fragment:"",t.toneMapping!==ei?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ns).join(`
`)),a=Eo(a),a=sh(a,t),a=rh(a,t),o=Eo(o),o=sh(o,t),o=rh(o,t),a=ah(a),o=ah(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+p+a,R=y+_+o,T=nh(i,i.VERTEX_SHADER,M),E=nh(i,i.FRAGMENT_SHADER,R);i.attachShader(m,T),i.attachShader(m,E),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(D){if(r.debug.checkShaderErrors){let Y=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(T).trim(),F=i.getShaderInfoLog(E).trim(),W=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,T,E);else{let q=ih(i,T,"vertex"),X=ih(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+q+`
`+X)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(L===""||F==="")&&(K=!1);K&&(D.diagnostics={runnable:W,programLog:Y,vertexShader:{log:L,prefix:p},fragmentShader:{log:F,prefix:_}})}i.deleteShader(T),i.deleteShader(E),v=new rs(i,m),b=Jg(i,m)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Gg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=E,this}var h0=0,wo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new To(e),t.set(e,n)),n}},To=class{constructor(e){this.id=h0++,this.code=e,this.usedTimes=0}};function u0(r,e,t,n,i,s,a){let o=new qr,c=new wo,l=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return v===0?"uv":`uv${v}`}function m(v,b,I,D,Y){let L=D.fog,F=Y.geometry,W=v.isMeshStandardMaterial?D.environment:null,K=(v.isMeshStandardMaterial?t:e).get(v.envMap||W),q=K&&K.mapping===ua?K.image.height:null,X=x[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ee=Z!==void 0?Z.length:0,ce=0;F.morphAttributes.position!==void 0&&(ce=1),F.morphAttributes.normal!==void 0&&(ce=2),F.morphAttributes.color!==void 0&&(ce=3);let V,$,he,xe;if(X){let Vt=bn[X];V=Vt.vertexShader,$=Vt.fragmentShader}else V=v.vertexShader,$=v.fragmentShader,c.update(v),he=c.getVertexShaderID(v),xe=c.getFragmentShaderID(v);let me=r.getRenderTarget(),Ie=Y.isInstancedMesh===!0,Fe=Y.isBatchedMesh===!0,Re=!!v.map,Ze=!!v.matcap,B=!!K,Ht=!!v.aoMap,be=!!v.lightMap,Ne=!!v.bumpMap,ge=!!v.normalMap,ut=!!v.displacementMap,ke=!!v.emissiveMap,A=!!v.metalnessMap,S=!!v.roughnessMap,k=v.anisotropy>0,Q=v.clearcoat>0,J=v.iridescence>0,te=v.sheen>0,_e=v.transmission>0,le=k&&!!v.anisotropyMap,de=Q&&!!v.clearcoatMap,Ae=Q&&!!v.clearcoatNormalMap,He=Q&&!!v.clearcoatRoughnessMap,j=J&&!!v.iridescenceMap,nt=J&&!!v.iridescenceThicknessMap,Ye=te&&!!v.sheenColorMap,Le=te&&!!v.sheenRoughnessMap,ve=!!v.specularMap,fe=!!v.specularColorMap,Be=!!v.specularIntensityMap,et=_e&&!!v.transmissionMap,mt=_e&&!!v.thicknessMap,Ge=!!v.gradientMap,ie=!!v.alphaMap,N=v.alphaTest>0,ae=!!v.alphaHash,oe=!!v.extensions,Ce=!!F.attributes.uv1,Se=!!F.attributes.uv2,rt=!!F.attributes.uv3,at=ei;return v.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(at=r.toneMapping),{isWebGL2:h,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:$,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Fe,instancing:Ie,instancingColor:Ie&&Y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:me===null?r.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:bt,map:Re,matcap:Ze,envMap:B,envMapMode:B&&K.mapping,envMapCubeUVHeight:q,aoMap:Ht,lightMap:be,bumpMap:Ne,normalMap:ge,displacementMap:d&&ut,emissiveMap:ke,normalMapObjectSpace:ge&&v.normalMapType===md,normalMapTangentSpace:ge&&v.normalMapType===Xh,metalnessMap:A,roughnessMap:S,anisotropy:k,anisotropyMap:le,clearcoat:Q,clearcoatMap:de,clearcoatNormalMap:Ae,clearcoatRoughnessMap:He,iridescence:J,iridescenceMap:j,iridescenceThicknessMap:nt,sheen:te,sheenColorMap:Ye,sheenRoughnessMap:Le,specularMap:ve,specularColorMap:fe,specularIntensityMap:Be,transmission:_e,transmissionMap:et,thicknessMap:mt,gradientMap:Ge,opaque:v.transparent===!1&&v.blending===is,alphaMap:ie,alphaTest:N,alphaHash:ae,combine:v.combine,mapUv:Re&&g(v.map.channel),aoMapUv:Ht&&g(v.aoMap.channel),lightMapUv:be&&g(v.lightMap.channel),bumpMapUv:Ne&&g(v.bumpMap.channel),normalMapUv:ge&&g(v.normalMap.channel),displacementMapUv:ut&&g(v.displacementMap.channel),emissiveMapUv:ke&&g(v.emissiveMap.channel),metalnessMapUv:A&&g(v.metalnessMap.channel),roughnessMapUv:S&&g(v.roughnessMap.channel),anisotropyMapUv:le&&g(v.anisotropyMap.channel),clearcoatMapUv:de&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Le&&g(v.sheenRoughnessMap.channel),specularMapUv:ve&&g(v.specularMap.channel),specularColorMapUv:fe&&g(v.specularColorMap.channel),specularIntensityMapUv:Be&&g(v.specularIntensityMap.channel),transmissionMapUv:et&&g(v.transmissionMap.channel),thicknessMapUv:mt&&g(v.thicknessMap.channel),alphaMapUv:ie&&g(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ge||k),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Ce,vertexUv2s:Se,vertexUv3s:rt,pointsUvs:Y.isPoints===!0&&!!F.attributes.uv&&(Re||ie),fog:!!L,useFog:v.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vt,flipSided:v.side===Pt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:oe&&v.extensions.derivatives===!0,extensionFragDepth:oe&&v.extensions.fragDepth===!0,extensionDrawBuffers:oe&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:oe&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:oe&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(_(b,v),y(b,v),b.push(r.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),v.push(o.mask)}function M(v){let b=x[v.type],I;if(b){let D=bn[b];I=Qd.clone(D.uniforms)}else I=v.uniforms;return I}function R(v,b){let I;for(let D=0,Y=l.length;D<Y;D++){let L=l[D];if(L.cacheKey===b){I=L,++I.usedTimes;break}}return I===void 0&&(I=new l0(r,b,v,s),l.push(I)),I}function T(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),v.destroy()}}function E(v){c.remove(v)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:C}}function d0(){let r=new WeakMap;function e(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function t(s){r.delete(s)}function n(s,a,o){r.get(s)[a]=o}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function f0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ch(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function lh(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,x,g,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||f0),n.length>1&&n.sort(d||ch),i.length>1&&i.sort(d||ch)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function p0(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new lh,r.set(n,[a])):i>=s.length?(a=new lh,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function m0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Te};break;case"SpotLight":t={position:new P,direction:new P,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function g0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var x0=0;function _0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function y0(r,e){let t=new m0,n=g0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new P);let s=new P,a=new Oe,o=new Oe;function c(h,u){let d=0,f=0,x=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let g=0,m=0,p=0,_=0,y=0,M=0,R=0,T=0,E=0,C=0,v=0;h.sort(_0);let b=u===!0?Math.PI:1;for(let D=0,Y=h.length;D<Y;D++){let L=h[D],F=L.color,W=L.intensity,K=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=F.r*W*b,f+=F.g*W*b,x+=F.b*W*b;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],W);v++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*b),L.castShadow){let Z=L.shadow,ee=n.get(L);ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,i.directionalShadow[g]=ee,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=L.shadow.matrix,M++}i.directional[g]=X,g++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(W*b),X.distance=K,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[p]=X;let Z=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,Z.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[p]=Z.matrix,L.castShadow){let ee=n.get(L);ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,i.spotShadow[p]=ee,i.spotShadowMap[p]=q,T++}p++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(F).multiplyScalar(W),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=X,_++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*b),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Z=L.shadow,ee=n.get(L);ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=L.shadow.matrix,R++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(W*b),X.groundColor.copy(L.groundColor).multiplyScalar(W*b),i.hemi[y]=X,y++}}_>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=x;let I=i.hash;(I.directionalLength!==g||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==_||I.hemiLength!==y||I.numDirectionalShadows!==M||I.numPointShadows!==R||I.numSpotShadows!==T||I.numSpotMaps!==E||I.numLightProbes!==v)&&(i.directional.length=g,i.spot.length=p,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=T+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=v,I.directionalLength=g,I.pointLength=m,I.spotLength=p,I.rectAreaLength=_,I.hemiLength=y,I.numDirectionalShadows=M,I.numPointShadows=R,I.numSpotShadows=T,I.numSpotMaps=E,I.numLightProbes=v,i.version=x0++)}function l(h,u){let d=0,f=0,x=0,g=0,m=0,p=u.matrixWorldInverse;for(let _=0,y=h.length;_<y;_++){let M=h[_];if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(M.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),x++}else if(M.isRectAreaLight){let R=i.rectArea[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function hh(r,e){let t=new y0(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v0(r,e){let t=new WeakMap;function n(s,a=0){let o=t.get(s),c;return o===void 0?(c=new hh(r,e),t.set(s,[c])):a>=o.length?(c=new hh(r,e),o.push(c)):c=o[a],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ao=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S0(r,e,t){let n=new Gs,i=new pe,s=new pe,a=new st,o=new Ao({depthPacking:pd}),c=new Ro,l={},h=t.maxTextureSize,u={[En]:Pt,[Pt]:En,[vt]:vt},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:M0,fragmentShader:b0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ht;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Me(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let p=this.type;this.render=function(T,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=r.getRenderTarget(),b=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Qn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let Y=p!==On&&this.type===On,L=p===On&&this.type!==On;for(let F=0,W=T.length;F<W;F++){let K=T[F],q=K.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let X=q.getFrameExtents();if(i.multiply(X),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,q.mapSize.y=s.y)),q.map===null||Y===!0||L===!0){let ee=this.type!==On?{minFilter:Mt,magFilter:Mt}:{};q.map!==null&&q.map.dispose(),q.map=new Hn(i.x,i.y,ee),q.map.texture.name=K.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();let Z=q.getViewportCount();for(let ee=0;ee<Z;ee++){let ce=q.getViewport(ee);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),D.viewport(a),q.updateMatrices(K,ee),n=q.getFrustum(),M(E,C,q.camera,K,this.type)}q.isPointLightShadow!==!0&&this.type===On&&_(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(v,b,I)};function _(T,E){let C=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(E,null,C,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(E,null,C,f,g,null)}function y(T,E,C,v){let b=null,I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?c:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=b.uuid,Y=E.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let F=L[Y];F===void 0&&(F=b.clone(),L[Y]=F,E.addEventListener("dispose",R)),b=F}if(b.visible=E.visible,b.wireframe=E.wireframe,v===On?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=r.properties.get(b);D.light=C}return b}function M(T,E,C,v,b){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===On)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let Y=e.update(T),L=T.material;if(Array.isArray(L)){let F=Y.groups;for(let W=0,K=F.length;W<K;W++){let q=F[W],X=L[q.materialIndex];if(X&&X.visible){let Z=y(T,X,v,b);T.onBeforeShadow(r,T,E,C,Y,Z,q),r.renderBufferDirect(C,null,Y,Z,T,q),T.onAfterShadow(r,T,E,C,Y,Z,q)}}}else if(L.visible){let F=y(T,L,v,b);T.onBeforeShadow(r,T,E,C,Y,F,null),r.renderBufferDirect(C,null,Y,F,T,null),T.onAfterShadow(r,T,E,C,Y,F,null)}}let D=T.children;for(let Y=0,L=D.length;Y<L;Y++)M(D[Y],E,C,v,b)}function R(T){T.target.removeEventListener("dispose",R);for(let C in l){let v=l[C],b=T.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}function E0(r,e,t){let n=t.isWebGL2;function i(){let N=!1,ae=new st,oe=null,Ce=new st(0,0,0,0);return{setMask:function(Se){oe!==Se&&!N&&(r.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){N=Se},setClear:function(Se,rt,at,Tt,Vt){Vt===!0&&(Se*=Tt,rt*=Tt,at*=Tt),ae.set(Se,rt,at,Tt),Ce.equals(ae)===!1&&(r.clearColor(Se,rt,at,Tt),Ce.copy(ae))},reset:function(){N=!1,oe=null,Ce.set(-1,0,0,0)}}}function s(){let N=!1,ae=null,oe=null,Ce=null;return{setTest:function(Se){Se?Fe(r.DEPTH_TEST):Re(r.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!N&&(r.depthMask(Se),ae=Se)},setFunc:function(Se){if(oe!==Se){switch(Se){case Gu:r.depthFunc(r.NEVER);break;case Wu:r.depthFunc(r.ALWAYS);break;case Xu:r.depthFunc(r.LESS);break;case Or:r.depthFunc(r.LEQUAL);break;case qu:r.depthFunc(r.EQUAL);break;case Yu:r.depthFunc(r.GEQUAL);break;case $u:r.depthFunc(r.GREATER);break;case Ku:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}oe=Se}},setLocked:function(Se){N=Se},setClear:function(Se){Ce!==Se&&(r.clearDepth(Se),Ce=Se)},reset:function(){N=!1,ae=null,oe=null,Ce=null}}}function a(){let N=!1,ae=null,oe=null,Ce=null,Se=null,rt=null,at=null,Tt=null,Vt=null;return{setTest:function(ot){N||(ot?Fe(r.STENCIL_TEST):Re(r.STENCIL_TEST))},setMask:function(ot){ae!==ot&&!N&&(r.stencilMask(ot),ae=ot)},setFunc:function(ot,Gt,Mn){(oe!==ot||Ce!==Gt||Se!==Mn)&&(r.stencilFunc(ot,Gt,Mn),oe=ot,Ce=Gt,Se=Mn)},setOp:function(ot,Gt,Mn){(rt!==ot||at!==Gt||Tt!==Mn)&&(r.stencilOp(ot,Gt,Mn),rt=ot,at=Gt,Tt=Mn)},setLocked:function(ot){N=ot},setClear:function(ot){Vt!==ot&&(r.clearStencil(ot),Vt=ot)},reset:function(){N=!1,ae=null,oe=null,Ce=null,Se=null,rt=null,at=null,Tt=null,Vt=null}}}let o=new i,c=new s,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},x=new WeakMap,g=[],m=null,p=!1,_=null,y=null,M=null,R=null,T=null,E=null,C=null,v=new Te(0,0,0),b=0,I=!1,D=null,Y=null,L=null,F=null,W=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=X>=1):Z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=X>=2);let ee=null,ce={},V=r.getParameter(r.SCISSOR_BOX),$=r.getParameter(r.VIEWPORT),he=new st().fromArray(V),xe=new st().fromArray($);function me(N,ae,oe,Ce){let Se=new Uint8Array(4),rt=r.createTexture();r.bindTexture(N,rt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let at=0;at<oe;at++)n&&(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)?r.texImage3D(ae,0,r.RGBA,1,1,Ce,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(ae+at,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return rt}let Ie={};Ie[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),Ie[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ie[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ie[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Fe(r.DEPTH_TEST),c.setFunc(Or),ke(!1),A(Xc),Fe(r.CULL_FACE),ge(Qn);function Fe(N){d[N]!==!0&&(r.enable(N),d[N]=!0)}function Re(N){d[N]!==!1&&(r.disable(N),d[N]=!1)}function Ze(N,ae){return f[N]!==ae?(r.bindFramebuffer(N,ae),f[N]=ae,n&&(N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ae),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ae)),!0):!1}function B(N,ae){let oe=g,Ce=!1;if(N)if(oe=x.get(ae),oe===void 0&&(oe=[],x.set(ae,oe)),N.isWebGLMultipleRenderTargets){let Se=N.texture;if(oe.length!==Se.length||oe[0]!==r.COLOR_ATTACHMENT0){for(let rt=0,at=Se.length;rt<at;rt++)oe[rt]=r.COLOR_ATTACHMENT0+rt;oe.length=Se.length,Ce=!0}}else oe[0]!==r.COLOR_ATTACHMENT0&&(oe[0]=r.COLOR_ATTACHMENT0,Ce=!0);else oe[0]!==r.BACK&&(oe[0]=r.BACK,Ce=!0);Ce&&(t.isWebGL2?r.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))}function Ht(N){return m!==N?(r.useProgram(N),m=N,!0):!1}let be={[Mi]:r.FUNC_ADD,[Ru]:r.FUNC_SUBTRACT,[Cu]:r.FUNC_REVERSE_SUBTRACT};if(n)be[$c]=r.MIN,be[Kc]=r.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(be[$c]=N.MIN_EXT,be[Kc]=N.MAX_EXT)}let Ne={[Pu]:r.ZERO,[Iu]:r.ONE,[Lu]:r.SRC_COLOR,[lo]:r.SRC_ALPHA,[Bu]:r.SRC_ALPHA_SATURATE,[Ou]:r.DST_COLOR,[Du]:r.DST_ALPHA,[Nu]:r.ONE_MINUS_SRC_COLOR,[ho]:r.ONE_MINUS_SRC_ALPHA,[Fu]:r.ONE_MINUS_DST_COLOR,[Uu]:r.ONE_MINUS_DST_ALPHA,[zu]:r.CONSTANT_COLOR,[ku]:r.ONE_MINUS_CONSTANT_COLOR,[Hu]:r.CONSTANT_ALPHA,[Vu]:r.ONE_MINUS_CONSTANT_ALPHA};function ge(N,ae,oe,Ce,Se,rt,at,Tt,Vt,ot){if(N===Qn){p===!0&&(Re(r.BLEND),p=!1);return}if(p===!1&&(Fe(r.BLEND),p=!0),N!==Au){if(N!==_||ot!==I){if((y!==Mi||T!==Mi)&&(r.blendEquation(r.FUNC_ADD),y=Mi,T=Mi),ot)switch(N){case is:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case kn:r.blendFunc(r.ONE,r.ONE);break;case qc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case is:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case kn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case qc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,R=null,E=null,C=null,v.set(0,0,0),b=0,_=N,I=ot}return}Se=Se||ae,rt=rt||oe,at=at||Ce,(ae!==y||Se!==T)&&(r.blendEquationSeparate(be[ae],be[Se]),y=ae,T=Se),(oe!==M||Ce!==R||rt!==E||at!==C)&&(r.blendFuncSeparate(Ne[oe],Ne[Ce],Ne[rt],Ne[at]),M=oe,R=Ce,E=rt,C=at),(Tt.equals(v)===!1||Vt!==b)&&(r.blendColor(Tt.r,Tt.g,Tt.b,Vt),v.copy(Tt),b=Vt),_=N,I=!1}function ut(N,ae){N.side===vt?Re(r.CULL_FACE):Fe(r.CULL_FACE);let oe=N.side===Pt;ae&&(oe=!oe),ke(oe),N.blending===is&&N.transparent===!1?ge(Qn):ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),o.setMask(N.colorWrite);let Ce=N.stencilWrite;l.setTest(Ce),Ce&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),k(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Fe(r.SAMPLE_ALPHA_TO_COVERAGE):Re(r.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){D!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),D=N)}function A(N){N!==wu?(Fe(r.CULL_FACE),N!==Y&&(N===Xc?r.cullFace(r.BACK):N===Tu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Re(r.CULL_FACE),Y=N}function S(N){N!==L&&(q&&r.lineWidth(N),L=N)}function k(N,ae,oe){N?(Fe(r.POLYGON_OFFSET_FILL),(F!==ae||W!==oe)&&(r.polygonOffset(ae,oe),F=ae,W=oe)):Re(r.POLYGON_OFFSET_FILL)}function Q(N){N?Fe(r.SCISSOR_TEST):Re(r.SCISSOR_TEST)}function J(N){N===void 0&&(N=r.TEXTURE0+K-1),ee!==N&&(r.activeTexture(N),ee=N)}function te(N,ae,oe){oe===void 0&&(ee===null?oe=r.TEXTURE0+K-1:oe=ee);let Ce=ce[oe];Ce===void 0&&(Ce={type:void 0,texture:void 0},ce[oe]=Ce),(Ce.type!==N||Ce.texture!==ae)&&(ee!==oe&&(r.activeTexture(oe),ee=oe),r.bindTexture(N,ae||Ie[N]),Ce.type=N,Ce.texture=ae)}function _e(){let N=ce[ee];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(N){he.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),he.copy(N))}function et(N){xe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),xe.copy(N))}function mt(N,ae){let oe=u.get(ae);oe===void 0&&(oe=new WeakMap,u.set(ae,oe));let Ce=oe.get(N);Ce===void 0&&(Ce=r.getUniformBlockIndex(ae,N.name),oe.set(N,Ce))}function Ge(N,ae){let Ce=u.get(ae).get(N);h.get(ae)!==Ce&&(r.uniformBlockBinding(ae,Ce,N.__bindingPointIndex),h.set(ae,Ce))}function ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},ee=null,ce={},f={},x=new WeakMap,g=[],m=null,p=!1,_=null,y=null,M=null,R=null,T=null,E=null,C=null,v=new Te(0,0,0),b=0,I=!1,D=null,Y=null,L=null,F=null,W=null,he.set(0,0,r.canvas.width,r.canvas.height),xe.set(0,0,r.canvas.width,r.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Fe,disable:Re,bindFramebuffer:Ze,drawBuffers:B,useProgram:Ht,setBlending:ge,setMaterial:ut,setFlipSided:ke,setCullFace:A,setLineWidth:S,setPolygonOffset:k,setScissorTest:Q,activeTexture:J,bindTexture:te,unbindTexture:_e,compressedTexImage2D:le,compressedTexImage3D:de,texImage2D:ve,texImage3D:fe,updateUBOMapping:mt,uniformBlockBinding:Ge,texStorage2D:Ye,texStorage3D:Le,texSubImage2D:Ae,texSubImage3D:He,compressedTexSubImage2D:j,compressedTexSubImage3D:nt,scissor:Be,viewport:et,reset:ie}}function w0(r,e,t,n,i,s,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return f?new OffscreenCanvas(A,S):Vs("canvas")}function g(A,S,k,Q){let J=1;if((A.width>Q||A.height>Q)&&(J=Q/Math.max(A.width,A.height)),J<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let te=S?Vr:Math.floor,_e=te(J*A.width),le=te(J*A.height);u===void 0&&(u=x(_e,le));let de=k?x(_e,le):u;return de.width=_e,de.height=le,de.getContext("2d").drawImage(A,0,0,_e,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+_e+"x"+le+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return go(A.width)&&go(A.height)}function p(A){return o?!1:A.wrapS!==Yt||A.wrapT!==Yt||A.minFilter!==Mt&&A.minFilter!==qt}function _(A,S){return A.generateMipmaps&&S&&A.minFilter!==Mt&&A.minFilter!==qt}function y(A){r.generateMipmap(A)}function M(A,S,k,Q,J=!1){if(o===!1)return S;if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te=S;if(S===r.RED&&(k===r.FLOAT&&(te=r.R32F),k===r.HALF_FLOAT&&(te=r.R16F),k===r.UNSIGNED_BYTE&&(te=r.R8)),S===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(te=r.R8UI),k===r.UNSIGNED_SHORT&&(te=r.R16UI),k===r.UNSIGNED_INT&&(te=r.R32UI),k===r.BYTE&&(te=r.R8I),k===r.SHORT&&(te=r.R16I),k===r.INT&&(te=r.R32I)),S===r.RG&&(k===r.FLOAT&&(te=r.RG32F),k===r.HALF_FLOAT&&(te=r.RG16F),k===r.UNSIGNED_BYTE&&(te=r.RG8)),S===r.RGBA){let _e=J?Br:Je.getTransfer(Q);k===r.FLOAT&&(te=r.RGBA32F),k===r.HALF_FLOAT&&(te=r.RGBA16F),k===r.UNSIGNED_BYTE&&(te=_e===lt?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function R(A,S,k){return _(A,k)===!0||A.isFramebufferTexture&&A.minFilter!==Mt&&A.minFilter!==qt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function T(A){return A===Mt||A===Fr||A===Us?r.NEAREST:r.LINEAR}function E(A){let S=A.target;S.removeEventListener("dispose",E),v(S),S.isVideoTexture&&h.delete(S)}function C(A){let S=A.target;S.removeEventListener("dispose",C),I(S)}function v(A){let S=n.get(A);if(S.__webglInit===void 0)return;let k=A.source,Q=d.get(k);if(Q){let J=Q[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(A),Object.keys(Q).length===0&&d.delete(k)}n.remove(A)}function b(A){let S=n.get(A);r.deleteTexture(S.__webglTexture);let k=A.source,Q=d.get(k);delete Q[S.__cacheKey],a.memory.textures--}function I(A){let S=A.texture,k=n.get(A),Q=n.get(S);if(Q.__webglTexture!==void 0&&(r.deleteTexture(Q.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(k.__webglFramebuffer[J]))for(let te=0;te<k.__webglFramebuffer[J].length;te++)r.deleteFramebuffer(k.__webglFramebuffer[J][te]);else r.deleteFramebuffer(k.__webglFramebuffer[J]);k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer[J])}else{if(Array.isArray(k.__webglFramebuffer))for(let J=0;J<k.__webglFramebuffer.length;J++)r.deleteFramebuffer(k.__webglFramebuffer[J]);else r.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&r.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let J=0;J<k.__webglColorRenderbuffer.length;J++)k.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(k.__webglColorRenderbuffer[J]);k.__webglDepthRenderbuffer&&r.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let J=0,te=S.length;J<te;J++){let _e=n.get(S[J]);_e.__webglTexture&&(r.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(S[J])}n.remove(S),n.remove(A)}let D=0;function Y(){D=0}function L(){let A=D;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),D+=1,A}function F(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function W(A,S){let k=n.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,A,S);return}}t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+S)}function K(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){he(k,A,S);return}t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+S)}function q(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){he(k,A,S);return}t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+S)}function X(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){xe(k,A,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+S)}let Z={[tn]:r.REPEAT,[Yt]:r.CLAMP_TO_EDGE,[ks]:r.MIRRORED_REPEAT},ee={[Mt]:r.NEAREST,[Fr]:r.NEAREST_MIPMAP_NEAREST,[Us]:r.NEAREST_MIPMAP_LINEAR,[qt]:r.LINEAR,[$o]:r.LINEAR_MIPMAP_NEAREST,[wn]:r.LINEAR_MIPMAP_LINEAR},ce={[gd]:r.NEVER,[bd]:r.ALWAYS,[xd]:r.LESS,[qh]:r.LEQUAL,[_d]:r.EQUAL,[Md]:r.GEQUAL,[yd]:r.GREATER,[vd]:r.NOTEQUAL};function V(A,S,k){if(k?(r.texParameteri(A,r.TEXTURE_WRAP_S,Z[S.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Z[S.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Z[S.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,ee[S.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,ee[S.minFilter])):(r.texParameteri(A,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(A,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(S.wrapS!==Yt||S.wrapT!==Yt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(A,r.TEXTURE_MAG_FILTER,T(S.magFilter)),r.texParameteri(A,r.TEXTURE_MIN_FILTER,T(S.minFilter)),S.minFilter!==Mt&&S.minFilter!==qt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Mt||S.minFilter!==Us&&S.minFilter!==wn||S.type===Bn&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===Hs&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(r.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function $(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let Q=S.source,J=d.get(Q);J===void 0&&(J={},d.set(Q,J));let te=F(S);if(te!==A.__cacheKey){J[te]===void 0&&(J[te]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[te].usedTimes++;let _e=J[A.__cacheKey];_e!==void 0&&(J[A.__cacheKey].usedTimes--,_e.usedTimes===0&&b(S)),A.__cacheKey=te,A.__webglTexture=J[te].texture}return k}function he(A,S,k){let Q=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=r.TEXTURE_3D);let J=$(A,S),te=S.source;t.bindTexture(Q,A.__webglTexture,r.TEXTURE0+k);let _e=n.get(te);if(te.version!==_e.__version||J===!0){t.activeTexture(r.TEXTURE0+k);let le=Je.getPrimaries(Je.workingColorSpace),de=S.colorSpace===$t?null:Je.getPrimaries(S.colorSpace),Ae=S.colorSpace===$t||le===de?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let He=p(S)&&m(S.image)===!1,j=g(S.image,He,!1,i.maxTextureSize);j=ke(S,j);let nt=m(j)||o,Ye=s.convert(S.format,S.colorSpace),Le=s.convert(S.type),ve=M(S.internalFormat,Ye,Le,S.colorSpace,S.isVideoTexture);V(Q,S,nt);let fe,Be=S.mipmaps,et=o&&S.isVideoTexture!==!0&&ve!==Vh,mt=_e.__version===void 0||J===!0,Ge=R(S,j,nt);if(S.isDepthTexture)ve=r.DEPTH_COMPONENT,o?S.type===Bn?ve=r.DEPTH_COMPONENT32F:S.type===jn?ve=r.DEPTH_COMPONENT24:S.type===Ei?ve=r.DEPTH24_STENCIL8:ve=r.DEPTH_COMPONENT16:S.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===wi&&ve===r.DEPTH_COMPONENT&&S.type!==Ko&&S.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=jn,Le=s.convert(S.type)),S.format===cs&&ve===r.DEPTH_COMPONENT&&(ve=r.DEPTH_STENCIL,S.type!==Ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Ei,Le=s.convert(S.type))),mt&&(et?t.texStorage2D(r.TEXTURE_2D,1,ve,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,ve,j.width,j.height,0,Ye,Le,null));else if(S.isDataTexture)if(Be.length>0&&nt){et&&mt&&t.texStorage2D(r.TEXTURE_2D,Ge,ve,Be[0].width,Be[0].height);for(let ie=0,N=Be.length;ie<N;ie++)fe=Be[ie],et?t.texSubImage2D(r.TEXTURE_2D,ie,0,0,fe.width,fe.height,Ye,Le,fe.data):t.texImage2D(r.TEXTURE_2D,ie,ve,fe.width,fe.height,0,Ye,Le,fe.data);S.generateMipmaps=!1}else et?(mt&&t.texStorage2D(r.TEXTURE_2D,Ge,ve,j.width,j.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,j.width,j.height,Ye,Le,j.data)):t.texImage2D(r.TEXTURE_2D,0,ve,j.width,j.height,0,Ye,Le,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){et&&mt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ge,ve,Be[0].width,Be[0].height,j.depth);for(let ie=0,N=Be.length;ie<N;ie++)fe=Be[ie],S.format!==cn?Ye!==null?et?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,j.depth,Ye,fe.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ie,ve,fe.width,fe.height,j.depth,0,fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,j.depth,Ye,Le,fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ie,ve,fe.width,fe.height,j.depth,0,Ye,Le,fe.data)}else{et&&mt&&t.texStorage2D(r.TEXTURE_2D,Ge,ve,Be[0].width,Be[0].height);for(let ie=0,N=Be.length;ie<N;ie++)fe=Be[ie],S.format!==cn?Ye!==null?et?t.compressedTexSubImage2D(r.TEXTURE_2D,ie,0,0,fe.width,fe.height,Ye,fe.data):t.compressedTexImage2D(r.TEXTURE_2D,ie,ve,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(r.TEXTURE_2D,ie,0,0,fe.width,fe.height,Ye,Le,fe.data):t.texImage2D(r.TEXTURE_2D,ie,ve,fe.width,fe.height,0,Ye,Le,fe.data)}else if(S.isDataArrayTexture)et?(mt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ge,ve,j.width,j.height,j.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Ye,Le,j.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,ve,j.width,j.height,j.depth,0,Ye,Le,j.data);else if(S.isData3DTexture)et?(mt&&t.texStorage3D(r.TEXTURE_3D,Ge,ve,j.width,j.height,j.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Ye,Le,j.data)):t.texImage3D(r.TEXTURE_3D,0,ve,j.width,j.height,j.depth,0,Ye,Le,j.data);else if(S.isFramebufferTexture){if(mt)if(et)t.texStorage2D(r.TEXTURE_2D,Ge,ve,j.width,j.height);else{let ie=j.width,N=j.height;for(let ae=0;ae<Ge;ae++)t.texImage2D(r.TEXTURE_2D,ae,ve,ie,N,0,Ye,Le,null),ie>>=1,N>>=1}}else if(Be.length>0&&nt){et&&mt&&t.texStorage2D(r.TEXTURE_2D,Ge,ve,Be[0].width,Be[0].height);for(let ie=0,N=Be.length;ie<N;ie++)fe=Be[ie],et?t.texSubImage2D(r.TEXTURE_2D,ie,0,0,Ye,Le,fe):t.texImage2D(r.TEXTURE_2D,ie,ve,Ye,Le,fe);S.generateMipmaps=!1}else et?(mt&&t.texStorage2D(r.TEXTURE_2D,Ge,ve,j.width,j.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ye,Le,j)):t.texImage2D(r.TEXTURE_2D,0,ve,Ye,Le,j);_(S,nt)&&y(Q),_e.__version=te.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function xe(A,S,k){if(S.image.length!==6)return;let Q=$(A,S),J=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+k);let te=n.get(J);if(J.version!==te.__version||Q===!0){t.activeTexture(r.TEXTURE0+k);let _e=Je.getPrimaries(Je.workingColorSpace),le=S.colorSpace===$t?null:Je.getPrimaries(S.colorSpace),de=S.colorSpace===$t||_e===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,He=S.image[0]&&S.image[0].isDataTexture,j=[];for(let ie=0;ie<6;ie++)!Ae&&!He?j[ie]=g(S.image[ie],!1,!0,i.maxCubemapSize):j[ie]=He?S.image[ie].image:S.image[ie],j[ie]=ke(S,j[ie]);let nt=j[0],Ye=m(nt)||o,Le=s.convert(S.format,S.colorSpace),ve=s.convert(S.type),fe=M(S.internalFormat,Le,ve,S.colorSpace),Be=o&&S.isVideoTexture!==!0,et=te.__version===void 0||Q===!0,mt=R(S,nt,Ye);V(r.TEXTURE_CUBE_MAP,S,Ye);let Ge;if(Ae){Be&&et&&t.texStorage2D(r.TEXTURE_CUBE_MAP,mt,fe,nt.width,nt.height);for(let ie=0;ie<6;ie++){Ge=j[ie].mipmaps;for(let N=0;N<Ge.length;N++){let ae=Ge[N];S.format!==cn?Le!==null?Be?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N,0,0,ae.width,ae.height,Le,ae.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N,fe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N,0,0,ae.width,ae.height,Le,ve,ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N,fe,ae.width,ae.height,0,Le,ve,ae.data)}}}else{Ge=S.mipmaps,Be&&et&&(Ge.length>0&&mt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,mt,fe,j[0].width,j[0].height));for(let ie=0;ie<6;ie++)if(He){Be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,j[ie].width,j[ie].height,Le,ve,j[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,fe,j[ie].width,j[ie].height,0,Le,ve,j[ie].data);for(let N=0;N<Ge.length;N++){let oe=Ge[N].image[ie].image;Be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N+1,0,0,oe.width,oe.height,Le,ve,oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N+1,fe,oe.width,oe.height,0,Le,ve,oe.data)}}else{Be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Le,ve,j[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,fe,Le,ve,j[ie]);for(let N=0;N<Ge.length;N++){let ae=Ge[N];Be?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N+1,0,0,Le,ve,ae.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,N+1,fe,Le,ve,ae.image[ie])}}}_(S,Ye)&&y(r.TEXTURE_CUBE_MAP),te.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function me(A,S,k,Q,J,te){let _e=s.convert(k.format,k.colorSpace),le=s.convert(k.type),de=M(k.internalFormat,_e,le,k.colorSpace);if(!n.get(S).__hasExternalTextures){let He=Math.max(1,S.width>>te),j=Math.max(1,S.height>>te);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,te,de,He,j,S.depth,0,_e,le,null):t.texImage2D(J,te,de,He,j,0,_e,le,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),ge(S)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,J,n.get(k).__webglTexture,0,Ne(S)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,J,n.get(k).__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ie(A,S,k){if(r.bindRenderbuffer(r.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let Q=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(k||ge(S)){let J=S.depthTexture;J&&J.isDepthTexture&&(J.type===Bn?Q=r.DEPTH_COMPONENT32F:J.type===jn&&(Q=r.DEPTH_COMPONENT24));let te=Ne(S);ge(S)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,Q,S.width,S.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,te,Q,S.width,S.height)}else r.renderbufferStorage(r.RENDERBUFFER,Q,S.width,S.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let Q=Ne(S);k&&ge(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,S.width,S.height):ge(S)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,r.DEPTH24_STENCIL8,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,A)}else{let Q=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let J=0;J<Q.length;J++){let te=Q[J],_e=s.convert(te.format,te.colorSpace),le=s.convert(te.type),de=M(te.internalFormat,_e,le,te.colorSpace),Ae=Ne(S);k&&ge(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,de,S.width,S.height):ge(S)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,de,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,de,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Fe(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let Q=n.get(S.depthTexture).__webglTexture,J=Ne(S);if(S.depthTexture.format===wi)ge(S)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(S.depthTexture.format===cs)ge(S)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Re(A){let S=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Fe(S.__webglFramebuffer,A)}else if(k){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]=r.createRenderbuffer(),Ie(S.__webglDepthbuffer[Q],A,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=r.createRenderbuffer(),Ie(S.__webglDepthbuffer,A,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(A,S,k){let Q=n.get(A);S!==void 0&&me(Q.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Re(A)}function B(A){let S=A.texture,k=n.get(A),Q=n.get(S);A.addEventListener("dispose",C),A.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=S.version,a.memory.textures++);let J=A.isWebGLCubeRenderTarget===!0,te=A.isWebGLMultipleRenderTargets===!0,_e=m(A)||o;if(J){k.__webglFramebuffer=[];for(let le=0;le<6;le++)if(o&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[le]=[];for(let de=0;de<S.mipmaps.length;de++)k.__webglFramebuffer[le][de]=r.createFramebuffer()}else k.__webglFramebuffer[le]=r.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let le=0;le<S.mipmaps.length;le++)k.__webglFramebuffer[le]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(te)if(i.drawBuffers){let le=A.texture;for(let de=0,Ae=le.length;de<Ae;de++){let He=n.get(le[de]);He.__webglTexture===void 0&&(He.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&ge(A)===!1){let le=te?S:[S];k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<le.length;de++){let Ae=le[de];k.__webglColorRenderbuffer[de]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[de]);let He=s.convert(Ae.format,Ae.colorSpace),j=s.convert(Ae.type),nt=M(Ae.internalFormat,He,j,Ae.colorSpace,A.isXRRenderTarget===!0),Ye=Ne(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,nt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+de,r.RENDERBUFFER,k.__webglColorRenderbuffer[de])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Ie(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),V(r.TEXTURE_CUBE_MAP,S,_e);for(let le=0;le<6;le++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)me(k.__webglFramebuffer[le][de],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,de);else me(k.__webglFramebuffer[le],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);_(S,_e)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let le=A.texture;for(let de=0,Ae=le.length;de<Ae;de++){let He=le[de],j=n.get(He);t.bindTexture(r.TEXTURE_2D,j.__webglTexture),V(r.TEXTURE_2D,He,_e),me(k.__webglFramebuffer,A,He,r.COLOR_ATTACHMENT0+de,r.TEXTURE_2D,0),_(He,_e)&&y(r.TEXTURE_2D)}t.unbindTexture()}else{let le=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?le=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(le,Q.__webglTexture),V(le,S,_e),o&&S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)me(k.__webglFramebuffer[de],A,S,r.COLOR_ATTACHMENT0,le,de);else me(k.__webglFramebuffer,A,S,r.COLOR_ATTACHMENT0,le,0);_(S,_e)&&y(le),t.unbindTexture()}A.depthBuffer&&Re(A)}function Ht(A){let S=m(A)||o,k=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let Q=0,J=k.length;Q<J;Q++){let te=k[Q];if(_(te,S)){let _e=A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,le=n.get(te).__webglTexture;t.bindTexture(_e,le),y(_e),t.unbindTexture()}}}function be(A){if(o&&A.samples>0&&ge(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],k=A.width,Q=A.height,J=r.COLOR_BUFFER_BIT,te=[],_e=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=n.get(A),de=A.isWebGLMultipleRenderTargets===!0;if(de)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(r.FRAMEBUFFER,le.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,le.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){te.push(r.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&te.push(_e);let He=le.__ignoreDepthValues!==void 0?le.__ignoreDepthValues:!1;if(He===!1&&(A.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),de&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,le.__webglColorRenderbuffer[Ae]),He===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[_e]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[_e])),de){let j=n.get(S[Ae]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,j,0)}r.blitFramebuffer(0,0,k,Q,0,0,k,Q,J,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),de)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(r.FRAMEBUFFER,le.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,le.__webglColorRenderbuffer[Ae]);let He=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,le.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,He,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}}function Ne(A){return Math.min(i.maxSamples,A.samples)}function ge(A){let S=n.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ke(A,S){let k=A.colorSpace,Q=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===mo||k!==bt&&k!==$t&&(Je.getTransfer(k)===lt?o===!1?e.has("EXT_sRGB")===!0&&Q===cn?(A.format=mo,A.minFilter=qt,A.generateMipmaps=!1):S=Gr.sRGBToLinear(S):(Q!==cn||J!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}this.allocateTextureUnit=L,this.resetTextureUnits=Y,this.setTexture2D=W,this.setTexture2DArray=K,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=Ze,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ge}function T0(r,e,t){let n=t.isWebGL2;function i(s,a=$t){let o,c=Je.getTransfer(a);if(s===ti)return r.UNSIGNED_BYTE;if(s===Fh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Bh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===sd)return r.BYTE;if(s===rd)return r.SHORT;if(s===Ko)return r.UNSIGNED_SHORT;if(s===Oh)return r.INT;if(s===jn)return r.UNSIGNED_INT;if(s===Bn)return r.FLOAT;if(s===Hs)return n?r.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===ad)return r.ALPHA;if(s===cn)return r.RGBA;if(s===od)return r.LUMINANCE;if(s===cd)return r.LUMINANCE_ALPHA;if(s===wi)return r.DEPTH_COMPONENT;if(s===cs)return r.DEPTH_STENCIL;if(s===mo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===ld)return r.RED;if(s===zh)return r.RED_INTEGER;if(s===hd)return r.RG;if(s===kh)return r.RG_INTEGER;if(s===Hh)return r.RGBA_INTEGER;if(s===Ca||s===Pa||s===Ia||s===La)if(c===lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===La)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ia)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===La)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jc||s===Jc||s===Qc||s===el)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===jc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Jc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Qc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===el)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Vh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===tl||s===nl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(s===tl)return c===lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===nl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===il||s===sl||s===rl||s===al||s===ol||s===cl||s===ll||s===hl||s===ul||s===dl||s===fl||s===pl||s===ml||s===gl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(s===il)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===sl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===rl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===al)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ol)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===cl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ll)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ul)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===dl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===fl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===pl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ml)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===gl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Na||s===xl||s===_l)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(s===Na)return c===lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===xl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===_l)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ud||s===yl||s===vl||s===Ml)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(s===Na)return o.COMPRESSED_RED_RGTC1_EXT;if(s===yl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===vl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ml)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ei?n?r.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var Co=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},$e=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Po=class extends ni{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,g=t.getContextAttributes(),m=null,p=null,_=[],y=[],M=new pe,R=null,T=new yt;T.layers.enable(1),T.viewport=new st;let E=new yt;E.layers.enable(2),E.viewport=new st;let C=[T,E],v=new Co;v.layers.enable(1),v.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=_[V];return $===void 0&&($=new zs,_[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=_[V];return $===void 0&&($=new zs,_[V]=$),$.getGripSpace()},this.getHand=function(V){let $=_[V];return $===void 0&&($=new zs,_[V]=$),$.getHandSpace()};function D(V){let $=y.indexOf(V.inputSource);if($===-1)return;let he=_[$];he!==void 0&&(he.update(V.inputSource,V.frame,l||a),he.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",L);for(let V=0;V<_.length;V++){let $=y[V];$!==null&&(y[V]=null,_[V].disconnect($))}b=null,I=null,e.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Hn(f.framebufferWidth,f.framebufferHeight,{format:cn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,he=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=g.stencil?cs:wi,he=g.stencil?Ei:jn);let me={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Hn(d.textureWidth,d.textureHeight,{format:cn,type:ti,depthTexture:new Jr(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Ie=e.properties.get(p);Ie.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(V){for(let $=0;$<V.removed.length;$++){let he=V.removed[$],xe=y.indexOf(he);xe>=0&&(y[xe]=null,_[xe].disconnect(he))}for(let $=0;$<V.added.length;$++){let he=V.added[$],xe=y.indexOf(he);if(xe===-1){for(let Ie=0;Ie<_.length;Ie++)if(Ie>=y.length){y.push(he),xe=Ie;break}else if(y[Ie]===null){y[Ie]=he,xe=Ie;break}if(xe===-1)break}let me=_[xe];me&&me.connect(he)}}let F=new P,W=new P;function K(V,$,he){F.setFromMatrixPosition($.matrixWorld),W.setFromMatrixPosition(he.matrixWorld);let xe=F.distanceTo(W),me=$.projectionMatrix.elements,Ie=he.projectionMatrix.elements,Fe=me[14]/(me[10]-1),Re=me[14]/(me[10]+1),Ze=(me[9]+1)/me[5],B=(me[9]-1)/me[5],Ht=(me[8]-1)/me[0],be=(Ie[8]+1)/Ie[0],Ne=Fe*Ht,ge=Fe*be,ut=xe/(-Ht+be),ke=ut*-Ht;$.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ke),V.translateZ(ut),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let A=Fe+ut,S=Re+ut,k=Ne-ke,Q=ge+(xe-ke),J=Ze*Re/S*A,te=B*Re/S*A;V.projectionMatrix.makePerspective(k,Q,J,te,A,S),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function q(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;v.near=E.near=T.near=V.near,v.far=E.far=T.far=V.far,(b!==v.near||I!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,I=v.far);let $=V.parent,he=v.cameras;q(v,$);for(let xe=0;xe<he.length;xe++)q(he[xe],$);he.length===2?K(v,T,E):v.projectionMatrix.copy(T.projectionMatrix),X(V,v,$)};function X(V,$,he){he===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(he.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=hs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let Z=null;function ee(V,$){if(h=$.getViewerPose(l||a),x=$,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let xe=!1;he.length!==v.cameras.length&&(v.cameras.length=0,xe=!0);for(let me=0;me<he.length;me++){let Ie=he[me],Fe=null;if(f!==null)Fe=f.getViewport(Ie);else{let Ze=u.getViewSubImage(d,Ie);Fe=Ze.viewport,me===0&&(e.setRenderTargetTextures(p,Ze.colorTexture,d.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(p))}let Re=C[me];Re===void 0&&(Re=new yt,Re.layers.enable(me),Re.viewport=new st,C[me]=Re),Re.matrix.fromArray(Ie.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ie.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),me===0&&(v.matrix.copy(Re.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),xe===!0&&v.cameras.push(Re)}}for(let he=0;he<_.length;he++){let xe=y[he],me=_[he];xe!==null&&me!==void 0&&me.update(xe,$,l||a)}Z&&Z(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let ce=new jh;ce.setAnimationLoop(ee),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}};function R0(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=r._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function C0(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,y){let M=y.program;n.uniformBlockBinding(_,M)}function l(_,y){let M=i[_.id];M===void 0&&(x(_),M=h(_),i[_.id]=M,_.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(_,R);let T=e.render.frame;s[_.id]!==T&&(d(_),s[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let M=r.createBuffer(),R=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,R,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,M),M}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],M=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,E=M.length;T<E;T++){let C=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,b=C.length;v<b;v++){let I=C[v];if(f(I,T,v,R)===!0){let D=I.__offset,Y=Array.isArray(I.value)?I.value:[I.value],L=0;for(let F=0;F<Y.length;F++){let W=Y[F],K=g(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,D+L,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,y,M,R){let T=_.value,E=y+"_"+M;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let C=R[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function x(_){let y=_.uniforms,M=0,R=16;for(let E=0,C=y.length;E<C;E++){let v=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,I=v.length;b<I;b++){let D=v[b],Y=Array.isArray(D.value)?D.value:[D.value];for(let L=0,F=Y.length;L<F;L++){let W=Y[L],K=g(W),q=M%R;q!==0&&R-q<K.boundary&&(M+=R-q),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=K.storage}}}let T=M%R;return T>0&&(M+=R-T),_.__size=M,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let _ in i)r.deleteBuffer(i[_]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Ws=class{constructor(e={}){let{canvas:t=Fd(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,p=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this._useLegacyLights=!1,this.toneMapping=ei,this.toneMappingExposure=1;let y=this,M=!1,R=0,T=0,E=null,C=-1,v=null,b=new st,I=new st,D=null,Y=new Te(0),L=0,F=t.width,W=t.height,K=1,q=null,X=null,Z=new st(0,0,F,W),ee=new st(0,0,F,W),ce=!1,V=new Gs,$=!1,he=!1,xe=null,me=new Oe,Ie=new pe,Fe=new P,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ze(){return E===null?K:1}let B=n;function Ht(w,U){for(let H=0;H<w.length;H++){let G=w[H],z=t.getContext(G,U);if(z!==null)return z}return null}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",N,!1),t.addEventListener("webglcontextcreationerror",ae,!1),B===null){let U=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&U.shift(),B=Ht(U,w),B===null)throw Ht(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let be,Ne,ge,ut,ke,A,S,k,Q,J,te,_e,le,de,Ae,He,j,nt,Ye,Le,ve,fe,Be,et;function mt(){be=new $m(B),Ne=new Vm(B,be,e),be.init(Ne),fe=new T0(B,be,Ne),ge=new E0(B,be,Ne),ut=new jm(B),ke=new d0,A=new w0(B,be,ge,ke,Ne,fe,ut),S=new Wm(y),k=new Ym(y),Q=new rf(B,Ne),Be=new km(B,be,Q,Ne),J=new Km(B,Q,ut,Be),te=new tg(B,J,Q,ut),Ye=new eg(B,Ne,A),He=new Gm(ke),_e=new u0(y,S,k,be,Ne,Be,He),le=new R0(y,ke),de=new p0,Ae=new v0(be,Ne),nt=new zm(y,S,k,ge,te,d,c),j=new S0(y,te,Ne),et=new C0(B,ut,Ne,ge),Le=new Hm(B,be,ut,Ne),ve=new Zm(B,be,ut,Ne),ut.programs=_e.programs,y.capabilities=Ne,y.extensions=be,y.properties=ke,y.renderLists=de,y.shadowMap=j,y.state=ge,y.info=ut}mt();let Ge=new Po(y,B);this.xr=Ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(F,W,!1))},this.getSize=function(w){return w.set(F,W)},this.setSize=function(w,U,H=!0){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,W=U,t.width=Math.floor(w*K),t.height=Math.floor(U*K),H===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(F*K,W*K).floor()},this.setDrawingBufferSize=function(w,U,H){F=w,W=U,K=H,t.width=Math.floor(w*H),t.height=Math.floor(U*H),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(b)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,U,H,G){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,U,H,G),ge.viewport(b.copy(Z).multiplyScalar(K).floor())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,U,H,G){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,U,H,G),ge.scissor(I.copy(ee).multiplyScalar(K).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){ge.setScissorTest(ce=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(w=!0,U=!0,H=!0){let G=0;if(w){let z=!1;if(E!==null){let ue=E.texture.format;z=ue===Hh||ue===kh||ue===zh}if(z){let ue=E.texture.type,ye=ue===ti||ue===jn||ue===Ko||ue===Ei||ue===Fh||ue===Bh,we=nt.getClearColor(),Pe=nt.getClearAlpha(),Ve=we.r,De=we.g,Ue=we.b;ye?(f[0]=Ve,f[1]=De,f[2]=Ue,f[3]=Pe,B.clearBufferuiv(B.COLOR,0,f)):(x[0]=Ve,x[1]=De,x[2]=Ue,x[3]=Pe,B.clearBufferiv(B.COLOR,0,x))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT),H&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",N,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),de.dispose(),Ae.dispose(),ke.dispose(),S.dispose(),k.dispose(),te.dispose(),Be.dispose(),et.dispose(),_e.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Vt),Ge.removeEventListener("sessionend",ot),xe&&(xe.dispose(),xe=null),Gt.stop()};function ie(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=ut.autoReset,U=j.enabled,H=j.autoUpdate,G=j.needsUpdate,z=j.type;mt(),ut.autoReset=w,j.enabled=U,j.autoUpdate=H,j.needsUpdate=G,j.type=z}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){let U=w.target;U.removeEventListener("dispose",oe),Ce(U)}function Ce(w){Se(w),ke.remove(w)}function Se(w){let U=ke.get(w).programs;U!==void 0&&(U.forEach(function(H){_e.releaseProgram(H)}),w.isShaderMaterial&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,H,G,z,ue){U===null&&(U=Re);let ye=z.isMesh&&z.matrixWorld.determinant()<0,we=Mu(w,U,H,G,z);ge.setMaterial(G,ye);let Pe=H.index,Ve=1;if(G.wireframe===!0){if(Pe=J.getWireframeAttribute(H),Pe===void 0)return;Ve=2}let De=H.drawRange,Ue=H.attributes.position,xt=De.start*Ve,Jt=(De.start+De.count)*Ve;ue!==null&&(xt=Math.max(xt,ue.start*Ve),Jt=Math.min(Jt,(ue.start+ue.count)*Ve)),Pe!==null?(xt=Math.max(xt,0),Jt=Math.min(Jt,Pe.count)):Ue!=null&&(xt=Math.max(xt,0),Jt=Math.min(Jt,Ue.count));let At=Jt-xt;if(At<0||At===1/0)return;Be.setup(z,G,we,H,Pe);let Cn,dt=Le;if(Pe!==null&&(Cn=Q.get(Pe),dt=ve,dt.setIndex(Cn)),z.isMesh)G.wireframe===!0?(ge.setLineWidth(G.wireframeLinewidth*Ze()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(z.isLine){let We=G.linewidth;We===void 0&&(We=1),ge.setLineWidth(We*Ze()),z.isLineSegments?dt.setMode(B.LINES):z.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else z.isPoints?dt.setMode(B.POINTS):z.isSprite&&dt.setMode(B.TRIANGLES);if(z.isBatchedMesh)dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)dt.renderInstances(xt,At,z.count);else if(H.isInstancedBufferGeometry){let We=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wa=Math.min(H.instanceCount,We);dt.renderInstances(xt,At,wa)}else dt.render(xt,At)};function rt(w,U,H){w.transparent===!0&&w.side===vt&&w.forceSinglePass===!1?(w.side=Pt,w.needsUpdate=!0,sr(w,U,H),w.side=En,w.needsUpdate=!0,sr(w,U,H),w.side=vt):sr(w,U,H)}this.compile=function(w,U,H=null){H===null&&(H=w),m=Ae.get(H),m.init(),_.push(m),H.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==H&&w.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights(y._useLegacyLights);let G=new Set;return w.traverse(function(z){let ue=z.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){let we=ue[ye];rt(we,H,z),G.add(we)}else rt(ue,H,z),G.add(ue)}),_.pop(),m=null,G},this.compileAsync=function(w,U,H=null){let G=this.compile(w,U,H);return new Promise(z=>{function ue(){if(G.forEach(function(ye){ke.get(ye).currentProgram.isReady()&&G.delete(ye)}),G.size===0){z(w);return}setTimeout(ue,10)}be.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let at=null;function Tt(w){at&&at(w)}function Vt(){Gt.stop()}function ot(){Gt.start()}let Gt=new jh;Gt.setAnimationLoop(Tt),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(w){at=w,Ge.setAnimationLoop(w),w===null?Gt.stop():Gt.start()},Ge.addEventListener("sessionstart",Vt),Ge.addEventListener("sessionend",ot),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(U),U=Ge.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,E),m=Ae.get(w,_.length),m.init(),_.push(m),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V.setFromProjectionMatrix(me),he=this.localClippingEnabled,$=He.init(this.clippingPlanes,he),g=de.get(w,p.length),g.init(),p.push(g),Mn(w,U,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(q,X),this.info.render.frame++,$===!0&&He.beginShadows();let H=m.state.shadowsArray;if(j.render(H,w,U),$===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(g,w),m.setupLights(y._useLegacyLights),U.isArrayCamera){let G=U.cameras;for(let z=0,ue=G.length;z<ue;z++){let ye=G[z];zc(g,w,ye,ye.viewport)}}else zc(g,w,U);E!==null&&(A.updateMultisampleRenderTarget(E),A.updateRenderTargetMipmap(E)),w.isScene===!0&&w.onAfterRender(y,w,U),Be.resetDefaultState(),C=-1,v=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function Mn(w,U,H,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||V.intersectsSprite(w)){G&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(me);let ye=te.update(w),we=w.material;we.visible&&g.push(w,ye,we,H,Fe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||V.intersectsObject(w))){let ye=te.update(w),we=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Fe.copy(ye.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(me)),Array.isArray(we)){let Pe=ye.groups;for(let Ve=0,De=Pe.length;Ve<De;Ve++){let Ue=Pe[Ve],xt=we[Ue.materialIndex];xt&&xt.visible&&g.push(w,ye,xt,H,Fe.z,Ue)}}else we.visible&&g.push(w,ye,we,H,Fe.z,null)}}let ue=w.children;for(let ye=0,we=ue.length;ye<we;ye++)Mn(ue[ye],U,H,G)}function zc(w,U,H,G){let z=w.opaque,ue=w.transmissive,ye=w.transparent;m.setupLightsView(H),$===!0&&He.setGlobalState(y.clippingPlanes,H),ue.length>0&&vu(z,ue,U,H),G&&ge.viewport(b.copy(G)),z.length>0&&ir(z,U,H),ue.length>0&&ir(ue,U,H),ye.length>0&&ir(ye,U,H),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function vu(w,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let ue=Ne.isWebGL2;xe===null&&(xe=new Hn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Hs:ti,minFilter:wn,samples:ue?4:0})),y.getDrawingBufferSize(Ie),ue?xe.setSize(Ie.x,Ie.y):xe.setSize(Vr(Ie.x),Vr(Ie.y));let ye=y.getRenderTarget();y.setRenderTarget(xe),y.getClearColor(Y),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let we=y.toneMapping;y.toneMapping=ei,ir(w,H,G),A.updateMultisampleRenderTarget(xe),A.updateRenderTargetMipmap(xe);let Pe=!1;for(let Ve=0,De=U.length;Ve<De;Ve++){let Ue=U[Ve],xt=Ue.object,Jt=Ue.geometry,At=Ue.material,Cn=Ue.group;if(At.side===vt&&xt.layers.test(G.layers)){let dt=At.side;At.side=Pt,At.needsUpdate=!0,kc(xt,H,G,Jt,At,Cn),At.side=dt,At.needsUpdate=!0,Pe=!0}}Pe===!0&&(A.updateMultisampleRenderTarget(xe),A.updateRenderTargetMipmap(xe)),y.setRenderTarget(ye),y.setClearColor(Y,L),y.toneMapping=we}function ir(w,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ue=w.length;z<ue;z++){let ye=w[z],we=ye.object,Pe=ye.geometry,Ve=G===null?ye.material:G,De=ye.group;we.layers.test(H.layers)&&kc(we,U,H,Pe,Ve,De)}}function kc(w,U,H,G,z,ue){w.onBeforeRender(y,U,H,G,z,ue),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,U,H,G,w,ue),z.transparent===!0&&z.side===vt&&z.forceSinglePass===!1?(z.side=Pt,z.needsUpdate=!0,y.renderBufferDirect(H,U,G,z,w,ue),z.side=En,z.needsUpdate=!0,y.renderBufferDirect(H,U,G,z,w,ue),z.side=vt):y.renderBufferDirect(H,U,G,z,w,ue),w.onAfterRender(y,U,H,G,z,ue)}function sr(w,U,H){U.isScene!==!0&&(U=Re);let G=ke.get(w),z=m.state.lights,ue=m.state.shadowsArray,ye=z.state.version,we=_e.getParameters(w,z.state,ue,U,H),Pe=_e.getProgramCacheKey(we),Ve=G.programs;G.environment=w.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(w.isMeshStandardMaterial?k:S).get(w.envMap||G.environment),Ve===void 0&&(w.addEventListener("dispose",oe),Ve=new Map,G.programs=Ve);let De=Ve.get(Pe);if(De!==void 0){if(G.currentProgram===De&&G.lightsStateVersion===ye)return Vc(w,we),De}else we.uniforms=_e.getUniforms(w),w.onBuild(H,we,y),w.onBeforeCompile(we,y),De=_e.acquireProgram(we,Pe),Ve.set(Pe,De),G.uniforms=we.uniforms;let Ue=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=He.uniform),Vc(w,we),G.needsLights=Su(w),G.lightsStateVersion=ye,G.needsLights&&(Ue.ambientLightColor.value=z.state.ambient,Ue.lightProbe.value=z.state.probe,Ue.directionalLights.value=z.state.directional,Ue.directionalLightShadows.value=z.state.directionalShadow,Ue.spotLights.value=z.state.spot,Ue.spotLightShadows.value=z.state.spotShadow,Ue.rectAreaLights.value=z.state.rectArea,Ue.ltc_1.value=z.state.rectAreaLTC1,Ue.ltc_2.value=z.state.rectAreaLTC2,Ue.pointLights.value=z.state.point,Ue.pointLightShadows.value=z.state.pointShadow,Ue.hemisphereLights.value=z.state.hemi,Ue.directionalShadowMap.value=z.state.directionalShadowMap,Ue.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ue.spotShadowMap.value=z.state.spotShadowMap,Ue.spotLightMatrix.value=z.state.spotLightMatrix,Ue.spotLightMap.value=z.state.spotLightMap,Ue.pointShadowMap.value=z.state.pointShadowMap,Ue.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=De,G.uniformsList=null,De}function Hc(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=rs.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Vc(w,U){let H=ke.get(w);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Mu(w,U,H,G,z){U.isScene!==!0&&(U=Re),A.resetTextureUnits();let ue=U.fog,ye=G.isMeshStandardMaterial?U.environment:null,we=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:bt,Pe=(G.isMeshStandardMaterial?k:S).get(G.envMap||ye),Ve=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,De=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!H.morphAttributes.position,xt=!!H.morphAttributes.normal,Jt=!!H.morphAttributes.color,At=ei;G.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(At=y.toneMapping);let Cn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,dt=Cn!==void 0?Cn.length:0,We=ke.get(G),wa=m.state.lights;if($===!0&&(he===!0||w!==v)){let an=w===v&&G.id===C;He.setState(G,w,an)}let gt=!1;G.version===We.__version?(We.needsLights&&We.lightsStateVersion!==wa.state.version||We.outputColorSpace!==we||z.isBatchedMesh&&We.batching===!1||!z.isBatchedMesh&&We.batching===!0||z.isInstancedMesh&&We.instancing===!1||!z.isInstancedMesh&&We.instancing===!0||z.isSkinnedMesh&&We.skinning===!1||!z.isSkinnedMesh&&We.skinning===!0||z.isInstancedMesh&&We.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&We.instancingColor===!1&&z.instanceColor!==null||We.envMap!==Pe||G.fog===!0&&We.fog!==ue||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==He.numPlanes||We.numIntersection!==He.numIntersection)||We.vertexAlphas!==Ve||We.vertexTangents!==De||We.morphTargets!==Ue||We.morphNormals!==xt||We.morphColors!==Jt||We.toneMapping!==At||Ne.isWebGL2===!0&&We.morphTargetsCount!==dt)&&(gt=!0):(gt=!0,We.__version=G.version);let pi=We.currentProgram;gt===!0&&(pi=sr(G,U,z));let Gc=!1,Es=!1,Ta=!1,Dt=pi.getUniforms(),mi=We.uniforms;if(ge.useProgram(pi.program)&&(Gc=!0,Es=!0,Ta=!0),G.id!==C&&(C=G.id,Es=!0),Gc||v!==w){Dt.setValue(B,"projectionMatrix",w.projectionMatrix),Dt.setValue(B,"viewMatrix",w.matrixWorldInverse);let an=Dt.map.cameraPosition;an!==void 0&&an.setValue(B,Fe.setFromMatrixPosition(w.matrixWorld)),Ne.logarithmicDepthBuffer&&Dt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Dt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Es=!0,Ta=!0)}if(z.isSkinnedMesh){Dt.setOptional(B,z,"bindMatrix"),Dt.setOptional(B,z,"bindMatrixInverse");let an=z.skeleton;an&&(Ne.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),Dt.setValue(B,"boneTexture",an.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}z.isBatchedMesh&&(Dt.setOptional(B,z,"batchingTexture"),Dt.setValue(B,"batchingTexture",z._matricesTexture,A));let Aa=H.morphAttributes;if((Aa.position!==void 0||Aa.normal!==void 0||Aa.color!==void 0&&Ne.isWebGL2===!0)&&Ye.update(z,H,pi),(Es||We.receiveShadow!==z.receiveShadow)&&(We.receiveShadow=z.receiveShadow,Dt.setValue(B,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(mi.envMap.value=Pe,mi.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),Es&&(Dt.setValue(B,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&bu(mi,Ta),ue&&G.fog===!0&&le.refreshFogUniforms(mi,ue),le.refreshMaterialUniforms(mi,G,K,W,xe),rs.upload(B,Hc(We),mi,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(rs.upload(B,Hc(We),mi,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Dt.setValue(B,"center",z.center),Dt.setValue(B,"modelViewMatrix",z.modelViewMatrix),Dt.setValue(B,"normalMatrix",z.normalMatrix),Dt.setValue(B,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let an=G.uniformsGroups;for(let Ra=0,Eu=an.length;Ra<Eu;Ra++)if(Ne.isWebGL2){let Wc=an[Ra];et.update(Wc,pi),et.bind(Wc,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi}function bu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Su(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(w,U,H){ke.get(w.texture).__webglTexture=U,ke.get(w.depthTexture).__webglTexture=H;let G=ke.get(w);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,U){let H=ke.get(w);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,H=0){E=w,R=U,T=H;let G=!0,z=null,ue=!1,ye=!1;if(w){let Pe=ke.get(w);Pe.__useDefaultFramebuffer!==void 0?(ge.bindFramebuffer(B.FRAMEBUFFER,null),G=!1):Pe.__webglFramebuffer===void 0?A.setupRenderTarget(w):Pe.__hasExternalTextures&&A.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);let Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ye=!0);let De=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[U])?z=De[U][H]:z=De[U],ue=!0):Ne.isWebGL2&&w.samples>0&&A.useMultisampledRTT(w)===!1?z=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?z=De[H]:z=De,b.copy(w.viewport),I.copy(w.scissor),D=w.scissorTest}else b.copy(Z).multiplyScalar(K).floor(),I.copy(ee).multiplyScalar(K).floor(),D=ce;if(ge.bindFramebuffer(B.FRAMEBUFFER,z)&&Ne.drawBuffers&&G&&ge.drawBuffers(w,z),ge.viewport(b),ge.scissor(I),ge.setScissorTest(D),ue){let Pe=ke.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,H)}else if(ye){let Pe=ke.get(w.texture),Ve=U||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,H||0,Ve)}C=-1},this.readRenderTargetPixels=function(w,U,H,G,z,ue,ye){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){ge.bindFramebuffer(B.FRAMEBUFFER,we);try{let Pe=w.texture,Ve=Pe.format,De=Pe.type;if(Ve!==cn&&fe.convert(Ve)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ue=De===Hs&&(be.has("EXT_color_buffer_half_float")||Ne.isWebGL2&&be.has("EXT_color_buffer_float"));if(De!==ti&&fe.convert(De)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(De===Bn&&(Ne.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!Ue){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&H>=0&&H<=w.height-z&&B.readPixels(U,H,G,z,fe.convert(Ve),fe.convert(De),ue)}finally{let Pe=E!==null?ke.get(E).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Pe)}}},this.copyFramebufferToTexture=function(w,U,H=0){let G=Math.pow(2,-H),z=Math.floor(U.image.width*G),ue=Math.floor(U.image.height*G);A.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,H,0,0,w.x,w.y,z,ue),ge.unbindTexture()},this.copyTextureToTexture=function(w,U,H,G=0){let z=U.image.width,ue=U.image.height,ye=fe.convert(H.format),we=fe.convert(H.type);A.setTexture2D(H,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment),U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,G,w.x,w.y,z,ue,ye,we,U.image.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,G,w.x,w.y,U.mipmaps[0].width,U.mipmaps[0].height,ye,U.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,G,w.x,w.y,ye,we,U.image),G===0&&H.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(w,U,H,G,z=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ue=w.max.x-w.min.x+1,ye=w.max.y-w.min.y+1,we=w.max.z-w.min.z+1,Pe=fe.convert(G.format),Ve=fe.convert(G.type),De;if(G.isData3DTexture)A.setTexture3D(G,0),De=B.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)A.setTexture2DArray(G,0),De=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Ue=B.getParameter(B.UNPACK_ROW_LENGTH),xt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Jt=B.getParameter(B.UNPACK_SKIP_PIXELS),At=B.getParameter(B.UNPACK_SKIP_ROWS),Cn=B.getParameter(B.UNPACK_SKIP_IMAGES),dt=H.isCompressedTexture?H.mipmaps[z]:H.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,dt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,w.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,w.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,w.min.z),H.isDataTexture||H.isData3DTexture?B.texSubImage3D(De,z,U.x,U.y,U.z,ue,ye,we,Pe,Ve,dt.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(De,z,U.x,U.y,U.z,ue,ye,we,Pe,dt.data)):B.texSubImage3D(De,z,U.x,U.y,U.z,ue,ye,we,Pe,Ve,dt),B.pixelStorei(B.UNPACK_ROW_LENGTH,Ue),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,At),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Cn),z===0&&G.generateMipmaps&&B.generateMipmap(De),ge.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){R=0,T=0,E=null,ge.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Zo?"display-p3":"srgb",t.unpackColorSpace=Je.workingColorSpace===fa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qe?Ti:Wh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ti?Qe:bt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Io=class extends Ws{};Io.prototype.isWebGL1Renderer=!0;var Qr=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xs=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=po,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new P,Ci=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Tn=class extends jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zi,Cs=new P,ji=new P,Ji=new P,Qi=new pe,Ps=new pe,iu=new Oe,Ar=new P,Is=new P,Rr=new P,uh=new pe,io=new pe,dh=new pe,Vn=class extends ft{constructor(e=new Tn){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ms(t,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new Ci(n,3,0,!1)),Zi.setAttribute("uv",new Ci(n,2,3,!1))}this.geometry=Zi,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-Ji.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Cr(Ar.set(-.5,-.5,0),Ji,a,ji,i,s),Cr(Is.set(.5,-.5,0),Ji,a,ji,i,s),Cr(Rr.set(.5,.5,0),Ji,a,ji,i,s),uh.set(0,0),io.set(1,0),dh.set(1,1);let o=e.ray.intersectTriangle(Ar,Is,Rr,!1,Cs);if(o===null&&(Cr(Is.set(-.5,.5,0),Ji,a,ji,i,s),io.set(0,1),o=e.ray.intersectTriangle(Ar,Rr,Is,!1,Cs),o===null))return;let c=e.ray.origin.distanceTo(Cs);c<e.near||c>e.far||t.push({distance:c,point:Cs.clone(),uv:Si.getInterpolation(Cs,Ar,Is,Rr,uh,io,dh,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cr(r,e,t,n,i,s){Qi.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ps.x=s*Qi.x-i*Qi.y,Ps.y=i*Qi.x+s*Qi.y):Ps.copy(Qi),r.copy(e),r.x+=Ps.x,r.y+=Ps.y,r.applyMatrix4(iu)}var fh=new P,ph=new st,mh=new st,P0=new P,gh=new Oe,Pr=new P,so=new sn,xh=new Oe,ro=new us,ea=class extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zc,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pr),this.boundingBox.expandByPoint(Pr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Pr),this.boundingSphere.expandByPoint(Pr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),e.ray.intersectsSphere(so)!==!1&&(xh.copy(i).invert(),ro.copy(e.ray).applyMatrix4(xh),!(this.boundingBox!==null&&ro.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ro)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===id?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ph.fromBufferAttribute(i.attributes.skinIndex,e),mh.fromBufferAttribute(i.attributes.skinWeight,e),fh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=mh.getComponent(s);if(a!==0){let o=ph.getComponent(s);gh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(P0.copy(fh).applyMatrix4(gh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},qs=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lo=class extends It{constructor(e=null,t=1,n=1,i,s,a,o,c,l=Mt,h=Mt,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_h=new Oe,I0=new Oe,ta=class r{constructor(e=[],t=[]){this.uuid=xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:I0;_h.multiplyMatrices(o,t[s]),_h.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Lo(t,e,e,cn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new qs),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Pi=class extends tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new Oe,yh=new Oe,Ir=[],vh=new Zt,L0=new Oe,Ls=new Me,Ns=new sn,gs=class extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),vh.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Ns.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,es),yh.multiplyMatrices(n,es),Ls.matrixWorld=yh,Ls.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){let c=Ir[a];c.instanceId=s,c.object=this,t.push(c)}Ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ys=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mh=new P,bh=new P,Sh=new Oe,ao=new us,Lr=new sn,xs=class extends ft{constructor(e=new ht,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Mh.fromBufferAttribute(t,i-1),bh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Mh.distanceTo(bh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=s,e.ray.intersectsSphere(Lr)===!1)return;Sh.copy(i).invert(),ao.copy(e.ray).applyMatrix4(Sh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new P,h=new P,u=new P,d=new P,f=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){let p=Math.max(0,a.start),_=Math.min(x.count,a.start+a.count);for(let y=p,M=_-1;y<M;y+=f){let R=x.getX(y),T=x.getX(y+1);if(l.fromBufferAttribute(m,R),h.fromBufferAttribute(m,T),ao.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(d);C<e.near||C>e.far||t.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let y=p,M=_-1;y<M;y+=f){if(l.fromBufferAttribute(m,y),h.fromBufferAttribute(m,y+1),ao.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(d);T<e.near||T>e.far||t.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},Eh=new P,wh=new P,na=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Eh.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Eh.distanceTo(wh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},si=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new Oe,No=new us,Nr=new sn,Dr=new P,ri=class extends ft{constructor(e=new ht,t=new si){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=s,e.ray.intersectsSphere(Nr)===!1)return;Th.copy(i).invert(),No.copy(e.ray).applyMatrix4(Th);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let x=d,g=f;x<g;x++){let m=l.getX(x);Dr.fromBufferAttribute(u,m),Ah(Dr,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,g=f;x<g;x++)Dr.fromBufferAttribute(u,x),Ah(Dr,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ah(r,e,t,n,i,s,a){let o=No.distanceSqToPoint(r);if(o<t){let c=new P;No.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var ln=class extends It{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sa=class r extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new P,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class r extends ht{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function _(){let M=new P,R=new P,T=0,E=(t-e)/n;for(let C=0;C<=s;C++){let v=[],b=C/s,I=b*(t-e)+e;for(let D=0;D<=i;D++){let Y=D/i,L=Y*c+o,F=Math.sin(L),W=Math.cos(L);R.x=I*F,R.y=-b*n+m,R.z=I*W,u.push(R.x,R.y,R.z),M.set(F,E,W).normalize(),d.push(M.x,M.y,M.z),f.push(Y,1-b),v.push(x++)}g.push(v)}for(let C=0;C<i;C++)for(let v=0;v<s;v++){let b=g[v][C],I=g[v+1][C],D=g[v+1][C+1],Y=g[v][C+1];h.push(b,I,Y),h.push(I,D,Y),T+=6}l.addGroup(p,T,0),p+=T}function y(M){let R=x,T=new pe,E=new P,C=0,v=M===!0?e:t,b=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),x++;let I=x;for(let D=0;D<=i;D++){let L=D/i*c+o,F=Math.cos(L),W=Math.sin(L);E.x=v*W,E.y=m*b,E.z=v*F,u.push(E.x,E.y,E.z),d.push(0,b,0),T.x=F*.5+.5,T.y=W*.5*b+.5,f.push(T.x,T.y),x++}for(let D=0;D<i;D++){let Y=R+D,L=I+D;M===!0?h.push(L,L+1,Y):h.push(L+1,L,Y),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $s=class r extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(s.slice(),3)),this.setAttribute("uv",new je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new P,M=new P,R=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],M),f(t[T+2],R),c(y,M,R,_)}function c(_,y,M,R){let T=R+1,E=[];for(let C=0;C<=T;C++){E[C]=[];let v=_.clone().lerp(M,C/T),b=y.clone().lerp(M,C/T),I=T-C;for(let D=0;D<=I;D++)D===0&&C===T?E[C][D]=v:E[C][D]=v.clone().lerp(b,D/I)}for(let C=0;C<T;C++)for(let v=0;v<2*(T-C)-1;v++){let b=Math.floor(v/2);v%2===0?(d(E[C][b+1]),d(E[C+1][b]),d(E[C][b])):(d(E[C][b+1]),d(E[C+1][b+1]),d(E[C+1][b]))}}function l(_){let y=new P;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(_),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){let _=new P;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let M=m(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(M,1-R)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],R=a[_+4],T=Math.max(y,M,R),E=Math.min(y,M,R);T>.9&&E<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,y){let M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function x(){let _=new P,y=new P,M=new P,R=new P,T=new pe,E=new pe,C=new pe;for(let v=0,b=0;v<s.length;v+=9,b+=6){_.set(s[v+0],s[v+1],s[v+2]),y.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),T.set(a[b+0],a[b+1]),E.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),R.copy(_).add(y).add(M).divideScalar(3);let I=m(R);g(T,b+0,_,I),g(E,b+2,y,I),g(C,b+4,M,I)}}function g(_,y,M,R){R<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Ks=class r extends $s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ra=class r extends $s{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},_s=class r extends ht{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new P,x=new pe;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let p=s+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let p=0;p<n;p++){let _=p+m,y=_,M=_+n+1,R=_+n+2,T=_+1;o.push(y,M,T),o.push(M,R,T)}}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bt=class r extends ht{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,M=0;p===0&&a===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(i+T*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(i+T*s)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+M,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],M=h[p][_],R=h[p+1][_],T=h[p+1][_+1];(p!==0||a>0)&&f.push(y,M,T),(p!==n-1||c<Math.PI)&&f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new je(x,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},aa=class r extends $s{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zs=class r extends ht{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let x=0;x<=i;x++){let g=x/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=i;x++){let g=(i+1)*f+x-1,m=(i+1)*(f-1)+x-1,p=(i+1)*(f-1)+x,_=(i+1)*f+x;a.push(g,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qe=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kt=class extends qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ur(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function N0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function D0(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rh(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function su(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var ai=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Do=class extends ai{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:s=e,o=2*t-n;break;case El:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,c=2*n-t;break;case El:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*g+.5*x,M=f*m-f*g;for(let R=0;R!==o;++R)s[R]=p*a[h+R]+_*a[l+R]+y*a[c+R]+M*a[u+R];return s}},Uo=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Oo=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ai:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Ai;case this.InterpolantFactoryMethodSmooth:return Da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&N0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Da,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ai;var oi=class extends hn{};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=ls;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends hn{};oa.prototype.ValueTypeName="color";var Gn=class extends hn{};Gn.prototype.ValueTypeName="number";var Fo=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)nn.slerpFlat(s,0,a,l-o,a,l,c);return s}},An=class extends hn{InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};An.prototype.ValueTypeName="quaternion";An.prototype.DefaultInterpolation=Ai;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends hn{};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=ls;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends hn{};Wn.prototype.ValueTypeName="vector";var ca=class{constructor(e,t=-1,n,i=dd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(O0(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(hn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=D0(c);c=Rh(c,1,h),l=Rh(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Gn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,x,g){if(f.length!==0){let m=[],p=[];su(f,m,p,x),m.length!==0&&g.push(new u(d,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},x;for(x=0;x<d.length;x++)if(d[x].morphTargets)for(let g=0;g<d[x].morphTargets.length;g++)f[d[x].morphTargets[g]]=-1;for(let g in f){let m=[],p=[];for(let _=0;_!==d[x].morphTargets.length;++_){let y=d[x];m.push(y.time),p.push(y.morphTarget===g?1:0)}i.push(new Gn(".morphTargetInfluence["+g+"]",m,p))}c=f.length*a}else{let f=".bones["+t[u].name+"]";n(Wn,f+".position",d,"pos",i),n(An,f+".quaternion",d,"rot",i),n(Wn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function U0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gn;case"vector":case"vector2":case"vector3":case"vector4":return Wn;case"color":return oa;case"quaternion":return An;case"bool":case"boolean":return oi;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function O0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=U0(r.type);if(r.times===void 0){let t=[],n=[];su(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Jn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Bo=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},F0=new Bo,Xn=class{constructor(e){this.manager=e!==void 0?e:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Un={},zo=class extends Error{constructor(e,t){super(e),this.response=t}},js=class extends Xn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Un[e]!==void 0){Un[e].push({onLoad:t,onProgress:n,onError:i});return}Un[e]=[],Un[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Un[e],u=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=d?parseInt(d):0,x=f!==0,g=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:M})=>{if(y)p.close();else{g+=M.byteLength;let R=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let T=0,E=h.length;T<E;T++){let C=h[T];C.onProgress&&C.onProgress(R)}p.enqueue(M),_()}})}}});return new Response(m)}else throw new zo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Jn.add(e,l);let h=Un[e];delete Un[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Un[e];if(h===void 0)throw this.manager.itemError(e),l;delete Un[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ko=class extends Xn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Vs("img");function c(){h(),Jn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ii=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let s=new It,a=new ko(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ys=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var oo=new Oe,Ch=new P,Ph=new P,Js=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ho=class extends Js{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Li=class extends ys{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ho}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ih=new Oe,Ds=new P,co=new P,Vo=class extends Js{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ds),co.copy(n.position),co.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(co),n.updateMatrixWorld(),i.makeTranslation(-Ds.x,-Ds.y,-Ds.z),Ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih)}},rn=class extends ys{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Go=class extends Js{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yn=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Go}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vs=class extends ys{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var li=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var la=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Jn.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Jn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(e,c),s.manager.itemStart(e)}};var ha=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Lh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Lh(){return(typeof performance>"u"?Date:performance).now()}var Qo="\\[\\]\\.:\\/",B0=new RegExp("["+Qo+"]","g"),ec="[^"+Qo+"]",z0="[^"+Qo.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",ec),H0=/(WCOD+)?/.source.replace("WCOD",z0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),W0=new RegExp("^"+k0+H0+V0+G0+"$"),X0=["material","materials","bones","map"],Wo=class{constructor(e,t,n){let i=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){let t=W0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);X0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Wo;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);function nc(r,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Qs||e===da){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Qs)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ma=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lc(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new yc(t)}),this.register(function(t){return new vc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new dc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new hc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new Mc(t)}),this.register(function(t){return new bc(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=li.extractUrlBase(e);a=li.resolveURL(l,this.path)}else a=li.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new js(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===lu){try{a[Ke.KHR_BINARY_GLTF]=new Sc(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Pc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new oc;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ec(s,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new wc;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new Tc;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function q0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ac=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],bt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rn(h),l.distance=u;break;case"spot":l=new Li(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},oc=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],bt),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Qe))}return Promise.all(i)}},cc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},lc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(o,o)}return Promise.all(s)}},hc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},uc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],bt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Qe)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},dc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},fc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],bt),Promise.all(s)}},pc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},mc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],bt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Qe)),Promise.all(s)}},gc=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},xc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},_c=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},yc=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},vc=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mc=class{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},bc=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==un.TRIANGLES&&l.mode!==un.TRIANGLE_STRIP&&l.mode!==un.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let x of u){let g=new Oe,m=new P,p=new nn,_=new P(1,1,1),y=new gs(x.geometry,x.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&_.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,g.compose(m,p,_));for(let M in c)if(M==="_COLOR_0"){let R=c[M];y.instanceColor=new Pi(R.array,R.itemSize,R.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&x.geometry.setAttribute(M,c[M]);ft.prototype.copy.call(y,x),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},lu="glTF",er=12,ru={JSON:1313821514,BIN:5130562},Sc=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-er,s=new DataView(e,er),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===ru.JSON){let l=new Uint8Array(e,er+a,o);this.content=n.decode(l)}else if(c===ru.BIN){let l=er+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ec=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Rc[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Rc[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=bs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let x in f.attributes){let g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}u(f)},o,l,bt,d)})})}},wc=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Tc=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},ga=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,x=e*l,g=x-l,m=-2*f+3*d,p=f-d,_=1-m,y=p-d+u;for(let M=0;M!==o;M++){let R=a[g+M+o],T=a[g+M+c]*h,E=a[x+M+o],C=a[x+M]*h;s[M]=_*R+y*T+m*E+p*C}return s}},Y0=new nn,Ac=class extends ga{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Y0.fromArray(s).normalize().toArray(s),s}},un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},au={9728:Mt,9729:qt,9984:Fr,9985:$o,9986:Us,9987:wn},ou={33071:Yt,33648:ks,10497:tn},ic={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$0={CUBICSPLINE:void 0,LINEAR:Ai,STEP:ls},sc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),r.DefaultMaterial}function Ni(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Z0(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function j0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J0(r){let e,t=r.extensions&&r.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rc(t.attributes):e=r.indices+":"+rc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+rc(r.targets[n]);return e}function rc(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Cc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var ex=new Oe,Pc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new q0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Ii(this.options.manager):this.textureLoader=new la(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new js(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ni(s,o,i),ui(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(li.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ic[i.type],o=bs[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new tt(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=ic[i.type],l=bs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(_);y||(g=new l(o,p*f,i.count*f/h),y=new ms(g,f/h),t.cache.add(_,y)),m=new Ci(y,c,d%f/h,x)}else o===null?g=new l(i.count*c):g=new l(o,d,i.count*c),m=new tt(g,c,x);if(i.sparse!==void 0){let p=ic.SCALAR,_=bs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,R=new _(a[1],y,i.sparse.count*p),T=new l(a[2],M,i.sparse.count*c);o!==null&&(m=new tt(m.array.slice(),m.itemSize,m.normalized));for(let E=0,C=R.length;E<C;E++){let v=R[E];if(m.setX(v,T[E*c]),c>=2&&m.setY(v,T[E*c+1]),c>=3&&m.setZ(v,T[E*c+2]),c>=4&&m.setW(v,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=au[d.magFilter]||qt,h.minFilter=au[d.minFilter]||wn,h.wrapS=ou[d.wrapS]||tn,h.wrapT=ou[d.wrapT]||tn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new It(g);m.needsUpdate=!0,d(m)}),t.load(li.resolveURL(u,s.path),x,void 0,f)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),u.userData.mimeType=a.mimeType||Q0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new si,jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ys,jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Ke.KHR_MATERIALS_UNLIT]){let u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],bt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Qe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=vt);let h=s.alphaMode||sc.OPAQUE;if(h===sc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===sc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==pt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new pe(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==pt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==pt){let u=s.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],bt)}return s.emissiveTexture!==void 0&&a!==pt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Qe)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),ui(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ni(i,u,s),u})}createUniqueName(e){let t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return cu(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=J0(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=cu(new ht,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?K0(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,x=h.length;f<x;f++){let g=h[f],m=a[f],p,_=l[f];if(m.mode===un.TRIANGLES||m.mode===un.TRIANGLE_STRIP||m.mode===un.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new ea(g,_):new Me(g,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===un.TRIANGLE_STRIP?p.geometry=nc(p.geometry,da):m.mode===un.TRIANGLE_FAN&&(p.geometry=nc(p.geometry,Qs));else if(m.mode===un.LINES)p=new na(g,_);else if(m.mode===un.LINE_STRIP)p=new xs(g,_);else if(m.mode===un.LINE_LOOP)p=new ia(g,_);else if(m.mode===un.POINTS)p=new ri(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&j0(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ui(p,s),m.extensions&&Ni(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,x=u.length;f<x;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Ni(i,u[0],s),u[0];let d=new $e;s.extensions&&Ni(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,x=u.length;f<x;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(Yh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Oe;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ta(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],x=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,_=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(x),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let _=0,y=d.length;_<y;_++){let M=d[_],R=f[_],T=x[_],E=g[_],C=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let v=n._createAnimationTracks(M,R,T,E,C);if(v)for(let b=0;b<v.length;b++)p.push(v[b])}return new ca(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ex)});for(let f=0,x=u.length;f<x;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new qs:l.length>1?h=new $e:l.length===1?h=l[0]:h=new ft,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),ui(h,s),s.extensions&&Ni(n,h,s),s.matrix!==void 0){let u=new Oe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new $e;n.name&&(s.name=i.createUniqueName(n.name)),ui(s,n),n.extensions&&Ni(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof jt||d instanceof It)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];hi[s.path]===hi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(hi[s.path]){case hi.weights:l=Gn;break;case hi.rotation:l=An;break;case hi.position:case hi.scale:l=Wn;break;default:switch(n.itemSize){case 1:l=Gn;break;case 2:case 3:default:l=Wn;break}break}let h=i.interpolation!==void 0?$0[i.interpolation]:Ai,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let x=new l(c[d]+"."+hi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Cc(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof An?Ac:ga;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tx(r,e,t){let n=e.attributes,i=new Zt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let h=Cc(bs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,c=new P;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let g=Cc(bs[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new sn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function cu(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Rc[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Je.workingColorSpace!==bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),ui(r,e),tx(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Z0(r,e.targets,t):r})}var zt=Math.PI/180,nx=Math.PI*2,hu=[{id:"mercury",name:"\u6C34\u661F",en:"Mercury",model:"mercury_4878.glb",color:"#b9b2a8",a:.387,e:.2056,i:7,om:48.3,w:29.1,L0:252.25,period:.2408,R:2440,tilt:.03,ang:2},{id:"venus",name:"\u91D1\u661F",en:"Venus",model:"venus_12103.glb",color:"#e8cf9a",a:.723,e:.0068,i:3.39,om:76.7,w:54.9,L0:181.98,period:.6152,R:6052,tilt:177.4,ang:3},{id:"earth",name:"\u5730\u7403",en:"Earth",model:"earth_12756.glb",color:"#7fb6ff",a:1,e:.0167,i:0,om:0,w:102.9,L0:100.46,period:1,R:6371,tilt:23.44,ang:4.2},{id:"mars",name:"\u706B\u661F",en:"Mars",model:"mars.jpg",color:"#e08a5a",tex:!0,a:1.524,e:.0934,i:1.85,om:49.6,w:286.5,L0:355.45,period:1.8808,R:3390,tilt:25.19,ang:2.6},{id:"jupiter",name:"\u6728\u661F",en:"Jupiter",model:"jupiter_142984.glb",color:"#d9b08c",a:5.203,e:.0489,i:1.3,om:100.5,w:273.9,L0:34.4,period:11.862,R:69911,tilt:3.13,ang:3.6},{id:"saturn",name:"\u571F\u661F",en:"Saturn",model:"saturn_120536.glb",color:"#e6d3a8",a:9.537,e:.0565,i:2.49,om:113.7,w:339.4,L0:50.08,period:29.457,R:58232,tilt:26.73,ang:4.4},{id:"uranus",name:"\u5929\u738B\u661F",en:"Uranus",model:"uranus_51118.glb",color:"#9fe6e8",a:19.19,e:.0463,i:.77,om:74,w:96.9,L0:314.04,period:84.011,R:25362,tilt:97.77,ang:2.2},{id:"neptune",name:"\u6D77\u738B\u661F",en:"Neptune",model:"neptune_49528.glb",color:"#6f9dff",a:30.07,e:.0086,i:1.77,om:131.8,w:273.2,L0:304.88,period:164.79,R:24622,tilt:28.32,ang:2.2}];function _a(r=new Date){return r.getTime()/864e5+24405875e-1-2451545}function uu(r,e){let t=360/(r.period*365.25),n=(r.L0+t*e-(r.om+r.w))*zt,i=n;for(let m=0;m<8;m++)i-=(i-r.e*Math.sin(i)-n)/(1-r.e*Math.cos(i));let s=Math.cos(i)-r.e,a=Math.sqrt(1-r.e*r.e)*Math.sin(i),o=Math.atan2(a,s),c=r.a*(1-r.e*Math.cos(i)),l=o+r.w*zt,h=Math.cos(l),u=Math.sin(l),d=Math.cos(r.om*zt),f=Math.sin(r.om*zt),x=Math.cos(r.i*zt),g=Math.sin(r.i*zt);return[c*(d*h-f*u*x),c*(d*u*x+f*h),c*u*g]}var fu=1495978707e-1,xa=23.4392911*zt;function ix(r){let e=r/36525,t=(218.3164477+481267.88123421*e-.0015786*e*e)*zt,n=(297.8501921+445267.1114034*e-.0018819*e*e)*zt,i=(357.5291092+35999.0502909*e-1536e-7*e*e)*zt,s=(134.9633964+477198.8675055*e+.0087414*e*e)*zt,a=(93.272095+483202.0175233*e-.0036539*e*e)*zt,o=6.289*Math.sin(s)+1.274*Math.sin(2*n-s)+.658*Math.sin(2*n)+.214*Math.sin(2*s)-.186*Math.sin(i)-.114*Math.sin(2*a)+.059*Math.sin(2*n-2*s)+.057*Math.sin(2*n-i-s)+.053*Math.sin(2*n+s)+.046*Math.sin(2*n-i)-.041*Math.sin(i-s)-.035*Math.sin(n)-.031*Math.sin(i+s)-.015*Math.sin(2*n-2*a)+.011*Math.sin(s-2*a),c=5.128*Math.sin(a)+.281*Math.sin(s+a)+.278*Math.sin(s-a)+.173*Math.sin(2*n-a)+.055*Math.sin(2*n-s+a)+.046*Math.sin(2*n-s-a)+.033*Math.sin(2*n+a)+.017*Math.sin(2*s+a),l=385000.56-20905*Math.cos(s)-3699*Math.cos(2*n-s)-2956*Math.cos(2*n)-570*Math.cos(2*s)+246*Math.cos(2*s-2*n)-205*Math.cos(i-2*n)-171*Math.cos(s+2*n)-152*Math.cos(s+i-2*n),h=t+o*zt,u=c*zt,d=l/fu;return[d*Math.cos(u)*Math.cos(h),d*Math.cos(u)*Math.sin(h),d*Math.sin(u)]}function sx(r){return[r[0],r[1]*Math.cos(xa)-r[2]*Math.sin(xa),r[1]*Math.sin(xa)+r[2]*Math.cos(xa)]}function du(r){let e=sx(r),t=Math.hypot(e[0],e[1],e[2]);return{ra:Math.atan2(e[1],e[0]),dec:Math.asin(e[2]/t),dist:t}}function Ic(r){let e=uu(hu[2],r),t=ix(r),n=[e[0]+t[0],e[1]+t[1],e[2]+t[2]],i=[];for(let a of hu){let o=uu(a,r),c=[o[0]-n[0],o[1]-n[1],o[2]-n[2]],l=du(c);i.push({...a,...l,angReal:2*Math.atan(a.R/(l.dist*fu))/zt})}let s=du([-n[0],-n[1],-n[2]]);return{bodies:i,sun:s,moon:n}}function Lc(r,e,t,n){let i=t*zt,s=n,a=Math.sin(e)*Math.sin(i)+Math.cos(e)*Math.cos(i)*Math.cos(s),o=Math.asin(Math.max(-1,Math.min(1,a))),c=-Math.cos(e)*Math.sin(s),l=Math.sin(e)*Math.cos(i)-Math.cos(e)*Math.cos(s)*Math.sin(i),h=Math.atan2(c,l);return h<0&&(h+=nx),{alt:o,az:h}}var rx=1737400,Rn=null,Nc=null;function Ct(r,e,t=0){let n=Math.sin(r*127.1+e*311.7+t*74.7)*43758.5453123;return n-Math.floor(n)}function tr(r,e,t=0){let n=Math.floor(r),i=Math.floor(e),s=r-n,a=e-i,o=s*s*(3-2*s),c=a*a*(3-2*a),l=Ct(n,i,t),h=Ct(n+1,i,t),u=Ct(n,i+1,t),d=Ct(n+1,i+1,t);return(l*(1-o)+h*o)*(1-c)+(u*(1-o)+d*o)*c}function di(r,e,t=4,n=0){let i=0,s=.5,a=1;for(let o=0;o<t;o++)i+=s*(tr(r*a,e*a,n+o)-.5),s*=.5,a*=2.03;return i}function ax(r=128,e=3){let t=document.createElement("canvas");t.width=t.height=r;let n=t.getContext("2d"),i=n.createImageData(r,r);for(let a=0;a<r;a++)for(let o=0;o<r;o++){let c=(a*r+o)*4,l=128+(tr(o*.22,a*.22,e)-.5)*90+(tr(o*.9,a*.9,e+1)-.5)*40;i.data[c]=i.data[c+1]=i.data[c+2]=l,i.data[c+3]=255}n.putImageData(i,0,0);let s=new ln(t);return s.wrapS=s.wrapT=tn,s}function gu(r,e=1){let t=r.image,n=t.width,i=t.height,s=document.createElement("canvas");s.width=n,s.height=i;let a=s.getContext("2d"),o=a.createImageData(n,i),c=t.getContext("2d").getImageData(0,0,n,i).data,l=(u,d)=>c[((d+i)%i*n+(u+n)%n)*4]/255;for(let u=0;u<i;u++)for(let d=0;d<n;d++){let f=(l(d+1,u)-l(d-1,u))*e,x=(l(d,u+1)-l(d,u-1))*e,g=(u*n+d)*4;o.data[g]=(-f*.5+.5)*255,o.data[g+1]=(x*.5+.5)*255,o.data[g+2]=255,o.data[g+3]=255}a.putImageData(o,0,0);let h=new ln(s);return h.wrapS=h.wrapT=tn,h}var ya=null;function ox(){if(ya)return ya;let r=256,e=document.createElement("canvas");e.width=e.height=r;let t=e.getContext("2d"),n=t.createImageData(r,r);for(let a=0;a<r;a++)for(let o=0;o<r;o++){let c=o/r*Math.PI*2,l=a/r*Math.PI*2,h=di(Math.cos(c)*3.2+9,Math.sin(c)*3.2+Math.cos(l)*3.2,5,5)*2.2+di(Math.cos(c)*9+Math.sin(l)*9,Math.cos(l)*9,4,11)*.9+(tr(o*.09,a*.09,23)-.5)*.9,u=Math.pow(Math.max(0,1-Math.abs(tr(o*.05,a*.05,31)-.5)*5),2)*-.35,d=Math.max(0,Math.min(1,.56+h*.55+u)),f=(a*r+o)*4;n.data[f]=n.data[f+1]=n.data[f+2]=d*255,n.data[f+3]=255}t.putImageData(n,0,0);let i=new ln(e);i.wrapS=i.wrapT=tn,i.repeat.set(2,2),i.colorSpace=$t;let s=gu(i,3.2);return s.repeat.set(2,2),ya={tex:i,nrm:s},ya}var Nt=ox(),O={suit:new qe({color:15198700,roughness:.82,metalness:.04}),suitShade:new qe({color:12172998,roughness:.9}),visor:new Kt({color:14263361,roughness:.08,metalness:1,clearcoat:1,clearcoatRoughness:.06,emissive:7029768,emissiveIntensity:.34,reflectivity:1}),pack:new qe({color:14146270,roughness:.78}),dark:new qe({color:2764598,roughness:.7,metalness:.4}),metal:new qe({color:12107977,roughness:.38,metalness:.82}),gold:new qe({color:14198337,roughness:.32,metalness:.9,bumpMap:Nt.tex,bumpScale:.035}),white:new qe({color:15922422,roughness:.6,normalMap:Nt.nrm,normalScale:new pe(.12,.12)}),black:new qe({color:1316635,roughness:.5}),orange:new qe({color:14185260,roughness:.65}),glass:new qe({color:9425128,roughness:.15,metalness:.2,transparent:!0,opacity:.35}),solar:new qe({color:1715013,roughness:.35,metalness:.55,emissive:727603,emissiveIntensity:.2}),ice:new qe({color:10478847,roughness:.2,metalness:.1,emissive:1928326,emissiveIntensity:.35,transparent:!0,opacity:.88}),h3:new qe({color:15255927,roughness:.8,emissive:5915152,emissiveIntensity:.3}),rock:new qe({color:10130827,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(.85,.85),roughness:.97}),darkrock:new qe({color:6051922,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(.9,.9),roughness:.9,metalness:.14}),ilmenite:new qe({color:5065290,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(1,1),roughness:.62,metalness:.5,emissive:1053720,emissiveIntensity:.35}),basalt:new qe({color:4870233,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(.9,.9),roughness:.88}),anortho:new qe({color:14080736,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(.7,.7),roughness:.93}),regolith:new qe({color:10263186,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(1.1,1.1),roughness:1}),iceRock:new Kt({color:10478847,map:Nt.tex,normalMap:Nt.nrm,normalScale:new pe(.6,.6),roughness:.18,metalness:.05,clearcoat:.8,emissive:1928326,emissiveIntensity:.3,transparent:!0,opacity:.9}),rare:new qe({color:11701759,roughness:.28,metalness:.15,emissive:4859024,emissiveIntensity:.55,map:Nt.tex}),glow:new pt({color:16765562})};function dn(r,e=1,t=1){let n=new Ks(r,t),i=n.attributes.position,s=new P;for(let a=0;a<i.count;a++){s.fromBufferAttribute(i,a);let o=s.clone().normalize(),c=.74+Ct(o.x*2.3+e,o.y*2.9+o.z*1.7,e)*.42+di(o.x*2.1+o.z*1.3+e,o.y*2.2-o.x,3,e)*.42;s.multiplyScalar(c),i.setXYZ(a,s.x,s.y,s.z)}return n.computeVertexNormals(),n}function re(r,e,t,n,i=0,s=0,a=0){let o=new Me(new ii(r,e,t),n);return o.position.set(i,s,a),o.castShadow=o.receiveShadow=!0,o}function Ee(r,e,t,n,i=14,s=0,a=0,o=0){let c=new Me(new Lt(r,e,t,i),n);return c.position.set(s,a,o),c.castShadow=c.receiveShadow=!0,c}function Ss(r,e,t=0,n=0,i=0){let s=new Me(new Bt(r,20,14),e);return s.position.set(t,n,i),s.castShadow=s.receiveShadow=!0,s}function cx(){let r=new $e;for(let _ of[-1,1])r.add(re(.24,.13,.38,O.dark,_*.16,.065,.05)),r.add(re(.26,.045,.4,O.black,_*.16,.022,.05)),r.add(Ee(.135,.135,.05,O.metal,12,_*.16,.15,0));let e=new $e;e.position.set(-.17,.86,0);let t=new $e;t.position.set(.17,.86,0);let n=(_,y)=>{_.add(Ee(.145,.13,.4,O.suit,12,0,-.2,0)),_.add(Ee(.152,.152,.045,O.orange,12,0,-.06,0)),_.add(re(.03,.22,.04,y<0?O.orange:O.metal,y*.135,-.22,.04))},i=new $e;i.position.set(0,-.4,0);let s=new $e;s.position.set(0,-.4,0),n(e,-1),n(t,1);let a=_=>{_.add(Ee(.125,.115,.38,O.suitShade,12,0,-.19,0)),_.add(Ss(.14,O.suit,0,0,.02)),_.add(re(.2,.07,.05,O.dark,0,0,.135)),_.add(Ee(.13,.13,.05,O.metal,12,0,-.36,0))};a(i),a(s),e.add(i),t.add(s),r.add(e,t),r.add(re(.5,.24,.32,O.suitShade,0,.96,0));let o=Ee(.275,.315,.56,O.suit,16,0,1.3,0);o.scale.z=.82,r.add(o);let c=Ee(.28,.285,.07,O.suitShade,16,0,1.06,0);c.scale.z=.84,r.add(c);let l=re(.48,.3,.24,O.suitShade,0,1.46,.09);r.add(l);let h=re(.26,.16,.05,O.dark,0,1.46,.23);r.add(h);for(let _=0;_<3;_++)r.add(re(.04,.04,.02,O.glow,-.08+_*.08,1.5,.26));r.add(re(.1,.05,.02,O.orange,.15,1.41,.26));let u=new Zs(.12,.028,6,14,Math.PI*.9);for(let _ of[-1,1]){let y=new Me(u,O.dark);y.position.set(_*.23,1.33,.15),y.rotation.z=_>0?-.4:Math.PI+.4,y.rotation.y=_*.5,r.add(y)}r.add(re(.5,.66,.26,O.pack,0,1.36,-.29)),r.add(re(.54,.1,.3,O.dark,0,1.7,-.29)),r.add(re(.54,.06,.3,O.dark,0,1.03,-.29));for(let _=0;_<3;_++)r.add(re(.34,.025,.03,O.suitShade,0,1.22+_*.12,-.435));r.add(re(.08,.34,.08,O.metal,.17,1.1,-.44)),r.add(re(.05,.18,.05,O.orange,-.18,1.24,-.44)),r.add(Ee(.022,.022,.55,O.metal,6,-.22,2,-.34));let d=Ss(.275,O.white,0,1.86,.015);r.add(d);let f=new Me(new Bt(.258,28,18,-1.22,2.44,.52,1.18),O.visor);f.position.set(0,1.86,.025),f.rotation.x=.08,r.add(f);let x=new Me(new Zs(.262,.018,8,36),O.metal);x.position.set(0,1.86,.04),x.rotation.x=.08,r.add(x);for(let _ of[-1,1]){let y=Ee(.055,.06,.07,O.metal,10,_*.275,1.86,.02);y.rotation.z=Math.PI/2,r.add(y)}r.add(re(.1,.08,.07,O.metal,.25,1.99,.08)),r.add(Ss(.032,O.glow,.25,1.99,.12)),r.add(re(.08,.05,.12,O.dark,0,2.15,.02));let g=_=>{let y=new $e;y.position.set(_*.35,1.6,0),y.add(Ee(.105,.095,.34,O.suit,12,0,-.17,0)),y.add(Ss(.115,O.suit,0,0,0)),y.add(Ee(.112,.112,.04,O.suitShade,12,0,-.03,0)),y.add(re(.025,.1,.07,_<0?O.orange:O.metal,_*.105,-.15,0));let M=new $e;return M.position.set(0,-.32,0),M.add(Ee(.095,.085,.3,O.suitShade,12,0,-.15,0)),M.add(Ee(.098,.098,.035,O.orange,12,0,-.26,0)),M.add(Ss(.1,O.orange,0,-.32,.01)),M.add(re(.16,.06,.1,O.dark,0,-.36,.06)),y.add(M),{up:y,fore:M}},m=g(-1),p=g(1);return r.add(m.up,p.up),r.userData={armL:m.up,armR:p.up,legL:e,legR:t,foreL:m.fore,foreR:p.fore,shinL:i,shinR:s},r.traverse(_=>{_.isMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),r}function xu(){let r=new $e;r.add(re(3.2,.16,2,O.dark,0,.62,0)),r.add(re(2.9,.1,1.85,O.gold,0,.72,0));let e=re(2.35,.5,1.55,O.white,0,.98,.02);r.add(e),r.add(re(2,.12,.9,O.suitShade,0,1.24,-.18)),r.add(re(.06,.42,1.4,O.orange,-1.19,.96,.02)),r.add(re(.06,.42,1.4,O.orange,1.19,.96,.02));for(let c of[-.55,.55])r.add(re(.52,.1,.45,O.dark,c,1.3,.18)),r.add(re(.52,.46,.08,O.dark,c,1.54,.4)),r.add(re(.07,.42,.02,O.orange,c,1.52,.445));r.add(re(.9,.3,.18,O.metal,0,1.32,-.52)),r.add(re(.34,.16,.03,O.glow,0,1.36,-.61));for(let c of[-.72,.72]){let l=Ee(.13,.13,.12,O.dark,12,c,.98,-.8);l.rotation.x=Math.PI/2,r.add(l);let h=Ee(.1,.1,.03,O.glow,12,c,.98,-.865);h.rotation.x=Math.PI/2,r.add(h)}let t=[];for(let c of[-.72,.72]){let l=new Li(16773328,0,60,.62,.55,1.25);l.position.set(c,.98,-.9),l.castShadow=!1,l.target.position.set(c*.6,.1,-14),r.add(l,l.target),t.push(l)}let n=Ee(.035,.035,1.5,O.metal,8,.95,1.85,-.55);r.add(n),r.add(re(.3,.22,.26,O.dark,.95,2.62,-.55)),r.add(re(.12,.12,.12,O.visor,.95,2.62,-.7)),r.add(Ee(.015,.015,.8,O.metal,5,.95,2.55,-.95));let i=re(2.15,.05,1,O.solar,0,1.62,.55);i.rotation.x=-.18,r.add(i),r.add(re(.1,.18,.1,O.metal,0,1.48,.55)),r.add(re(1.9,.12,.95,O.metal,0,.88,.92)),r.add(re(.55,.38,.45,O.orange,-.62,1.1,.92)),r.add(re(.55,.38,.45,O.suitShade,.62,1.1,.92)),r.add(Ee(.02,.02,.7,O.metal,5,-1,1.35,.7)),r.add(Ss(.05,O.glow,-1,1.72,.7));let s=[],a=.47;[[-1.02,.86],[0,.92],[1.02,.86]].forEach(([c,l])=>{[-1,1].forEach(h=>{let u=new $e;u.position.set(c,a,l*h);let d=new Me(new Lt(a,a,.3,20),O.dark);d.rotation.z=Math.PI/2,d.castShadow=!0,d.receiveShadow=!0,u.add(d);let f=new Me(new Lt(.18,.18,.33,12),O.metal);f.rotation.z=Math.PI/2,f.castShadow=!0,u.add(f);for(let g=0;g<6;g++){let m=new Me(new ii(.32,.05,.09),O.suitShade),p=g*Math.PI/3;m.position.set(0,Math.cos(p)*a,Math.sin(p)*a),m.rotation.x=-p,u.add(m)}u.userData={spin:!0,lx:c,lz:l*h,wr:a},s.push(u),r.add(u),r.add(re(.72,.1,.42,O.suitShade,c,a+.34,l*h));let x=Ee(.05,.05,.5,O.metal,6,c,a+.1,l*h);x.rotation.z=Math.PI/2,r.add(x)})}),r.userData={wheels:s,panel:i,lamps:t},r.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)});let o=new $e;for(o.rotation.y=Math.PI;r.children.length;)o.add(r.children[0]);return r.add(o),r}function lx(){let r=new $e,e=Ee(1.9,2.1,.5,O.gold,8,0,.55,0);r.add(e);let t=Ee(1.55,1.8,1.35,O.metal,8,0,1.45,0);r.add(t);let n=Ee(1.2,1.45,.55,O.gold,8,0,2.35,0);r.add(n);for(let d=0;d<8;d++){let f=d*Math.PI/4+Math.PI/8;r.add(re(.09,1.3,.09,O.gold,Math.cos(f)*1.72,1.45,Math.sin(f)*1.72))}let i=new Me(new Lt(.42,.82,.85,18,1,!0),new qe({color:3027256,roughness:.45,metalness:.85,side:vt}));i.position.set(0,.12,0),r.add(i),r.add(Ee(.3,.3,.28,O.dark,12,0,.62,0));for(let d=0;d<4;d++){let f=Math.PI/4+d*Math.PI/2,x=re(.28,.22,.28,O.dark,Math.cos(f)*1.95,2.02,Math.sin(f)*1.95);r.add(x);let g=Ee(.05,.07,.18,O.metal,6,Math.cos(f)*2.14,2.02,Math.sin(f)*2.14);g.rotation.z=Math.PI/2*Math.cos(f),g.rotation.x=-Math.PI/2*Math.sin(f),r.add(g)}let s=re(1.5,1.15,1.5,O.white,0,3,0);r.add(s);let a=re(1.1,.5,.06,O.visor,0,3.18,.75);r.add(a);let o=re(.06,.42,.8,O.visor,.76,3.18,.05);r.add(o);let c=re(.06,.42,.8,O.visor,-.76,3.18,.05);r.add(c),r.add(re(.9,.18,.9,O.metal,0,3.7,0)),r.add(Ee(.05,.05,1.1,O.metal,6,.42,4.2,-.35));let l=new Me(new Bt(.28,14,8,0,Math.PI*2,0,Math.PI/2),O.white);l.rotation.x=-1.2,l.position.set(.9,4.4,-.75),r.add(l),r.add(re(.55,.38,.08,O.orange,0,2.72,.78));for(let d=0;d<4;d++){let f=Math.PI/4+d*Math.PI/2,x=Math.cos(f),g=Math.sin(f),m=Ee(.07,.07,2.3,O.metal,6,x*1.7,.98,g*1.7);m.rotation.z=x*.35,m.rotation.x=-g*.35,r.add(m);let p=Ee(.035,.035,2,O.metal,5,x*1,.62,g*1);p.rotation.z=x*1.05,p.rotation.x=-g*1.05,r.add(p),r.add(Ee(.34,.4,.12,O.gold,12,x*2.38,.07,g*2.38)),r.add(Ee(.018,.018,.7,O.metal,5,x*2.38,.42,g*2.38))}for(let d=0;d<7;d++)r.add(re(.5,.045,.05,O.metal,.6,.35+d*.27,1.62));r.add(re(.055,1.9,.055,O.metal,.35,1.2,1.62)),r.add(re(.055,1.9,.055,O.metal,.85,1.2,1.62)),r.add(re(.7,.06,.45,O.metal,.6,2.56,1.7));let h=new Me(new Bt(.55,18,10,0,Math.PI*2,0,Math.PI/2),O.white);h.rotation.x=-1.1,h.position.set(-1.1,3.4,-.8),r.add(h),r.add(Ee(.04,.04,.6,O.metal,5,-1.1,3.3,-.8));let u=new $e;return u.add(Ee(.03,.03,1.7,O.metal,5,0,.85,0)),u.add(re(.76,.46,.02,O.white,.4,1.42,0)),u.position.set(2.5,0,1.5),r.add(u),r.userData={dish:h,flag:u},r.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),r}function pu(r){let e=new $e;if(r==="solar"){e.add(re(3.8,.12,2.3,O.metal,0,.18,0));let t=re(3.5,.06,2,O.solar,0,1,0);t.rotation.x=-.42,e.add(t);for(let n=0;n<3;n++)e.add(re(.06,.85,.06,O.metal,-1.5+n*1.5,.55,-.3));e.add(Ee(.1,.1,.9,O.metal,6,0,.6,.9))}else if(r==="batterybank"){e.add(re(2,1,1.9,O.dark,0,.6,0));for(let t=0;t<4;t++)e.add(re(.4,.55,.06,O.glow,-.7+t*.45,.9,.98));for(let t=0;t<4;t++)e.add(re(.4,.55,.06,O.glow,-.7+t*.45,.9,-.98));e.add(re(2.1,.08,2,O.metal,0,1.15,0))}else if(r==="o2plant")e.add(Ee(1,1.1,1.4,O.white,12,0,.75,0)),e.add(Ee(.45,.45,2.1,O.metal,10,-.6,1.9,0)),e.add(Ee(.45,.45,1.7,O.metal,10,.6,1.7,0)),e.add(re(1.4,.5,.3,O.dark,0,1.9,.95)),e.add(re(.24,.24,.05,O.glow,.35,2,1.12)),e.add(re(.24,.24,.05,O.glow,-.35,2,1.12));else if(r==="habitat"){let t=new Me(new Lt(1.9,1.9,4.2,18,1,!1,0,Math.PI),O.white);t.rotation.z=Math.PI/2,t.position.set(0,.35,0),t.scale.set(1,1,.8),e.add(t),e.add(re(4.3,.25,3.1,O.metal,0,.14,0)),e.add(Ee(.55,.55,.22,O.glass,12,1.4,1.3,1.5)),e.add(re(.9,.9,.12,O.dark,-1.6,1.3,1.6)),e.add(Ee(.12,.12,.9,O.metal,6,0,2.4,.4)),e.add(re(.7,.08,.5,O.solar,0,2.86,.4))}else if(r==="storage")e.add(re(2.3,1.5,1.7,O.white,0,.85,0)),e.add(re(2.35,.1,1.75,O.metal,0,1.65,0)),e.add(re(.06,.55,1.2,O.dark,.9,.9,0)),e.add(re(.5,.3,.02,O.glow,-.6,1,.87));else if(r==="drillrig"){e.add(re(2.2,.3,2.2,O.dark,0,.2,0));for(let n=0;n<4;n++){let i=Math.PI/4+n*Math.PI/2;e.add(Ee(.06,.06,3.6,O.metal,6,Math.cos(i)*.85,1.9,Math.sin(i)*.85))}e.add(re(2,.18,2,O.metal,0,3.7,0));let t=Ee(.13,.1,2.6,O.gold,8,0,2.4,0);e.add(t),e.add(Ee(.35,.35,.5,O.orange,10,0,3.9,0)),e.userData.spin=t}else if(r==="comms"){e.add(Ee(.4,.55,.6,O.dark,10,0,.35,0)),e.add(Ee(.1,.1,3.4,O.metal,8,0,2,0));let t=new Me(new Bt(1.35,24,12,0,Math.PI*2,0,Math.PI/2.2),O.white);t.rotation.x=-1.15,t.rotation.z=0,t.position.set(0,3.6,.2),e.add(t),e.add(Ee(.05,.05,1.1,O.metal,6,0,3.7,1)),e.add(re(.15,.15,.15,O.glow,0,4.2,1.35))}else if(r==="greenhouse"){e.add(Ee(1.35,1.35,2,O.glass,14,0,1.15,0)),e.add(Ee(1.45,1.45,.16,O.metal,14,0,.15,0)),e.add(Ee(1.45,1.45,.16,O.metal,14,0,2.15,0));for(let t=0;t<6;t++){let n=re(.06,.7,.06,new qe({color:5212746,roughness:.9}),Math.cos(t)*.7,.75,Math.sin(t)*.7);n.rotation.z=.12,e.add(n)}e.add(re(.8,.08,.5,O.solar,1.3,2.4,0))}else if(r==="beacon"){e.add(Ee(.24,.3,.22,O.dark,8,0,.12,0)),e.add(Ee(.045,.06,2.9,O.metal,6,0,1.6,0));let t=new Me(new Bt(.16,10,8),O.glow);t.position.set(0,3.05,0),e.add(t),e.userData.light=t}else if(r==="rover")return xu();return e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),e}var va={regolith:{color:10263186,r:1.1,label:"\u6708\u58E4"},ilmenite:{color:7170659,r:1.2,label:"\u949B\u94C1\u77FF"},ice:{color:9430783,r:1,label:"\u6C34\u51B0"},helium3:{color:16765803,r:1.1,label:"\u6C26-3"},sample:{color:13154202,r:1.3,label:"\u5CA9\u6837"},rareEarth:{color:13081599,r:1,label:"\u7A00\u571F"},basalt:{color:7040885,r:1.2,label:"\u7384\u6B66\u5CA9"},anorthosite:{color:14146530,r:1.25,label:"\u659C\u957F\u5CA9"}};function mu(r,e=1){let t=new $e,n=va[r]||va.regolith,i=o=>Ct(e,o,7),s=(o,c,l,h,u,d=0,f=0,x=0,g=1)=>{let m=new Me(o,c);return m.position.set(l,h,u),m.rotation.set(d,f,x),m.scale.setScalar(g),m.castShadow=!0,m.receiveShadow=!0,t.add(m),m};if(r==="ice"){s(dn(.95,e+1,1),O.iceRock,0,.3,0,0,i(1)*3,0,1).scale.y=.55;for(let c=0;c<7;c++){let l=.75+i(c+3)*1.05,h=.2+i(c)*.13,u=s(new Lt(h*.12,h,l,6),O.ice,(i(c+5)-.5)*1.7,.35+l*.38,(i(c+7)-.5)*1.7,(i(c+8)-.5)*.7,i(c+9)*3,(i(c+10)-.5)*.7)}let o=new rn(7329535,.55,10,1.6);o.position.y=1.1,t.add(o)}else if(r==="helium3"){s(dn(1.2,e+2,1),O.h3,0,.12,0,0,i(2)*3,0).scale.set(1.15,.5,1);for(let l=0;l<6;l++)s(dn(.16+i(l)*.14,e+l,0),O.glow,(i(l)-.5)*1.5,.5+i(l+2)*.28,(i(l+3)-.5)*1.5,i(l)*3,i(l+4)*3,0);let c=new rn(16765803,.32,8,1.6);c.position.y=.9,t.add(c)}else if(r==="ilmenite"){for(let o=0;o<8;o++){let c=.3+i(o)*.34;s(dn(c,e+o*3,1),o%3===0?O.ilmenite:O.darkrock,(i(o+1)-.5)*2,c*.55+i(o+4)*.22,(i(o+5)-.5)*2,i(o)*3,i(o+2)*3,i(o+6)*2)}s(new aa(.16,0),O.metal,.15,.82,-.1,.4,.8,0)}else if(r==="sample"){s(dn(1.05,e+4,2),O.rock,0,.46,0,0,i(3)*3,0).scale.set(1.22,.72,1),s(dn(.5,e+9,1),O.darkrock,.9,.24,.4,.3,1.2,.2),s(dn(.38,e+12,1),O.rock,-.85,.2,-.35,.6,.2,.8);let c=new Me(new Lt(.085,.085,1.5,10),O.metal);c.rotation.z=.55,c.rotation.y=.4,c.position.set(.42,.95,.22),c.castShadow=!0,t.add(c),s(new Lt(.11,.11,.16,10),O.orange,.84,1.24,.22,.2,.4,.55)}else if(r==="basalt")for(let o=0;o<7;o++){let c=.5+i(o)*.95,l=.2+i(o+9)*.12,h=new Lt(l,l*.92,c,6);s(h,o%2?O.basalt:O.darkrock,(i(o+1)-.5)*2,c*.45,(i(o+4)-.5)*2,(i(o)-.5)*.28,i(o+3)*3,(i(o+6)-.5)*.28)}else if(r==="anorthosite"){s(dn(.9,e+6,2),O.anortho,0,.36,0,0,i(2)*3,0).scale.set(1.12,.7,1);for(let c=0;c<5;c++){let l=.18+i(c)*.22;s(dn(l,e+c,0),O.anortho,(i(c)-.5)*2.1,l*.5+.05,(i(c+3)-.5)*2.1,i(c)*2,i(c+1)*3,0)}}else if(r==="rareEarth"){s(dn(.85,e+8,1),O.darkrock,0,.2,0,0,i(1)*3,0);for(let c=0;c<7;c++){let l=.22+i(c)*.22,h=c%2?new ra(l,0):new Lt(l*.2,l*.8,l*3.4,6);s(h,O.rare,(i(c+1)-.5)*1.5,.34+i(c+2)*.55,(i(c+3)-.5)*1.5,i(c)*2,i(c+4)*3,i(c)*.8)}let o=new rn(11701759,.38,8,1.6);o.position.y=1,t.add(o)}else{let o=s(dn(1.08,e+5,1),O.regolith,0,0,0,0,i(1)*3,0);o.scale.y=.36;for(let c=0;c<4;c++){let l=.12+i(c)*.12;s(dn(l,e+c*2,0),O.darkrock,(i(c)-.5)*1.5,l*.6+.05,(i(c+1)-.5)*1.5,i(c)*2,i(c+2)*3,0)}}let a=new Me(new _s(1.45,1.55,28),new pt({color:n.color,transparent:!0,opacity:0,side:vt}));return a.rotation.x=-Math.PI/2,a.position.y=.05,t.add(a),t.userData={type:r,cfg:n,ring:a,label:n.label},t}var Ma=class{constructor(e){this.renderer=e,this.clock=new ha,this.menu=null,this.surface=null,this.t=0,this.stars=null,this.tmp=new P,this._texCache={}}async showMenu(e){this.disposeSurface(),this.scene=new Xs,this.camera=new yt(38,innerWidth/innerHeight,.1,200),this.camera.position.set(1.15,.5,5.4),this.scene.add(new vs(10070715,.55));let t=new yn(16774112,4.4);t.position.set(-5,2.5,4),this.scene.add(t);let n=new yn(7329535,1.1);n.position.set(5,-2,-4),this.scene.add(n);let i=this.makeStarSky(2600);this.scene.add(i),this.stars=i;let a=(await new Promise((l,h)=>{let u=new XMLHttpRequest;u.open("GET","assets/moon.glb",!0),u.responseType="arraybuffer",u.onprogress=d=>{d.lengthComputable&&e&&e(d.loaded/d.total*.8)},u.onload=()=>{if(u.status!==200&&u.status!==0)return h(new Error("moon.glb HTTP "+u.status));try{new ma().parse(u.response,"",d=>l(d),d=>h(d))}catch(d){h(d)}},u.onerror=()=>h(new Error("moon.glb \u8BFB\u53D6\u5931\u8D25")),u.send()})).scene;a.traverse(l=>{l.isMesh&&(l.material.metalness=0,l.material.roughness=.92,l.material.map&&(l.material.map.anisotropy=4,l.material.map.colorSpace=Qe))});let c=new Zt().setFromObject(a).getSize(new P).length()/2;return a.scale.setScalar(1.28/c),a.rotation.y=-1.9,a.rotation.z=.12,this.moonModel=a,this.moonPivot=new $e,this.moonPivot.add(a),this.moonPivot.position.x=1.15,this.scene.add(this.moonPivot),e&&e(1),this.menuScene=this.scene,this.scene}makeStarPoints(e=7e3,t=13500){let n=180/Math.PI,i=Math.PI/180,s=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),c=new Float32Array(e*3),l=new P(Math.cos(27.13*i)*Math.cos(192.86*i),Math.sin(27.13*i),Math.cos(27.13*i)*Math.sin(192.86*i)),h=new P(Math.cos(-28.94*i)*Math.cos(266.4*i),Math.sin(-28.94*i),Math.cos(-28.94*i)*Math.sin(266.4*i)),u=h.clone().sub(l.clone().multiplyScalar(h.dot(l))).normalize(),d=new P().crossVectors(l,u).normalize(),f=[[.66,.78,1],[.82,.88,1],[.96,.95,.9],[1,.93,.78],[1,.8,.6],[1,.66,.52]],x=new P;for(let _=0;_<e;_++){let y,M,R;if(_<e*.42){let L=Math.random()*Math.PI*2,F=(Math.random()+Math.random()+Math.random()-1.5)*.16;x.copy(u).multiplyScalar(Math.cos(F)*Math.cos(L)).addScaledVector(d,Math.cos(F)*Math.sin(L)).addScaledVector(l,Math.sin(F)),y=x.x,M=x.y,R=x.z}else{let L=Math.random()*Math.PI*2,F=Math.acos(2*Math.random()-1);y=Math.sin(F)*Math.cos(L),M=Math.cos(F),R=Math.sin(F)*Math.sin(L)}s[_]=Math.atan2(R,y),a[_]=Math.asin(Math.max(-1,Math.min(1,M)));let T=Math.random(),E=6.4-5.6*Math.pow(T,2.6),C=Math.max(.85,Math.min(5.2,1.05+(6.4-E)*.95));o[_]=C;let v=E<2.2?.42:E<4?.72:1,b,I=Math.random();b=I<.12?0:I<.34?1:I<.68?2:I<.86?3:I<.96?4:5;let D=f[b],Y=v*(E<2.2?1:.82);c[_*3]=D[0]*Y,c[_*3+1]=D[1]*Y,c[_*3+2]=D[2]*Y}let g=new ht;g.setAttribute("position",new tt(new Float32Array(e*3),3)),g.setAttribute("aSize",new tt(o,1)),g.setAttribute("aColor",new tt(c,3));let m=new _n({uniforms:{uScale:{value:1}},vertexShader:`attribute float aSize; attribute vec3 aColor; varying vec3 vCol; uniform float uScale;
        void main(){ vCol = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale; }`,fragmentShader:`varying vec3 vCol;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard; float a = smoothstep(0.5, 0.05, r); gl_FragColor = vec4(vCol, a); }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:kn}),p=new ri(g,m);return p.frustumCulled=!1,p.renderOrder=-900,p.userData={ra:s,dec:a,size:o,radius:t},this.starData=p.userData,this._starH=null,p}updateStarPoints(e){let t=this.stars,n=t&&t.userData;if(!n||!this.skyBase||!this.site)return;let i=e+this.skyBase.sun.ra;if(this._starH!=null){let f=Math.abs(i-this._starH)%(Math.PI*2);if(f>Math.PI&&(f=Math.PI*2-f),f<.0012)return}this._starH=i;let{ra:s,dec:a,radius:o}=n,c=s.length,l=t.geometry.attributes.position.array,h=this.site.lat*Math.PI/180,u=Math.sin(h),d=Math.cos(h);for(let f=0;f<c;f++){let x=i-s[f],g=Math.sin(a[f]),m=Math.cos(a[f]),p=g*u+m*d*Math.cos(x),_=Math.asin(Math.max(-1,Math.min(1,p))),y=-m*Math.sin(x),M=g*d-m*Math.cos(x)*u,R=Math.atan2(y,M),T=Math.cos(_);l[f*3]=Math.sin(R)*T*o,l[f*3+1]=Math.sin(_)*o,l[f*3+2]=Math.cos(R)*T*o}t.geometry.attributes.position.needsUpdate=!0}makeStarSky(e=2500){let t=new Ii().load("assets/starmap.jpg");t.colorSpace=Qe,t.anisotropy=4;let n=new pt({map:t,side:Pt,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),i=new Me(new Bt(e,64,32),n);return i.rotation.set(Math.PI/2,1.2,0),n.color.setHex(16777215),i.renderOrder=-1e3,i.frustumCulled=!1,i}async ensureSkyAssets(){if(Rn)return Rn;if(Nc)return Nc;let e=(p,_=!0)=>new Promise(y=>{let M=new Image;M.onload=()=>{let R=new ln(M);R.colorSpace=_?Qe:$t,R.anisotropy=8,R.wrapS=tn,R.minFilter=wn,y(R)},M.onerror=()=>y(null),M.src=p}),t=(p,_,y={})=>{let M=new $e,R=new Bt(1,256,128),T=new qe({map:_,color:y.color||16777215,roughness:y.roughness??.94,metalness:0,bumpMap:y.bump?_:null,bumpScale:y.bump||0,emissive:y.emissive||0,emissiveMap:y.emissiveMap||null,emissiveIntensity:y.emissiveIntensity||0}),E=new Me(R,T);return E.frustumCulled=!1,E.layers.set(1),y.order&&(E.renderOrder=y.order),M.add(E),M.userData={mat:T,mesh:E,id:p},M},n=(p,_,y=512)=>{let M=[],R=[],T=[];for(let C=0;C<=y;C++){let v=C/y*Math.PI*2,b=Math.cos(v),I=Math.sin(v);M.push(b*p,0,I*p,b*_,0,I*_),R.push(0,C/y,1,C/y)}for(let C=0;C<y;C++){let v=C*2;T.push(v,v+1,v+2,v+1,v+3,v+2)}let E=new ht;return E.setAttribute("position",new je(M,3)),E.setAttribute("uv",new je(R,2)),E.setIndex(T),E.computeVertexNormals(),E},i="assets/planets_hd/",s=["earth","mercury","venus","jupiter","saturn","uranus","neptune","mars","sun"],a=await Promise.all(s.map(p=>e(i+"low_"+p+".jpg"))),[o,c]=await Promise.all([e(i+"low_earth_clouds.png"),e(i+"low_earth_night.jpg")]),l=await e(i+"saturn_ring.png"),h={};s.forEach((p,_)=>h[p]=a[_]);let u=new $e;{let p=t("earth",h.earth,{roughness:.82,emissive:16767392,emissiveMap:c,emissiveIntensity:.22});u.add(p);let _=new Me(new Bt(1.006,192,96),new qe({color:16777215,alphaMap:o,transparent:!0,opacity:.94,roughness:1,metalness:0,depthWrite:!1}));_.name="earth-clouds",_.layers.set(1),_.frustumCulled=!1,_.renderOrder=2,u.add(_);let y=new Me(new Bt(1.035,128,64),new pt({color:6725119,transparent:!0,opacity:.22,side:Pt,depthWrite:!1,blending:kn,toneMapped:!1}));y.layers.set(1),y.frustumCulled=!1,y.renderOrder=1,u.add(y),u.userData={surfMat:p.userData.mat,cloudMat:_.material,clouds:_}}let d={earth:u,mercury:t("mercury",h.mercury,{bump:.018}),venus:t("venus",h.venus,{color:16769720,bump:.006}),jupiter:t("jupiter",h.jupiter,{roughness:.98}),mars:t("mars",h.mars,{bump:.02}),uranus:t("uranus",h.uranus,{color:13168895,roughness:.9}),neptune:t("neptune",h.neptune,{color:12178687,roughness:.9})};{let p=t("saturn",h.saturn,{color:16773583,roughness:.95}),_=new Me(n(1.24,2.27),new qe({map:l,transparent:!0,opacity:.95,side:vt,roughness:1,metalness:0,depthWrite:!1,alphaTest:.02}));_.layers.set(1),_.frustumCulled=!1,_.renderOrder=1,p.add(_),d.saturn=p}let f=new $e;{let p=new Me(new Bt(1,192,96),new pt({map:h.sun,toneMapped:!1}));p.layers.set(1),p.frustumCulled=!1,f.add(p),f.userData={mat:p.material,mesh:p}}let x=(()=>{let p=document.createElement("canvas");p.width=p.height=128;let _=p.getContext("2d"),y=_.createRadialGradient(64,64,4,64,64,64);return y.addColorStop(0,"rgba(255,255,255,.95)"),y.addColorStop(.28,"rgba(255,244,214,.55)"),y.addColorStop(.62,"rgba(255,214,150,.16)"),y.addColorStop(1,"rgba(255,190,110,0)"),_.fillStyle=y,_.fillRect(0,0,128,128),new ln(p)})(),g={earth:async()=>{let[p,_,y,M]=await Promise.all([e(i+"earth_day.jpg"),e(i+"earth_clouds.png"),e(i+"earth_normal.jpg"),e(i+"earth_night.jpg")]),R=d.earth.userData;return p&&(R.surfMat.map=p),M&&(R.surfMat.emissiveMap=M),y&&(R.surfMat.normalMap=y,R.surfMat.normalScale.set(.9,.9)),_&&(R.cloudMat.alphaMap=_),R.surfMat.needsUpdate=!0,R.cloudMat.needsUpdate=!0,[p,_,y,M].filter(Boolean)},sun:async()=>{let p=await e(i+"sun.jpg");return p&&(d.sun.userData.mat.map=p),d.sun.userData.mat.needsUpdate=!0,[p].filter(Boolean)}};["mercury","venus","jupiter","mars","saturn","uranus","neptune"].forEach(p=>{g[p]=async()=>{let _=await e(i+p+".jpg");if(!_)return;let y=d[p].userData.mat;return y.map=_,y.bumpMap&&(y.bumpMap=_),y.needsUpdate=!0,[_]}});let m={earth:()=>{let p=d.earth.userData;p.surfMat.map=h.earth,p.surfMat.normalMap=null,p.surfMat.emissiveMap=c,p.cloudMat.alphaMap=o,p.surfMat.needsUpdate=p.cloudMat.needsUpdate=!0},sun:()=>{let p=d.sun.userData.mat;p.map=h.sun,p.needsUpdate=!0}};return["mercury","venus","jupiter","mars","saturn","uranus","neptune"].forEach(p=>{m[p]=()=>{let _=d[p].userData.mat;_.map=h[p],_.bumpMap&&(_.bumpMap=h[p]),_.needsUpdate=!0}}),Rn={sun:f,earth:u,mercury:d.mercury,venus:d.venus,jupiter:d.jupiter,saturn:d.saturn,uranus:d.uranus,neptune:d.neptune,mars:d.mars,glowTex:x,hd:g,reset:m},Nc}buildSky(e){let t=Rn;if(!t||!this.skyGroup)return;let n=9e3;this.skyDist=n,this.skyBodies=[],this.realSky=!0,this.epochDays=_a(new Date),this.orbitDays=this.orbitDays||0,this.skyBase=Ic(this.epochDays+this.orbitDays);let i=this.skyBase.bodies;for(let l of i){let h=l.id==="mars"?t.mars.clone(!0):t[l.id].clone(!0),u=new $e,d=new $e,f=new $e;d.rotation.z=-(l.tilt||0)*Math.PI/180,d.add(f),f.add(h),u.add(d);let x=n*Math.tan((l.ang||.5)*Math.PI/360);if(u.scale.setScalar(x),l.id==="venus"){let g=new Vn(new Tn({color:16769184,transparent:!0,opacity:.22,depthWrite:!1,blending:kn,map:t.glowTex}));g.scale.set(2.4,2.4,1),u.add(g)}{let g=document.createElement("canvas");g.width=192,g.height=64;let m=g.getContext("2d");m.font='600 50px "PingFang SC","Noto Sans SC",sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillStyle="rgba(225,236,247,.9)",m.fillText(l.name,96,33);let p=new ln(g);p.colorSpace=Qe;let _=new Vn(new Tn({map:p,transparent:!0,depthWrite:!1,opacity:.88}));_.layers.set(1),_.position.set(0,-2.7,0),_.scale.set(2.6,.85,1),u.add(_);var s=_}this.skyGroup.add(u),this.skyBodies.push({...l,group:u,spin:f,label:s,D:n,radius:x,phase:1.4+l.ang*2,idx:this.skyBodies.length})}let a=new $e;a.add(t.sun.clone(!0));let o=new Vn(new Tn({map:t.glowTex,color:16773583,transparent:!0,opacity:.95,depthWrite:!1,blending:kn}));o.scale.set(5.2,5.2,1);let c=new Vn(new Tn({map:t.glowTex,color:16757859,transparent:!0,opacity:.45,depthWrite:!1,blending:kn}));c.scale.set(13,13,1),a.add(o,c),a.scale.setScalar(7e3*Math.tan(.62*Math.PI/360)),this.sunModel=a,this.skyGroup.add(a)}simNowMs(){return Date.now()+(this.simOffsetMs||0)}refreshOrbit(){if(!this.epochDays)return;let e=this.realSky?_a(new Date(this.simNowMs())):this.epochDays+(this.orbitDays||0),t=Ic(e);this.skyBase=t,(this.skyBodies||[]).forEach(n=>{let i=t.bodies.find(s=>s.id===n.id);i&&(n.ra=i.ra,n.dec=i.dec,n.dist=i.dist)}),this._orbitStamp=performance.now()}stepOrbit(e){this.orbitDemo&&(this.orbitDays=(this.orbitDays||0)+e/2,(!this._orbitStamp||performance.now()-this._orbitStamp>350)&&this.refreshOrbit())}async loadPlanetHD(e){if(!(!Rn||!Rn.hd||!Rn.hd[e])){this._hdP=this._hdP||{},this._hdTex=this._hdTex||{};for(let t in this._hdTex)t!==e&&this._hdTex[t]&&(this._hdTex[t].forEach(n=>{try{n.dispose()}catch{}}),Rn.reset[t]&&Rn.reset[t](),delete this._hdTex[t],delete this._hdP[t]);return this._hdP[e]||(this._hdP[e]=Rn.hd[e]().then(t=>(this._hdTex[e]=t||[],t)).catch(()=>{})),this._hdP[e]}}updateSky(e){if(!this.skyGroup||!this.playerPos)return;this.stepOrbit(e);let t=this.camera.fov||62;if(this.starMap&&(this.starMap.visible=t>28&&!!(this.stars&&this.stars.visible)&&!this.skyViewTarget),this.stars){let i=this.renderer&&this.renderer.getPixelRatio?this.renderer.getPixelRatio():1;this.stars.material.uniforms.uScale.value=Math.max(1,i)}this.skyGroup.position.copy(this.playerPos);let n=this.sunAz||0;this.skyYaw==null&&(this.skyYaw=(this.camYaw||0)+.45-(n+Math.PI));for(let i of this.skyBodies||[]){let a=((Number.isFinite(this.timePhase)?this.timePhase:.36)*24-12)*15*Math.PI/180;i.id===(this.skyBodies[0]&&this.skyBodies[0].id)&&this.updateStarPoints(a);let o=Lc(i.ra,i.dec,this.site.lat,a+this.skyBase.sun.ra-i.ra),c=o.az,l=o.alt,h=Math.cos(l);if(i.group.visible=l>-.02,i.group.position.set(Math.sin(c)*h*i.D,Math.sin(l)*i.D,Math.cos(c)*h*i.D),i.az=c,i.elDeg=l*180/Math.PI,i.label){let f=Math.max(.18,(this.camera.fov||62)/62);i.label.scale.set(2.6*f,.85*f,1)}let u={mercury:1407.6,venus:-5832.5,earth:23.93,mars:24.62,jupiter:9.92,saturn:10.66,uranus:-17.24,neptune:16.11},d=2*Math.PI*24/((u[i.id]||24)*960);if(i.spin.rotation.y+=e*d*1.5,i.id==="earth"){let f=i.spin.children[0],x=f&&f.getObjectByName&&f.getObjectByName("earth-clouds");x&&(x.rotation.y+=e*.012)}if(i.az=c,i.elDeg=l*180/Math.PI,i.label){let f=Math.max(.18,(this.camera.fov||62)/62);i.label.scale.set(2.6*f,.85*f,1)}}if(this.skyFill){this.skyFill.position.copy(this.camera.position);let i=new P;this.camera.getWorldDirection(i),this.skyFill.target.position.copy(this.camera.position).addScaledVector(i,100),this.skyFill.target.updateMatrixWorld()}this.sunModel&&this.sunDir&&this.sunModel.position.copy(this.sunDir).multiplyScalar(7e3)}makeStars(e,t){let n=new ht,i=new Float32Array(e*3),s=new Float32Array(e*3),a=new Float32Array(e);for(let l=0;l<e;l++){let h=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1),d=t*(.75+Math.random()*.25);i[l*3]=Math.sin(u)*Math.cos(h)*d,i[l*3+1]=Math.cos(u)*d,i[l*3+2]=Math.sin(u)*Math.sin(h)*d;let f=.72+Math.random()*.28,x=.8+Math.random()*.2;s[l*3]=x,s[l*3+1]=x*(.95+Math.random()*.05),s[l*3+2]=x*(.92+Math.random()*.08),a[l]=Math.random()<.06?2.4:Math.random()<.2?1.6:1}n.setAttribute("position",new tt(i,3)),n.setAttribute("color",new tt(s,3)),n.setAttribute("size",new tt(a,1));let o=new si({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1}),c=new ri(n,o);return c.frustumCulled=!1,this.stars=c,c}async enterSite(e,t,n={}){this.disposeMenu();let i=new Xs;this.scene=i,i.fog=new Qr(461328,7e-5);let s=new yt(62,innerWidth/innerHeight,.08,42e3);this.camera=s,s.layers.enable(1),this.dem=t,this.size=3e4,this.site=e,this.nodes=[],this.buildings=[],this.footprints=[],this.dust=[],this.sun=new yn(16774370,3.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);let a=this.sun.shadow.camera;a.near=1,a.far=900,a.left=-160,a.right=160,a.top=160,a.bottom=-160,this.sun.shadow.bias=-6e-4,this.sun.layers.enable(1),i.add(this.sun,this.sun.target),this.skyFill=new yn(13623551,1.6),this.skyFill.layers.set(1),i.add(this.skyFill,this.skyFill.target),this.planetAmbient=new vs(12571886,.26),this.planetAmbient.layers.set(1),i.add(this.planetAmbient),this.planetSun=new yn(16774888,2.9),this.planetSun.layers.set(1),i.add(this.planetSun,this.planetSun.target),this.earthLight=new yn(7315408,.3),this.earthLight.position.set(1,.25,-.3),i.add(this.earthLight),i.add(new vs(4610156,.38)),this.playerLight=new rn(12375274,0,12,2),i.add(this.playerLight),this.headlamp=new Li(16773846,0,60,.55,.45,1.2),this.headlamp.castShadow=!1,i.add(this.headlamp,this.headlamp.target),this.skyGroup=new $e,i.add(this.skyGroup),this.starMap=this.makeStarSky(14e3),this.skyGroup.add(this.starMap),this.stars=this.makeStarPoints(7e3,13500),this.skyGroup.add(this.stars),this.starMap.visible=!1,this._starH=null,this.simOffsetMs=this.simOffsetMs||0,this.ghost=null,this.ghostMat=null,this.earth=null,this.sunDisc=null,await this.ensureSkyAssets(),this.buildSky(i),this.buildTerrain(),this.mapBase=null,this.buildPois(e),this.lander=lx();let o=-e.spawn.x,c=-e.spawn.z,l=this.heightAt(o,c);this.lander.position.set(o,l-.15,c),this.lander.rotation.y=e.spawn.rot||0,i.add(this.lander),this.astronaut=cx();let h=(e.spawn.rot||0)+Math.PI*.5;return this.playerPos=new P(o+Math.sin(h)*20,0,c+Math.cos(h)*20),this.playerPos.y=this.heightAt(this.playerPos.x,this.playerPos.z),this.astronaut.position.copy(this.playerPos),i.add(this.astronaut),this.rover=null,this.scatterRocks(),this.genNodes(e),this.initDust(),this.camYaw=Math.atan2(o-this.playerPos.x,c-this.playerPos.z),this.camPitch=-.05,this.camDist=10.5,this.camMode=2,this.updateCamera(0,!0),this}disposeMenu(){this.menuScene,this.scene,this.moonModel&&this.moonModel.traverse(e=>{e.isMesh&&e.geometry?.dispose?.()}),this.scene=null}disposeSurface(){this.surfaceScene&&(this.surfaceScene.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),e.material&&!Array.isArray(e.material)&&e.material.map?.dispose?.())}),this.surfaceScene=null)}makeEarth(){let e=new Ii().load("assets/earth.png");e.colorSpace=Qe;let t=new Tn({map:e,transparent:!0,depthWrite:!1,opacity:.96}),n=new Vn(t);return n.scale.set(84,84,1),n}makeSunDisc(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,244,214,.95)"),n.addColorStop(.55,"rgba(255,220,150,.25)"),n.addColorStop(1,"rgba(255,200,120,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new ln(e),s=new Vn(new Tn({map:i,transparent:!0,depthWrite:!1,blending:kn}));return s.scale.set(58,58,1),s}heightRaw(e,t){let n=this.dem,i=n.cx+e/n.res,s=n.cy-t/n.res,a=Math.max(0,Math.min(n.n-1,i)),o=Math.max(0,Math.min(n.n-1,s)),c=Math.floor(a),l=Math.floor(o),h=Math.min(n.n-1,c+1),u=Math.min(n.n-1,l+1),d=a-c,f=o-l,x=(g,m)=>n.data[m*n.n+g]*.5-n.centerH;return(x(c,l)*(1-d)+x(h,l)*d)*(1-f)+(x(c,u)*(1-d)+x(h,u)*d)*f}heightAt(e,t){let n=this.dem,i=n.cx+e/n.res,s=n.cy-t/n.res,a=Math.max(0,Math.min(n.n-1,i)),o=Math.max(0,Math.min(n.n-1,s)),c=Math.floor(a),l=Math.floor(o),h=Math.min(n.n-1,c+1),u=Math.min(n.n-1,l+1),d=a-c,f=o-l,x=(p,_)=>n.data[_*n.n+p]*.5-n.centerH,g=(x(c,l)*(1-d)+x(h,l)*d)*(1-f)+(x(c,u)*(1-d)+x(h,u)*d)*f,m=di(e*.0022,t*.0022,4,11)*4.2+di(e*.011,t*.011,3,23)*.85+di(e*.05,t*.05,2,31)*.18;return g+m}addLandmark(e){if(!e)return;let t=new $e,n=e.x,i=e.z,s=this.heightAt(n,i);t.position.set(n,s,i);let a=Ee(.035,.035,2.6,O.metal,8,0,1.3,0);t.add(a);let o=re(.9,.55,.02,O.orange,.45,2.35,0);t.add(o);let c=new Me(new _s(3.6,4.1,40),new pt({color:16758085,transparent:!0,opacity:.35,side:vt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.05,t.add(c);let l=new Me(new Lt(.5,.5,26,12,1,!0),new pt({color:16758085,transparent:!0,opacity:.1,side:vt,depthWrite:!1}));l.position.y=13,t.add(l),this.scene.add(t),this.landmarkObj=t}addFootprint(e,t,n){this.footprints||(this.footprints=[]);let i=new sa(.16,10),s=new pt({color:3092268,transparent:!0,opacity:.42,depthWrite:!1}),a=new Me(i,s);if(a.rotation.x=-Math.PI/2,a.rotation.z=n,a.scale.set(1,1.55,1),a.position.set(e,this.heightAt(e,t)+.03,t),this.scene.add(a),this.footprints.push(a),this.footprints.length>140){let o=this.footprints.shift();this.scene.remove(o),o.geometry.dispose(),o.material.dispose()}}scatterRocks(){let e=new Ks(1,0),t=new qe({color:9145224,roughness:.95,metalness:.02,flatShading:!0}),n=170,i=new gs(e,t,n),s=new Oe,a=new nn,o=new P,c=new P,l=this.playerPos,h=0;for(let u=0;u<n*3&&h<n;u++){let d=12+Math.pow(Ct(u,3,41),.6)*320,f=Ct(u,7,43)*Math.PI*2,x=l.x+Math.cos(f)*d,g=l.z+Math.sin(f)*d;if(Math.hypot(x-l.x,g-l.z)<10)continue;let m=.22+Math.pow(Ct(u,11,47),2.2)*1.5;o.set(x,this.heightAt(x,g)+m*.35,g),a.setFromEuler(new ds(Ct(u,13,51)*3.14,Ct(u,17,53)*3.14,Ct(u,19,59)*3.14)),c.set(m*(.8+Ct(u,23,61)*.6),m*(.55+Ct(u,29,67)*.6),m*(.8+Ct(u,31,71)*.6)),s.compose(o,a,c),i.setMatrixAt(h++,s)}i.count=h,i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,this.scene.add(i),this.rocks=i}demNormalTexture(){let e=this.dem,t=e.n,n=document.createElement("canvas");n.width=t,n.height=t;let i=n.getContext("2d"),s=i.createImageData(t,t),a=e.res,o=1.35,c=(h,u)=>e.data[u*t+h]*.5-e.centerH;for(let h=0;h<t;h++)for(let u=0;u<t;u++){let d=Math.max(0,u-1),f=Math.min(t-1,u+1),x=Math.max(0,h-1),g=Math.min(t-1,h+1),m=(c(f,h)-c(d,h))/((f-d)*a),p=(c(u,x)-c(u,g))/((g-x)*a),_=-m*o,y=-p*o,M=1,R=Math.hypot(_,y,M);_/=R,y/=R;let T=(h*t+u)*4;s.data[T]=(_*.5+.5)*255,s.data[T+1]=(y*.5+.5)*255,s.data[T+2]=(M/R*.5+.5)*255,s.data[T+3]=255}i.putImageData(s,0,0);let l=new ln(n);return l.wrapS=l.wrapT=Yt,l.anisotropy=4,l}regolithTexture(){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),i=n.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){let c=di(o*.05,a*.05,5,71)*.55+di(o*.22,a*.22,3,97)*.3,l=Ct(o*.5,a*.5,13);c=.72+c*.22+l*.06;let h=(a*512+o)*4;i.data[h]=i.data[h+1]=i.data[h+2]=Math.max(0,Math.min(255,c*255)),i.data[h+3]=255}n.putImageData(i,0,0);let s=new ln(t);return s.wrapS=s.wrapT=tn,s.repeat.set(54,54),s.anisotropy=4,s}buildTerrain(){let t=this.size,n=new Ri(t,t,512,512);n.rotateX(-Math.PI/2);let i=n.attributes.position,s=new Float32Array(i.count*3),a=this.albedo(),o=this.dem,c=Math.cos(this.site.lat*Math.PI/180);for(let f=0;f<i.count;f++){let x=i.getX(f),g=i.getZ(f),m=this.heightAt(x,g);i.setY(f,m-(x*x+g*g)/(2*rx));let p=this.site.lat-g/111320*(1/c||1),y=(this.site.lon+x/(111320*c||1)+180)/360%1,M=(90-p)/180,R=a(y,M),T=Ct(x*.01,g*.01,5),E=t/512,C=this.heightAt(x-E,g),v=this.heightAt(x+E,g),b=this.heightAt(x,g-E),I=this.heightAt(x,g+E),Y=.28+.72/(1+Math.hypot(v-C,I-b)/(2*E)*4.2),L=(.86+T*.28)*Y;s[f*3]=Math.min(1,R[0]*L),s[f*3+1]=Math.min(1,R[1]*L),s[f*3+2]=Math.min(1,R[2]*L)}n.setAttribute("color",new tt(s,3)),n.computeVertexNormals();let l=this.demNormalTexture(),h=ax(128,7);this.grainNormal=gu(h,1),this.grainNormal.repeat.set(900,900);let u=new qe({vertexColors:!0,map:this.regolithTexture(),roughness:.96,metalness:0,normalMap:l,normalScale:new pe(1.1,1.1)}),d=new Me(n,u);d.rotation.x=0,d.receiveShadow=!0,d.castShadow=!1,d.frustumCulled=!1,this.terrain=d,this.scene.add(d)}albedo(){if(this._alb)return this._alb;let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),n=this.mapImage;if(!n)return()=>[.55,.54,.52];t.drawImage(n,0,0,1024,512);let i=t.getImageData(0,0,1024,512).data;return this._alb=(s,a)=>{let o=Math.max(0,Math.min(1023,Math.floor((s%1+1)%1*1024))),l=(Math.max(0,Math.min(511,Math.floor(Math.max(0,Math.min(1,a))*512)))*1024+o)*4,h=(i[l]*.3+i[l+1]*.59+i[l+2]*.11)/255,u=Math.min(1,h*.62);return[u*1.02,u*1,u*.975]},this._alb}genNodes(e){let t=-e.spawn.x,n=-e.spawn.z,i=l=>Ct(l,e.seed||1,13),s=[],a=e.resource;for(let l=0;l<4;l++)s.push(a);for(let l=0;l<12;l++)s.push("regolith");for(let l=0;l<6;l++)s.push("ilmenite");for(let l=0;l<4;l++)s.push("sample");for(let l=0;l<3;l++)s.push("rareEarth");for(let l=0;l<3;l++)s.push("basalt");for(let l=0;l<3;l++)s.push("anorthosite");if(e.resource==="ice")for(let l=0;l<6;l++)s.push("ice");for(let l=0;l<4;l++){let h=l*1.7+.4,u=9+l*4,d=t+Math.cos(h)*u,f=n+Math.sin(h)*u,x=this.heightAt(d,f),g=mu(l===0?a:l===1?"ilmenite":"regolith",100+l);g.position.set(d,x,f),g.scale.setScalar(1.45+i(l)*.35);let m=new rn(l===0?8381439:16761963,.45,20,1.5);m.position.set(0,2.2,0),g.add(m),this.nodes.push({obj:g,type:g.userData.type,amount:3+Math.floor(i(l+9)*3),x:d,z:f}),this.scene.add(g)}let o=0,c=4;for(;s.length&&o<600;){o++;let l=i(o)*Math.PI*2,h=40+Math.sqrt(i(o+100))*7400,u=t+Math.cos(l)*h,d=n+Math.sin(l)*h;if(Math.abs(u)>9800||Math.abs(d)>9800)continue;let f=this.heightAt(u,d),x=this.heightAt(u+6,d)-this.heightAt(u-6,d),g=this.heightAt(u,d+6)-this.heightAt(u,d-6);if(Math.hypot(x,g)/12>.55)continue;for(let _ of this.buildings)Math.hypot(_.position.x-u,_.position.z-d)<12;let m=s.pop();if(m==="ice"&&h>3e3&&e.lat>-80)continue;let p=mu(m,o);p.position.set(u,f,d),p.rotation.y=i(o+3)*6.28,p.scale.setScalar(1.6+i(o+4)*.8),this.nodes.push({obj:p,type:m,amount:2+Math.floor(i(o+5)*3),x:u,z:d}),this.scene.add(p)}this.scene.userData.nodeCount=this.nodes.length}initDust(){let t=new ht,n=new Float32Array(90*3),i=new Float32Array(90);for(let a=0;a<90;a++)n[a*3+1]=-999,i[a]=0;t.setAttribute("position",new tt(n,3)),t.setAttribute("life",new tt(i,1));let s=new si({color:13619919,size:.09,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.dustPoints=new ri(t,s),this.dustPoints.frustumCulled=!1,this.scene.add(this.dustPoints),this.dustI=0}puff(e,t,n,i=3){let s=this.dustPoints.geometry,a=s.attributes.position.array;for(let o=0;o<i;o++){let c=this.dustI++%90;a[c*3]=e+(Math.random()-.5)*.8,a[c*3+1]=t+.08,a[c*3+2]=n+(Math.random()-.5)*.8}s.attributes.position.needsUpdate=!0,this.dustLife=this.dustLife||[]}addBuilding(e,t,n,i=0){let s=pu(e),a=this.heightAt(t,n);s.position.set(t,a-.02,n),s.rotation.y=i,this.scene.add(s);let o={type:e,obj:s,x:t,z:n,rot:i,power:0,o2:0,cap:0};return this.buildings.push(o),o}addRover(e,t,n=0){if(this.rover)return this.rover;let i=xu(),s=this.heightAt(e,t);return i.position.set(e,s,t),i.rotation.y=n,this.scene.add(i),this.rover={obj:i,x:e,z:t,rot:n,entered:!1,speed:0,steer:0},this.rover}createGhost(e){this.removeGhost();let t=pu(e),n=new pt({color:7274408,transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1});return t.traverse(i=>{i.isLight&&(i.intensity=0,i.visible=!1),i.isMesh&&(i.material=n,i.castShadow=!1,i.receiveShadow=!1)}),this.ghost=t,this.ghostMat=n,t.renderOrder=5,this.scene.add(t),t}removeGhost(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.traverse(e=>{e.isMesh&&e.geometry&&e.geometry.dispose()}),this.ghostMat&&this.ghostMat.dispose(),this.ghost=null,this.ghostMat=null)}timeToSunrise(){let e=this.skyBase;if(!e||!this.site)return 0;let t=this.site.lat*Math.PI/180,n=e.sun.dec,i=((Number.isFinite(this.timePhase)?this.timePhase:.4)*24-12)*15*Math.PI/180,s=c=>Math.sin(n)*Math.sin(t)+Math.cos(n)*Math.cos(t)*Math.cos(c);if(s(i)>.02)return 0;let a=.02,o=Math.PI/12;for(let c=1;c<14e3;c++)if(s(i+c*a)>.02)return c*a/o*36e5;return 0}scanPulse(e,t){this.scene.children.filter(a=>a.name==="scanRing").forEach(a=>{this.scene.remove(a),a.geometry.dispose(),a.material.dispose()}),this.scanRing&&(this.scanRing=null);let n=new _s(.93,1,72),i=new pt({color:9427455,transparent:!0,opacity:.5,side:vt,depthWrite:!1}),s=new Me(n,i);s.rotation.x=-Math.PI/2,s.position.set(e,this.heightAt(e,t)+.3,t),s.name="scanRing",this.scene.add(s),this.scanRing=s,this.scanT=0,setTimeout(()=>{s.parent&&(s.parent.remove(s),s.geometry.dispose(),s.material.dispose()),this.scanRing===s&&(this.scanRing=null)},1300),this.scanCenter=[e,t]}updateCamera(e,t=!1){let n=this.camera,i=this.playerPos;if(i)if(this.camMode===1){n.position.set(i.x,i.y+1.72,i.z);let s=new P(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch));n.lookAt(i.x+s.x,i.y+1.72+s.y,i.z+s.z)}else{let s=this.vehicle?9.5:this.camDist,a=new P(i.x,i.y+1.55,i.z),o=new P(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch)),c=a.clone().sub(o.multiplyScalar(s));c.y=Math.max(c.y,this.heightAt(c.x,c.z)+.6),t?n.position.copy(c):n.position.lerp(c,Math.min(1,e*9)),n.lookAt(a)}}setTimePhase(e){if(this.realSky&&this.site){let a=new Date(this.simNowMs());e=((a.getUTCHours()+a.getUTCMinutes()/60+a.getUTCSeconds()/3600+(this.site.lon||0)/15+12)%24+24)%24/24,this.timePhase=e;let l=Math.floor(_a(a));this._skyDayNo!==l&&(this._skyDayNo=l,this.refreshOrbit())}else this.timePhase=e,this._lastPhase!=null&&e<this._lastPhase-.3&&(this.orbitDays=(this.orbitDays||0)+1,this.refreshOrbit()),this._lastPhase=e;let t,n;if(this.skyBase){let a=(e*24-12)*15*Math.PI/180,o=Lc(this.skyBase.sun.ra,this.skyBase.sun.dec,this.site.lat,a);t=Math.sin(o.alt),n=o.az}else{let a=(e-.25)*Math.PI*2;t=Math.sin(a),n=a+.9}let i=Math.sqrt(Math.max(0,1-t*t)),s=new P(Math.sin(n)*i,t,Math.cos(n)*i);return this.sunAz=n,this.sunElev=t,this.sunDir=s,this.planetSun&&(this.planetSun.position.copy(this.playerPos).addScaledVector(s,500),this.planetSun.target.position.copy(this.playerPos),this.planetSun.target.updateMatrixWorld()),this.sun.position.copy(this.playerPos).addScaledVector(s,300),this.sun.target.position.copy(this.playerPos),this.sun.target.updateMatrixWorld(),this.sun.intensity=t>0?2.7*Math.min(1,t*2.4):0,this.earthLight.intensity=t>0?.22:.45,this.sunModel&&(this.sunModel.visible=t>-.02,this.sunModel.position.copy(s).multiplyScalar(7e3),this.skyGroup.position.copy(this.playerPos)),{elev:t,az:n}}update(e){if(this.t+=e,this.scene===this.menuScene&&this.moonPivot&&(this.moonPivot.rotation.y+=e*.03,this.moonModel&&(this.moonModel.rotation.y+=e*.012),this.camera.position.x=1.15+Math.sin(this.t*.05)*.12,this.camera.lookAt(1.15,.02,0)),this.updateSky(e),this.astronaut&&this.headlamp){let t=this.playerPos;this.headlamp.position.set(t.x,t.y+1.95,t.z),this.playerLight&&this.playerLight.position.set(t.x,t.y+1.6,t.z);let n=this.camMode===1?this.camYaw:this.camYaw;this.headlamp.target.position.set(t.x+Math.sin(n)*10,t.y-1,t.z+Math.cos(n)*10),this.headlamp.target.updateMatrixWorld()}if(this.dustPoints){let t=this.dustPoints.geometry.attributes.position.array;for(let n=0;n<90;n++)t[n*3+1]>-900&&(t[n*3+1]-=e*.12,t[n*3+1]<-200&&(t[n*3+1]=-999));this.dustPoints.geometry.attributes.position.needsUpdate=!0}if(this.scanRing){this.scanT+=e;let t=1+this.scanT*26;this.scanRing.scale.setScalar(t),this.scanRing.material.opacity=Math.max(0,.7-this.scanT*.7),this.scanT>1.1&&(this.scene.remove(this.scanRing),this.scanRing.geometry.dispose(),this.scanRing.material.dispose(),this.scanRing=null)}this.moonMaterial&&this.moonModel&&(this.moonModel.rotation.y+=0)}buildPois(e){let i=null,s=null,a=null;for(let o=-1e4;o<=1e4;o+=400)for(let c=-1e4;c<=1e4;c+=400){let l=this.heightAt(o,c);(!i||l>i.h)&&(i={x:o,z:c,h:l}),(!s||l<s.h)&&(s={x:o,z:c,h:l});let h=(this.heightAt(o+40,c)-this.heightAt(o-40,c))/80,u=(this.heightAt(o,c+40)-this.heightAt(o,c-40))/80,d=Math.hypot(h,u);Math.hypot(o,c)<8e3&&(!a||d>a.sl)&&(a={x:o,z:c,sl:d})}this.pois=[{name:"\u6700\u9AD8\u70B9",type:"peak",x:i.x,z:i.z,note:`+${Math.round(i.h)} m`},{name:"\u6700\u4F4E\u70B9",type:"pit",x:s.x,z:s.z,note:`${Math.round(s.h)} m`},{name:"\u9661\u5761",type:"slope",x:a.x,z:a.z,note:`${Math.round(Math.atan(a.sl)*57.3)}\xB0`},{name:e.target.name,type:"target",x:e.target.x,z:e.target.z,note:"\u4EFB\u52A1\u5730\u6807"}]}getMapBase(){if(this.mapBase)return this.mapBase;let e=1024,t=1e4,n=t*2,i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),a=s.createImageData(e,e),o=new Float32Array(e*e),c=-.62,l=-.78,h=1e9,u=-1e9;for(let f=0;f<e;f++){let x=(f/e-.5)*n;for(let g=0;g<e;g++){let m=(g/e-.5)*n,p=this.heightRaw(m,x);o[f*e+g]=p,p<h&&(h=p),p>u&&(u=p)}}let d=40;for(let f=0;f<e;f++){let x=(f/e-.5)*n;for(let g=0;g<e;g++){let m=f*e+g,p=o[m],_=g+2<e?o[m+2]:p,y=f+2<e?o[m+2*e]:p,M=(p-_)/(n/e*2),R=(p-y)/(n/e*2),T=.82+(M*c+R*l)*3.4;T=Math.max(.32,Math.min(1.15,T));let E=(p-h)/Math.max(1,u-h),C=62+E*126,v=68+E*120,b=78+E*104,I=m*4;a.data[I]=Math.min(255,C*T+6),a.data[I+1]=Math.min(255,v*T+7),a.data[I+2]=Math.min(255,b*T+9),a.data[I+3]=255;let D=Math.round(p/100);g+1<e&&f+1<e&&(Math.round(_/100)!==D||Math.round(y/100)!==D)&&(a.data[I]=88,a.data[I+1]=108,a.data[I+2]=130)}}return s.putImageData(a,0,0),this.mapH=[h,u],this.mapBase=i,i}drawMinimap(e,t,n){let i=e.getContext("2d"),s=e.width,a=e.height,o=1e4,c=Math.max(1,Math.min(8,n.zoom||1)),l=Math.max(-o,Math.min(o,n.cx||0)),h=Math.max(-o,Math.min(o,n.cz||0)),u=o*2/c,d=s/u;i.setTransform(1,0,0,1,0,0),i.fillStyle="#070a0e",i.fillRect(0,0,s,a),i.imageSmoothingEnabled=!0,i.setTransform(d,0,0,-d,s/2-l*d,a/2+h*d),i.drawImage(this.getMapBase(),-o,-o,o*2,o*2),i.lineWidth=1/d,i.strokeStyle="rgba(150,180,210,.14)";let f=c>4?500:1e3,x=Math.floor((l-u/2)/f)*f,g=l+u/2,m=Math.floor((h-u/2)/f)*f,p=h+u/2;for(let I=x;I<=g;I+=f)i.beginPath(),i.moveTo(I,h-u/2),i.lineTo(I,h+u/2),i.stroke();for(let I=m;I<=p;I+=f)i.beginPath(),i.moveTo(l-u/2,I),i.lineTo(l+u/2,I),i.stroke();let _=5/d;for(let I of this.pois||[]){let D=I.type==="target"?"#ffb545":I.type==="peak"?"#ffd8a0":I.type==="pit"?"#8fd9ff":"#d2a6ff";i.fillStyle=D,i.strokeStyle="rgba(0,0,0,.55)",i.lineWidth=1.5/d,i.beginPath(),i.arc(I.x,I.z,_,0,7),i.fill(),i.stroke(),c>=2.5&&(i.font=`${11/d}px ui-monospace,monospace`,i.fillStyle="rgba(232,240,248,.9)",i.fillText(I.name,I.x+7/d,I.z+3/d))}for(let I of this.buildings)i.fillStyle=I.type==="solar"?"#ffb545":"#6fd6ff",i.fillRect(I.x-2.2/d,I.z-2.2/d,4.4/d,4.4/d);for(let I of this.nodes){if(!I.scanned||I.picked)continue;let D=va[I.type]?.color||16777215;i.fillStyle="#"+D.toString(16).padStart(6,"0"),i.beginPath(),i.arc(I.x,I.z,2/d,0,7),i.fill()}this.lander&&(i.fillStyle="#fff",i.beginPath(),i.arc(this.lander.position.x,this.lander.position.z,3/d,0,7),i.fill(),i.strokeStyle="rgba(255,255,255,.4)",i.lineWidth=1/d,i.beginPath(),i.arc(this.lander.position.x,this.lander.position.z,7/d,0,7),i.stroke());let y=this.playerPos;y&&(i.fillStyle="#7cf0c0",i.beginPath(),i.arc(y.x,y.z,3.2/d,0,7),i.fill(),i.strokeStyle="#7cf0c0",i.lineWidth=1.4/d,i.beginPath(),i.moveTo(y.x,y.z),i.lineTo(y.x+Math.sin(this.camYaw)*9/d,y.z+Math.cos(this.camYaw)*9/d),i.stroke()),i.setTransform(1,0,0,1,0,0);let M=s*.26,R=[50,100,200,300,500,1e3,2e3,3e3,5e3],T=R[0],E=1e9;for(let I of R){let D=Math.abs(I*d-M);D<E&&(E=D,T=I)}let C=T*d;i.fillStyle="rgba(210,225,240,.82)",i.strokeStyle="rgba(210,225,240,.82)",i.lineWidth=1.2;let v=14,b=a-44;i.beginPath(),i.rect(v,b-3,C,3),i.stroke(),i.fillRect(v,b-3,C/2,3),i.font="10px ui-monospace,monospace",i.fillText(T>=1e3?T/1e3+" km":T+" m",v+C+6,b+2)}drawMinimapLegacy(e,t){let n=e.getContext("2d"),i=e.width,s=e.height,a=1e4,o=n.createImageData(i,s),c=a*2,l=-.62,h=-.78;for(let f=0;f<s;f++){let x=(f/s-.5)*c;for(let g=0;g<i;g++){let m=(g/i-.5)*c,p=this.heightRaw(m,x),_=(p-this.heightRaw(m+36,x))/36,y=(p-this.heightRaw(m,x+36))/36,M=.62+(_*l+y*h)*2.6;M=Math.max(.12,Math.min(.98,M));let R=(f*i+g)*4;o.data[R]=46*M+10,o.data[R+1]=48*M+11,o.data[R+2]=52*M+13,o.data[R+3]=255}}n.putImageData(o,0,0),n.save(),n.translate(i/2,s/2);let u=i/c;for(let f of[2,5,10])n.strokeStyle="rgba(140,170,200,.18)",n.lineWidth=1,n.beginPath(),n.arc(0,0,f*1e3*u,0,7),n.stroke(),n.fillStyle="rgba(150,175,200,.45)",n.font="9px ui-monospace,monospace",n.fillText(f+"km",4,-f*1e3*u+11);for(let f of this.buildings)n.fillStyle=f.type==="solar"?"#ffb545":"#6fd6ff",n.fillRect(f.x*u-2.5,-f.z*u-2.5,5,5);for(let f of this.nodes){if(!f.scanned&&!f.picked)continue;let x=va[f.type]?.color||16777215;n.fillStyle="#"+x.toString(16).padStart(6,"0"),n.beginPath(),n.arc(f.x*u,-f.z*u,2.4,0,7),n.fill()}this.lander&&(n.fillStyle="#fff",n.beginPath(),n.arc(this.lander.position.x*u,-this.lander.position.z*u,3.4,0,7),n.fill(),n.strokeStyle="rgba(255,255,255,.35)",n.beginPath(),n.arc(this.lander.position.x*u,-this.lander.position.z*u,7,0,7),n.stroke());let d=this.playerPos;n.fillStyle="#7cf0c0",n.beginPath(),n.arc(d.x*u,-d.z*u,3,0,7),n.fill(),n.strokeStyle="#7cf0c0",n.beginPath(),n.moveTo(d.x*u,-d.z*u),n.lineTo(d.x*u+Math.sin(this.camYaw)*12,-d.z*u-Math.cos(this.camYaw)*12),n.stroke(),n.restore(),n.fillStyle="rgba(210,225,240,.75)",n.font="bold 12px ui-monospace,monospace",n.fillText("N",12,22),n.beginPath(),n.moveTo(12,30),n.lineTo(16,42),n.lineTo(20,30),n.strokeStyle="rgba(210,225,240,.55)",n.stroke(),n.strokeStyle="rgba(255,255,255,.12)",n.strokeRect(.5,.5,i-1,s-1)}};var Dc={ice:"\u6C34\u51B0",helium3:"\u6C26-3",titanium:"\u949B\u94C1\u77FF",sample:"\u5CA9\u6837"},wt={regolith:{name:"\u6708\u58E4",icon:"\u58E4",color:"#9c9a92",kind:"res",desc:"\u7EC6\u7C92\u98CE\u5316\u5C42\uFF0C\u542B\u6C27\u3001\u7845\u3001\u94DD\uFF0C\u662F\u6708\u9762\u5DE5\u4E1A\u7684\u57FA\u7840\u539F\u6599\u3002"},ilmenite:{name:"\u949B\u94C1\u77FF",icon:"\u949B",color:"#6d6a63",kind:"res",desc:"\u5BCC\u542B\u94C1\u4E0E\u949B\u7684\u77FF\u7269\uFF0C\u53EF\u8FD8\u539F\u5236\u6C27\u3001\u51B6\u70BC\u5408\u91D1\u3002"},ice:{name:"\u6C34\u51B0",icon:"\u51B0",color:"#7fd4ff",kind:"res",desc:"\u6765\u81EA\u6C38\u4E45\u9634\u5F71\u533A\u7684\u6C34\u51B0\uFF0C\u53EF\u5236\u6C27\u3001\u5236\u6C22\u548C\u8865\u7ED9\u751F\u547D\u7EF4\u6301\u3002"},helium3:{name:"\u6C26-3",icon:"\u6C26",color:"#ffd36b",kind:"res",desc:"\u592A\u9633\u98CE\u6CE8\u5165\u6708\u58E4\u7684\u7A00\u6709\u540C\u4F4D\u7D20\uFF0C\u805A\u53D8\u71C3\u6599\u7684\u6F5C\u5728\u6765\u6E90\u3002"},sample:{name:"\u5CA9\u6837",icon:"\u5CA9",color:"#c8b79a",kind:"res",desc:"\u5177\u6709\u5730\u8D28\u4FE1\u606F\u7684\u5CA9\u77F3\u6837\u672C\uFF0C\u4EFB\u52A1\u4EA4\u4ED8\u7269\u3002"},rareEarth:{name:"\u7A00\u571F",icon:"\u7A00",color:"#c79bff",kind:"res",desc:"\u7528\u4E8E\u5236\u9020\u9AD8\u5BC6\u5EA6\u7535\u5B50\u5143\u4EF6\u3002"},basalt:{name:"\u7384\u6B66\u5CA9",icon:"\u7384",color:"#5c5f63",kind:"res",desc:"\u6708\u6D77\u7194\u5CA9\u51B7\u5374\u5F62\u6210\u7684\u7EC6\u7C92\u706B\u5C71\u5CA9\uFF0C\u53EF\u62C9\u5236\u7384\u6B66\u5CA9\u7EA4\u7EF4\u3002"},anorthosite:{name:"\u659C\u957F\u5CA9",icon:"\u659C",color:"#bfc3c9",kind:"res",desc:"\u660E\u4EAE\u7684\u9AD8\u5730\u539F\u59CB\u6708\u58F3\u5CA9\u77F3\uFF0C\u8BB0\u5F55\u6708\u7403\u65E9\u671F\u5CA9\u6D46\u6D0B\u5386\u53F2\u3002"},aluminum:{name:"\u94DD",icon:"\u94DD",color:"#cfd6dd",kind:"mat",desc:"\u7531\u6708\u58E4\u51B6\u70BC\u5F97\u5230\u7684\u7ED3\u6784\u91D1\u5C5E\u3002"},silicon:{name:"\u7845",icon:"\u7845",color:"#8fa3b8",kind:"mat",desc:"\u5149\u4F0F\u7535\u6C60\u4E0E\u82AF\u7247\u7684\u539F\u6599\u3002"},alloy:{name:"\u5408\u91D1",icon:"\u5408",color:"#b9c2cc",kind:"mat",desc:"\u94DD\u949B\u5408\u91D1\uFF0C\u7528\u4E8E\u627F\u529B\u7ED3\u6784\u4E0E\u94BB\u5177\u3002"},circuit:{name:"\u7535\u8DEF",icon:"\u8DEF",color:"#7cf0c0",kind:"mat",desc:"\u6708\u9762\u7EA7\u63A7\u5236\u7535\u8DEF\u677F\u3002"},glass:{name:"\u6708\u58E4\u73BB\u7483",icon:"\u73BB",color:"#9fd7d2",kind:"mat",desc:"\u5FAE\u6CE2\u70E7\u7ED3\u6708\u58E4\u5F97\u5230\u7684\u73BB\u7483\u9676\u74F7\uFF0C\u53EF\u505A\u7A97\u7247\u4E0E\u7EDD\u7F18\u4EF6\u3002"},ceramic:{name:"\u9676\u74F7",icon:"\u9676",color:"#d8cfc0",kind:"mat",desc:"\u70E7\u7ED3\u6210\u578B\u7684\u8010\u9AD8\u6E29\u9676\u74F7\uFF0C\u7528\u4E8E\u94BB\u5934\u4E0E\u9694\u70ED\u5C42\u3002"},battery:{name:"\u7535\u6C60",icon:"\u7535",color:"#ffb545",kind:"mat",desc:"\u9AD8\u80FD\u91CF\u5BC6\u5EA6\u50A8\u80FD\u5355\u5143\u3002"},o2can:{name:"\u6C27\u6C14\u7F50",icon:"\u6C27",color:"#8fe7ff",kind:"use",desc:"\u4FBF\u643A\u6C27\u6C14\u8865\u5145\uFF0C\u6062\u590D 35% \u751F\u547D\u7EF4\u6301\u3002"},batpack:{name:"\u7535\u6C60\u5305",icon:"\u5145",color:"#ffd166",kind:"use",desc:"\u4FBF\u643A\u7535\u6E90\uFF0C\u6062\u590D 40% \u7535\u91CF\u3002"},repairkit:{name:"\u7EF4\u4FEE\u5305",icon:"\u4FEE",color:"#ff9a7a",kind:"use",desc:"\u4FEE\u8865\u5B87\u822A\u670D\uFF0C\u6062\u590D 30% \u5B8C\u6574\u5EA6\u3002"},flare:{name:"\u4FE1\u53F7\u5F39",icon:"\u7130",color:"#ff6b6b",kind:"use",desc:"\u7167\u4EAE\u5468\u56F4 30 \u7C73\uFF0C\u6301\u7EED 90 \u79D2\u3002"},flag:{name:"\u65D7\u5E1C",icon:"\u65D7",color:"#ffffff",kind:"use",desc:"\u5728\u6708\u9762\u7559\u4E0B\u4EBA\u7C7B\u5B58\u5728\u7684\u6807\u8BB0\u3002"},camera:{name:"\u76F8\u673A",icon:"\u6444",color:"#9ad0ff",kind:"tool",desc:"\u62CD\u6444\u6708\u9762\u4E0E\u5730\u7403\u5408\u5F71\uFF0C\u5B8C\u6210\u4EFB\u52A1\u8BB0\u5F55\u3002"},scanner:{name:"\u626B\u63CF\u4EEA",icon:"\u626B",color:"#6fd6ff",kind:"tool",desc:"\u8109\u51B2\u626B\u63CF\u5468\u56F4\u8D44\u6E90\u70B9\uFF0C\u6807\u8BB0 120 \u7C73\u5185\u7684\u76EE\u6807\u3002"},drill:{name:"\u94BB\u673A",icon:"\u94BB",color:"#ffb545",kind:"tool",desc:"\u94BB\u53D6\u5CA9\u82AF\u4E0E\u6DF1\u5C42\u8D44\u6E90\uFF0C\u91C7\u96C6\u901F\u5EA6 +120%\u3002"},corebit:{name:"\u91D1\u521A\u77F3\u94BB\u5934",icon:"\u82AF",color:"#e8e2c9",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u91C7\u96C6\u901F\u5EA6 +60%\uFF0C\u6BCF\u6B21\u591A\u91C7 1 \u4EFD\u3002"},oxypack:{name:"\u4FBF\u643A\u5236\u6C27\u5668",icon:"\u5236",color:"#8fe7ff",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u6C27\u6C14\u6D88\u8017 -25%\uFF0C\u53EF\u4E0E\u5236\u6C27\u7AD9\u53E0\u52A0\u3002"},solarpack:{name:"\u6298\u53E0\u592A\u9633\u80FD\u677F",icon:"\u5149",color:"#ffd166",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u6708\u663C\u81EA\u52A8\u5145\u7535 +0.5%/\u79D2\u3002"},samplebox:{name:"\u6837\u54C1\u7BB1",icon:"\u7BB1",color:"#b98b5e",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u643A\u5E26\u4E0A\u9650 +12 \u5355\u4F4D\u3002"},lamp:{name:"\u7167\u660E\u706F",icon:"\u706F",color:"#ffe7b2",kind:"use",place:!0,desc:"\u653E\u7F6E\u5728\u6708\u9762\uFF0C\u63D0\u4F9B 40 \u7C73\u8303\u56F4\u7167\u660E\uFF0C\u6301\u7EED\u5230\u4E0B\u6B21\u6708\u591C\u3002"},medkit:{name:"\u6025\u6551\u5305",icon:"\u533B",color:"#ff9a9a",kind:"use",desc:"\u6062\u590D\u4F53\u6E29\u4E0E\u5B87\u822A\u670D\u5B8C\u6574\u5EA6\uFF0C\u5404 +35%\u3002"},thermo:{name:"\u4FDD\u6E29\u6BEF",icon:"\u6696",color:"#ffb27a",kind:"use",desc:"\u77ED\u65F6\u63D0\u5347\u4FDD\u6E29\uFF0C\u4F53\u6E29 +45%\uFF0C\u6D88\u8017 8% \u7535\u91CF\u3002"},pick:{name:"\u91C7\u6837\u9524",icon:"\u9524",color:"#c9a36b",kind:"tool",desc:"\u6572\u53D6\u5CA9\u77F3\u6837\u672C\u7684\u57FA\u7840\u5DE5\u5177\u3002"},roverkit:{name:"\u6708\u7403\u8F66",icon:"\u8F66",color:"#8fe3ff",kind:"use",desc:"\u516D\u8F6E\u52A0\u538B\u6708\u7403\u8F66\uFF0C\u53EF\u5728\u6708\u9762\u9A7E\u9A76\uFF0C\u643A\u5E26\u7269\u8D44\u4E0E\u6C27\u6C14\u3002"}},ba=[{id:"aluminum",out:"aluminum",n:1,cost:{regolith:3},time:6,name:"\u51B6\u70BC\u94DD"},{id:"silicon",out:"silicon",n:1,cost:{regolith:3},time:6,name:"\u63D0\u7EAF\u7845"},{id:"alloy",out:"alloy",n:1,cost:{aluminum:2,ilmenite:1},time:8,name:"\u51B6\u70BC\u94DD\u949B\u5408\u91D1"},{id:"circuit",out:"circuit",n:1,cost:{silicon:1,rareEarth:1},time:8,name:"\u5370\u5236\u7535\u8DEF\u677F"},{id:"battery",out:"battery",n:1,cost:{alloy:1,rareEarth:1,ice:1},time:9,name:"\u7EC4\u88C5\u7535\u6C60"},{id:"o2can",out:"o2can",n:1,cost:{ice:1,aluminum:1},time:5,name:"\u7535\u89E3\u5236\u6C27\u7F50"},{id:"batpack",out:"batpack",n:1,cost:{battery:1,aluminum:1},time:5,name:"\u4FBF\u643A\u7535\u6C60\u5305"},{id:"repairkit",out:"repairkit",n:1,cost:{alloy:1,circuit:1},time:6,name:"\u5B87\u822A\u670D\u7EF4\u4FEE\u5305"},{id:"flare",out:"flare",n:2,cost:{aluminum:1,ice:1},time:3,name:"\u4FE1\u53F7\u7167\u660E\u5F39"},{id:"flag",out:"flag",n:1,cost:{aluminum:2,regolith:1},time:4,name:"\u6708\u9762\u65D7\u5E1C"},{id:"camera",out:"camera",n:1,cost:{circuit:1,aluminum:1},time:6,name:"\u6708\u9762\u76F8\u673A"},{id:"pick",out:"pick",n:1,cost:{alloy:1,regolith:2},time:4,name:"\u91C7\u6837\u9524"},{id:"roverkit",out:"roverkit",n:1,cost:{regolith:8,aluminum:5,battery:1},time:10,name:"\u6708\u7403\u8F66"},{id:"drill",out:"drill",n:1,cost:{alloy:2,circuit:1,aluminum:2},time:8,name:"\u624B\u6301\u94BB\u673A"},{id:"glass",out:"glass",n:1,cost:{regolith:2},time:4,name:"\u70E7\u7ED3\u6708\u58E4\u73BB\u7483"},{id:"ceramic",out:"ceramic",n:1,cost:{regolith:2,aluminum:1},time:5,name:"\u70E7\u7ED3\u9676\u74F7"},{id:"corebit",out:"corebit",n:1,cost:{alloy:1,ceramic:2},time:8,name:"\u91D1\u521A\u77F3\u94BB\u5934"},{id:"oxypack",out:"oxypack",n:1,cost:{ice:1,aluminum:1,circuit:1},time:6,name:"\u4FBF\u643A\u5236\u6C27\u5668"},{id:"solarpack",out:"solarpack",n:1,cost:{silicon:2,aluminum:1,circuit:1},time:8,name:"\u6298\u53E0\u592A\u9633\u80FD\u677F"},{id:"samplebox",out:"samplebox",n:1,cost:{aluminum:2,ceramic:1},time:5,name:"\u6837\u54C1\u7BB1"},{id:"lamp",out:"lamp",n:1,cost:{aluminum:1,battery:1,circuit:1},time:5,name:"\u6708\u9762\u7167\u660E\u706F"},{id:"medkit",out:"medkit",n:1,cost:{ice:1,aluminum:1,circuit:1},time:6,name:"\u6025\u6551\u5305"},{id:"thermo",out:"thermo",n:1,cost:{aluminum:1,glass:1},time:4,name:"\u4FDD\u6E29\u6BEF"}],fi={solar:{name:"\u592A\u9633\u80FD\u9635\u5217",icon:"\u9633",cost:{regolith:6,silicon:2,aluminum:2},time:10,desc:"\u6708\u663C\u53D1\u7535 1.2 kW\uFF0C\u591C\u95F4\u505C\u6B62\u8F93\u51FA\u3002",power:1.2,size:[4.2,.4,2.6]},batterybank:{name:"\u50A8\u80FD\u7535\u7AD9",icon:"\u50A8",cost:{battery:2,aluminum:3},time:10,desc:"\u50A8\u80FD\u4E0A\u9650 +60%\uFF0C\u591C\u95F4\u4E3A\u57FA\u5730\u4F9B\u7535\u3002",storage:60,size:[2.4,1.2,2.4]},o2plant:{name:"\u5236\u6C27\u7AD9",icon:"\u6C27",cost:{ilmenite:4,aluminum:3,circuit:1},time:12,desc:"\u8FD8\u539F\u949B\u94C1\u77FF\u5236\u6C27\uFF0C\u4E3A\u57FA\u5730\u8865\u7ED9\u6C27\u6C14\u3002",o2:.9,size:[2.2,3.4,2.2]},habitat:{name:"\u5C45\u4F4F\u8231",icon:"\u8231",cost:{regolith:10,aluminum:6,alloy:2},time:16,desc:"\u589E\u538B\u8231\u4F53\uFF0C\u9760\u8FD1\u53EF\u8865\u6C27\u3001\u4FDD\u6E29\u5E76\u6062\u590D\u4F53\u529B\u3002",size:[5.2,2.6,4.2]},storage:{name:"\u7269\u8D44\u4ED3",icon:"\u4ED3",cost:{regolith:4,aluminum:2},time:8,desc:"\u643A\u5E26\u4E0A\u9650 +25 \u5355\u4F4D\u3002",cap:25,size:[2.6,1.8,2]},drillrig:{name:"\u94BB\u63A2\u5E73\u53F0",icon:"\u94BB",cost:{alloy:3,circuit:2,aluminum:3},time:14,desc:"\u81EA\u52A8\u94BB\u53D6\u6708\u58E4\u4E0E\u949B\u94C1\u77FF\uFF0C\u6BCF 40 \u79D2\u4EA7\u51FA\u4E00\u6B21\u3002",size:[2.2,4.2,2.2]},comms:{name:"\u901A\u8BAF\u5929\u7EBF",icon:"\u8BAF",cost:{circuit:3,aluminum:4,alloy:2},time:15,desc:"\u5EFA\u7ACB\u4E0E\u5730\u7403\u7684\u901A\u8BAF\u94FE\u8DEF\uFF0C\u5B8C\u6210\u4EFB\u52A1\u5FC5\u9700\u3002",size:[3,4.6,3]},greenhouse:{name:"\u751F\u6001\u8231",icon:"\u751F",cost:{regolith:6,ice:4,circuit:1},time:14,desc:"\u5229\u7528\u6C34\u51B0\u4E0E\u5149\u7167\u57F9\u517B\u690D\u7269\uFF0C\u7F13\u6162\u8865\u5145\u6C27\u6C14\u3002",o2:.4,size:[3.6,2.2,3.6]},beacon:{name:"\u5BFC\u822A\u4FE1\u6807",icon:"\u6807",cost:{circuit:1,aluminum:2},time:6,desc:"\u5728\u6708\u9762\u6807\u8BB0\u822A\u7EBF\uFF0C\u53EF\u5728\u4EFB\u610F\u4F4D\u7F6E\u653E\u7F6E\u3002",size:[.6,3,.6]},rover:{name:"\u6708\u7403\u8F66",icon:"\u8F66",cost:{alloy:6,circuit:3,battery:2},time:18,desc:"\u516D\u8F6E\u9A71\u52A8\uFF0C\u53EF\u9A7E\u9A76\u5E76\u643A\u5E26\u7269\u8D44\u3002",size:[3.6,2,2.4]}},_u=r=>{let e=Dc[r.resource]||"\u5CA9\u6837";return[{id:"m1",title:"\u51FA\u8231\u8BC4\u4F30",desc:"\u4F7F\u7528\u626B\u63CF\u4EEA\uFF0C\u6807\u8BB0 3 \u4E2A\u8D44\u6E90\u70B9",target:3},{id:"m2",title:"\u6708\u58E4\u91C7\u6837",desc:"\u91C7\u96C6 8 \u4EFD\u6708\u58E4",target:8},{id:"m3",title:"\u5EFA\u7ACB\u7535\u529B",desc:"\u5EFA\u9020\u4E00\u5EA7\u592A\u9633\u80FD\u9635\u5217",target:1},{id:"m4",title:"\u751F\u547D\u7EF4\u6301",desc:"\u5EFA\u9020\u5236\u6C27\u7AD9\u5E76\u8865\u5145\u6C27\u6C14",target:1},{id:"m5",title:`\u79D1\u5B66\u6837\u672C\uFF1A${e}`,desc:`\u91C7\u96C6 3 \u4EFD${e}`,target:3},{id:"m6",title:"\u5730\u8D28\u52D8\u63A2",desc:`\u62B5\u8FBE\u300C${r.target.name}\u300D\u5E76\u5B8C\u6210\u62CD\u7167`,target:1},{id:"m7",title:"\u6708\u591C\u751F\u5B58",desc:"\u5728\u6708\u591C\u4E2D\u5B58\u6D3B\uFF0C\u4FDD\u6301\u5B87\u822A\u670D\u5B8C\u6574",target:1},{id:"m8",title:"\u5EFA\u7ACB\u901A\u8BAF",desc:"\u5EFA\u9020\u901A\u8BAF\u5929\u7EBF\u5E76\u653E\u7F6E\u5BFC\u822A\u4FE1\u6807",target:2},{id:"m9",title:"\u8FD4\u56DE\u7740\u9646\u5668",desc:"\u643A\u5E26\u6837\u672C\u8FD4\u56DE\u7740\u9646\u5668\uFF0C\u63D0\u4EA4\u4EFB\u52A1",target:1}]},Uc=["\u6708\u7403\u91CD\u529B\u4EC5\u4E3A\u5730\u7403\u7684 1/6\uFF0C\u8DF3\u8DC3\u4F1A\u66F4\u6162\u3001\u66F4\u8FDC\u3002","\u6708\u663C\u7EA6 14 \u4E2A\u5730\u7403\u65E5\uFF0C\u6708\u591C\u540C\u6837\u6F2B\u957F\uFF0C\u592A\u9633\u80FD\u4F1A\u505C\u6B62\u8F93\u51FA\u3002","\u9760\u8FD1\u7740\u9646\u5668\u6216\u5C45\u4F4F\u8231\u53EF\u4EE5\u8865\u5145\u6C27\u6C14\u4E0E\u7535\u91CF\u3002","\u5728\u6C38\u4E45\u9634\u5F71\u5751\u4E2D\u624D\u53EF\u80FD\u627E\u5230\u6C34\u51B0\u3002","\u6C26-3 \u5BCC\u96C6\u4E8E\u6708\u6D77\u7384\u6B66\u5CA9\u6708\u58E4\u4E2D\u3002","\u949B\u94C1\u77FF\u53EF\u4EE5\u7528\u6C22\u6C14\u6216\u78B3\u8FD8\u539F\u5236\u6C27\u3002"],yu=[["\u6708\u7403\u5168\u7403\u6A21\u578B","NASA SVS\u300AMoon 3D Models for Web, AR, and Animation\u300B(2026)\uFF0Cmoon_small.glb"],["\u6708\u9762\u5730\u5F62","NASA LRO LOLA / SELENE Kaguya TC \u5408\u5E76\u9AD8\u7A0B SLDEM2015\uFF0C\u7EA6 59 m/\u50CF\u7D20\uFF08USGS Astrogeology \u5206\u53D1\uFF09"],["\u6708\u9762\u5F71\u50CF","NASA LRO LROC WAC \u5F69\u8272\u6708\u9762\u56FE 4K\uFF08NASA SVS CGI Moon Kit\uFF09"],["\u5730\u7403\u5F71\u50CF","NASA Apollo 17\u300CBlue Marble\u300DAS17-148-22727\uFF081972\uFF09"]];var vn=[{id:"apollo11",name:"\u9759\u6D77\u57FA\u5730",en:"Apollo 11 / Mare Tranquillitatis",lat:.6741,lon:23.473,year:"1969",agency:"NASA",diam:null,desc:"\u4EBA\u7C7B\u9996\u6B21\u8F7D\u4EBA\u767B\u6708\u7740\u9646\u70B9\u3002\u963F\u6CE2\u7F57 11 \u53F7\u4E8E 1969 \u5E74 7 \u6708 20 \u65E5\u964D\u843D\u5728\u9759\u6D77\uFF0C\u5B87\u822A\u5458\u5728\u6708\u9762\u505C\u7559\u7EA6 21.5 \u5C0F\u65F6\u3002",target:{name:"\u897F\u4FA7\u6708\u58E4\u9AD8\u5730",dlat:0,dlon:-.055,x:-6122.2,z:0},resource:"helium3",demMin:-4214,demMax:3300,demCenter:-1932,slopeMean:6.9,patchKm:30.3,demFile:"assets/sites/apollo11.dem",demN:512,demRes:59.2252938,centerH:-1929.5,spawn:{x:1421.41,z:947.6,rot:0,yaw:.7},elevation:-1930},{id:"apollo17",name:"\u9676\u62C9\u65AF-\u5229\u7279\u7F57",en:"Apollo 17 / Taurus-Littrow",lat:20.1908,lon:30.7717,year:"1972",agency:"NASA",diam:null,desc:"\u963F\u6CE2\u7F57\u8BA1\u5212\u6700\u540E\u4E00\u6B21\u8F7D\u4EBA\u767B\u6708\uFF081972 \u5E74 12 \u6708\uFF09\uFF0C\u5730\u8D28\u5B66\u5BB6\u54C8\u91CC\u68EE\xB7\u65BD\u5BC6\u7279\u5728\u6708\u9762\u5DE5\u4F5C\uFF0C\u5E26\u56DE 111 kg \u6708\u6837\u3002",target:{name:"\u5317\u4FA7\u5C71\u810A",dlat:.03,dlon:.012,x:1253.8,z:3339.6},resource:"titanium",demMin:-4618,demMax:1845,demCenter:-2636,slopeMean:41.3,patchKm:30.3,demFile:"assets/sites/apollo17.dem",demN:512,demRes:59.2252938,centerH:-2629,spawn:{x:-473.8,z:-473.8,rot:0,yaw:.7},elevation:-1989.5},{id:"apollo15",name:"\u54C8\u5FB7\u5229\u6708\u6EAA",en:"Apollo 15 / Hadley-Apennine",lat:26.1322,lon:3.6339,year:"1971",agency:"NASA",diam:null,desc:"\u9996\u6B21\u4F7F\u7528\u6708\u7403\u8F66\uFF08LRV\uFF09\u7684\u4EFB\u52A1\uFF0C\u7740\u9646\u70B9\u4F4D\u4E8E\u4E9A\u5E73\u5B81\u5C71\u8109\u811A\u4E0B\u7684\u54C8\u5FB7\u5229\u6708\u6EAA\u9644\u8FD1\u3002",target:{name:"\u54C8\u5FB7\u5229\u6708\u6EAA\u8FB9\u7F18",dlat:-.012,dlon:.024,x:2398.6,z:-1335.8},resource:"titanium",demMin:-4721,demMax:3231,demCenter:-1938,slopeMean:40.3,patchKm:30.3,demFile:"assets/sites/apollo15.dem",demN:512,demRes:59.2252938,centerH:-1926.5,spawn:{x:1421.41,z:947.6,rot:0,yaw:.7},elevation:-1890},{id:"tycho",name:"\u7B2C\u8C37\u73AF\u5F62\u5C71",en:"Tycho",lat:-43.31,lon:-11.36,year:"\u7EA61.08\u4EBF\u5E74\u524D",agency:"\u5929\u7136\u5730\u8C8C",diam:"85 km",desc:"\u6708\u7403\u5357\u90E8\u9AD8\u5730\u6700\u9192\u76EE\u7684\u5E74\u8F7B\u649E\u51FB\u5751\uFF0C\u62E5\u6709\u7EF5\u5EF6\u6570\u5343\u516C\u91CC\u7684\u8F90\u5C04\u7EB9\uFF0C\u662F\u6708\u7403\u5C04\u7EB9\u7CFB\u7EDF\u7684\u4EE3\u8868\u3002",target:{name:"\u7B2C\u8C37\u5751\u4E2D\u592E\u5CF0",dlat:-.032,dlon:.004,x:324,z:-3562.2},resource:"sample",demMin:-5285,demMax:2066,demCenter:-1335,slopeMean:32.8,patchKm:30.3,demFile:"assets/sites/tycho.dem",demN:512,demRes:59.2252938,centerH:-1560,spawn:{x:947.6,z:-1421.41,rot:0,yaw:.7},elevation:-3264},{id:"copernicus",name:"\u54E5\u767D\u5C3C\u73AF\u5F62\u5C71",en:"Copernicus",lat:9.62,lon:-20.08,year:"\u7EA68\u4EBF\u5E74\u524D",agency:"\u5929\u7136\u5730\u8C8C",diam:"93 km",desc:"\u98CE\u66B4\u6D0B\u4E1C\u7F18\u7684\u5178\u578B\u590D\u6742\u649E\u51FB\u5751\uFF0C\u5177\u6709\u4E2D\u592E\u5CF0\u3001\u9636\u5730\u72B6\u5185\u58C1\u548C\u5E7F\u9614\u7684\u6E85\u5C04\u6BEF\uFF0C\u88AB\u79F0\u4E3A\u201C\u6708\u7403\u7684\u660E\u73E0\u201D\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:.03,dlon:.006,x:658.5,z:3339.6},resource:"sample",demMin:-3567,demMax:2170,demCenter:-3387,slopeMean:26.5,patchKm:30.3,demFile:"assets/sites/copernicus.dem",demN:512,demRes:59.2252938,centerH:-3379.5,spawn:{x:-1421.41,z:-0,rot:0,yaw:.7},elevation:-3490},{id:"shackleton",name:"\u6C99\u514B\u5C14\u987F\u5751",en:"Shackleton",lat:-89.9,lon:0,year:"\u6C38\u4E45\u9634\u5F71\u533A",agency:"\u5929\u7136\u5730\u8C8C",diam:"21 km",desc:"\u6708\u7403\u5357\u6781\u7684\u6781\u5730\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u6C38\u4E45\u5904\u4E8E\u9634\u5F71\u4E2D\uFF0C\u6E29\u5EA6\u4F4E\u4E8E -170\xB0C\uFF0C\u662F\u6708\u7403\u6C34\u51B0\u6700\u5BCC\u96C6\u7684\u533A\u57DF\u4E4B\u4E00\u3002",target:{name:"\u5751\u7F18\u6C38\u663C\u5CF0",dlat:.045,dlon:.03,x:5.8,z:5009.4},resource:"ice",demMin:-3892,demMax:5068,demCenter:625,slopeMean:22.3,patchKm:604.8,demFile:"assets/sites/shackleton.dem",demN:320,demRes:1890,centerH:625.5,spawn:{x:0,z:0,rot:0,yaw:.7},elevation:1009.5},{id:"vonkarman",name:"\u51AF\xB7\u5361\u95E8\u5751",en:"Von K\xE1rm\xE1n (Chang'e-4)",lat:-45.5,lon:177.6,year:"2019",agency:"CNSA",diam:"186 km",desc:"\u5AE6\u5A25\u56DB\u53F7\u4E8E 2019 \u5E74 1 \u6708 3 \u65E5\u5728\u51AF\xB7\u5361\u95E8\u5751\u5185\u7740\u9646\uFF0C\u5B9E\u73B0\u4EBA\u7C7B\u9996\u6B21\u6708\u7403\u80CC\u9762\u8F6F\u7740\u9646\u3002",target:{name:"\u7389\u5154\u4E8C\u53F7\u884C\u9A76\u533A",dlat:.02,dlon:-.02,x:-1560.5,z:2226.4},resource:"sample",demMin:-7737,demMax:-231,demCenter:-5928,slopeMean:2.1,patchKm:30.3,demFile:"assets/sites/vonkarman.dem",demN:512,demRes:59.2252938,centerH:-5931,spawn:{x:-1895.21,z:-1895.21,rot:0,yaw:.7},elevation:-5924},{id:"crisium",name:"\u5371\u6D77",en:"Mare Crisium",lat:17,lon:59.1,year:"\u7EA639\u4EBF\u5E74\u524D",agency:"\u5929\u7136\u5730\u8C8C",diam:"556 km",desc:"\u6708\u7403\u6B63\u9762\u4E1C\u5317\u90E8\u7684\u4E00\u5EA7\u5706\u5F62\u6708\u6D77\uFF0C\u8FB9\u7F18\u88AB\u9AD8\u5730\u73AF\u7ED5\uFF0C\u7384\u6B66\u5CA9\u586B\u5145\u539A\u5EA6\u4F30\u8BA1\u8D85\u8FC7 1 km\u3002",target:{name:"\u5371\u6D77\u4E1C\u7F18",dlat:0,dlon:.032,x:3406.6,z:0},resource:"helium3",demMin:-5449,demMax:2327,demCenter:-3592,slopeMean:2.2,patchKm:30.3,demFile:"assets/sites/crisium.dem",demN:512,demRes:59.2252938,centerH:-3591.5,spawn:{x:2369.01,z:-0,rot:0,yaw:.7},elevation:-3580.5},{id:"apollo12",name:"\u98CE\u66B4\u6D0B\xB7\u52D8\u6D4B\u8005",en:"Apollo 12 / Oceanus Procellarum",lat:-3.0124,lon:-23.4216,year:"1969",agency:"NASA",diam:null,desc:"\u963F\u6CE2\u7F57 12 \u53F7\u5728\u98CE\u66B4\u6D0B\u7CBE\u786E\u7740\u9646\u4E8E\u52D8\u6D4B\u8005 3 \u53F7\u63A2\u6D4B\u5668\u65C1\uFF0C\u53D6\u56DE\u5176\u90E8\u4EF6\u4EE5\u9A8C\u8BC1\u6708\u7403\u7740\u9646\u6280\u672F\uFF0C\u5E76\u90E8\u7F72\u6708\u9762\u5B9E\u9A8C\u5305\u3002",target:{name:"\u52D8\u6D4B\u8005 3 \u53F7\u6B8B\u9AB8",dlat:.014,dlon:.012,x:363.3,z:424.5},resource:"titanium",demMin:-1736,demMax:-1287,demCenter:-1423,slopeMean:2.1,patchKm:30.3,demFile:"assets/sites/apollo12.dem",demN:512,demRes:59.2252938,centerH:-1423.5,spawn:{x:1421.4,z:-0,rot:.6,yaw:.62},elevation:-1423.5},{id:"apollo14",name:"\u5F17\u62C9\xB7\u6BDB\u7F57\u9AD8\u5730",en:"Apollo 14 / Fra Mauro",lat:-3.6453,lon:-17.4714,year:"1971",agency:"NASA",diam:null,desc:"\u963F\u6CE2\u7F57 14 \u53F7\u964D\u843D\u5728\u5F17\u62C9\xB7\u6BDB\u7F57\u9AD8\u5730\uFF0C\u5B87\u822A\u5458\u5F92\u6B65\u524D\u5F80\u9525\u5F62\u5751\uFF0C\u5E26\u56DE 42.8 kg \u6708\u6837\uFF0C\u662F\u9996\u6B21\u9AD8\u5730\u91C7\u6837\u4EFB\u52A1\u3002",target:{name:"\u9525\u5F62\u5751\u8FB9\u7F18",dlat:-.02,dlon:.016,x:484.1,z:-606.4},resource:"sample",demMin:-1307,demMax:-750,demCenter:-1064,slopeMean:3.6,patchKm:30.3,demFile:"assets/sites/apollo14.dem",demN:512,demRes:59.2252938,centerH:-1064.5,spawn:{x:-355.4,z:-2369,rot:1.42,yaw:.42},elevation:-1064.5},{id:"apollo16",name:"\u7B1B\u5361\u5C14\u9AD8\u5730",en:"Apollo 16 / Descartes",lat:-8.973,lon:15.5002,year:"1972",agency:"NASA",diam:null,desc:"\u9996\u6B21\u4E13\u4E3A\u6708\u7403\u9AD8\u5730\u8BBE\u8BA1\u7684\u8F7D\u4EBA\u4EFB\u52A1\uFF0C\u5728\u7B1B\u5361\u5C14\u9AD8\u5730\u91C7\u96C6\u53E4\u8001\u659C\u957F\u5CA9\u4E0E\u89D2\u783E\u5CA9\uFF0C\u6708\u7403\u8F66\u884C\u9A76 26.7 km\u3002",target:{name:"\u77F3\u9635\u91C7\u6837\u70B9",dlat:.018,dlon:-.014,x:-419.3,z:545.8},resource:"sample",demMin:-203,demMax:768,demCenter:11,slopeMean:3.7,patchKm:30.3,demFile:"assets/sites/apollo16.dem",demN:512,demRes:59.2252938,centerH:11,spawn:{x:2842.8,z:-533,rot:.38,yaw:.6},elevation:11},{id:"luna17",name:"\u96E8\u6D77\xB7\u6708\u7403\u8F661\u53F7",en:"Luna 17 / Lunokhod 1",lat:38.2378,lon:-35.0017,year:"1970",agency:"\u82CF\u8054",diam:null,desc:"\u4EBA\u7C7B\u7B2C\u4E00\u8F86\u6708\u9762\u9065\u63A7\u5DE1\u89C6\u5668\uFF0C\u5728\u96E8\u6D77\u897F\u7F18\u5DE5\u4F5C 322 \u5929\u3001\u884C\u9A76 10.5 km\uFF0C\u4F20\u56DE\u4E24\u4E07\u4F59\u5F20\u56FE\u50CF\u3002",target:{name:"\u6708\u7403\u8F661\u53F7\u7EC8\u70B9",dlat:.012,dlon:-.02,x:-476.3,z:363.8},resource:"titanium",demMin:-2639,demMax:-2389,demCenter:-2473,slopeMean:1.9,patchKm:30.3,demFile:"assets/sites/luna17.dem",demN:512,demRes:59.2252938,centerH:-2473.5,spawn:{x:-2428.2,z:1421.4,rot:.98,yaw:.87},elevation:-2473.5},{id:"luna21",name:"\u52D2\u83AB\u5C3C\u514B\u5751\xB7\u6708\u7403\u8F662\u53F7",en:"Luna 21 / Lunokhod 2",lat:25.85,lon:30.45,year:"1973",agency:"\u82CF\u8054",diam:null,desc:"\u6708\u7403\u8F66 2 \u53F7\u5728\u52D2\u83AB\u5C3C\u514B\u5751\u5185\u884C\u9A76\u7EA6 42 km\uFF0C\u7A7F\u8D8A\u6708\u6D77\u4E0E\u9AD8\u5730\u8FC7\u6E21\u5E26\uFF0C\u62CD\u6444 86 \u5E45\u5168\u666F\u3002",target:{name:"\u76F4\u7EBF\u6C9F",dlat:-.016,dlon:.018,x:491.2,z:-485.1},resource:"helium3",demMin:-2819,demMax:-916,demCenter:-2671,slopeMean:2.5,patchKm:30.3,demFile:"assets/sites/luna21.dem",demN:512,demRes:59.2252938,centerH:-2671.5,spawn:{x:-2309.8,z:-414.6,rot:1.01,yaw:1.6},elevation:-2671.5},{id:"ce3",name:"\u8679\u6E7E\xB7\u5AE6\u5A25\u4E09\u53F7",en:"Chang'e-3 / Sinus Iridum",lat:44.12,lon:-19.51,year:"2013",agency:"CNSA",diam:null,desc:"\u4E2D\u56FD\u9996\u6B21\u6708\u9762\u8F6F\u7740\u9646\uFF0C\u7389\u5154\u53F7\u5DE1\u89C6\u5668\u5728\u8679\u6E7E\u7384\u6B66\u5CA9\u5E73\u539F\u5DE5\u4F5C\uFF0C\u83B7\u53D6\u6708\u58E4\u539A\u5EA6\u4E0E\u6708\u58F3\u7ED3\u6784\u6570\u636E\u3002",target:{name:"\u7389\u5154\u53F7\u5DE1\u89C6\u533A",dlat:.01,dlon:-.018,x:-391.8,z:303.2},resource:"sample",demMin:-2870,demMax:-2571,demCenter:-2635,slopeMean:3,patchKm:30.3,demFile:"assets/sites/ce3.dem",demN:512,demRes:59.2252938,centerH:-2635.5,spawn:{x:-0,z:2605.9,rot:1.18,yaw:1.28},elevation:-2635.5},{id:"ce5",name:"\u5415\u59C6\u514B\u5C71\xB7\u5AE6\u5A25\u4E94\u53F7",en:"Chang'e-5 / Mons R\xFCmker",lat:43.06,lon:-51.92,year:"2020",agency:"CNSA",diam:null,desc:"\u4E2D\u56FD\u9996\u6B21\u6708\u7403\u91C7\u6837\u8FD4\u56DE\u4EFB\u52A1\uFF0C\u7740\u9646\u4E8E\u5415\u59C6\u514B\u5C71\u4EE5\u5317\u7684\u5E74\u8F7B\u7384\u6B66\u5CA9\u533A\uFF0C\u5E26\u56DE 1731 g \u6708\u6837\u3002",target:{name:"\u5E74\u8F7B\u7384\u6B66\u5CA9\u810A",dlat:.014,dlon:.012,x:265.8,z:424.5},resource:"helium3",demMin:-2633,demMax:-1987,demCenter:-2551,slopeMean:2.6,patchKm:30.3,demFile:"assets/sites/ce5.dem",demN:512,demRes:59.2252938,centerH:-2551,spawn:{x:533,z:1303,rot:1.34,yaw:1.31},elevation:-2551},{id:"ce6",name:"\u963F\u6CE2\u7F57\u76C6\u5730\xB7\u5AE6\u5A25\u516D\u53F7",en:"Chang'e-6 / Apollo Basin",lat:-41.625,lon:-153.978,year:"2024",agency:"CNSA",diam:null,desc:"\u4EBA\u7C7B\u9996\u6B21\u6708\u7403\u80CC\u9762\u91C7\u6837\u8FD4\u56DE\uFF0C\u7740\u9646\u4E8E\u5357\u6781-\u827E\u7279\u80AF\u76C6\u5730\u5185\u963F\u6CE2\u7F57\u76C6\u5730\u5357\u7F18\uFF0C\u5E26\u56DE 1935.3 g \u6708\u6837\u3002",target:{name:"\u5357\u7F18\u7384\u6B66\u5CA9\u5E73\u539F",dlat:-.012,dlon:.016,x:362.6,z:-363.8},resource:"sample",demMin:-5332,demMax:-5074,demCenter:-5254,slopeMean:2,patchKm:30.3,demFile:"assets/sites/ce6.dem",demN:512,demRes:59.2252938,centerH:-5254.5,spawn:{x:-1066.1,z:-947.6,rot:1.21,yaw:.5},elevation:-5254.5},{id:"schroteri",name:"\u65BD\u52D2\u7279\u5C14\u6708\u6EAA",en:"Vallis Schr\xF6teri",lat:25.3,lon:-49.6,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"160 km \u957F",desc:"\u6708\u7403\u6700\u957F\u7684\u873F\u8712\u6708\u6EAA\uFF0C\u6E90\u5934\u662F\u76F4\u5F84 6 km \u7684\u201C\u773C\u955C\u86C7\u5934\u201D\u706B\u5C71\u53E3\uFF0C\u8C37\u5E95\u53EF\u89C1\u7194\u5CA9\u6D41\u75D5\u8FF9\u3002",target:{name:"\u773C\u955C\u86C7\u5934",dlat:.02,dlon:.02,x:548.2,z:606.4},resource:"titanium",demMin:-1827,demMax:278,demCenter:-877,slopeMean:5.3,patchKm:30.3,demFile:"assets/sites/schroteri.dem",demN:512,demRes:59.2252938,centerH:-877.5,spawn:{x:1895.2,z:1066.1,rot:.34,yaw:.72},elevation:-877.5},{id:"aristarchus",name:"\u963F\u91CC\u65AF\u5854\u514B\u65AF\u9AD8\u539F",en:"Aristarchus Plateau",lat:23.7,lon:-47.4,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"200 km",desc:"\u6708\u7403\u8868\u9762\u53CD\u7167\u7387\u6700\u9AD8\u7684\u533A\u57DF\uFF0C\u9AD8\u539F\u4E0A\u5206\u5E03\u706B\u5C71\u7A79\u4E18\u4E0E\u873F\u8712\u6708\u6EAA\uFF0C\u662F\u6708\u9762\u6700\u4EAE\u7684\u5730\u6807\u3002",target:{name:"\u9AD8\u539F\u4E2D\u592E\u7A79\u4E18",dlat:-.012,dlon:.014,x:388.7,z:-363.8},resource:"helium3",demMin:-3310,demMax:90,demCenter:-3258,slopeMean:2.5,patchKm:30.3,demFile:"assets/sites/aristarchus.dem",demN:512,demRes:59.2252938,centerH:-3258.5,spawn:{x:-2783.6,z:473.8,rot:1.24,yaw:.6},elevation:-3258.5},{id:"plato",name:"\u67CF\u62C9\u56FE\u5751",en:"Plato",lat:51.6,lon:-9.3,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"101 km",desc:"\u6F84\u6D77\u5317\u5CB8\u7684\u590D\u6742\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u88AB\u6697\u8272\u7384\u6B66\u5CA9\u7194\u5CA9\u586B\u5145\uFF0C\u5E73\u5766\u5982\u955C\uFF0C\u8FB9\u7F18\u9AD8\u51FA\u5751\u5E95\u7EA6 2 km\u3002",target:{name:"\u5751\u5E95\u4E2D\u592E",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-2928,demMax:-2416,demCenter:-2531,slopeMean:2.7,patchKm:30.3,demFile:"assets/sites/plato.dem",demN:512,demRes:59.2252938,centerH:-2531.5,spawn:{x:-1421.4,z:1184.5,rot:.31,yaw:1.51},elevation:-2531.5},{id:"clavius",name:"\u514B\u62C9\u7EF4\u4E4C\u65AF\u5751",en:"Clavius",lat:-58.4,lon:-14.4,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"231 km",desc:"\u6708\u7403\u6B63\u9762\u6700\u5927\u7684\u649E\u51FB\u5751\u4E4B\u4E00\uFF0C\u5751\u5E95\u5BC6\u5E03\u5927\u5C0F\u73AF\u5F62\u5751\uFF0C\u5357\u4FA7\u58C1\u88AB\u5C0F\u5751\u4E32\u8D2F\u7A7F\uFF0C\u662F\u6708\u9762\u6700\u53E4\u8001\u7684\u5730\u8C8C\u4E4B\u4E00\u3002",target:{name:"\u5751\u5E95\u5C0F\u5751\u7FA4",dlat:-.015,dlon:.012,x:190.6,z:-454.8},resource:"titanium",demMin:-4405,demMax:-1612,demCenter:-2926,slopeMean:2,patchKm:30.3,demFile:"assets/sites/clavius.dem",demN:512,demRes:59.2252938,centerH:-2926,spawn:{x:1125.3,z:355.4,rot:1.28,yaw:1.11},elevation:-2926},{id:"gassendi",name:"\u4F3D\u6851\u72C4\u5751",en:"Gassendi",lat:-17.6,lon:-40,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"110 km",desc:"\u6E7F\u6D77\u5317\u7F18\u7684\u65AD\u88C2\u5751\u5E95\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u88AB\u7194\u5CA9\u586B\u5145\u5E76\u53D1\u80B2\u5E73\u884C\u88C2\u9699\uFF0C\u4E2D\u592E\u5CF0\u7FA4\u6E05\u6670\u53EF\u89C1\u3002",target:{name:"\u5751\u5E95\u88C2\u9699",dlat:.012,dlon:-.016,x:-462.4,z:363.8},resource:"helium3",demMin:-2604,demMax:-641,demCenter:-2334,slopeMean:5.8,patchKm:30.3,demFile:"assets/sites/gassendi.dem",demN:512,demRes:59.2252938,centerH:-2334.5,spawn:{x:2487.5,z:-947.6,rot:1.16,yaw:.69},elevation:-2334.5},{id:"tsiolkovsky",name:"\u9F50\u5965\u5C14\u79D1\u592B\u65AF\u57FA\u5751",en:"Tsiolkovsky",lat:-20.4,lon:129.1,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"185 km",desc:"\u6708\u7403\u80CC\u9762\u9AD8\u53CD\u7167\u7387\u649E\u51FB\u5751\uFF0C\u6697\u8272\u5751\u5E95\u4E0E\u660E\u4EAE\u4E2D\u592E\u5CF0\u5F62\u6210\u5F3A\u70C8\u5BF9\u6BD4\uFF0C\u662F\u4E1C\u65B9\u6D77\u4E4B\u5916\u6700\u9192\u76EE\u7684\u80CCside\u5730\u6807\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:.01,x:284.2,z:0},resource:"sample",demMin:-2034,demMax:1697,demCenter:-1760,slopeMean:3.3,patchKm:30.3,demFile:"assets/sites/tsiolkovsky.dem",demN:512,demRes:59.2252938,centerH:-1760.5,spawn:{x:-947.6,z:2665.1,rot:.91,yaw:1.48},elevation:-1760.5},{id:"orientale",name:"\u4E1C\u6D77\u76C6\u5730",en:"Orientale Basin",lat:-19.4,lon:-92.8,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"930 km",desc:"\u6708\u7403\u6700\u5E74\u8F7B\u7684\u591A\u73AF\u649E\u51FB\u76C6\u5730\uFF0C\u5185\u73AF\u3001\u5916\u73AF\u5C71\u810A\u5982\u5DE8\u6D6A\u51DD\u56FA\uFF0C\u662F\u7814\u7A76\u76C6\u5730\u5F62\u6210\u8FC7\u7A0B\u7684\u5929\u7136\u5B9E\u9A8C\u5BA4\u3002",target:{name:"\u5185\u73AF\u5C71\u810A",dlat:-.018,dlon:.02,x:572,z:-545.8},resource:"titanium",demMin:-2994,demMax:-2527,demCenter:-2740,slopeMean:2.6,patchKm:30.3,demFile:"assets/sites/orientale.dem",demN:512,demRes:59.2252938,centerH:-2740,spawn:{x:-2132.1,z:-1836,rot:1.37,yaw:1.26},elevation:-2740},{id:"marius",name:"\u9A6C\u91CC\u4E4C\u65AF\u4E18\u9675",en:"Marius Hills",lat:12,lon:-50,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"125 km",desc:"\u98CE\u66B4\u6D0B\u4E2D\u7684\u706B\u5C71\u7A79\u4E18\u7FA4\uFF0C\u6570\u767E\u5EA7\u4F4E\u7F13\u4E18\u9675\u4E0E\u873F\u8712\u6708\u6EAA\u4EA4\u9519\uFF0C\u88AB\u8BA4\u4E3A\u5B58\u5728\u5730\u4E0B\u7194\u5CA9\u7BA1\u3002",target:{name:"\u7A79\u4E18\u7FA4",dlat:.014,dlon:-.01,x:-296.6,z:424.5},resource:"helium3",demMin:-2441,demMax:-615,demCenter:-975,slopeMean:3.8,patchKm:30.3,demFile:"assets/sites/marius.dem",demN:512,demRes:59.2252938,centerH:-975,spawn:{x:-2013.7,z:1184.5,rot:.41,yaw:1.26},elevation:-975},{id:"reinergamma",name:"\u8D56\u7EB3\u5C14\u4F3D\u9A6C\u6DA1\u65CB",en:"Reiner Gamma",lat:7.5,lon:-59,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"70 km",desc:"\u6708\u7403\u6700\u5178\u578B\u7684\u6708\u9762\u6DA1\u65CB\uFF0C\u660E\u4EAE\u6761\u7EB9\u4E0E\u5F3A\u78C1\u5F02\u5E38\u91CD\u5408\uFF0C\u5730\u8868\u5F02\u5E38\u5E73\u5766\uFF0C\u662F\u672A\u89E3\u4E4B\u8C1C\u4E4B\u4E00\u3002",target:{name:"\u6DA1\u65CB\u4EAE\u7EB9\u4E2D\u5FC3",dlat:.012,dlon:-.014,x:-420.8,z:363.8},resource:"helium3",demMin:-2009,demMax:-1615,demCenter:-1757,slopeMean:2.6,patchKm:30.3,demFile:"assets/sites/reinergamma.dem",demN:512,demRes:59.2252938,centerH:-1757,spawn:{x:-414.6,z:2546.7,rot:.53,yaw:.55},elevation:-1757},{id:"ina",name:"\u4F0A\u7EB3\u6784\u9020",en:"Ina",lat:18.65,lon:5.3,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"3 km",desc:"\u76F4\u5F84\u7EA6 3 km \u7684\u6D45\u6D3C\u5730\uFF0C\u5185\u90E8\u4E18\u9675\u72B6\u5730\u5F62\u88AB\u89E3\u91CA\u4E3A\u8FD1\u671F\u706B\u5C71\u6216\u8131\u6C14\u6D3B\u52A8\u9057\u8FF9\u3002",target:{name:"\u6D3C\u5730\u4E2D\u592E",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-1110,demMax:69,demCenter:-326,slopeMean:3.8,patchKm:30.3,demFile:"assets/sites/ina.dem",demN:512,demRes:59.2252938,centerH:-326,spawn:{x:-2665.1,z:947.6,rot:1.03,yaw:1.51},elevation:-326},{id:"aristillus",name:"\u963F\u91CC\u65AF\u57FA\u5C14\u5751",en:"Aristillus",lat:33.9,lon:1.2,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"55 km",desc:"\u6F84\u6D77\u4E1C\u7F18\u7684\u590D\u6742\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u5E73\u5766\uFF0C\u5C04\u7EB9\u6E05\u6670\uFF0C\u662F\u6F84\u6D77\u7384\u6B66\u5CA9\u4E0E\u9AD8\u5730\u8FC7\u6E21\u5E26\u7684\u5730\u6807\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:.008,x:201.3,z:0},resource:"sample",demMin:-4873,demMax:-2881,demCenter:-4287,slopeMean:15.3,patchKm:30.3,demFile:"assets/sites/aristillus.dem",demN:512,demRes:59.2252938,centerH:-4287.5,spawn:{x:-177.7,z:1125.3,rot:1.34,yaw:1.68},elevation:-4287.5},{id:"theophilus",name:"\u897F\u5965\u83F2\u52D2\u65AF\u5751",en:"Theophilus",lat:-11.4,lon:26.4,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"100 km",desc:"\u9152\u6D77\u4E1C\u7F18\u7684\u5E74\u8F7B\u649E\u51FB\u5751\uFF0C\u4E2D\u592E\u5CF0\u9AD8\u7EA6 1.5 km\uFF0C\u5751\u58C1\u9636\u5730\u6E05\u6670\uFF0C\u4E0E\u897F\u91CC\u5C14\u5751\u76F8\u8FDE\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-4943,demMax:-1902,demCenter:-1968,slopeMean:25.2,patchKm:30.3,demFile:"assets/sites/theophilus.dem",demN:512,demRes:59.2252938,centerH:-1968.5,spawn:{x:-355.4,z:-2369,rot:1.15,yaw:1.58},elevation:-1968.5},{id:"piccolomini",name:"\u76AE\u79D1\u6D1B\u7C73\u5C3C\u5751",en:"Piccolomini",lat:-29.7,lon:32.2,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"88 km",desc:"\u5357\u90E8\u9AD8\u5730\u7684\u5E74\u8F7B\u649E\u51FB\u5751\uFF0C\u4E2D\u592E\u5CF0\u3001\u9636\u5730\u5185\u58C1\u4E0E\u5751\u5E95\u7194\u5CA9\u5E73\u539F\u6784\u6210\u5178\u578B\u590D\u6742\u5751\u7ED3\u6784\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-2023,demMax:895,demCenter:-26,slopeMean:23,patchKm:30.3,demFile:"assets/sites/piccolomini.dem",demN:512,demRes:59.2252938,centerH:-26,spawn:{x:2605.9,z:-473.8,rot:.54,yaw:.84},elevation:-26},{id:"janssen",name:"\u8BA9\u68EE\u5751",en:"Janssen",lat:-45,lon:41,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"190 km",desc:"\u5357\u90E8\u9AD8\u5730\u7684\u5927\u578B\u53E4\u8001\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u5E03\u6EE1\u5C0F\u5751\u4E0E\u5C71\u810A\uFF0C\u4FDD\u7559\u65E9\u671F\u6708\u58F3\u7684\u649E\u51FB\u8BB0\u5F55\u3002",target:{name:"\u5751\u5E95\u5C71\u810A",dlat:.015,dlon:-.012,x:-257.3,z:454.8},resource:"titanium",demMin:-2519,demMax:-441,demCenter:-1224,slopeMean:6.6,patchKm:30.3,demFile:"assets/sites/janssen.dem",demN:512,demRes:59.2252938,centerH:-1224.5,spawn:{x:1421.4,z:-1658.3,rot:1.28,yaw:1.65},elevation:-1224.5}];function hx(r){return new Promise((e,t)=>{let n=new XMLHttpRequest;n.open("GET",r,!0),n.responseType="arraybuffer",n.onload=()=>n.status===200||n.status===0?e(n.response):t(new Error(r+" "+n.status)),n.onerror=()=>t(new Error("load fail "+r)),n.send()})}function ux(r){return new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=r})}var Oc=class{constructor(){this.on=!0,this.ctx=null,this.volume=.8}init(){if(!this.ctx)try{let e=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=e.createGain(),this.master.gain.value=this.volume,this.master.connect(e.destination)}catch{this.ctx=null}}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.volume)}out(){return this.master||this.ctx&&this.ctx.destination}tone(e,t,n="sine",i=.05,s=0){if(!this.on||!this.ctx)return;let a=this.ctx.currentTime,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,a),s&&o.frequency.linearRampToValueAtTime(e+s,a+t),c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(c).connect(this.out()),o.start(a),o.stop(a+t+.02)}noise(e=.12,t=.05,n=900){if(!this.on||!this.ctx)return;let i=this.ctx,s=i.sampleRate*e,a=i.createBuffer(1,s,i.sampleRate),o=a.getChannelData(0);for(let u=0;u<s;u++)o[u]=(Math.random()*2-1)*(1-u/s);let c=i.createBufferSource();c.buffer=a;let l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=n;let h=i.createGain();h.gain.value=t,c.connect(l).connect(h).connect(this.out()),c.start()}click(){this.tone(620,.05,"square",.02)}step(){this.noise(.09,.035,700+Math.random()*300)}beep(){this.tone(880,.08,"sine",.035),this.tone(1320,.06,"sine",.02)}good(){this.tone(660,.12,"sine",.05),setTimeout(()=>this.tone(990,.18,"sine",.05),90)}bad(){this.tone(220,.22,"sawtooth",.05,-60)}alarm(){this.tone(520,.18,"square",.05),setTimeout(()=>this.tone(380,.18,"square",.05),200)}drill(){this.noise(.35,.05,420)}ambient(){if(!this.ctx||!this.on||this.hum)return;let e=this.ctx,t=e.createOscillator(),n=e.createGain(),i=e.createOscillator();t.type="sine",t.frequency.value=62,i.type="sine",i.frequency.value=118,n.gain.value=.012,t.connect(n),i.connect(n),n.connect(this.out()),t.start(),i.start(),this.hum=!0}},Sa=class{constructor(e,t){this.renderer=e,this.ui=t,this.world=new Ma(e),this.audio=new Oc,this.state=this.newState(),this.settings={quality:"high",volume:80,sens:1,invertY:!1,uiOpacity:1},this.placing=null,this.simOffset=0,this.keys={},this.joy={x:0,y:0,active:!1},this.look={dragging:!1,x:0,y:0,id:null},this.paused=!1,this.panel=null,this.stepAcc=0,this.lastStep=0,this.bindInput(),this.loop=this.loop.bind(this),this.lastT=performance.now(),requestAnimationFrame(this.loop)}newState(){return{started:!1,siteId:null,site:null,met:0,phase:0,inv:{roverkit:1},stats:{scanned:0,regolith:0,special:0,samples:0,photos:0,built:0,distance:0},flags:{o2refill:!1,nightIn:!1,nightDone:!1,target:!1,returned:!1,complete:!1},hp:{o2:100,pw:100,temp:20,dmg:100,jet:100},base:{power:0,storage:0},missions:[],craftQueue:[],timeScale:1,simOffset:0,tsVer:2,rover:null,inRover:!1,equip:{},savedAt:0}}async bootMenu(e){this.mode="menu",this.world.menuScene=await this.world.showMenu(e),this.world.scene=this.world.menuScene,this.world.camera.aspect=innerWidth/innerHeight,this.world.camera.updateProjectionMatrix(),this.ui.show("menu")}async startSite(e,t=null){let n=vn.find(s=>s.id===e);if(!t)try{let s=localStorage.getItem("lunar_save");s&&localStorage.setItem("lunar_save_prev",s)}catch{}this.state=t||this.newState(),Number.isFinite(this.state.met)||(this.state.met=0),Number.isFinite(this.state.phase)||(this.state.phase=.3),(!t||!this.state.tsVer)&&((!Number.isFinite(this.state.timeScale)||this.state.timeScale===30)&&(this.state.timeScale=1),this.state.tsVer=2),(!Number.isFinite(this.state.timeScale)||this.state.timeScale<=0)&&(this.state.timeScale=1),Number.isFinite(this.state.simOffset)||(this.state.simOffset=0),this.simOffset=this.state.simOffset,this.world.simOffsetMs=this.simOffset,this.placing=null,this.state.siteId=e,this.state.site=n,this.state.missions=this.state.missions.length?this.state.missions:_u(n).map(s=>({...s,done:!1,prog:0})),this.ui.setLoading("\u88C5\u8F7D\u771F\u5B9E\u9AD8\u7A0B\u2026");let i=await this.loadDem(n);return this.world.mapImage=await ux("assets/moon_map.jpg"),t||(this.state.inv={scanner:1,pick:1,flag:1,roverkit:1},this.state.hp={o2:100,pw:100,temp:21,dmg:100,jet:100},this.applyCheats(!0)),await this.world.enterSite({...n,seed:3},i),this.applyCheats(!0),!t&&n.target&&(n.target={...n.target,x:this.world.playerPos.x-1500,z:this.world.playerPos.z+300}),this.world.landmark=n.target,n.target&&this.world.addLandmark(n.target),this.mode="surface",this.ui.show("hud"),this.ui.setSite(n),this.ui.renderObjectives(this.state),this.ui.updateVitals(this.state),t&&this.restoreWorld(t),this.state.started=!0,this.audio.init(),this.audio.ambient(),this.ui.toast(`\u5DF2\u7740\u9646\uFF1A${n.name} \xB7 ${n.lat.toFixed(2)}\xB0 ${n.lon.toFixed(2)}\xB0`,"good"),this.paused=!1,this.applySettings(),this.save(),n}async loadDem(e){let t=await hx(e.demFile),n=new Int16Array(t);return{n:e.demN,res:e.demRes,data:n,cx:Math.floor(e.demN/2),cy:Math.floor(e.demN/2),centerH:e.centerH}}restoreWorld(e){for(let t of e.buildings||[])if(t.type==="rover"){let n=this.world.addRover(t.x,t.z,t.rot);this.state.rover={x:n.x,z:n.z,rot:n.rot}}else this.world.addBuilding(t.type,t.x,t.z,t.rot);for(let t of this.world.nodes){let n=`${Math.round(t.x)}:${Math.round(t.z)}`;(e.picked||[]).includes(n)&&(t.obj.visible=!1,t.picked=!0),(e.scannedNodes||[]).includes(n)&&(t.scanned=!0,t.obj.userData.ring.material.opacity=.28)}e.playerPos&&this.world.playerPos.set(e.playerPos[0],e.playerPos[1],e.playerPos[2])}loop(e){requestAnimationFrame(this.loop);let t=Math.min(.05,(e-this.lastT)/1e3);if(this.lastT=e,this.mode==="menu"){this.world.update(t),this.renderer.render(this.world.scene,this.world.camera);return}if(this.mode==="surface"){if(!this.paused)try{this.update(t)}catch(n){console.error("update error",n)}if(this.world.update(t),this.state.met>4&&this.fps){let n=this._adapt||(this._adapt={t:0});if(n.t+=t,n.t>=2.5){n.t=0;let i=this._basePR||1,s=this._curPR||i;this.fps<24&&s>.52?(this._setPixelRatio(Math.max(.5,s*.85)),this._adaptDirty=!0,this._lowQ||(this._lowQ=!0,this.world.sun&&(this.world.sun.castShadow=!1),this.ui.toast("\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u81EA\u52A8\u964D\u4F4E\u6E32\u67D3\u5206\u8FA8\u7387","info"))):this._adaptDirty&&this.fps>46&&s<i-.01&&this._setPixelRatio(Math.min(i,s*1.08))}}if(this.placing)try{this.updatePlacement(t)}catch{}try{this.ui.updateWaypoint(this.objectiveTarget(),this)}catch{}this.renderer.render(this.world.scene,this.world.camera)}}_setPixelRatio(e){this._curPR=e;try{this.renderer.setPixelRatio(e),this.renderer.setSize(innerWidth,innerHeight)}catch{}}applySettings(){let e=this.settings||{},t=this.world;this.audio.setVolume((Number.isFinite(e.volume)?e.volume:80)/100);try{document.documentElement.style.setProperty("--ui-op",String(Math.max(.4,Math.min(1,e.uiOpacity??1))))}catch{}if(t&&t.renderer){let n=matchMedia("(pointer:coarse)").matches,i=Math.min(devicePixelRatio||1,n?1.35:1.7),s=e.quality||"high",a=s==="high"?1:s==="medium"?.8:.62;this._basePR=i*a,this._curPR=this._basePR,this._adaptDirty=!1;try{t.renderer.setPixelRatio(this._curPR),t.renderer.setSize(innerWidth,innerHeight)}catch{}t.sun&&(t.sun.castShadow=s!=="low")}}saveSettings(){try{localStorage.setItem("lunar_settings",JSON.stringify(this.settings))}catch{}this.applySettings()}applyCheats(e=!1){let t=this.state,n=this.cheatCfg;!n||!t||!t.hp||(n.infO2&&(t.hp.o2=100),n.infPw&&(t.hp.pw=100),n.god&&(t.hp.dmg=100,t.hp.temp=22),e&&(Number.isFinite(n.o2)&&(t.hp.o2=n.o2),Number.isFinite(n.pw)&&(t.hp.pw=n.pw),Number.isFinite(n.temp)&&(t.hp.temp=n.temp),Number.isFinite(n.dmg)&&(t.hp.dmg=n.dmg),Number.isFinite(n.jet)&&(t.hp.jet=n.jet),Number.isFinite(n.timeScale)&&(t.timeScale=Math.max(.25,Math.min(240,n.timeScale)))))}cheatAdd(e,t=1){wt[e]&&(this.state.inv[e]=(this.state.inv[e]||0)+t,this.ui.updateBag(),this.save())}cheatGift(e=50){let t=this.state;for(let n of["regolith","ilmenite","ice","helium3","sample","rareEarth","basalt","anorthosite","aluminum","silicon","alloy","circuit","battery","glass","ceramic"])t.inv[n]=(t.inv[n]||0)+e;this.ui.updateBag(),this.save()}update(e){let t=this.state,n=this.world;this.applyCheats(!1),t.met+=e;let i=Math.max(.25,Math.min(240,Number(t.timeScale)||1));this.simOffset=(this.simOffset||0)+e*(i-1)*1e3,t.simOffset=this.simOffset,n.simOffsetMs=this.simOffset,t.phase+=e/86400*i,t.phase>=1?t.phase-=1:t.phase<0&&(t.phase+=1);let s=n.setTimePhase(t.phase);this.updateEnvironment(e,s),this.move(e),this.updateNeeds(e,s),this.updateMissions(),this.updatePrompt(),n.updateCamera(e),this.ui.updateVitals(t),this.ui.updateClock(t,s)}updateEnvironment(e,t){let n=this.state,i=this.world,s=t.elev;s>.22?i.sun.color.setHex(16775920):s>0&&i.sun.color.setHex(16770240),i.playerLight&&(i.playerLight.intensity=s<.02?1.4:0);let a=n.inRover&&i.rover;if(s<.02&&n.hp.pw>1&&!a?i.headlamp.intensity=200:this.headlight&&n.hp.pw>1&&!a?i.headlamp.intensity=260:i.headlamp.intensity=0,i.rover){let h=(s<.06||this.headlight)&&n.hp.pw>1;(i.rover.obj.userData.lamps||[]).forEach(u=>{u.intensity=h?180:0})}let o=0;for(let h of i.buildings)h.type==="solar"&&(o+=1.2);n.base.generation=o*Math.max(0,Math.min(1,s*3)),n.base.power=Math.min(100,n.base.power+(n.base.generation>0?n.base.generation*e*.5:0)),s<0&&(n.base.power=Math.max(0,n.base.power-1.2*e*.35)),n.hp.temp=20+(s>0?s*85:s*95),n.hp.pw>0&&(n.hp.pw=Math.max(0,n.hp.pw-e*(s<0?.1:.02))),(i.buildings.some(h=>Math.hypot(h.x-i.playerPos.x,h.z-i.playerPos.z)<10)||Math.hypot(i.lander.position.x-i.playerPos.x,i.lander.position.z-i.playerPos.z)<10)&&n.base.power>5&&(n.hp.pw=Math.min(100,n.hp.pw+e*1.1)),this.equipped("solarpack")&&s>.18&&(n.hp.pw=Math.min(100,n.hp.pw+e*.5))}move(e){let t=this.world,n=this.state,i=t.playerPos,s=this.keys.shift||this.ui.sprint,a=n.inRover&&t.rover,o=a?13:s?6.2:3.4,c=this.slopeAt(i.x,i.z);c>.5&&(o*=Math.max(.2,1-(c-.5)*1.2));let l=this.joy.x+(this.keys.d?1:0)-(this.keys.a?1:0),h=this.joy.y+(this.keys.w?1:0)-(this.keys.s?1:0),u=0,d=0;if(Math.hypot(l,h)>.08){let g=Math.hypot(l,h),m=-Math.sin(this.world.camYaw),p=-Math.cos(this.world.camYaw),_=Math.cos(this.world.camYaw),y=-Math.sin(this.world.camYaw);u=(m*-h+_*l)/g,d=(p*-h+y*l)/g}let f=Math.hypot(u,d)>.05;if(a){let g=t.rover,m=Math.max(-1,Math.min(1,h)),p=Math.max(-1,Math.min(1,l)),_=Number.isFinite(g.speed)?g.speed:0,y=n.hp.pw>.01;y&&(m>.05?_+=(_<-.3?10:5.2)*m*e:m<-.05&&(_+=(_>.3?-10.5:-3.4)*-m*e)),(Math.abs(m)<.05||!y)&&(_*=Math.exp(-e*.55));let M=e*(y?.35:2.2);Math.abs(_)<=M?_=0:_-=Math.sign(_)*M;let R=Math.sin(g.rot),T=Math.cos(g.rot),E=t.heightAt(g.x+R*1.3,g.z+T*1.3),C=t.heightAt(g.x-R*1.3,g.z-T*1.3),v=(E-C)/2.6;if(_-=Math.max(-.55,Math.min(.55,v))*7*e,_=Math.max(-5,Math.min(13,_)),Math.abs(_)>.12){let V=1.45*Math.min(1,Math.abs(_)/4.5)*Math.sign(_);g.rot+=p*V*e}let b=g.x+R*_*e,I=g.z+T*_*e,D=9550;Math.abs(b)>D||Math.abs(I)>D?(b=Math.max(-D,Math.min(D,b)),I=Math.max(-D,Math.min(D,I)),_=0,this.edgeWarn(e,!0)):this.edgeWarn(e,!1),g.x=b,g.z=I,g.speed=_,g.steer=p;let Y=t.heightAt(g.x,g.z);g.obj.position.set(g.x,Y,g.z),g.obj.rotation.y=g.rot;let L=Math.cos(g.rot),F=-Math.sin(g.rot),W=t.heightAt(g.x+R,g.z+T),K=t.heightAt(g.x-R,g.z-T),q=t.heightAt(g.x+L*.95,g.z+F*.95),X=t.heightAt(g.x-L*.95,g.z-F*.95),Z=-Math.atan2(W-K,2),ee=Math.atan2(q-X,1.9);g.obj.rotation.x+=(Z-g.obj.rotation.x)*Math.min(1,e*8),g.obj.rotation.z+=(ee-g.obj.rotation.z)*Math.min(1,e*8);for(let V of g.obj.userData.wheels){let $=V.userData||{},he=g.x-L*($.lx||0)-R*($.lz||0),xe=g.z-F*($.lx||0)-T*($.lz||0),me=t.heightAt(he,xe),Ie=Math.max(.2,Math.min(1.05,me-Y+($.wr||.47)));V.position.y+=(Ie-V.position.y)*Math.min(1,e*14),V.rotation.x+=_*e/($.wr||.47)}if(i.set(g.x,Y+1,g.z),!this.look.dragging&&!this.skyView){let V=g.rot-t.camYaw;V=Math.atan2(Math.sin(V),Math.cos(V)),t.camYaw+=V*Math.min(1,e*2.4)}Math.abs(_)>.1&&(n.stats.distance+=Math.abs(_)*e,n.hp.pw=Math.max(0,n.hp.pw-e*(.03+.055*Math.abs(_)/13))),n.hp.o2=Math.max(0,n.hp.o2-e*.03*(this.equipped("oxypack")?.75:1)),Math.abs(_)>1.5&&Math.random()<e*(4+Math.abs(_)*.8)&&t.puff(g.x-R*1.2,Y,g.z-T*1.2,1);let ce=t.astronaut.userData;ce&&(ce.armL.rotation.x=0,ce.armR.rotation.x=0,ce.legL.rotation.x=0,ce.legR.rotation.x=0),t.astronaut.visible=!1}else{if(t.astronaut.visible=t.camMode!==1,f){let _=i.x+u*o*e,y=i.z+d*o*e,M=Math.abs(i.x)>9250||Math.abs(i.z)>9250;Math.abs(_)<9550&&Math.abs(y)<9550&&(i.x=_,i.z=y),this.edgeWarn(e,M),this.world.astronaut.rotation.y=Math.atan2(u,d),this.stepAcc+=o*e,this.stepAcc>1.25&&(this.stepAcc=0,this.audio.step(),this.world.puff(i.x-u*.3,t.heightAt(i.x,i.z),i.z-d*.3,2),this.world.addFootprint(i.x-u*.2,t.heightAt(i.x,i.z),i.z-d*.2,Math.atan2(u,d))),n.stats.distance+=o*e,n.hp.pw=Math.max(0,n.hp.pw-e*(s?.09:.04)),n.hp.o2=Math.max(0,n.hp.o2-e*(s?.09:.055)*(this.equipped("oxypack")?.75:1))}else n.hp.o2=Math.max(0,n.hp.o2-e*.018*(this.equipped("oxypack")?.75:1));let g=Math.sin(this.world.t*(f?7:1.2))*(f?.5:.05),m=t.astronaut.userData;m&&(m.armL.rotation.x=g,m.armR.rotation.x=-g,m.legL.rotation.x=-g*.9,m.legR.rotation.x=g*.9),this.vy=(this.vy||0)-1.62*e,i.y+=this.vy*e;let p=t.heightAt(i.x,i.z);i.y<=p+.02?(this.vy<-3.2&&(n.hp.dmg=Math.max(0,n.hp.dmg-Math.min(12,Math.abs(this.vy)*.9)),this.audio.bad(),this.ui.toast("\u7740\u9646\u51B2\u51FB\uFF0C\u5B87\u822A\u670D\u53D7\u635F","bad")),i.y=p,this.vy=0,this.onGround=!0):this.onGround=!1,t.astronaut.position.copy(i),this.jetting&&n.hp.jet>0&&(this.vy=Math.min(4.4,this.vy+6.5*e),n.hp.jet=Math.max(0,n.hp.jet-e*3.2),n.hp.pw=Math.max(0,n.hp.pw-e*.12),t.puff(i.x,i.y-.4,i.z,1))}this.world.camMode===2&&(this.world.camDist=a?10.5:7.2),(Math.hypot(t.lander.position.x-i.x,t.lander.position.z-i.z)<6||t.buildings.some(g=>(g.type==="habitat"||g.type==="o2plant")&&Math.hypot(g.x-i.x,g.z-i.z)<8))&&(n.hp.o2<100&&(n.hp.o2=Math.min(100,n.hp.o2+e*1.5),n.flags.o2refill=!0),n.hp.jet=Math.min(100,n.hp.jet+e*1.2)),t.rover&&!n.inRover&&Math.hypot(t.rover.x-i.x,t.rover.z-i.z)<3.4&&(this.promptText="\u6309 E \u9A7E\u9A76\u6708\u7403\u8F66")}edgeWarn(e,t){if(!t){this._edgeT=0,this._edgeOn=!1;return}this._edgeT=(this._edgeT||0)+e,this._edgeT>4&&(this._edgeT=0,this.ui.toast("\u5DF2\u63A5\u8FD1\u5730\u5F62\u8FB9\u754C\uFF08\xB19.4 km\uFF09\uFF1A\u8D85\u51FA\u8303\u56F4\u6CA1\u6709\u5B9E\u6D4B\u9AD8\u7A0B\uFF0C\u8BF7\u5F80\u56DE\u8D70","warn"))}updatePrompt(){let e=this.world,t=this.state;if(this.panel||this.ui.panelOpen||this.placing){this.placing||this.ui.setPrompt("");return}if(t.inRover){this.ui.setPrompt("W/S \u524D\u8FDB\u540E\u9000 \xB7 A/D \u8F6C\u5411 \xB7 E \u4E0B\u8F66");return}if(e.rover&&Math.hypot(e.rover.x-e.playerPos.x,e.rover.z-e.playerPos.z)<3.6){this.ui.setPrompt("E \u9A7E\u9A76\u6708\u7403\u8F66");return}let n=this.nearestNode();if(n){this.ui.setPrompt(`E \u91C7\u96C6 ${n.obj.userData.label}`);return}if(Math.hypot(e.lander.position.x-e.playerPos.x,e.lander.position.z-e.playerPos.z)<7){let a=(e.sunElev??1)<-.02;this.ui.setPrompt(a?"E \u4F7F\u7528\u7740\u9646\u5668\uFF08\u5236\u9020 / \u4F11\u7720\u81F3\u6708\u51FA\uFF09":"E \u4F7F\u7528\u7740\u9646\u5668\u5236\u9020\u8231");return}let s=e.buildings.find(a=>Math.hypot(a.x-e.playerPos.x,a.z-e.playerPos.z)<7);if(s){s.type==="habitat"?this.ui.setPrompt((e.sunElev??1)<-.02?"E \u8FDB\u5165\u5C45\u4F4F\u8231\u4F11\u7720\u81F3\u6708\u51FA":"E \u68C0\u67E5 \u5C45\u4F4F\u8231"):this.ui.setPrompt(`E \u68C0\u67E5 ${fi[s.type]?.name||s.type}`);return}this.ui.setPrompt("")}updateNeeds(e,t){let n=this.state;t.elev<-.05&&(n.hp.pw<=0||!this.heater)&&(n.hp.dmg=Math.max(0,n.hp.dmg-e*.35)),n.hp.o2<=0&&this.rescue("\u6C27\u6C14\u8017\u5C3D"),n.hp.dmg<=0&&this.rescue("\u5B87\u822A\u670D\u5931\u6548"),n.hp.o2<18&&!this._o2warn&&(this._o2warn=!0,this.audio.alarm(),this.ui.toast("\u6C27\u6C14\u4E0D\u8DB3 18%","bad")),n.hp.o2>25&&(this._o2warn=!1),n.hp.temp=t.elev>0?21+t.elev*92:21+t.elev*130;let i=t.elev<-.02;i&&!n.flags.nightIn&&(n.flags.nightIn=!0,this.ui.toast("\u8FDB\u5165\u6708\u591C\uFF0C\u6CE8\u610F\u4FDD\u6E29\u4E0E\u7535\u91CF","info")),!i&&n.flags.nightIn&&!n.flags.nightDone&&n.hp.dmg>20&&(n.flags.nightDone=!0,n.flags.nightIn=!1,this.ui.toast("\u71AC\u8FC7\u6708\u591C\uFF0C\u592A\u9633\u91CD\u65B0\u5347\u8D77","good"),this.audio.good());let s=this.world;s.buildings.some(o=>o.type==="o2plant"&&Math.hypot(o.x-s.playerPos.x,o.z-s.playerPos.z)<10)&&n.base.power>2&&(n.hp.o2=Math.min(100,n.hp.o2+e*.9),n.flags.o2refill=!0),n.hp.dmg<100&&n.hp.pw>50&&(n.hp.dmg=Math.min(100,n.hp.dmg+e*.02))}rescue(e){if(this._rescuing)return;this._rescuing=!0;let t=this.state;setTimeout(()=>{this.showModal("\u7D27\u6025\u6551\u63F4",`${e}\u3002\u57FA\u5730\u9065\u63A7\u542F\u52A8\u4E86\u6551\u63F4\u7A0B\u5E8F\uFF0C\u4F60\u88AB\u9001\u56DE\u7740\u9646\u5668\uFF0C\u90E8\u5206\u968F\u8EAB\u7269\u8D44\u5728\u8F6C\u79FB\u4E2D\u4E22\u5931\u3002`,[{label:"\u7EE7\u7EED",cb:()=>{let n=this.world;n.playerPos.set(n.lander.position.x+5,n.heightAt(n.lander.position.x+5,n.lander.position.z+3),n.lander.position.z+3),this.vy=0,t.hp={o2:80,pw:60,temp:20,dmg:70,jet:40};let i={},s=0;for(let c in t.inv)s+=t.inv[c];let a=Math.ceil(s*.3),o=0;for(let c in t.inv){let l=Math.min(t.inv[c],a-o);if(l>0&&(t.inv[c]-=l,o+=l,i[c]=l),o>=a)break}this.ui.toast("\u635F\u5931\u7269\u8D44\uFF1A"+(Object.entries(i).map(([c,l])=>wt[c].name+"\xD7"+l).join("\u3001")||"\u65E0"),"bad"),this._rescuing=!1}}])},400)}slopeAt(e,t){let n=this.world,i=n.heightAt(e,t),s=(n.heightAt(e+3,t)-n.heightAt(e-3,t))/6,a=(n.heightAt(e,t+3)-n.heightAt(e,t-3))/6;return Math.hypot(s,a)}nearestNode(e=3.6){let t=this.world,n=t.playerPos,i=null,s=e;for(let a of t.nodes){if(a.picked)continue;let o=Math.hypot(a.x-n.x,a.z-n.z);o<s&&(s=o,i=a)}return i}interact(){let e=this.state,t=this.world;if(this.placing||this._sleeping)return;if(e.inRover){let a=t.rover;e.inRover=!1,a.speed=0;let o=a.x+Math.cos(a.rot)*2.4,c=a.z-Math.sin(a.rot)*2.4;t.playerPos.set(o,t.heightAt(o,c),c),this.ui.toast("\u5DF2\u79BB\u5F00\u6708\u7403\u8F66","info");return}if(t.rover&&Math.hypot(t.rover.x-t.playerPos.x,t.rover.z-t.playerPos.z)<3.6){e.inRover=!0,t.rover.speed=0,t.camYaw=t.rover.rot,this.ui.toast("\u8FDB\u5165\u6708\u7403\u8F66\uFF1AW/S \u524D\u8FDB\u540E\u9000 \xB7 A/D \u8F6C\u5411 \xB7 E \u4E0B\u8F66","info");return}let n=this.nearestNode();if(n){this.harvest(n);return}if(Math.hypot(t.lander.position.x-t.playerPos.x,t.lander.position.z-t.playerPos.z)<7){(t.sunElev??1)<-.02?this.showModal("\u7740\u9646\u5668","\u73B0\u5728\u662F\u6708\u591C\u3002\u53EF\u4EE5\u8FDB\u5165\u5236\u9020\u8231\u6574\u5907\uFF0C\u6216\u5728\u5EA7\u6905\u4E0A\u4F11\u7720\u5230\u4E0B\u4E00\u6B21\u6708\u51FA\uFF08\u6D88\u8017 12% \u7535\u91CF\uFF09\u3002",[{label:"\u8FDB\u5165\u5236\u9020\u8231",primary:!0,cb:()=>this.openCraft()},{label:"\u4F11\u7720\u81F3\u6708\u51FA",cb:()=>this.sleep()},{label:"\u53D6\u6D88",cb:()=>{}}]):this.openCraft();return}let s=t.buildings.find(a=>Math.hypot(a.x-t.playerPos.x,a.z-t.playerPos.z)<7);if(s){s.type==="habitat"?(t.sunElev??1)<-.02?this.sleep():this.ui.toast("\u5C45\u4F4F\u8231\u5DF2\u5C31\u7EEA\uFF1A\u6708\u591C\u65F6\u5728\u8FD9\u91CC\u6309 E \u53EF\u4F11\u7720\u81F3\u6708\u51FA","info"):this.ui.toast(`${fi[s.type]?.name||s.type} \u8FD0\u884C\u6B63\u5E38`,"info");return}this.ui.toast("\u9644\u8FD1\u6CA1\u6709\u53EF\u4EA4\u4E92\u76EE\u6807","info")}sleep(){let e=this.state,t=this.world;if(this._sleeping)return;if((t.sunElev??1)>-.02){this.ui.toast("\u73B0\u5728\u662F\u6708\u663C\uFF0C\u65E0\u9700\u4F11\u7720","info");return}if(e.hp.pw<8){this.ui.toast("\u7535\u91CF\u4F4E\u4E8E 8%\uFF0C\u65E0\u6CD5\u7EF4\u6301\u4F11\u7720\u8231\u52A0\u70ED","bad");return}let n=t.timeToSunrise();if(!n){this.ui.toast("\u672A\u80FD\u8BA1\u7B97\u5230\u4E0B\u4E00\u6B21\u6708\u51FA","info");return}this._sleeping=!0,this.ui.setPrompt("");let i=document.getElementById("fade");i&&i.classList.add("on"),setTimeout(()=>{this.simOffset=(this.simOffset||0)+n,e.simOffset=this.simOffset,t.simOffsetMs=this.simOffset,e.hp.pw=Math.max(0,e.hp.pw-12),e.hp.o2=Math.max(e.hp.o2,35),e.hp.dmg=Math.max(e.hp.dmg,82),t.refreshOrbit(),setTimeout(()=>{i&&i.classList.remove("on")},300),this._sleeping=!1,this._slept=!0,this.ui.toast(`\u5DF2\u4F11\u7720 ${(n/864e5).toFixed(1)} \u5929\uFF0C\u592A\u9633\u91CD\u65B0\u5347\u8D77`,"good"),this.audio.good(),this.save()},480)}harvest(e){let t=this.state;if(this._harvesting)return;this._harvesting=!0;let n=this.world,i=1+(this.equipped("drill")?1.2:0)+(this.equipped("corebit")?.6:0),s=this.equipped("corebit")?1:0;this.ui.toast(`\u6B63\u5728\u91C7\u96C6 ${e.obj.userData.label}\u2026`,"info"),this.audio.drill(),setTimeout(()=>{let a=e.amount+s,o=e.type;this.addItem(o,a),t.stats[o]=(t.stats[o]||0)+a,o==="regolith"&&(t.stats.regolith+=0),e.picked=!0,e.obj.visible=!1,n.puff(e.x,n.heightAt(e.x,e.z)+.4,e.z,8),this.ui.toast(`\u83B7\u5F97 ${e.obj.userData.label} \xD7${a}`,"good"),this.audio.beep(),this._harvesting=!1,this.save()},Math.round(1400/i))}scan(){let e=this.world,t=this.state;e.scanPulse(e.playerPos.x,e.playerPos.z),this.audio.beep();let n=0;for(let i of e.nodes)i.picked||Math.hypot(i.x-e.playerPos.x,i.z-e.playerPos.z)<160&&(i.scanned=!0,i.obj.userData.ring.material.opacity=.3,n++);t.stats.scanned=Math.max(t.stats.scanned,e.nodes.filter(i=>i.scanned&&!i.picked).length),this.ui.toast(`\u626B\u63CF\u5B8C\u6210\uFF1A\u6807\u8BB0 ${n} \u4E2A\u8D44\u6E90\u70B9\uFF08120 m\uFF09`,"info"),this.ui.renderObjectives(t)}addItem(e,t=1){this.state.inv[e]=(this.state.inv[e]||0)+t,this.ui.updateBag()}equipped(e){return!!(this.state.equip&&this.state.equip[e])}useItem(e){let t=this.state;if(!t.inv[e])return;let n=wt[e];if(n?.equip){t.equip=t.equip||{},t.equip[e]=!t.equip[e],this.ui.toast(`${n.name}\u5DF2${t.equip[e]?"\u88C5\u5907":"\u5378\u4E0B"}`,"info"),this.audio.click(),this.ui.renderInventory(),this.ui.updateBag(),this.save();return}if(e==="o2can")t.hp.o2=Math.min(100,t.hp.o2+35),this.ui.toast("\u8865\u5145\u6C27\u6C14 +35%","good");else if(e==="batpack")t.hp.pw=Math.min(100,t.hp.pw+40),this.ui.toast("\u8865\u5145\u7535\u91CF +40%","good");else if(e==="repairkit")t.hp.dmg=Math.min(100,t.hp.dmg+30),this.ui.toast("\u4FEE\u8865\u5B87\u822A\u670D +30%","good");else if(e==="medkit")t.hp.dmg=Math.min(100,t.hp.dmg+35),t.hp.temp+=35,this.ui.toast("\u6025\u6551\u5305\uFF1A\u670D\u635F +35%\uFF0C\u4F53\u6E29 +35%","good");else if(e==="thermo")t.hp.temp+=45,t.hp.pw=Math.max(0,t.hp.pw-8),this.ui.toast("\u4FDD\u6E29\u6BEF\u5DF2\u5C55\u5F00\uFF1A\u4F53\u6E29 +45%","good");else if(e==="flare")this.lightFlare(),this.ui.toast("\u4FE1\u53F7\u5F39\u5DF2\u70B9\u4EAE","info");else if(e==="lamp")this.placeLamp(),this.ui.toast("\u7167\u660E\u706F\u5DF2\u653E\u7F6E","good");else if(e==="flag"){this.plantFlag();return}else if(e==="roverkit"){let i=this.world;if(i.rover){this.ui.toast("\u5DF2\u6709\u6708\u7403\u8F66","bad");return}let s=i.camYaw,a=i.playerPos.x+Math.sin(s)*11,o=i.playerPos.z+Math.cos(s)*11,c=i.addRover(a,o,s+Math.PI);t.rover={x:c.x,z:c.z,rot:c.rot},t.buildings=t.buildings||[],t.buildings.push({type:"rover",x:a,z:o,rot:s+Math.PI}),this.ui.toast("\u6708\u7403\u8F66\u5DF2\u90E8\u7F72\uFF1A\u9760\u8FD1\u6309 E \u9A7E\u9A76","good")}else return;t.inv[e]--,t.inv[e]||delete t.inv[e],this.audio.good(),this.ui.renderInventory(),this.ui.updateBag(),this.save()}lightFlare(){let e=this.world,t=new rn(16739149,2.4,34,1.6);t.position.set(e.playerPos.x,e.heightAt(e.playerPos.x,e.playerPos.z)+1.2,e.playerPos.z),e.scene.add(t),setTimeout(()=>{e.scene.remove(t)},18e3)}placeLamp(){let e=this.world,t=this.state,n=e.playerPos.x+Math.sin(e.camYaw)*1.2,i=e.playerPos.z+Math.cos(e.camYaw)*1.2,s=e.heightAt(n,i),a=new rn(16773840,1.9,40,1.5);a.position.set(n,s+.9,i);let o=new Me(new Lt(.03,.04,1.1,8),new qe({color:13620957,metalness:.8,roughness:.4}));o.position.set(n,s+.55,i);let c=new Me(new Bt(.14,10,8),new pt({color:16774351}));c.position.set(n,s+1.12,i),e.scene.add(a,o,c),t.lamps=t.lamps||[],t.lamps.push({x:n,z:i}),this.audio.good()}plantFlag(){let e=this.world,t=new $e;t.add(new Me(new Lt(.025,.03,2.2,6),new qe({color:13620957,metalness:.8,roughness:.4})));let n=new Me(new Ri(.95,.6),new qe({color:16758085,roughness:.8,side:vt}));n.position.set(.5,.85,0),t.add(n),t.position.set(e.playerPos.x,e.heightAt(e.playerPos.x,e.playerPos.z),e.playerPos.z),t.children.forEach(i=>i.castShadow=!0),e.scene.add(t),this.ui.toast("\u65D7\u5E1C\u5DF2\u63D2\u5728\u6708\u9762\u4E0A","good")}canCraft(e){let t=this.state.inv;return Object.entries(e.cost).every(([n,i])=>(t[n]||0)>=i)}craft(e){let t=ba.find(n=>n.id===e);if(!(!t||!this.canCraft(t))){for(let[n,i]of Object.entries(t.cost))this.state.inv[n]-=i,this.state.inv[n]||delete this.state.inv[n];this.addItem(t.out,t.n),this.ui.toast(`\u5408\u6210\u5B8C\u6210\uFF1A${wt[t.out].name} \xD7${t.n}`,"good"),this.audio.good(),this.ui.renderCraft(),this.ui.updateBag(),this.save()}}build(e,t=null){let n=this.state,i=this.world,s=fi[e];if(!s)return!1;if(e!=="rover"&&!Object.entries(s.cost).every(([d,f])=>(n.inv[d]||0)>=f))return this.ui.toast("\u8D44\u6E90\u4E0D\u8DB3","bad"),!1;if(e==="rover"&&i.rover)return this.ui.toast("\u5DF2\u6709\u6708\u7403\u8F66","bad"),!1;let a=this.world.camYaw,o=e==="rover"?9:6.5,c,l,h;if(t?(c=t.x,l=t.z,h=t.rot):(c=i.playerPos.x+Math.sin(a)*o,l=i.playerPos.z+Math.cos(a)*o,c=Math.max(-9400,Math.min(9400,c)),l=Math.max(-9400,Math.min(9400,l)),h=Math.atan2(Math.sin(a),Math.cos(a))+Math.PI),this.slopeAt(c,l)>.45)return this.ui.toast("\u5730\u9762\u5761\u5EA6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u5EFA\u9020","bad"),!1;for(let d of i.buildings)if(Math.hypot(d.x-c,d.z-l)<5)return this.ui.toast("\u4E0E\u65E2\u6709\u8BBE\u65BD\u91CD\u53E0","bad"),!1;if(i.lander&&Math.hypot(i.lander.position.x-c,i.lander.position.z-l)<4.5)return this.ui.toast("\u4E0E\u7740\u9646\u5668\u91CD\u53E0","bad"),!1;if(i.rover&&Math.hypot(i.rover.x-c,i.rover.z-l)<3.5)return this.ui.toast("\u4E0E\u6708\u7403\u8F66\u91CD\u53E0","bad"),!1;for(let[d,f]of Object.entries(s.cost))n.inv[d]-=f,n.inv[d]||delete n.inv[d];if(e==="rover"){let d=i.addRover(c,l,h);n.rover={x:c,z:l,rot:h}}else i.addBuilding(e,c,l,h),n.buildings=n.buildings||[],n.buildings.push({type:e,x:c,z:l,rot:h});return n.stats.built++,this.ui.toast(`${e==="rover"?"\u5DF2\u90E8\u7F72":"\u5EFA\u9020\u5B8C\u6210"}\uFF1A${s.name}`,"good"),this.audio.good(),this.ui.renderObjectives(n),this.ui.renderBuild(),this.ui.updateBag(),this.save(),!0}startPlacement(e){let t=this.state,n=this.world,i=fi[e];return i?e==="rover"&&n.rover?(this.ui.toast("\u5DF2\u6709\u6708\u7403\u8F66","bad"),!1):e!=="rover"&&!Object.entries(i.cost).every(([s,a])=>(t.inv[s]||0)>=a)?(this.ui.toast("\u8D44\u6E90\u4E0D\u8DB3","bad"),!1):(this.placing&&this.cancelPlacement(),this.ui.panelOpen&&this.closePanel(),this.paused=!1,this.placing={type:e,rot:n.camYaw+Math.PI,rotOffset:0,dist:e==="rover"?9:6.5},n.createGhost(e),document.getElementById("placeBar")?.classList.remove("hidden"),this.ui.setPrompt(""),this.updatePlacement(0,!0),this.ui.toast("\u79FB\u52A8/\u8F6C\u5411\u9009\u62E9\u4F4D\u7F6E \xB7 R \u65CB\u8F6C \xB7 \u56DE\u8F66\u786E\u8BA4 \xB7 Esc \u53D6\u6D88","info"),this.audio.click(),!0):!1}rotatePlacement(e=Math.PI/4){this.placing&&(this.placing.rotOffset=(this.placing.rotOffset||0)+e,this.updatePlacement(0,!0))}placementSpot(){let e=this.world,t=this.placing;if(!t)return null;let n=e.camYaw,i=e.playerPos.x+Math.sin(n)*t.dist,s=e.playerPos.z+Math.cos(n)*t.dist;i=Math.max(-9400,Math.min(9400,i)),s=Math.max(-9400,Math.min(9400,s));let a=n+Math.PI+(t.rotOffset||0),o=!0,c="",l=fi[t.type],h=this.state;if(t.type!=="rover"&&!Object.entries(l.cost).every(([u,d])=>(h.inv[u]||0)>=d)&&(o=!1,c="\u8D44\u6E90\u4E0D\u8DB3"),o&&t.type==="rover"&&e.rover&&(o=!1,c="\u5DF2\u6709\u6708\u7403\u8F66"),o&&this.slopeAt(i,s)>.45&&(o=!1,c="\u5730\u9762\u5761\u5EA6\u8FC7\u5927"),o){for(let u of e.buildings)if(Math.hypot(u.x-i,u.z-s)<5){o=!1,c="\u4E0E\u65E2\u6709\u8BBE\u65BD\u91CD\u53E0";break}}return o&&e.lander&&Math.hypot(e.lander.position.x-i,e.lander.position.z-s)<4.5&&(o=!1,c="\u4E0E\u7740\u9646\u5668\u91CD\u53E0"),o&&e.rover&&Math.hypot(e.rover.x-i,e.rover.z-s)<3.5&&(o=!1,c="\u4E0E\u6708\u7403\u8F66\u91CD\u53E0"),{x:i,z:s,rot:a,ok:o,why:c}}updatePlacement(e,t=!1){let n=this.world,i=this.placing;if(!i||!n.ghost)return;let s=this.placementSpot();s&&(n.ghost.position.set(s.x,n.heightAt(s.x,s.z)+.02,s.z),n.ghost.rotation.y=s.rot,n.ghostMat.color.setHex(s.ok?7274408:16739166),n.ghostMat.opacity=s.ok?.5:.42,this._placeOk=s.ok,this.ui.setPrompt(s.ok?i.type==="rover"?"\u56DE\u8F66 \u786E\u8BA4\u90E8\u7F72 \xB7 R \u65CB\u8F6C 45\xB0 \xB7 Esc \u53D6\u6D88":"\u56DE\u8F66 \u786E\u8BA4\u5EFA\u9020 \xB7 R \u65CB\u8F6C 45\xB0 \xB7 Esc \u53D6\u6D88":`\u65E0\u6CD5\u653E\u7F6E\uFF1A${s.why}`))}confirmPlacement(){let e=this.placing;if(!e)return!1;let t=this.placementSpot();if(!t||!t.ok)return this.ui.toast("\u65E0\u6CD5\u653E\u7F6E\uFF1A"+(t?t.why:"\u672A\u77E5"),"bad"),this.audio.bad(),!1;let n=e.type,i={x:t.x,z:t.z,rot:t.rot};return this.cancelPlacement(!0),this.build(n,i)}cancelPlacement(e=!1){if(this.placing)try{this.world.removeGhost()}catch{}this.placing=null,document.getElementById("placeBar")?.classList.add("hidden"),e||(this.ui.setPrompt(""),this.audio.click())}updateMissions(){let e=this.state,t=this.world,n=d=>e.missions.find(f=>f.id===d)?.done,i=(d,f)=>{let x=e.missions.find(g=>g.id===d);!x||x.done||(x.prog=Math.max(x.prog||0,f),x.prog>=x.target&&(x.done=!0,this.ui.toast(`\u76EE\u6807\u5B8C\u6210\uFF1A${x.title}`,"good"),this.audio.good(),this.ui.renderObjectives(e),this.save()))};i("m1",e.stats.scanned),i("m2",this.count("regolith")),t.buildings.some(d=>d.type==="solar")&&i("m3",1),t.buildings.some(d=>d.type==="o2plant")&&e.flags.o2refill&&i("m4",1);let s=e.site.resource;i("m5",this.count(s));let a=e.site.target.x,o=e.site.target.z;Math.hypot(a-t.playerPos.x,o-t.playerPos.z)<12&&!e.flags.target&&(e.flags.target=!0,e.inv.camera?(e.flags.photo=!0,this.ui.toast("\u5DF2\u62CD\u6444\u5730\u6807\u5168\u666F","good"),this.cameraFlash()):this.ui.toast("\u5DF2\u62B5\u8FBE\u5730\u6807\uFF0C\u9700\u8981\u76F8\u673A\u8BB0\u5F55\uFF08\u53EF\u5728\u7740\u9646\u5668\u5408\u6210\uFF09","info")),i("m6",e.flags.target&&e.flags.photo?1:0),i("m7",e.flags.nightDone?1:0);let l=t.buildings.some(d=>d.type==="beacon"),h=t.buildings.some(d=>d.type==="comms");i("m8",(l?1:0)+(h?1:0)),Math.hypot(t.lander.position.x-t.playerPos.x,t.lander.position.z-t.playerPos.z)<8&&this.count("sample")>=2&&e.missions.filter(d=>d.id!=="m9").every(d=>d.done)&&(e.flags.returned||(e.flags.returned=!0,this.completeMission()))}count(e){let t=this.state;return e==="regolith"?t.stats.regolith||0:e==="sample"?t.stats.sample||0:t.stats[e]||0}cameraFlash(){let e=document.createElement("div");e.style.cssText="position:fixed;inset:0;background:#fff;opacity:.9;z-index:60;pointer-events:none;transition:opacity .25s",document.body.appendChild(e),requestAnimationFrame(()=>e.style.opacity="0"),setTimeout(()=>e.remove(),300),this.audio.tone(1200,.06,"square",.04)}completeMission(){let e=this.state;e.flags.complete=!0,this.paused=!0;let t=e.missions;this.showModal("\u4EFB\u52A1\u5B8C\u6210",`\u524D\u54E8\u7AD9\u5DF2\u5EFA\u7ACB\uFF0C\u6837\u672C\u5DF2\u5F52\u6863\u3002
\u7AD9\u70B9\uFF1A${e.site.name}
\u7528\u65F6\uFF1A${Math.floor(e.met/60)} \u5206 ${Math.floor(e.met%60)} \u79D2
\u91C7\u96C6\u8D44\u6E90\uFF1A${Object.values(e.inv).reduce((n,i)=>n+i,0)} \u4EF6`,[{label:"\u7EE7\u7EED\u63A2\u7D22",cb:()=>{this.paused=!1}},{label:"\u8FD4\u56DE\u9009\u70B9",cb:()=>{this.save(),location.reload()}}]),this.audio.good()}save(){try{let e=this.state,t={siteId:e.siteId,met:e.met,phase:e.phase,timeScale:e.timeScale,tsVer:2,simOffset:this.simOffset||0,inv:e.inv,stats:e.stats,flags:e.flags,hp:e.hp,base:e.base,missions:e.missions,buildings:e.buildings,equip:e.equip,picked:this.world.nodes.filter(n=>n.picked).map(n=>`${Math.round(n.x)}:${Math.round(n.z)}`),scannedNodes:this.world.nodes.filter(n=>n.scanned).map(n=>`${Math.round(n.x)}:${Math.round(n.z)}`),playerPos:[this.world.playerPos.x,this.world.playerPos.y,this.world.playerPos.z],ts:Date.now()};localStorage.setItem("lunar_save",JSON.stringify(t)),e.savedAt=t.ts}catch{}}loadSave(){for(let e of["lunar_save","lunar_save_prev"])try{let t=JSON.parse(localStorage.getItem(e));if(t&&t.siteId)return t}catch{}return null}objectiveTarget(){let e=this.state,t=this.world;if(!e||!e.missions||!t||!t.playerPos||!e.site||this.mode!=="surface"||this.placing||this.panel||this.ui.panelOpen)return null;let n=e.missions.find(c=>!c.done);if(!n)return null;let i=t.playerPos,s=c=>{let l=null,h=1e9;for(let u of t.nodes){if(u.picked||c&&u.type!==c)continue;let d=Math.hypot(u.x-i.x,u.z-i.z);d<h&&(h=d,l=u)}return l},a={x:t.lander.position.x,z:t.lander.position.z},o=(t.sunElev??1)<-.02;switch(n.id){case"m1":{let c=s(null);return c?{x:c.x,z:c.z,label:"\u8D44\u6E90\u70B9 \xB7 "+c.obj.userData.label}:{...a,label:"\u7740\u9646\u5668"}}case"m2":{let c=s("regolith");return c?{x:c.x,z:c.z,label:"\u6708\u58E4"}:{...a,label:"\u7740\u9646\u5668"}}case"m3":case"m4":case"m8":return{...a,label:"\u7740\u9646\u5668 \xB7 \u5EFA\u9020/\u5408\u6210"};case"m5":{let c=s(e.site.resource);return c?{x:c.x,z:c.z,label:"\u76EE\u6807\u8D44\u6E90 \xB7 "+c.obj.userData.label}:null}case"m6":return e.flags.target&&!e.flags.photo?e.inv.camera?{x:e.site.target.x,z:e.site.target.z,label:"\u5730\u6807 \xB7 \u5DF2\u62B5\u8FBE"}:{...a,label:"\u8FD4\u56DE\u5408\u6210\u76F8\u673A"}:{x:e.site.target.x,z:e.site.target.z,label:e.site.target.name||"\u4EFB\u52A1\u5730\u6807"};case"m7":{if(!o)return null;let c=t.buildings.find(l=>l.type==="habitat");return c?{x:c.x,z:c.z,label:"\u5C45\u4F4F\u8231 \xB7 \u4F11\u7720"}:{...a,label:"\u7740\u9646\u5668 \xB7 \u4F11\u7720\u81F3\u6708\u51FA"}}case"m9":default:return{...a,label:"\u8FD4\u56DE\u7740\u9646\u5668"}}}openBag(){this.placing&&this.cancelPlacement(),this.panel="bag",this.ui.renderInventory(),this.ui.openPanel("\u80CC\u5305",`${Object.values(this.state.inv).reduce((e,t)=>e+t,0)} / ${60+this.capacity()}`)}capacity(){return this.world.buildings.filter(e=>e.type==="storage").length*25+(this.equipped("samplebox")?12:0)}openCraft(){this.placing&&this.cancelPlacement(),this.panel="craft",this.ui.renderCraft(),this.ui.openPanel("\u5408\u6210\u53F0","\u7740\u9646\u5668\u5236\u9020\u8231 \xB7 \u5C31\u5730\u8D44\u6E90\u5229\u7528")}openBuild(){this.placing&&this.cancelPlacement(),this.panel="build",this.ui.renderBuild(),this.ui.openPanel("\u5EFA\u9020","\u9009\u62E9\u8BBE\u65BD\u540E\u5728\u6708\u9762\u4E0A\u9884\u89C8\u4F4D\u7F6E\uFF0C\u786E\u8BA4\u518D\u653E\u7F6E")}openLocalMap(){this.placing&&this.cancelPlacement(),this.panel="map",this.ui.renderLocalMap(),this.ui.openPanel("\u533A\u57DF\u5730\u56FE","\u62D6\u52A8\u5E73\u79FB \xB7 \u53CC\u6307/\u6EDA\u8F6E\u7F29\u653E \xB7 100 m \u7B49\u9AD8\u7EBF")}openPause(){this.placing&&this.cancelPlacement(),this.paused=!0,this.panel="pause",this.ui.renderPause()}openSettings(){this.placing&&this.cancelPlacement(),this.mode==="surface"&&(this.paused=!0,this.panel="settings"),this.ui.renderSettings()}closePanel(){this.panel=null,this.paused=!1,this.ui.closePanel()}openCredits(){this.panel="credits",this.ui.renderCredits(),this.ui.openPanel("\u6570\u636E\u4E0E\u81F4\u8C22","\u5168\u90E8\u79BB\u7EBF\u5185\u5D4C")}openHelp(){this.panel="help",this.ui.renderHelp(),this.ui.openPanel("\u64CD\u4F5C\u8BF4\u660E","")}showModal(e,t,n){this.ui.modal(e,t,n)}bindInput(){let e=this.world,t=(d,f)=>{this.joy.x=d,this.joy.y=f,this.ui.setStick(d,f)},n=document.getElementById("stick"),i=null,s=()=>n.getBoundingClientRect(),a=d=>{let f=s(),x=f.left+f.width/2,g=f.top+f.height/2,m=(d.clientX-x)/(f.width/2),p=(d.clientY-g)/(f.height/2),_=Math.hypot(m,p);_>1&&(m/=_,p/=_),t(m,-p)};n.addEventListener("pointerdown",d=>{i=d.pointerId,n.setPointerCapture(i),a(d),d.preventDefault()}),n.addEventListener("pointermove",d=>{i===d.pointerId&&a(d)});let o=d=>{i===d.pointerId&&(i=null,t(0,0))};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o);let c=this.renderer.domElement;c.addEventListener("pointerdown",d=>{this.ui.panelOpen||(d.clientX>innerWidth*.32||this.mode==="menu")&&(this.look.dragging=!0,this.look.id=d.pointerId,this.look.x=d.clientX,this.look.y=d.clientY,c.setPointerCapture(d.pointerId))}),c.addEventListener("pointermove",d=>{if(!this.look.dragging||d.pointerId!==this.look.id)return;let f=d.clientX-this.look.x,x=d.clientY-this.look.y;if(this.look.x=d.clientX,this.look.y=d.clientY,this.mode==="menu"&&this.world.moonPivot)this.world.moonPivot.rotation.y+=f*.008,this.world.moonPivot.rotation.x=Math.max(-.6,Math.min(.6,this.world.moonPivot.rotation.x+x*.004));else if(this.mode==="surface"){let g=this.settings||{},m=Math.max(.4,Math.min(2.2,Number.isFinite(g.sens)?g.sens:1)),p=g.invertY?-1:1;this.world.camYaw-=f*.0055*m,this.world.camPitch=Math.max(-.95,Math.min(this.skyView?1.28:.55,this.world.camPitch-x*.004*m*p))}});let l=d=>{d.pointerId===this.look.id&&(this.look.dragging=!1,this.look.id=null)};c.addEventListener("pointerup",l),c.addEventListener("pointercancel",l),addEventListener("keydown",d=>{let f=d.key.toLowerCase();if(this.keys[f]=!0,this.mode==="surface"){if(this.placing){f==="r"?this.rotatePlacement():f==="enter"?(d.preventDefault(),this.confirmPlacement()):f==="escape"&&this.cancelPlacement();return}d.repeat||(f==="e"&&this.interact(),f==="q"&&this.scan(),f==="b"&&this.openBuild(),f==="i"&&this.openBag(),f==="m"&&this.openLocalMap(),f==="tab"&&(d.preventDefault(),this.openLocalMap()),f==="escape"&&(this.ui.panelOpen?this.closePanel():this.openPause()),f==="f"&&(this.jetting=!0),f===" "&&(this.jump(),d.preventDefault()),f==="l"&&this.toggleLight(),f==="v"&&this.toggleView(),f==="p"&&this.openSettings())}}),addEventListener("keyup",d=>{let f=d.key.toLowerCase();this.keys[f]=!1,f==="f"&&(this.jetting=!1)}),addEventListener("blur",()=>{this.keys={},this.jetting=!1});let h=(d,f)=>document.getElementById(d).addEventListener("click",x=>{x.stopPropagation(),this.audio.init(),this.audio.click(),f()});h("btnJump",()=>this.jump()),h("btnJet",()=>this.toggleJet()),h("btnScan",()=>this.scan()),h("btnGrab",()=>this.interact()),h("btnBuild",()=>this.openBuild()),h("btnBag",()=>this.openBag()),h("btnCraft",()=>this.openCraft()),h("btnMap",()=>this.openLocalMap()),h("btnLight",()=>this.toggleLight()),h("btnView",()=>this.toggleView()),h("btnPause",()=>this.openPause()),h("btnLog",()=>this.ui.renderLog()),h("placeRot",()=>this.rotatePlacement()),h("placeOk",()=>this.confirmPlacement()),h("placeCancel",()=>this.cancelPlacement());let u=document.getElementById("btnObjToggle");u&&u.addEventListener("click",d=>{d.stopPropagation(),this.audio.click(),this.ui.toggleObjectives()}),h("btnSprint",()=>{this.ui.sprint=!this.ui.sprint,document.getElementById("btnSprint").classList.toggle("on",this.ui.sprint)}),document.getElementById("panelClose").addEventListener("click",()=>this.closePanel()),document.getElementById("panel").addEventListener("click",d=>{d.target.id==="panel"&&this.closePanel()}),document.getElementById("modal").addEventListener("click",d=>{d.target.id==="modal"&&this.ui.closeModal()}),addEventListener("resize",()=>{this.world.camera&&(this.world.camera.aspect=innerWidth/innerHeight,this.world.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this._curPR||this._basePR||1),this.renderer.setSize(innerWidth,innerHeight))})}jump(){if(this.state.inRover||!this.onGround)return;this.vy=3.4,this.onGround=!1,this.audio.tone(300,.08,"sine",.02);let e=this.world;e.puff(e.playerPos.x,e.playerPos.y,e.playerPos.z,4)}toggleJet(){this.jetting=!this.jetting,document.getElementById("btnJet").classList.toggle("on",this.jetting)}toggleSkyView(e){let t=this.world;typeof e!="boolean"&&(e=!this.skyView),this.skyView=e;let n=document.getElementById("hud");if(e){this._skyPrev={mode:t.camMode,pitch:t.camPitch,dist:t.camDist,yaw:t.camYaw},t.camMode=1;let i=(t.skyBodies||[]).find(o=>o.id==="earth");i&&i.elDeg>5?(t.camYaw=i.az,t.camPitch=Math.min(1.25,i.elDeg*Math.PI/180)):t.camPitch=.4,t.astronaut&&(t.astronaut.visible=!1),t.camera.fov=12,t.camera.updateProjectionMatrix(),n.classList.add("sky"),document.getElementById("skyBar").classList.remove("hidden"),this.buildSkyNav(),document.getElementById("skyNav").classList.remove("hidden");let s=document.querySelector("#skyBar span"),a=()=>{let o=document.querySelector("#skyBar span");o&&o.textContent.indexOf("\u771F\u5B9E\u5929\u8C61")===0&&(o.textContent="\u771F\u5B9E\u5929\u8C61 \xB7 "+new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date))};s&&(s.textContent="\u771F\u5B9E\u5929\u8C61 \xB7 "+new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date)),a(),clearInterval(this._skyClock),this._skyClock=setInterval(a,3e4),this.bindSkyZoom(),this.ui.toast("\u62AC\u5934\u4EF0\u671B \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u52A8\u73AF\u89C6\u5929\u7A7A","info")}else{let i=this._skyPrev||{};t.camMode=i.mode||2,t.camPitch=i.pitch??-.05,t.camDist=i.dist||10.5,t.astronaut&&(t.astronaut.visible=t.camMode!==1),n.classList.remove("sky"),document.getElementById("skyBar").classList.add("hidden"),document.getElementById("skyNav").classList.add("hidden"),t.camera.fov=62,t.camera.updateProjectionMatrix(),(t.skyBodies||[]).forEach(a=>{a.label&&(a.label.visible=!0),a.group&&(a.group.visible=!0)}),t.sunModel&&(t.sunModel.visible=!0),clearInterval(this._skyClock);let s=document.querySelector("#skyBar span");s&&(s.textContent="\u62AC\u5934\u4EF0\u671B \xB7 \u62D6\u52A8\u73AF\u89C6 \xB7 \u516B\u5927\u884C\u661F"),t.stars&&(t.stars.visible=!0),t.updateCamera(0,!0)}}bindSkyZoom(){this._skyWheel||(this._skyWheel=!0,addEventListener("wheel",e=>{if(!this.skyView)return;e.preventDefault();let t=this.world;t.camera.fov=Math.max(2.5,Math.min(62,t.camera.fov+e.deltaY*.02)),t.camera.updateProjectionMatrix()},{passive:!1}))}buildSkyNav(){let e=document.getElementById("skyNav");if(!e||!this.world)return;let t=this.world.skyBodies||[],n={id:"sun",name:"\u592A\u9633"};e.innerHTML='<button class="sky-chip" data-act="orbit">\u516C\u8F6C\u6F14\u793A</button>'+t.map(s=>`<button class="sky-chip" data-pid="${s.id}">${s.name}</button>`).join("");let i=e.querySelector('[data-act="orbit"]');i&&(i.onclick=()=>{let s=this.world;s.orbitDemo=!s.orbitDemo,i.textContent=s.orbitDemo?"\u505C\u6B62\u516C\u8F6C":"\u516C\u8F6C\u6F14\u793A",this.ui.toast(s.orbitDemo?"\u6708\u7403\u5F00\u59CB\u7ED5\u5730\u7403\u516C\u8F6C\uFF08\u7EA6 59 \u79D2\u4E00\u5708\uFF0C\u65F6\u95F4\u52A0\u901F\uFF09":"\u516C\u8F6C\u6F14\u793A\u5DF2\u505C\u6B62","info")}),e.querySelectorAll("[data-pid]").forEach(s=>{s.onclick=()=>{let a=t.find(u=>u.id===s.dataset.pid);if(!a)return;if(a.elDeg!=null&&a.elDeg<0){this.ui.toast(a.name+" \u6B64\u65F6\u5728\u5730\u5E73\u7EBF\u4EE5\u4E0B","warn");return}this.world.camYaw=a.az,this.world.camPitch=Math.max(.02,Math.min(1.28,a.elDeg*Math.PI/180));let o=Math.min(860,Math.max(420,innerHeight*.78)),c=a.id==="saturn"?2.3:1;this.world.camera.fov=Math.min(15,Math.max(3,(a.ang||3)*innerHeight/o*c)),this.world.camera.updateProjectionMatrix(),t.forEach(u=>{u.label&&(u.label.visible=!1),u.group&&(u.group.visible=u.id===a.id)}),this.world.sunModel&&(this.world.sunModel.visible=!1);let l=document.querySelector("#skyBar span");l&&(l.textContent=a.name+" \xB7 \u9AD8\u6E05\u6A21\u578B\u52A0\u8F7D\u4E2D");let h=this;this.world.loadPlanetHD(a.id).then(()=>{l&&l.textContent.indexOf(a.name)===0&&(l.textContent=a.name+" \xB7 \u62D6\u52A8\u73AF\u89C6")}),this.ui.toast(a.name+" \xB7 \u65B9\u4F4D\u5DF2\u5BF9\u51C6","info")}})}toggleView(){let e=this.world;e.camMode=e.camMode===1?2:1,e.astronaut&&(e.astronaut.visible=e.camMode!==1),e.camMode===1?(e.camPitch=Math.max(-.15,Math.min(.15,e.camPitch)),e.camDist=10.5):e.camPitch=-.16,document.getElementById("btnView")?.classList.toggle("on",e.camMode===1),this.ui.toast(e.camMode===1?"\u7B2C\u4E00\u4EBA\u79F0\u89C6\u89D2":"\u7B2C\u4E09\u4EBA\u79F0\u89C6\u89D2","info"),this.audio.click()}toggleLight(){this.headlight=!this.headlight,document.getElementById("btnLight").classList.toggle("on",this.headlight),this.audio.click()}snapshot(){let e=this.state,t=this.world;return{screen:this.mode,site:e.site?.name,o2:e.hp.o2,pw:e.hp.pw,dmg:e.hp.dmg,pos:[t.playerPos?.x,t.playerPos?.y,t.playerPos?.z],inv:e.inv,missions:e.missions,buildings:t.buildings.map(n=>n.type),nodes:t.nodes.length,fps:this.fps}}};var ne=r=>document.getElementById(r),Fc=r=>{let e=r.replace("#",""),t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16);return t*.6+n*.3+i*.1>168?"#161c22":"#fff"},kt=r=>String(r).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),nr=r=>String(r).padStart(2,"0"),Ea=class{constructor(){this.panelOpen=!1,this.sprint=!1,this._toasts=[],this.selectedSite=null;try{this.objExpanded=localStorage.getItem("lunar_obj_expanded")==="1"}catch{this.objExpanded=!1}let e=ne("objectives");e&&this.objExpanded&&e.classList.add("open"),this.buildPins(),this.bindMapZoom(),ne("panelClose").onclick=null}show(e){ne("boot").classList.add("hidden");for(let t of["menu","map","hud"])ne(t).classList.toggle("hidden",t!==e);e==="map"&&!this.selectedSite&&this.renderSiteList(),e==="map"&&(requestAnimationFrame(()=>this.fitMap()),setTimeout(()=>this.fitMap(),260))}renderSiteList(){this.selectedSite=null;let e=ne("siteCard");e.classList.add("list"),e.innerHTML=`<div class="sc-empty">\u9009\u62E9\u7740\u9646\u70B9\uFF0C\u6216\u76F4\u63A5\u70B9\u6708\u9762\u5149\u70B9</div>
      <div class="site-chips">${vn.map(t=>`<button class="site-chip" data-site="${t.id}" style="color:${t.color||"#cfd8e2"}">${t.name}<i>${t.year}</i></button>`).join("")}</div>`,e.querySelectorAll("[data-site]").forEach(t=>{t.onclick=()=>this.selectSite(vn.find(n=>n.id===t.dataset.site),null)})}setLoading(e,t){ne("boot").classList.remove("hidden"),e&&(ne("bootLog").textContent=e),t!=null&&(ne("bootBar").style.width=Math.round(t*100)+"%")}buildPins(){let e=ne("pins");e.innerHTML="";let t=[["\u9759\u6D77",8.5,31.4],["\u6F84\u6D77",17,59.1],["\u5371\u6D77",17,59],["\u4E30\u5BCC\u6D77",-8,51],["\u96E8\u6D77",33,-15],["\u98CE\u66B4\u6D0B",18,-57],["\u4E91\u6D77",-10,-23],["\u6E7F\u6D77",-24,-39],["\u9152\u6D77",-30,-38],["\u7B2C\u8C37\u5751",-43.3,-11.2],["\u54E5\u767D\u5C3C\u5751",9.6,-20.1],["\u5F00\u666E\u52D2\u5751",8.1,-38],["\u67CF\u62C9\u56FE\u5751",51.6,-9.3],["\u963F\u91CC\u65AF\u5854\u514B\u65AF",23.7,-47.4],["\u4F3D\u5229\u7565\u5751",10.5,-23],["\u8679\u6E7E",44,-31],["\u5415\u59C6\u514B\u5C71",42,-58],["\u54C8\u5FB7\u5229\u6708\u6EAA",26,3],["\u7B1B\u5361\u5C14\u9AD8\u5730",16,16],["\u5F17\u62C9\xB7\u6BDB\u7F57",-6,-17],["\u5357\u6781-\u827E\u7279\u80AF",-53,-169],["\u6C99\u514B\u5C14\u987F\u5751",-89,0],["\u51AF\xB7\u5361\u95E8\u5751",-45,176]];for(let[n,i,s]of t){let a=document.createElement("span");a.className="map-feature",a.style.left=(s+180)/360*100+"%",a.style.top=(90-i)/180*100+"%",a.textContent=n,e.appendChild(a)}for(let n of vn){let i=document.createElement("button"),s=vn.indexOf(n);i.className="pin "+(n.agency==="CNSA"?"cnsa":n.agency==="NASA"?"nasa":"geo")+(s%2?" up":""),i.style.left=(n.lon+180)/360*100+"%",i.style.top=(90-n.lat)/180*100+"%",i.style.color=n.agency==="CNSA"?"#ffb545":n.agency==="NASA"?"#6fd6ff":"#d5dde6",i.innerHTML=`<span class="lbl">${kt(n.name)}</span>`,i.classList.add(s%2?"lbl-left":"lbl-right"),i.onclick=()=>{this.selectSite(n,i)},e.appendChild(i)}}selectSite(e,t){document.querySelectorAll(".pin").forEach(i=>i.classList.remove("on")),t&&t.classList.add("on"),this.selectedSite=e;let n=ne("siteCard");n.classList.remove("list"),n.classList.add("fade"),n.innerHTML=`
      <div class="sc-main">
        <div class="sc-name">${kt(e.name)}</div>
        <div class="sc-en">${kt(e.en)} \xB7 ${kt(e.year)}</div>
        <div class="sc-desc">${kt(e.desc)}</div>
        <div class="sc-stat">
          <span>\u7EAC\u5EA6 <b>${Math.abs(e.lat).toFixed(2)}\xB0${e.lat>=0?"N":"S"}</b></span>
          <span>\u7ECF\u5EA6 <b>${Math.abs(e.lon).toFixed(2)}\xB0${e.lon>=0?"E":"W"}</b></span>
          <span>\u9AD8\u7A0B <b>${Math.round(e.elevation)} m</b></span>
          <span>\u5730\u5F62 <b>${e.patchKm} km / ${e.demRes<100?Math.round(e.demRes)+" m":(e.demRes/1e3).toFixed(1)+" km"}</b></span>
          <span>\u7279\u5F81\u8D44\u6E90 <b>${kt(Dc[e.resource]||"\u5CA9\u6837")}</b></span>
        </div>
      </div>
      <div class="sc-go"><button class="btn ghost" id="btnReselect">\u91CD\u9009</button><button class="btn primary" id="btnLand">\u7740\u9646</button></div>`,ne("btnReselect").onclick=()=>this.renderSiteList(),ne("btnLand").onclick=()=>this.onLand&&this.onLand(e.id),setTimeout(()=>n.classList.remove("fade"),320)}setSite(e){ne("siteTag").textContent=`${e.name} \xB7 ${Math.abs(e.lat).toFixed(2)}\xB0${e.lat>=0?"N":"S"} ${Math.abs(e.lon).toFixed(2)}\xB0${e.lon>=0?"E":"W"}`}fitMap(){let e=document.querySelector(".map-frame");if(!e)return;let t=e.parentElement,n=t.clientWidth,i=t.clientHeight;if(!n||!i)return;let s=Math.min(n,i*2);e.style.width=s+"px",e.style.height=s/2+"px"}bindMapZoom(){let e=document.querySelector(".map-frame"),t=ne("mapZoom");if(!e||!t||e._zoomBound)return;e._zoomBound=!0;let n=1,i=8,s=1,a=0,o=0,c=!1,l=!1,h=0,u=0,d=0,f=0,x=0,g=null,m=ne("mapZreset"),p=()=>{let E=e.clientWidth,C=e.clientHeight;a=Math.min(0,Math.max(-(s-1)*E,a)),o=Math.min(0,Math.max(-(s-1)*C,o))},_=()=>{p(),t.style.transform=`translate(${a}px,${o}px) scale(${s})`,m&&(m.textContent=s.toFixed(1).replace(".0","")+"\xD7")},y=(E,C,v)=>{let b=e.getBoundingClientRect(),I=(C-b.left-a)/s,D=(v-b.top-o)/s;s=Math.min(i,Math.max(n,E)),a=C-b.left-I*s,o=v-b.top-D*s,_()};e.addEventListener("wheel",E=>{E.preventDefault(),y(s*Math.pow(1.0016,-E.deltaY),E.clientX,E.clientY)},{passive:!1}),e.addEventListener("pointerdown",E=>{E.target.closest(".zoom-ctl")||(e.setPointerCapture?.(E.pointerId),!(E.pointerType==="touch"&&g)&&(l=!0,x=0,h=E.clientX,u=E.clientY,d=a,f=o))}),e.addEventListener("pointermove",E=>{if(E.pointerType==="touch"&&(E.pointerType==="touch"?[...e._pts||[]]:[]).length===2||!l)return;let C=E.clientX-h,v=E.clientY-u;x=Math.max(x,Math.hypot(C,v)),a=d+C,o=f+v,_()});let M=()=>{l=!1};e.addEventListener("pointerup",M),e.addEventListener("pointercancel",M),e.addEventListener("click",E=>{x>7&&(E.stopPropagation(),E.preventDefault(),x=0)},!0);let R=new Map;e.addEventListener("pointerdown",E=>{E.pointerType==="touch"&&R.set(E.pointerId,{x:E.clientX,y:E.clientY})}),e.addEventListener("pointermove",E=>{if(R.has(E.pointerId)&&(R.set(E.pointerId,{x:E.clientX,y:E.clientY}),R.size===2)){let[C,v]=[...R.values()],b=Math.hypot(C.x-v.x,C.y-v.y);g?(y(g.s*b/g.d,(C.x+v.x)/2,(C.y+v.y)/2),g.d=b,g.s=s,l=!1):g={d:b,s}}});let T=E=>{R.delete(E.pointerId),R.size<2&&(g=null)};e.addEventListener("pointerup",T),e.addEventListener("pointercancel",T),e.addEventListener("pointerleave",T),ne("mapZin")?.addEventListener("click",E=>{E.stopPropagation();let C=e.getBoundingClientRect();y(s*1.5,C.left+C.width/2,C.top+C.height/2)}),ne("mapZout")?.addEventListener("click",E=>{E.stopPropagation();let C=e.getBoundingClientRect();y(s/1.5,C.left+C.width/2,C.top+C.height/2)}),ne("mapZreset")?.addEventListener("click",E=>{E.stopPropagation(),s=1,a=0,o=0,_()}),_()}updateVitals(e){let t=e.hp,n=(i,s,a,o)=>{let c=ne(i);c.style.width=Math.max(0,Math.min(100,s))+"%",c.style.background=o?"#ff5f4d":"";let l=ne(i.replace("bar","val"));l&&(l.textContent=a)};n("barO2",t.o2,Math.round(t.o2)+"%",t.o2<25),n("barPw",t.pw,Math.round(t.pw)+"%",t.pw<20),n("barTp",(t.temp+180)/300*100,(t.temp>=0?"+":"")+Math.round(t.temp)+"\xB0C",t.temp<-60),n("barDg",t.dmg,Math.round(t.dmg)+"%",t.dmg<40),ne("bagCount").textContent=Object.values(e.inv).reduce((i,s)=>i+s,0)}updateClock(e,t){let n=Math.floor(e.met),i=Math.floor(n/86400),s=Math.floor(n%86400/3600),a=Math.floor(n%3600/60),o=Math.floor(n%60);ne("clockMain").textContent=`T+ ${nr(i)}:${nr(s)}:${nr(a)}:${nr(o)}`;let c=t.elev>0,l=Number(e.timeScale)||1;ne("phaseTag").className="tag "+(c?"day":"night"),ne("phaseTag").textContent=(c?"\u6708\u663C":"\u6708\u591C")+(Math.abs(l-1)>.01?` \xD7${l}`:""),ne("sunElev").textContent=`\u592A\u9633\u9AD8\u5EA6 ${t.elev>=0?"+":""}${Math.round(t.elev*90)}\xB0`}updateBag(){this.game&&(ne("bagCount").textContent=Object.values(this.game.state.inv).reduce((e,t)=>e+t,0))}setPrompt(e){let t=ne("prompt");if(!e){t.classList.remove("on");return}t.textContent=e,t.classList.add("on")}setStick(e,t){let n=ne("stickKnob");n.style.transform=`translate(${e*34}px,${-t*34}px)`}toast(e,t="info"){let n=document.createElement("div");for(n.className="toast "+t,n.textContent=e,ne("toastWrap").appendChild(n),setTimeout(()=>{n.style.transition="opacity .3s",n.style.opacity="0",setTimeout(()=>n.remove(),300)},2600);ne("toastWrap").children.length>4;)ne("toastWrap").firstChild.remove()}renderObjectives(e){let t=ne("objList");if(!t)return;t.innerHTML="";let n=null;for(let c of e.missions){let l=document.createElement("li"),h=!c.done&&!n;h&&(n=c),l.className=c.done?"done":h?"cur":c.prog>0?"on":"",l.textContent=c.done?c.title:`${c.title}${c.target>1?` (${Math.min(c.prog||0,c.target)}/${c.target})`:""}`,t.appendChild(l)}let i=e.missions.filter(c=>c.done).length,s=e.missions.length,a=ne("objCur");if(a)if(n){let c=n.target>1?`${Math.min(n.prog||0,n.target)}/${n.target} \xB7 `:"";a.innerHTML=`<b>${kt(n.title)}</b><span>${c}\u5B8C\u6210 ${i}/${s}</span>`}else a.innerHTML=`<b>\u5168\u90E8\u76EE\u6807\u5DF2\u5B8C\u6210</b><span>${s}/${s} \xB7 \u81EA\u7531\u63A2\u7D22</span>`;let o=ne("btnObjToggle");o&&(o.textContent=this.objExpanded?"\u6536\u8D77":"\u5C55\u5F00")}toggleObjectives(){this.objExpanded=!this.objExpanded;let e=ne("objectives");e&&e.classList.toggle("open",this.objExpanded);let t=ne("btnObjToggle");t&&(t.textContent=this.objExpanded?"\u6536\u8D77":"\u5C55\u5F00");try{localStorage.setItem("lunar_obj_expanded",this.objExpanded?"1":"0")}catch{}}updateWaypoint(e,t){let n=ne("waypoint");if(!n)return;if(!e||!t||!t.world||!t.world.playerPos||t.skyView){n.classList.add("hidden");return}let i=t.world,s=i.playerPos,a=e.x-s.x,o=e.z-s.z,c=Math.hypot(a,o);if(c<5){n.classList.add("hidden");return}let l=Math.atan2(a,o)-(i.camYaw||0),h=innerWidth/2,u=innerHeight/2,d=Math.min(innerWidth*.4,innerHeight*.7),f=Math.min(innerHeight*.34,innerWidth*.46),x=h+Math.sin(l)*d,g=u-Math.cos(l)*f;n.classList.remove("hidden"),n.style.transform=`translate(${x.toFixed(1)}px,${g.toFixed(1)}px)`;let m=n.querySelector("i");m&&(m.style.transform=`rotate(${l.toFixed(3)}rad)`);let p=ne("waypointLabel");p&&(p.textContent=`${e.label||"\u76EE\u6807"} \xB7 ${c>=1e3?(c/1e3).toFixed(2)+" km":Math.round(c)+" m"}`)}renderLog(){this.openPanel("\u4EFB\u52A1\u65E5\u5FD7","\u5B9E\u65F6\u8BB0\u5F55");let e=this.game.state,t=ne("panelBody");t.innerHTML=`<div class="help-list">${e.missions.map(n=>`
      <div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);display:flex;gap:10px">
        <b style="color:${n.done?"#7cf0c0":"#ffb545"};font-weight:500;min-width:18px">${n.done?"\u2713":"\xB7"}</b>
        <div><b style="color:#e6edf4;font-weight:500">${kt(n.title)}</b><div style="color:#8b98a4;font-size:11.5px;margin-top:2px">${kt(n.desc)}</div></div>
      </div>`).join("")}
      <div style="margin-top:16px;color:#6f7c89">\u63D0\u793A\uFF1A${kt(Uc[Math.floor(e.met/20)%Uc.length])}</div></div>`}openPanel(e,t=""){this.panelOpen=!0,ne("panelTitle").textContent=e,ne("panelMeta").textContent=t,ne("panel").classList.remove("hidden")}closePanel(){this.panelOpen=!1,clearInterval(this._mapTimer),this._mapTimer=null,ne("panel").classList.add("hidden"),this.game&&(this.game.paused=!1)}renderInventory(e){let t=this.game.state,n=ne("panelBody");this.bagTab=e||this.bagTab||"all";let i=Object.values(t.inv).reduce((h,u)=>h+u,0),s=60+this.game.capacity(),a=[["all","\u5168\u90E8"],["res","\u8D44\u6E90"],["mat","\u6750\u6599"],["tool","\u5DE5\u5177"],["use","\u6D88\u8017\u54C1"]],o=`<div class="bag-head"><div class="bag-cap"><span>\u643A\u5E26 ${i} / ${s} \u5355\u4F4D</span>
      <i><b style="width:${Math.min(100,i/s*100)}%"></b></i></div>
      <div class="bag-tabs">${a.map(([h,u])=>`<button class="bag-tab ${this.bagTab===h?"on":""}" data-tab="${h}">${u}</button>`).join("")}</div></div>`,l=Object.entries(t.inv).filter(([h,u])=>u>0&&wt[h]).filter(([h])=>this.bagTab==="all"||wt[h].kind===this.bagTab);if(!l.length)o+='<div class="inv-empty">\u8FD9\u4E00\u9875\u662F\u7A7A\u7684\u3002\u5230\u6708\u9762\u4E0A\u91C7\u96C6\u8D44\u6E90\uFF0C\u6216\u5728\u5408\u6210\u53F0\u5236\u9020\u9053\u5177\u3002</div>';else{o+='<div class="inv-grid bag-grid">';for(let[h,u]of l){let d=wt[h],f=this.game.equipped(h);o+=`<div class="inv-item ${d.equip?"equipable":""} ${f?"equipped":""}" data-item="${h}">
          <div class="ic" style="background:${d.color};color:${Fc(d.color)}">${d.icon}</div>
          <div class="nm">${d.name}${f?" <em>\u5DF2\u88C5\u5907</em>":""}</div><div class="ct">\xD7${u}</div>
          <div class="ds">${kt(d.desc||"")}</div></div>`}o+="</div>"}o+=`<div class="inv-sec">\u5B87\u822A\u670D\u72B6\u6001</div><div class="help-list">
      <div>\u5B8C\u6574\u5EA6 <b>${Math.round(t.hp.dmg)}%</b> \xB7 \u6C27\u6C14 <b>${Math.round(t.hp.o2)}%</b> \xB7 \u7535\u91CF <b>${Math.round(t.hp.pw)}%</b> \xB7 \u4F53\u6E29 <b>${Math.round(t.hp.temp)}\xB0C</b></div>
      <div style="color:#6f7c89;margin-top:6px">\u88C5\u5907\u6548\u679C\uFF1A${["drill","corebit","oxypack","solarpack","samplebox"].filter(h=>this.game.equipped(h)).map(h=>wt[h].name).join("\u3001")||"\u672A\u88C5\u5907\u5DE5\u5177"}</div></div>`,n.innerHTML=o,n.querySelectorAll("[data-tab]").forEach(h=>h.onclick=()=>this.renderInventory(h.dataset.tab)),n.querySelectorAll("[data-item]").forEach(h=>h.onclick=()=>this.renderItemDetail(h.dataset.item)),this.openPanel("\u80CC\u5305",`${i} \u4EF6 \xB7 ${s} \u5BB9\u91CF`)}renderItemDetail(e){let t=this.game.state,n=wt[e],i=t.inv[e]||0,s=ne("panelBody");if(!i){this.renderInventory();return}let a=this.game.equipped(e),o="";n.equip?o=`<button class="btn primary" data-act="use">${a?"\u5378\u4E0B\u88C5\u5907":"\u88C5\u5907"}</button>`:n.kind==="use"&&(o=`<button class="btn primary" data-act="use">${n.place?"\u653E\u7F6E":"\u4F7F\u7528"}</button>`),s.innerHTML=`<div class="item-detail">
      <div class="ic big" style="background:${n.color};color:${Fc(n.color)}">${n.icon}</div>
      <h3>${n.name} <small>\xD7${i}</small></h3>
      <p>${kt(n.desc||"")}</p>
      <div class="tags"><span>${{res:"\u8D44\u6E90",mat:"\u6750\u6599",tool:"\u5DE5\u5177",use:"\u6D88\u8017\u54C1"}[n.kind]||"\u9053\u5177"}</span>${n.equip?'<span class="eq">\u53EF\u88C5\u5907</span>':""}${a?'<span class="on">\u5DF2\u88C5\u5907</span>':""}</div>
      <div class="ops"><button class="btn ghost" data-act="back">\u8FD4\u56DE</button>${o}
      <button class="btn ghost danger" data-act="drop">\u4E22\u5F03 1</button></div></div>`,s.querySelector('[data-act="back"]').onclick=()=>this.renderInventory();let c=s.querySelector('[data-act="use"]');c&&(c.onclick=()=>{this.game.useItem(e),this.renderInventory()}),s.querySelector('[data-act="drop"]').onclick=()=>{t.inv[e]--,t.inv[e]?this.renderItemDetail(e):(delete t.inv[e],this.renderInventory()),this.game.ui.updateBag(),this.game.save()}}renderCraft(){let e=this.game.state,t=ne("panelBody");t.innerHTML='<div class="recipes">'+ba.map(n=>{let i=wt[n.out],s=this.game.canCraft(n),a=Object.entries(n.cost).map(([o,c])=>{let l=e.inv[o]||0;return`<span class="${l>=c?"ok":"no"}">${wt[o].name} ${l}/${c}</span>`}).join("");return`<div class="recipe"><div class="ic" style="background:${i.color};color:${Fc(i.color)}">${i.icon}</div>
        <div class="info"><b>${kt(n.name)}</b><div class="cost">${a} \xB7 ${n.time}s</div></div>
        <button class="act-btn" data-craft="${n.id}" ${s?"":"disabled"}>\u5236\u9020 \xD7${n.n}</button></div>`}).join("")+"</div>",t.querySelectorAll("[data-craft]").forEach(n=>n.onclick=()=>this.game.craft(n.dataset.craft))}renderBuild(){let e=this.game.state,t=ne("panelBody");t.innerHTML='<div class="builds">'+Object.entries(fi).map(([n,i])=>{let s=wt[i.icon]?wt[i.icon]:null,a=Object.entries(i.cost).every(([c,l])=>(e.inv[c]||0)>=l),o=Object.entries(i.cost).map(([c,l])=>{let h=e.inv[c]||0;return`<span class="${h>=l?"":"no"}" style="${h>=l?"color:#9fe6c5":""}">${wt[c].name} ${h}/${l}</span>`}).join("");return`<div class="build-card">
        <h4>${kt(i.name)}</h4><p>${kt(i.desc)}</p>
        <div class="cost">${o}</div>
        <button class="btn" data-build="${n}" ${a?"":"disabled"}>${n==="rover"?"\u90E8\u7F72":"\u5EFA\u9020"}</button></div>`}).join("")+"</div>",t.querySelectorAll("[data-build]").forEach(n=>n.onclick=()=>{this.game.startPlacement(n.dataset.build)})}renderSettings(){let e=this.game.settings||{};this.openPanel("\u8BBE\u7F6E","\u66F4\u6539\u5373\u65F6\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58");let t=ne("panelBody"),n=e.quality||"high",i=Number.isFinite(e.volume)?e.volume:80,s=Number.isFinite(e.sens)?e.sens:1,a=Number.isFinite(e.uiOpacity)?e.uiOpacity:1;t.innerHTML=`<div class="settings">
      <div class="setting-row"><span>\u753B\u8D28\u6863\u4F4D<small id="setQualityHint"></small></span>
        <select id="setQuality" class="set-inp">
          <option value="high" ${n==="high"?"selected":""}>\u9AD8\uFF08\u5B8C\u6574\u5206\u8FA8\u7387 + \u9634\u5F71\uFF09</option>
          <option value="medium" ${n==="medium"?"selected":""}>\u4E2D\uFF080.8\xD7 \u5206\u8FA8\u7387 + \u9634\u5F71\uFF09</option>
          <option value="low" ${n==="low"?"selected":""}>\u4F4E\uFF080.62\xD7 \u5206\u8FA8\u7387 \xB7 \u5173\u9634\u5F71\uFF09</option>
        </select></div>
      <div class="setting-row"><span>\u97F3\u91CF <b id="setVolVal">${i}%</b></span><input id="setVol" class="set-range" type="range" min="0" max="100" step="1" value="${i}"></div>
      <div class="setting-row"><span>\u8F6C\u5411 / \u89C6\u89D2\u7075\u654F\u5EA6 <b id="setSensVal">${s.toFixed(2)}\xD7</b></span><input id="setSens" class="set-range" type="range" min="40" max="220" step="5" value="${Math.round(s*100)}"></div>
      <div class="setting-row"><span>\u53CD\u8F6C\u7EB5\u5411\u89C6\u89D2</span><button id="setInvert" class="switch ${e.invertY?"on":""}"><i></i></button></div>
      <div class="setting-row"><span>\u754C\u9762\u6309\u94AE\u4E0D\u900F\u660E\u5EA6 <b id="setOpVal">${Math.round(a*100)}%</b></span><input id="setOp" class="set-range" type="range" min="30" max="100" step="1" value="${Math.round(a*100)}"></div>
      <div class="help-list" style="margin-top:12px;color:#6f7c89">\u5E27\u7387\u6301\u7EED\u4F4E\u4E8E 24 fps \u65F6\u4F1A\u81EA\u52A8\u9010\u7EA7\u964D\u4F4E\u6E32\u67D3\u5206\u8FA8\u7387\uFF1B\u53EF\u5728\u753B\u8D28\u6863\u4F4D\u91CC\u56FA\u5B9A\u57FA\u7EBF\u3002\u684C\u9762\u7AEF\u6309 P \u53EF\u968F\u65F6\u6253\u5F00\u672C\u9762\u677F\u3002</div>
    </div>`;let o=()=>this.game.saveSettings();ne("setQuality").onchange=c=>{e.quality=c.target.value,o()},ne("setVol").oninput=c=>{e.volume=Number(c.target.value),ne("setVolVal").textContent=e.volume+"%",o()},ne("setSens").oninput=c=>{e.sens=Number(c.target.value)/100,ne("setSensVal").textContent=e.sens.toFixed(2)+"\xD7",o()},ne("setInvert").onclick=()=>{e.invertY=!e.invertY,ne("setInvert").classList.toggle("on",e.invertY),o()},ne("setOp").oninput=c=>{e.uiOpacity=Number(c.target.value)/100,ne("setOpVal").textContent=Math.round(e.uiOpacity*100)+"%",o()},ne("panelFoot").innerHTML='<button class="btn primary" id="fResume">\u5B8C\u6210</button>',ne("fResume").onclick=()=>this.game.closePanel()}renderLocalMap(){this.openPanel("\u533A\u57DF\u5730\u56FE","\u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E/\u53CC\u6307\u7F29\u653E");let e=this.game,t=e.world,n=t.playerPos,i=ne("panelBody");i.innerHTML=`<div class="mapx-wrap"><div class="mapx">
      <canvas id="lmCanvas" width="900" height="900"></canvas>
      <div class="mapx-top"><span id="lmCoord">\u2014</span><span>N \u2191 \xB7 <b id="lmZoom">2.0\xD7</b></span></div>
      <div class="mapx-btns">
        <button data-z="in">\uFF0B</button><button data-z="out">\uFF0D</button>
        <button data-z="home">\u56DE\u4E2D</button><button data-z="me">\u5B9A\u4F4D</button>
      </div>
      <div class="mapx-legend"><span><i style="background:#7cf0c0"></i>\u4F60</span><span><i style="background:#fff"></i>\u7740\u9646\u5668</span>
        <span><i style="background:#ffb545"></i>\u5730\u6807</span><span><i style="background:#8fd9ff"></i>\u8D44\u6E90</span><span><i style="background:#d2a6ff"></i>\u5730\u5F62</span></div>
    </div>
    <div class="mapx-list">${(t.pois||[]).map((x,g)=>`<button class="poi-row" data-poi="${g}"><b>${kt(x.name)}</b><span>${x.note}</span><i>${(Math.hypot(x.x-n.x,x.z-n.z)/1e3).toFixed(2)} km</i></button>`).join("")}
      <button class="poi-row" data-poi="base"><b>\u7740\u9646\u5668</b><span>\u57FA\u5730</span><i>${(Math.hypot(t.lander.position.x-n.x,t.lander.position.z-n.z)/1e3).toFixed(2)} km</i></button></div></div>`;let s=ne("lmCanvas"),a=s.getContext("2d"),o=this.mapView=this.mapView||{cx:n.x,cz:n.z,zoom:2},c=()=>{let x=e.state;t.drawMinimap(s,x,o),ne("lmCoord").textContent=`E ${(o.cx/1e3).toFixed(2)} km \xB7 N ${(o.cz/1e3).toFixed(2)} km`,ne("lmZoom").textContent=o.zoom.toFixed(1)+"\xD7"};c();let l=(x,g,m)=>{let p=s.getBoundingClientRect(),_=o.cx+((g-p.left)/p.width-.5)*(2e4/o.zoom),y=o.cz-((m-p.top)/p.height-.5)*(2e4/o.zoom);this.setMapZoom(o.zoom*x,_,y),c()};this.setMapZoom=(x,g,m)=>{let p=Math.max(1,Math.min(8,x)),_=o.zoom/p;o.cx=g+(o.cx-g)*_,o.cz=m+(o.cz-m)*_,o.zoom=p,c()};let h=new Map,u=0,d=null;s.addEventListener("wheel",x=>{x.preventDefault(),l(x.deltaY<0?1.18:1/1.18,x.clientX,x.clientY)},{passive:!1}),s.addEventListener("pointerdown",x=>{h.set(x.pointerId,{x:x.clientX,y:x.clientY});try{s.setPointerCapture(x.pointerId)}catch{}if(h.size===1&&(d={x:x.clientX,y:x.clientY}),h.size===2){let g=[...h.values()];u=Math.hypot(g[0].x-g[1].x,g[0].y-g[1].y),d=null}}),s.addEventListener("pointermove",x=>{if(!h.has(x.pointerId))return;let g=h.get(x.pointerId);if(h.set(x.pointerId,{x:x.clientX,y:x.clientY}),h.size===2){let m=[...h.values()],p=Math.hypot(m[0].x-m[1].x,m[0].y-m[1].y);u&&l(p/u,(m[0].x+m[1].x)/2,(m[0].y+m[1].y)/2),u=p}else if(d){let m=s.getBoundingClientRect();o.cx-=(x.clientX-d.x)/m.width*(2e4/o.zoom),o.cz+=(x.clientY-d.y)/m.height*(2e4/o.zoom),d={x:x.clientX,y:x.clientY},this.clampMap(o),c()}});let f=x=>{h.delete(x.pointerId),h.size<2&&(u=0),h.size||(d=null)};s.addEventListener("pointerup",f),s.addEventListener("pointercancel",f),i.querySelectorAll("[data-poi]").forEach(x=>x.onclick=()=>{let g=x.dataset.poi,m=g==="base"?{x:t.lander.position.x,z:t.lander.position.z}:t.pois[+g];o.cx=m.x,o.cz=m.z,o.zoom=Math.max(o.zoom,3),c()}),i.querySelectorAll("[data-z]").forEach(x=>x.onclick=()=>{let g=x.dataset.z;g==="in"?this.setMapZoom(o.zoom*1.5,o.cx,o.cz):g==="out"?this.setMapZoom(o.zoom/1.5,o.cx,o.cz):g==="home"?(o.cx=0,o.cz=0,o.zoom=1,c()):(o.cx=t.playerPos.x,o.cz=t.playerPos.z,o.zoom=Math.max(o.zoom,2),c())}),clearInterval(this._mapTimer),this._mapTimer=setInterval(()=>{this.panel==="map"&&this.game.panel==="map"&&c()},500),this.drawLocalMap=c}clampMap(e){e.cx=Math.max(-9500,Math.min(9500,e.cx)),e.cz=Math.max(-9500,Math.min(9500,e.cz))}renderPause(){this.openPanel("\u6682\u505C","\u8FDB\u5EA6\u5DF2\u81EA\u52A8\u4FDD\u5B58");let e=this.game.state;ne("panelBody").innerHTML=`<div class="stat-grid">
      <div class="stat"><b>${Math.floor(e.met/60)}:${nr(Math.floor(e.met%60))}</b><span>\u4EFB\u52A1\u7528\u65F6</span></div>
      <div class="stat"><b>${e.stats.built}</b><span>\u5EFA\u9020\u8BBE\u65BD</span></div>
      <div class="stat"><b>${Object.values(e.inv).reduce((t,n)=>t+n,0)}</b><span>\u968F\u8EAB\u7269\u8D44</span></div></div>
      <div class="help-list"><b style="color:#e6edf4">\u64CD\u4F5C</b>
      <div>\u684C\u9762\uFF1AWASD \u79FB\u52A8 \xB7 \u62D6\u52A8\u9F20\u6807\u8F6C\u5411 \xB7 \u7A7A\u683C\u8DF3\u8DC3 \xB7 F \u63A8\u8FDB \xB7 E \u4EA4\u4E92 \xB7 Q \u626B\u63CF \xB7 B \u5EFA\u9020 \xB7 I \u80CC\u5305 \xB7 M \u5730\u56FE</div>
      <div>\u89E6\u5C4F\uFF1A\u5DE6\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u534A\u5C4F\u62D6\u52A8\u8F6C\u5411 \xB7 \u53F3\u4E0B\u6309\u94AE\u884C\u52A8</div>
      <div style="margin-top:8px;color:#6f7c89">STRESS\uFF1A\u6C27\u6C14\u3001\u7535\u91CF\u3001\u4F53\u6E29\u3001\u5B87\u822A\u670D\u5B8C\u6574\u5EA6\u4E2D\u4EFB\u610F\u4E00\u9879\u5F52\u96F6\u4F1A\u89E6\u53D1\u7D27\u6025\u6551\u63F4\uFF08\u635F\u5931 30% \u968F\u8EAB\u7269\u8D44\uFF09\u3002</div></div>`,ne("panelFoot").innerHTML='<button class="btn primary" id="fResume">\u7EE7\u7EED</button><button class="btn" id="fSettings">\u8BBE\u7F6E</button><button class="btn" id="fHelp">\u64CD\u4F5C</button><button class="btn" id="fCredits">\u6570\u636E</button><button class="btn" id="fMenu">\u8FD4\u56DE\u9009\u70B9</button>',ne("fResume").onclick=()=>this.game.closePanel(),ne("fSettings").onclick=()=>this.game.openSettings(),ne("fHelp").onclick=()=>this.renderHelp(),ne("fCredits").onclick=()=>this.renderCredits(),ne("fMenu").onclick=()=>{this.game.save(),location.reload()}}renderHelp(){this.openPanel("\u64CD\u4F5C\u8BF4\u660E",""),ne("panelBody").innerHTML=`<div class="help-list">
      <b style="color:#e6edf4">\u76EE\u6807</b>
      <div>\u5728\u771F\u5B9E\u6708\u9762\u5EFA\u7ACB\u524D\u54E8\u7AD9\uFF1A\u91C7\u96C6\u8D44\u6E90 \u2192 \u5408\u6210\u6750\u6599 \u2192 \u5EFA\u9020\u7535\u529B/\u5236\u6C27/\u5C45\u4F4F\u8BBE\u65BD \u2192 \u71AC\u8FC7\u6708\u591C \u2192 \u62B5\u8FBE\u771F\u5B9E\u5730\u6807 \u2192 \u5EFA\u7ACB\u901A\u8BAF \u2192 \u5E26\u56DE\u6837\u672C\u3002</div>
      <b style="color:#e6edf4">\u8D44\u6E90</b>
      <div>\u6708\u58E4\uFF1A\u5904\u5904\u90FD\u6709\uFF0C\u51B6\u70BC\u94DD\u3001\u7845\u3002\u949B\u94C1\u77FF\uFF1A\u6708\u6D77\u533A\u57DF\uFF0C\u5236\u6C27\u4E0E\u5408\u91D1\u3002\u6C34\u51B0\uFF1A\u6C38\u4E45\u9634\u5F71\u5751\u3002\u6C26-3\uFF1A\u6708\u6D77\u6708\u58E4\u3002\u5CA9\u6837\uFF1A\u9AD8\u5730\u5CA9\u77F3\u3002</div>
      <b style="color:#e6edf4">\u751F\u5B58</b>
      <div>\u6C27\u6C14\u8017\u5C3D\u4F1A\u89E6\u53D1\u6551\u63F4\u3002\u6708\u591C\u6E29\u5EA6\u4F4E\u81F3 -130\xB0C\uFF0C\u4FDD\u6E29\u4F1A\u6301\u7EED\u6D88\u8017\u7535\u91CF\u3002\u592A\u9633\u80FD\u53EA\u5728\u6708\u663C\u53D1\u7535\u3002</div>
      <b style="color:#e6edf4">\u64CD\u4F5C</b>
      <div>WASD/\u5DE6\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411 \xB7 \u7A7A\u683C\u8DF3\u8DC3 \xB7 F \u63A8\u8FDB\u5668 \xB7 E \u91C7\u96C6/\u9A7E\u9A76/\u8865\u6C27/\u4F11\u7720 \xB7 Q \u626B\u63CF \xB7 B \u5EFA\u9020 \xB7 I \u80CC\u5305 \xB7 M \u5730\u56FE\uFF08\u53EF\u7F29\u653E\uFF09 \xB7 V \u7B2C\u4E00\u4EBA\u79F0 \xB7 P \u8BBE\u7F6E</div>
      <b style="color:#e6edf4">\u6708\u7403\u8F66</b>
      <div>W/S \u52A0\u901F\u4E0E\u5239\u8F66\uFF08\u505C\u7A33\u540E\u5012\u8F66\uFF09\xB7 A/D \u8F6C\u5411 \xB7 \u677E\u5F00\u6CB9\u95E8\u9760\u60EF\u6027\u6ED1\u884C \xB7 \u4E0A\u5761\u51CF\u901F\u4E0B\u5761\u52A0\u901F \xB7 \u516D\u8F6E\u72EC\u7ACB\u8D34\u5730 \xB7 \u6708\u591C\u81EA\u52A8\u5F00\u8F66\u706F \xB7 \u9A7E\u9A76\u6D88\u8017\u7535\u91CF\uFF0C\u56DE\u5230\u57FA\u5730\u9644\u8FD1\u53EF\u5145\u7535\u3002</div>
      <b style="color:#e6edf4">\u5EFA\u9020\u4E0E\u4F11\u7720</b>
      <div>\u5728\u300C\u5EFA\u9020\u300D\u9762\u677F\u9009\u62E9\u8BBE\u65BD\u540E\u8FDB\u5165\u9884\u89C8\uFF1A\u7EFF\u8272\u53EF\u653E\u7F6E\u3001\u7EA2\u8272\u4E0D\u53EF\u653E\u7F6E\uFF1B\u6309 R \u65CB\u8F6C 45\xB0\uFF0C\u56DE\u8F66\uFF08\u6216\u300C\u786E\u8BA4\u300D\uFF09\u653E\u7F6E\uFF0CEsc \u53D6\u6D88\u3002\u6708\u591C\u65F6\u5728\u5C45\u4F4F\u8231\u6216\u7740\u9646\u5668\u65C1\u6309 E \u53EF\u4F11\u7720\uFF0C\u4E00\u89C9\u7761\u5230\u4E0B\u4E00\u6B21\u6708\u51FA\u3002</div>
      <b style="color:#e6edf4">\u8BBE\u7F6E</b>
      <div>\u4E3B\u83DC\u5355\u3001\u6682\u505C\u9762\u677F\u6216\u6309 P \u6253\u5F00\u8BBE\u7F6E\uFF1A\u753B\u8D28\u6863\u4F4D\u3001\u97F3\u91CF\u3001\u8F6C\u5411\u7075\u654F\u5EA6\u3001\u53CD\u8F6C\u7EB5\u5411\u89C6\u89D2\u3001\u754C\u9762\u6309\u94AE\u4E0D\u900F\u660E\u5EA6\uFF1B\u5E27\u7387\u8FC7\u4F4E\u65F6\u81EA\u52A8\u964D\u4F4E\u6E32\u67D3\u5206\u8FA8\u7387\u3002</div>
      <b style="color:#e6edf4">\u6570\u636E</b>
      <div>\u5730\u5F62\u6765\u81EA NASA LRO LOLA \u4E0E SELENE Kaguya \u5408\u5E76\u7684 SLDEM2015\uFF08\u7EA6 59 m/\u50CF\u7D20\uFF09\uFF1B\u6708\u9762\u5F71\u50CF\u6765\u81EA LROC WAC\uFF1B\u5168\u7403\u6A21\u578B\u6765\u81EA NASA SVS \u53D1\u5E03\u7684 moon_small.glb\uFF084K \u8D34\u56FE\u300146,464 \u9876\u70B9\uFF09\uFF0C\u5171 30 \u4E2A\u771F\u5B9E\u7740\u9646\u533A\uFF0C\u5168\u90E8\u79BB\u7EBF\u5185\u5D4C\u3002</div>
    </div>`,ne("panelFoot").innerHTML=""}renderCredits(){this.openPanel("\u6570\u636E\u4E0E\u81F4\u8C22","NASA \u516C\u5F00\u6570\u636E"),ne("panelBody").innerHTML='<div class="credits">'+yu.map(([e,t])=>`<b>${e}</b>${t}`).join("")+`<b>\u4F7F\u7528\u8BF4\u660E</b>\u672C\u4F5C\u4EC5\u7528\u4E8E\u79D1\u666E\u4E0E\u5A31\u4E50\uFF0C\u5730\u5F62\u4E0E\u5F71\u50CF\u7ECF\u8FC7\u91CD\u91C7\u6837\u4EE5\u9002\u914D\u79FB\u52A8\u7AEF\u6E32\u67D3\uFF1B\u6708\u9762\u7EC6\u8282\u5C42\u4E3A\u7A0B\u5E8F\u5316\u8865\u5145\u3002\u6A21\u578B\u4E2D\u5305\u542B NASA \u5B98\u65B9\u53D1\u5E03\u7684\u6708\u7403 3D \u6A21\u578B\uFF0C\u7248\u6743\u5F52 NASA \u6240\u6709\u3002
       <b>\u6280\u672F</b>Three.js WebGL \xB7 \u79BB\u7EBF\u5355\u6587\u4EF6\u8D44\u6E90 \xB7 Android WebView</div>`,ne("panelFoot").innerHTML=""}modal(e,t,n){ne("modalTitle").textContent=e,ne("modalBody").textContent=t,ne("modalActions").innerHTML="";for(let i of n){let s=document.createElement("button");s.className="btn "+(i.primary?"primary":""),s.textContent=i.label,s.onclick=()=>{this.closeModal(),i.cb&&i.cb()},ne("modalActions").appendChild(s)}ne("modal").classList.remove("hidden")}closeModal(){ne("modal").classList.add("hidden")}};var fn=r=>document.getElementById(r);function Bc(r){fn("bootLog").textContent=r,fn("bootLog").style.color="#ff8a7a"}async function dx(){try{location.protocol==="file:"&&(window.createImageBitmap=void 0)}catch{}let r=fn("gl"),e;try{e=new Ws({canvas:r,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch(C){Bc("\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301 WebGL\uFF1A"+C.message);return}let t=matchMedia("(pointer:coarse)").matches;e.setPixelRatio(Math.min(devicePixelRatio||1,t?1.35:1.7)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=qo,e.outputColorSpace=Qe,e.toneMapping=Yo,e.toneMappingExposure=1;let n=new Ea,i=new Sa(e,n);n.game=i;let s="lunar_settings";try{Object.assign(i.settings,JSON.parse(localStorage.getItem(s)||"{}")||{})}catch{}i.applySettings();let a=0,o=performance.now();setInterval(()=>{i.fps=Math.round(a/((performance.now()-o)/1e3)),a=0,o=performance.now()},1e3);let c=e.render.bind(e);e.render=(C,v)=>{a++,c(C,v)},n.setLoading("\u52A0\u8F7D NASA \u6708\u7403\u6A21\u578B moon_small.glb\u2026",0);try{await i.bootMenu(C=>n.setLoading("\u52A0\u8F7D NASA \u6708\u7403\u6A21\u578B moon_small.glb\u2026",C))}catch(C){Bc("\u6708\u7403\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF1A"+C.message);return}n.setLoading("\u5C31\u7EEA",1),setTimeout(()=>n.show("menu"),260);let l=i.loadSave();if(fn("btnContinue").disabled=!l,l){let C=vn.find(v=>v.id===l.siteId);fn("btnContinue").textContent=C?`\u7EE7\u7EED\uFF1A${C.name}`:"\u7EE7\u7EED\u5B58\u6863"}fn("btnSkyView").onclick=()=>i.toggleSkyView(),fn("skyBack").onclick=()=>i.toggleSkyView(!1),fn("btnNew").onclick=()=>{i.audio.init();let C=i.loadSave();if(!C){n.show("map");return}let v=vn.find(I=>I.id===C.siteId),b=Math.floor((C.met||0)/60);n.modal("\u5F00\u59CB\u65B0\u4EFB\u52A1\uFF1F",`\u5F53\u524D\u5B58\u6863\uFF1A${v?v.name:C.siteId}\uFF0C\u4EFB\u52A1\u7528\u65F6 ${b} \u5206\u949F\u3002

\u5F00\u59CB\u65B0\u4EFB\u52A1\u4F1A\u8986\u76D6\u4E3B\u5B58\u6863\uFF1B\u65E7\u5B58\u6863\u4F1A\u81EA\u52A8\u4FDD\u7559\u4E3A\u5907\u4EFD\uFF08\u4E3B\u5B58\u6863\u635F\u574F\u65F6\u624D\u56DE\u9000\u8BFB\u53D6\uFF09\u3002`,[{label:"\u53D6\u6D88",cb:()=>{}},{label:"\u8986\u76D6\u5E76\u7EE7\u7EED",primary:!0,cb:()=>n.show("map")}])},fn("btnSettings").onclick=()=>{i.audio.init(),n.renderSettings()},fn("btnContinue").onclick=async()=>{l&&(i.audio.init(),n.setLoading("\u6062\u590D\u5B58\u6863\u2026",.2),await i.startSite(l.siteId,l))},fn("btnCredits").onclick=()=>{n.renderCredits()};let h="lunar_cheat_unlocked",u="lunar_cheat_cfg",d={};try{d=JSON.parse(localStorage.getItem(u)||"{}")||{}}catch{d={}}i.cheatCfg=d;let f=document.createElement("button");f.id="btnCheat",f.className="btn ghost",f.textContent="\u4F5C\u5F0A\u5668";let x=document.querySelector(".menu-actions");x&&x.appendChild(f);let g=localStorage.getItem(h)==="1";f.style.display=g?"":"none";function m(C){let v=document.getElementById("cheatOverlay");v&&v.remove();let b=document.createElement("div");return b.id="cheatOverlay",b.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(3,7,11,.82);display:flex;align-items:center;justify-content:center;padding:24px;",b.innerHTML=C,document.body.appendChild(b),b}function p(){let C=document.getElementById("cheatOverlay");C&&C.remove()}function _(){let C=m(`<div style="width:min(440px,92vw);background:#0d131a;border:1px solid rgba(120,200,255,.25);border-radius:16px;padding:24px;color:#dfe8f2;font:14px/1.6 system-ui,sans-serif">
      <div style="font-size:19px;font-weight:700;letter-spacing:.06em;margin-bottom:10px">\u89E3\u9501\u4F5C\u5F0A\u5668</div>
      <div style="color:#9fb0c2;margin-bottom:12px">\u8BF7\u8F93\u5165\u53E3\u4EE4\uFF1A</div>
      <input id="cheatPass" autocomplete="off" style="width:100%;box-sizing:border-box;background:#060a0e;border:1px solid #24313d;border-radius:9px;color:#eaf4ff;padding:11px 12px;font-size:15px;outline:none" placeholder="\u8F93\u5165\u53E3\u4EE4">
      <div id="cheatErr" style="color:#ff8f7a;font-size:12px;height:18px;margin-top:6px"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px">
        <button id="cheatCancel" class="btn ghost">\u53D6\u6D88</button>
        <button id="cheatOk" class="btn primary">\u786E\u8BA4</button>
      </div></div>`),v=C.querySelector("#cheatPass");setTimeout(()=>v.focus(),60),C.querySelector("#cheatCancel").onclick=p,C.querySelector("#cheatOk").onclick=()=>{v.value.trim()==="\u8FD9\u4E2A\u6E38\u620F\u662F\u6700\u68D2\u7684"?(localStorage.setItem(h,"1"),f.style.display="",p(),i.ui.toast&&i.ui.toast("\u4F5C\u5F0A\u5668\u5DF2\u89E3\u9501","good")):C.querySelector("#cheatErr").textContent="\u53E3\u4EE4\u4E0D\u5BF9\uFF0C\u518D\u60F3\u60F3\u3002"},v.onkeydown=b=>{b.key==="Enter"&&C.querySelector("#cheatOk").click()}}let y=0,M=0,R=document.querySelector(".brand h1");R&&(R.style.cursor="pointer",R.addEventListener("click",()=>{clearTimeout(M),y++,M=setTimeout(()=>{y=0},1400),y>=5&&(y=0,_())}));function T(){let C=i.cheatCfg||(i.cheatCfg={}),v=(D,Y,L)=>`<label style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin:7px 0"><span style="color:#a9bccd">${Y}</span><input id="${D}" type="number" value="${L}" style="width:110px;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:7px 9px;text-align:right"></label>`,b=m(`<div style="width:min(460px,94vw);max-height:88vh;overflow:auto;background:#0d131a;border:1px solid rgba(120,200,255,.25);border-radius:16px;padding:22px;color:#dfe8f2;font:14px/1.5 system-ui,sans-serif">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px"><b style="font-size:19px;letter-spacing:.06em">\u4F5C\u5F0A\u5668</b><button id="cheatClose" class="btn ghost" style="padding:4px 10px">\u5173\u95ED</button></div>
      ${v("cO2","\u6C27\u6C14 %",C.o2??100)}
      ${v("cPw","\u7535\u91CF %",C.pw??100)}
      ${v("cTemp","\u4F53\u6E29 \xB0C",C.temp??21)}
      ${v("cDmg","\u5B87\u822A\u670D %",C.dmg??100)}
      ${v("cJet","\u55B7\u6C14\u71C3\u6599 %",C.jet??100)}
      ${v("cScale","\u65F6\u95F4\u500D\u901F\uFF081=\u771F\u5B9E\u65F6\u95F4\uFF09",C.timeScale??1)}
      <div style="display:flex;gap:16px;margin:12px 0;flex-wrap:wrap">
        <label><input type="checkbox" id="cInfO2" ${C.infO2?"checked":""}> \u65E0\u9650\u6C27\u6C14</label>
        <label><input type="checkbox" id="cInfPw" ${C.infPw?"checked":""}> \u65E0\u9650\u7535\u91CF</label>
        <label><input type="checkbox" id="cGod" ${C.god?"checked":""}> \u65E0\u654C\u6A21\u5F0F</label>
      </div>
      <div style="margin:14px 0 4px;color:#a9bccd">\u5355\u9879\u8D44\u6E90</div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
        <select id="cRes" style="flex:1;min-width:0;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:8px">${Object.entries(wt).map(([D,Y])=>`<option value="${D}">${Y.name}${Y.kind==="res"?" \xB7 \u8D44\u6E90":""}</option>`).join("")}</select>
        <input id="cQty" type="number" value="50" min="1" style="width:84px;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:8px;text-align:right">
        <button id="cAdd" class="btn">\u6DFB\u52A0</button>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
        <button id="cApply" class="btn primary">\u5E94\u7528\u6570\u503C</button>
        <button id="cGift" class="btn">\u5168\u8D44\u6E90 +50</button>
        <button id="cFull" class="btn">\u8865\u6EE1\u751F\u547D\u7EF4\u6301</button>
      </div>
      <div style="color:#7f93a7;font-size:12px;margin-top:12px">\u4F5C\u5F0A\u5668\u4F1A\u5199\u5165\u5B58\u6863\uFF1B\u4E0D\u60F3\u7528\u4E86\u53EF\u4EE5\u91CD\u5F00\u65B0\u4EFB\u52A1\u3002</div>
    </div>`),I=(D,Y)=>Number(b.querySelector("#"+D).value)||Y;b.querySelector("#cheatClose").onclick=p,b.querySelector("#cApply").onclick=()=>{let D=i.cheatCfg={o2:I("cO2",100),pw:I("cPw",100),temp:I("cTemp",21),dmg:I("cDmg",100),jet:I("cJet",100),timeScale:Math.max(1,I("cScale",1)),infO2:b.querySelector("#cInfO2").checked,infPw:b.querySelector("#cInfPw").checked,god:b.querySelector("#cGod").checked};localStorage.setItem(u,JSON.stringify(D)),i.applyCheats(!0),i.save&&i.save(),i.ui.updateVitals(i.state),i.ui.toast("\u4F5C\u5F0A\u6570\u503C\u5DF2\u751F\u6548","good"),p()},b.querySelector("#cAdd").onclick=()=>{let D=b.querySelector("#cRes").value,Y=Math.max(1,Math.min(9999,Number(b.querySelector("#cQty").value)||1));i.cheatAdd(D,Y),i.ui.toast(`${wt[D]?.name||D} +${Y}`,"good")},b.querySelector("#cGift").onclick=()=>{i.cheatGift(50),i.ui.toast("\u5168\u8D44\u6E90 +50","good")},b.querySelector("#cFull").onclick=()=>{let D=i.state;D.hp.o2=100,D.hp.pw=100,D.hp.temp=22,D.hp.dmg=100,D.hp.jet=100,i.ui.updateVitals(D),i.ui.toast("\u751F\u547D\u7EF4\u6301\u5DF2\u8865\u6EE1","good")}}f.onclick=T,fn("mapBack").onclick=()=>n.show("menu");let E=()=>{localStorage.getItem("lunar_seen")||i.mode==="surface"&&setTimeout(()=>{i.paused=!0,n.modal("\u6708\u9762\u524D\u54E8",`\u4F60\u5DF2\u62B5\u8FBE\u6708\u9762\u3002

\u5148\u626B\u63CF\u5468\u56F4\u8D44\u6E90\u70B9\uFF0C\u91C7\u96C6\u6708\u58E4\uFF0C\u5728\u7740\u9646\u5668\u65C1\u5EFA\u9020\u592A\u9633\u80FD\u9635\u5217\u4E0E\u5236\u6C27\u7AD9\u3002

\u6C27\u6C14\u3001\u7535\u91CF\u3001\u4F53\u6E29\u4E0E\u5B87\u822A\u670D\u5B8C\u6574\u5EA6\u662F\u56DB\u9879\u751F\u547D\u6307\u6807\uFF0C\u4EFB\u610F\u4E00\u9879\u5F52\u96F6\u90FD\u4F1A\u89E6\u53D1\u6551\u63F4\u3002`,[{label:"\u5F00\u59CB",primary:!0,cb:()=>{i.paused=!1,localStorage.setItem("lunar_seen","1")}}])},600)};n.onLand=async C=>{n.setLoading("\u88C5\u8F7D\u7740\u9646\u533A\u9AD8\u7A0B\u2026",.15);try{await i.startSite(C),E()}catch(v){Bc("\u7740\u9646\u5931\u8D25\uFF1A"+v.message),n.show("menu"),console.error(v)}},window.__LUNAR={game:i,ui:n,SITES:vn,start:C=>i.startSite(C),snapshot:()=>i.snapshot(),tp:(C,v)=>{i.world.playerPos.x=C,i.world.playerPos.z=v,i.world.playerPos.y=i.world.heightAt(C,v)},interact:()=>i.interact(),scan:()=>i.scan(),craft:C=>i.craft(C),build:C=>i.build(C),startPlacement:C=>i.startPlacement(C),rotatePlacement:()=>i.rotatePlacement(),confirmPlacement:()=>i.confirmPlacement(),cancelPlacement:()=>i.cancelPlacement(),sleep:()=>i.sleep(),settings:i.settings,saveSettings:()=>i.saveSettings(),objectiveTarget:()=>i.objectiveTarget(),use:C=>i.useItem(C),addItem:(C,v=1)=>i.addItem(C,v),phase:C=>{i.state.phase=C},complete:()=>i.completeMission(),travel:(C,v)=>{let b=i.world;b.playerPos.x=C,b.playerPos.z=v,b.playerPos.y=b.heightAt(C,v)},state:()=>i.state,tick:(C,v=.05)=>{let b=Math.max(1,Math.round(C/v));for(let I=0;I<b;I++)i.paused||i.update(v),i.world.update(v)}},window.addEventListener("error",C=>console.error("ERR",C.message))}dx();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
