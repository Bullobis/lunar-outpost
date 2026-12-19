(()=>{var Go="160";var Mu=0,Vc=1,bu=2;var Lh=1,Vo=2,Nn=3,vn=0,Ct=1,Mt=2;var Zn=0,Qi=1,Qn=2,Wc=3,Xc=4,Su=5,gi=100,Eu=101,wu=102,qc=103,Yc=104,Tu=200,Au=201,Ru=202,Cu=203,ao=204,oo=205,Pu=206,Lu=207,Iu=208,Nu=209,Du=210,Uu=211,Ou=212,Fu=213,Bu=214,zu=0,ku=1,Hu=2,Nr=3,Gu=4,Vu=5,Wu=6,Xu=7,Ih=0,qu=1,Yu=2,jn=0,$u=1,Ku=2,Zu=3,Wo=4,ju=5,Ju=6,$c="attached",Qu="detached",Nh=300,ns=301,is=302,co=303,lo=304,ca=306,rn=1e3,Wt=1001,Fs=1002,vt=1003,Dr=1004;var Is=1005;var Vt=1006,Xo=1007;var Mn=1008;var Jn=1009,ed=1010,td=1011,qo=1012,Dh=1013,$n=1014,Un=1015,Bs=1016,Uh=1017,Oh=1018,yi=1020,nd=1021,sn=1023,id=1024,sd=1025,vi=1026,ss=1027,rd=1028,Fh=1029,ad=1030,Bh=1031,zh=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,Kc=35840,Zc=35841,jc=35842,Jc=35843,kh=36196,Qc=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,cl=37815,ll=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,Pa=36492,ml=36494,gl=36495,od=36283,xl=36284,_l=36285,yl=36286;var rs=2300,bi=2301,La=2302,vl=2400,Ml=2401,bl=2402,cd=2500;var Hh=0,la=1,Ks=2,Gh=3e3,Mi=3001,ld=3200,hd=3201,Vh=0,ud=1,qt="",je="srgb",bt="srgb-linear",Yo="display-p3",ha="display-p3-linear",Ur="linear",lt="srgb",Or="rec709",Fr="p3";var Pi=7680;var Sl=519,dd=512,fd=513,pd=514,Wh=515,md=516,gd=517,xd=518,_d=519,ho=35044;var El="300 es",uo=1035,On=2e3,Br=2001,ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=1234567,Ns=Math.PI/180,as=180/Math.PI;function dn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[s&255]+Dt[s>>8&255]+Dt[s>>16&255]+Dt[s>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Ot(s,e,t){return Math.max(e,Math.min(t,s))}function $o(s,e){return(s%e+e)%e}function yd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function vd(s,e,t){return s!==e?(t-s)/(e-s):0}function Ds(s,e,t){return(1-t)*s+t*e}function Md(s,e,t,n){return Ds(s,e,1-Math.exp(-t*n))}function bd(s,e=1){return e-Math.abs($o(s,e*2)-e)}function Sd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ed(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Td(s,e){return s+Math.random()*(e-s)}function Ad(s){return s*(.5-Math.random())}function Rd(s){s!==void 0&&(wl=s);let e=wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cd(s){return s*Ns}function Pd(s){return s*as}function fo(s){return(s&s-1)===0&&s!==0}function Ld(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Id(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*u,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xh={DEG2RAD:Ns,RAD2DEG:as,generateUUID:dn,clamp:Ot,euclideanModulo:$o,mapLinear:yd,inverseLerp:vd,lerp:Ds,damp:Md,pingpong:bd,smoothstep:Sd,smootherstep:Ed,randInt:wd,randFloat:Td,randFloatSpread:Ad,seededRandom:Rd,degToRad:Cd,radToDeg:Pd,isPowerOfTwo:fo,ceilPowerOfTwo:Ld,floorPowerOfTwo:zr,setQuaternionFromProperEuler:Id,normalize:nt,denormalize:yn},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],y=i[1],_=i[4],b=i[7],R=i[2],A=i[5],M=i[8];return r[0]=a*x+o*y+c*R,r[3]=a*m+o*_+c*A,r[6]=a*f+o*b+c*M,r[1]=l*x+u*y+h*R,r[4]=l*m+u*_+h*A,r[7]=l*f+u*b+h*M,r[2]=d*x+p*y+g*R,r[5]=d*m+p*_+g*A,r[8]=d*f+p*b+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*l-u*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ia.makeScale(e,t)),this}rotate(e){return this.premultiply(Ia.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new We;function qh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){let s=zs("canvas");return s.style.display="block",s}var Tl={};function Us(s){s in Tl||(Tl[s]=!0,console.warn(s))}var Al=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rl=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),nr={[bt]:{transfer:Ur,primaries:Or,toReference:s=>s,fromReference:s=>s},[je]:{transfer:lt,primaries:Or,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ha]:{transfer:Ur,primaries:Fr,toReference:s=>s.applyMatrix3(Rl),fromReference:s=>s.applyMatrix3(Al)},[Yo]:{transfer:lt,primaries:Fr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Rl),fromReference:s=>s.applyMatrix3(Al).convertLinearToSRGB()}},Dd=new Set([bt,ha]),Ze={enabled:!0,_workingColorSpace:bt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Dd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=nr[e].toReference,i=nr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return nr[s].primaries},getTransfer:function(s){return s===qt?Ur:nr[s].transfer}};function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Na(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Li,kr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=zs("canvas")),Li.width=e.width,Li.height=e.height;let n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=dn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Da(i[a].image)):r.push(Da(i[a]))}else r=Da(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Od=0,Pt=class s extends ei{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Wt,i=Wt,r=Vt,a=Mn,o=sn,c=Jn,l=s.DEFAULT_ANISOTROPY,u=qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=dn(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Mi?je:qt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case Wt:e.x=e.x<0?0:1;break;case Fs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case Wt:e.y=e.y<0?0:1;break;case Fs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===je?Mi:Gh}set encoding(e){Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Mi?je:qt}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Nh;Pt.DEFAULT_ANISOTROPY=1;var it=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,b=(p+1)/2,R=(f+1)/2,A=(u+d)/4,M=(h+x)/4,C=(g+m)/4;return _>b&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=M/n):b>R?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=A/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=M/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Us("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Mi?je:qt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Hr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vt,this.minFilter=vt,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mo=class extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vt,this.minFilter=vt,this.wrapR=Wt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==p||u!==g){let m=1-o,f=c*d+l*p+u*g+h*x,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let R=Math.sqrt(_),A=Math.atan2(R,f*y);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let b=o*y;if(c=c*m+d*b,l=l*m+p*b,u=u*m+g*b,h=h*m+x*b,m===1-o){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new P,Cl=new Jt,Yt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),sr.subVectors(this.max,bs),Ii.subVectors(e.a,bs),Ni.subVectors(e.b,bs),Di.subVectors(e.c,bs),Vn.subVectors(Ni,Ii),Wn.subVectors(Di,Ni),ui.subVectors(Ii,Di);let t=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ui.z,ui.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ui.z,0,-ui.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ui.y,ui.x,0];return!Oa(t,Ii,Ni,Di,sr)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,Ii,Ni,Di,sr))?!1:(rr.crossVectors(Vn,Wn),t=[rr.x,rr.y,rr.z],Oa(t,Ii,Ni,Di,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},An=[new P,new P,new P,new P,new P,new P,new P,new P],ln=new P,ir=new Yt,Ii=new P,Ni=new P,Di=new P,Vn=new P,Wn=new P,ui=new P,bs=new P,sr=new P,rr=new P,di=new P;function Oa(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){di.fromArray(s,r);let o=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),c=e.dot(di),l=t.dot(di),u=n.dot(di);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Fd=new Yt,Ss=new P,Fa=new P,Qt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ss,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Fa)),this.expandByPoint(Ss.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new P,Ba=new P,ar=new P,Xn=new P,za=new P,or=new P,ka=new P,os=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ba.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Ba);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ar),o=Xn.dot(this.direction),c=-Xn.dot(ar),l=Xn.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ba).addScaledVector(ar,d),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,i,r){za.subVectors(t,e),or.subVectors(n,e),ka.crossVectors(za,or);let a=this.direction.dot(ka),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,e);let c=o*this.direction.dot(or.crossVectors(Xn,or));if(c<0)return null;let l=o*this.direction.dot(za.cross(Xn));if(l<0||c+l>a)return null;let u=-o*Xn.dot(ka);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,a,o,c,l,u,h,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,d,p,g,x,m)}set(e,t,n,i,r,a,o,c,l,u,h,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,x=l*h;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,x=l*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,zd)}lookAt(e,t,n){let i=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),qn.crossVectors(n,Zt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),qn.crossVectors(n,Zt)),qn.normalize(),cr.crossVectors(Zt,qn),i[0]=qn.x,i[4]=cr.x,i[8]=Zt.x,i[1]=qn.y,i[5]=cr.y,i[9]=Zt.y,i[2]=qn.z,i[6]=cr.z,i[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],_=n[7],b=n[11],R=n[15],A=i[0],M=i[4],C=i[8],v=i[12],E=i[1],L=i[5],U=i[9],ee=i[13],N=i[2],O=i[6],V=i[10],Y=i[14],q=i[3],X=i[7],j=i[11],te=i[15];return r[0]=a*A+o*E+c*N+l*q,r[4]=a*M+o*L+c*O+l*X,r[8]=a*C+o*U+c*V+l*j,r[12]=a*v+o*ee+c*Y+l*te,r[1]=u*A+h*E+d*N+p*q,r[5]=u*M+h*L+d*O+p*X,r[9]=u*C+h*U+d*V+p*j,r[13]=u*v+h*ee+d*Y+p*te,r[2]=g*A+x*E+m*N+f*q,r[6]=g*M+x*L+m*O+f*X,r[10]=g*C+x*U+m*V+f*j,r[14]=g*v+x*ee+m*Y+f*te,r[3]=y*A+_*E+b*N+R*q,r[7]=y*M+_*L+b*O+R*X,r[11]=y*C+_*U+b*V+R*j,r[15]=y*v+_*ee+b*Y+R*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*c*h-i*l*h-r*o*d+n*l*d+i*o*p-n*c*p)+x*(+t*c*p-t*l*d+r*a*d-i*a*p+i*l*u-r*c*u)+m*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*u-n*l*u)+f*(-i*o*u-t*c*h+t*o*d+i*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=h*m*l-x*d*l+x*c*p-o*m*p-h*c*f+o*d*f,_=g*d*l-u*m*l-g*c*p+a*m*p+u*c*f-a*d*f,b=u*x*l-g*h*l+g*o*p-a*x*p-u*o*f+a*h*f,R=g*h*c-u*x*c-g*o*d+a*x*d+u*o*m-a*h*m,A=t*y+n*_+i*b+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/A;return e[0]=y*M,e[1]=(x*d*r-h*m*r-x*i*p+n*m*p+h*i*f-n*d*f)*M,e[2]=(o*m*r-x*c*r+x*i*l-n*m*l-o*i*f+n*c*f)*M,e[3]=(h*c*r-o*d*r-h*i*l+n*d*l+o*i*p-n*c*p)*M,e[4]=_*M,e[5]=(u*m*r-g*d*r+g*i*p-t*m*p-u*i*f+t*d*f)*M,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*f-t*c*f)*M,e[7]=(a*d*r-u*c*r+u*i*l-t*d*l-a*i*p+t*c*p)*M,e[8]=b*M,e[9]=(g*h*r-u*x*r-g*n*p+t*x*p+u*n*f-t*h*f)*M,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*f+t*o*f)*M,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*p-t*o*p)*M,e[12]=R*M,e[13]=(u*x*i-g*h*i+g*n*d-t*x*d-u*n*m+t*h*m)*M,e[14]=(g*o*i-a*x*i-g*n*c+t*x*c+a*n*m-t*o*m)*M,e[15]=(a*h*i-u*o*i+u*n*c-t*h*c-a*n*d+t*o*d)*M,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,x=a*u,m=a*h,f=o*h,y=c*l,_=c*u,b=c*h,R=n.x,A=n.y,M=n.z;return i[0]=(1-(x+f))*R,i[1]=(p+b)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(p-b)*A,i[5]=(1-(d+f))*A,i[6]=(m+y)*A,i[7]=0,i[8]=(g+_)*M,i[9]=(m-y)*M,i[10]=(1-(d+x))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ui.set(i[0],i[1],i[2]).length(),a=Ui.set(i[4],i[5],i[6]).length(),o=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],hn.copy(this);let l=1/r,u=1/a,h=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=On){let c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(o===On)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Br)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=On){let c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(a-r),d=(t+e)*l,p=(n+i)*u,g,x;if(o===On)g=(a+r)*h,x=-2*h;else if(o===Br)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new P,hn=new Ue,Bd=new P(0,0,0),zd=new P(1,1,1),qn=new P,cr=new P,Zt=new P,Pl=new Ue,Ll=new Jt,cs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kd=0,Il=new P,Oi=new Jt,Cn=new Ue,lr=new P,Es=new P,Hd=new P,Gd=new Jt,Nl=new P(1,0,0),Dl=new P(0,1,0),Ul=new P(0,0,1),Vd={type:"added"},Wd={type:"removed"},dt=class s extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new cs,n=new Jt,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new We}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lr.copy(e):lr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Es,lr,this.up):Cn.lookAt(lr,Es,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Vd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new P(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new P,Pn=new P,Ha=new P,Ln=new P,Fi=new P,Bi=new P,Ol=new P,Ga=new P,Va=new P,Wa=new P,hr=!1,_i=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){un.subVectors(i,t),Pn.subVectors(n,t),Ha.subVectors(e,t);let a=un.dot(un),o=un.dot(Pn),c=un.dot(Ha),l=Pn.dot(Pn),u=Pn.dot(Ha),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getUV(e,t,n,i,r,a,o,c){return hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),hr=!0),this.getInterpolation(e,t,n,i,r,a,o,c)}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),Pn.subVectors(e,t),un.cross(Pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return hr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),hr=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Fi.subVectors(i,n),Bi.subVectors(r,n),Ga.subVectors(e,n);let c=Fi.dot(Ga),l=Bi.dot(Ga);if(c<=0&&l<=0)return t.copy(n);Va.subVectors(e,i);let u=Fi.dot(Va),h=Bi.dot(Va);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Fi,a);Wa.subVectors(e,r);let p=Fi.dot(Wa),g=Bi.dot(Wa);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Bi,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Ol.subVectors(r,i),o=(h-u)/(h-u+(p-g)),t.copy(i).addScaledVector(Ol,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(n).addScaledVector(Fi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Xa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=$o(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xa(a,r,e+1/3),this.g=Xa(a,r,e),this.b=Xa(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){let n=Yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return Ze.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Ot(Ut.r*255,0,255))*65536+Math.round(Ot(Ut.g*255,0,255))*256+Math.round(Ot(Ut.b*255,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Ut.copy(this),t);let n=Ut.r,i=Ut.g,r=Ut.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=je){Ze.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,i=Ut.b;return e!==je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ur);let n=Ds(Yn.h,ur.h,t),i=Ds(Yn.s,ur.s,t),r=Ds(Yn.l,ur.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new we;we.NAMES=Yh;var Xd=0,$t=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=Qi,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ft=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new P,dr=new Me,ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ho,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ho&&(e.usage=this.usage),e}};var Wr=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}};var qd=0,nn=new Ue,qa=new dt,zi=new P,jt=new Yt,ws=new Yt,Rt=new P,gt=class s extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qh(e)?Xr:Wr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return qa.lookAt(e),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(jt.min,ws.min),jt.expandByPoint(Rt),Rt.addVectors(jt.max,ws.max),jt.expandByPoint(Rt)):(jt.expandByPoint(ws.min),jt.expandByPoint(ws.max))}jt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Rt.fromBufferAttribute(o,l),c&&(zi.fromBufferAttribute(e,l),Rt.add(zi)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ct(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],u=[];for(let E=0;E<o;E++)l[E]=new P,u[E]=new P;let h=new P,d=new P,p=new P,g=new Me,x=new Me,m=new Me,f=new P,y=new P;function _(E,L,U){h.fromArray(i,E*3),d.fromArray(i,L*3),p.fromArray(i,U*3),g.fromArray(a,E*2),x.fromArray(a,L*2),m.fromArray(a,U*2),d.sub(h),p.sub(h),x.sub(g),m.sub(g);let ee=1/(x.x*m.y-m.x*x.y);isFinite(ee)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(ee),y.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(ee),l[E].add(f),l[L].add(f),l[U].add(f),u[E].add(y),u[L].add(y),u[U].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,L=b.length;E<L;++E){let U=b[E],ee=U.start,N=U.count;for(let O=ee,V=ee+N;O<V;O+=3)_(n[O+0],n[O+1],n[O+2])}let R=new P,A=new P,M=new P,C=new P;function v(E){M.fromArray(r,E*3),C.copy(M);let L=l[E];R.copy(L),R.sub(M.multiplyScalar(M.dot(L))).normalize(),A.crossVectors(C,L);let ee=A.dot(u[E])<0?-1:1;c[E*4]=R.x,c[E*4+1]=R.y,c[E*4+2]=R.z,c[E*4+3]=ee}for(let E=0,L=b.length;E<L;++E){let U=b[E],ee=U.start,N=U.count;for(let O=ee,V=ee+N;O<V;O+=3)v(n[O+0]),v(n[O+1]),v(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new ct(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fl=new Ue,fi=new os,fr=new Qt,Bl=new P,ki=new P,Hi=new P,Gi=new P,Ya=new P,pr=new P,mr=new Me,gr=new Me,xr=new Me,zl=new P,kl=new P,Hl=new P,_r=new P,yr=new P,me=class extends dt{constructor(e=new gt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Ya.fromBufferAttribute(h,e),a?pr.addScaledVector(Ya,u):pr.addScaledVector(Ya.sub(t),u))}t.add(pr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(fr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(fr,Bl)===null||fi.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Fl.copy(r).invert(),fi.copy(e.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,R=_;b<R;b+=3){let A=o.getX(b),M=o.getX(b+1),C=o.getX(b+2);i=vr(this,f,e,n,l,u,h,A,M,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);i=vr(this,a,e,n,l,u,h,y,_,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,R=_;b<R;b+=3){let A=b,M=b+1,C=b+2;i=vr(this,f,e,n,l,u,h,A,M,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,_=m+1,b=m+2;i=vr(this,a,e,n,l,u,h,y,_,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Yd(s,e,t,n,i,r,a,o){let c;if(e.side===Ct?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===vn,o),c===null)return null;yr.copy(o),yr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:s}}function vr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,ki),s.getVertexPosition(c,Hi),s.getVertexPosition(l,Gi);let u=Yd(s,e,t,n,ki,Hi,Gi,_r);if(u){i&&(mr.fromBufferAttribute(i,o),gr.fromBufferAttribute(i,c),xr.fromBufferAttribute(i,l),u.uv=_i.getInterpolation(_r,ki,Hi,Gi,mr,gr,xr,new Me)),r&&(mr.fromBufferAttribute(r,o),gr.fromBufferAttribute(r,c),xr.fromBufferAttribute(r,l),u.uv1=_i.getInterpolation(_r,ki,Hi,Gi,mr,gr,xr,new Me),u.uv2=u.uv1),a&&(zl.fromBufferAttribute(a,o),kl.fromBufferAttribute(a,c),Hl.fromBufferAttribute(a,l),u.normal=_i.getInterpolation(_r,ki,Hi,Gi,zl,kl,Hl,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};_i.getNormal(ki,Hi,Gi,h.normal),u.face=h}return u}var Si=class s extends gt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function g(x,m,f,y,_,b,R,A,M,C,v){let E=b/M,L=R/C,U=b/2,ee=R/2,N=A/2,O=M+1,V=C+1,Y=0,q=0,X=new P;for(let j=0;j<V;j++){let te=j*L-ee;for(let le=0;le<O;le++){let G=le*E-U;X[x]=G*y,X[m]=te*_,X[f]=N,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[f]=A>0?1:-1,u.push(X.x,X.y,X.z),h.push(le/M),h.push(1-j/C),Y+=1}}for(let j=0;j<C;j++)for(let te=0;te<M;te++){let le=d+te+O*j,G=d+te+O*(j+1),$=d+(te+1)+O*(j+1),oe=d+(te+1)+O*j;c.push(le,G,oe),c.push(G,$,oe),q+=6}o.addGroup(p,q,v),p+=q,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ls(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){let e={};for(let t=0;t<s.length;t++){let n=ls(s[t]);for(let i in n)e[i]=n[i]}return e}function $d(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function $h(s){return s.getRenderTarget()===null?s.outputColorSpace:Ze.workingColorSpace}var Kd={clone:ls,merge:Gt},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yt=class extends qr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vi=-90,Wi=1,go=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Vi,Wi,e,t);i.layers=this.layers,this.add(i);let r=new yt(Vi,Wi,e,t);r.layers=this.layers,this.add(r);let a=new yt(Vi,Wi,e,t);a.layers=this.layers,this.add(a);let o=new yt(Vi,Wi,e,t);o.layers=this.layers,this.add(o);let c=new yt(Vi,Wi,e,t);c.layers=this.layers,this.add(c);let l=new yt(Vi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends Pt{constructor(e,t,n,i,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ns,super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xo=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Us("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Mi?je:qt),this.texture=new Yr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Si(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:Zn});r.uniforms.tEquirect.value=t;let a=new me(i,r),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=Vt),new go(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},$a=new P,Jd=new P,Qd=new We,Dn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$a.subVectors(n,t).cross(Jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($a),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qd.getNormalMatrix(e),i=this.coplanarPoint($a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new Qt,Mr=new P,ks=class{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],p=i[8],g=i[9],x=i[10],m=i[11],f=i[12],y=i[13],_=i[14],b=i[15];if(n[0].setComponents(c-r,d-l,m-p,b-f).normalize(),n[1].setComponents(c+r,d+l,m+p,b+f).normalize(),n[2].setComponents(c+a,d+u,m+g,b+y).normalize(),n[3].setComponents(c-a,d-u,m-g,b-y).normalize(),n[4].setComponents(c-o,d-h,m-x,b-_).normalize(),t===On)n[5].setComponents(c+o,d+h,m+x,b+_).normalize();else if(t===Br)n[5].setComponents(o,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mr.x=i.normal.x>0?e.max.x:e.min.x,Mr.y=i.normal.y>0?e.max.y:e.min.y,Mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ef(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,u){let h=l.array,d=l.usage,p=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,u,h){let d=u.array,p=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,l),p.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let f=g[x];t?s.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):s.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):s.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);u&&(s.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);if(h===void 0)n.set(l,i(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,u),h.version=l.version}}return{get:a,remove:o,update:c}}var Ei=class s extends gt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let y=f*d-a;for(let _=0;_<l;_++){let b=_*h-r;g.push(b,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let _=y+l*f,b=y+l*(f+1),R=y+1+l*(f+1),A=y+1+l*f;p.push(_,b,A),p.push(b,R,A)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mf=`#ifdef USE_IRIDESCENCE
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
#endif`,gf=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Tf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Af=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`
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
}`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gp=`#ifdef USE_MORPHNORMALS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,Hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,_m=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,Mm=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Rm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:tf,alphahash_pars_fragment:nf,alphamap_fragment:sf,alphamap_pars_fragment:rf,alphatest_fragment:af,alphatest_pars_fragment:of,aomap_fragment:cf,aomap_pars_fragment:lf,batching_pars_vertex:hf,batching_vertex:uf,begin_vertex:df,beginnormal_vertex:ff,bsdfs:pf,iridescence_fragment:mf,bumpmap_pars_fragment:gf,clipping_planes_fragment:xf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:yf,clipping_planes_vertex:vf,color_fragment:Mf,color_pars_fragment:bf,color_pars_vertex:Sf,color_vertex:Ef,common:wf,cube_uv_reflection_fragment:Tf,defaultnormal_vertex:Af,displacementmap_pars_vertex:Rf,displacementmap_vertex:Cf,emissivemap_fragment:Pf,emissivemap_pars_fragment:Lf,colorspace_fragment:If,colorspace_pars_fragment:Nf,envmap_fragment:Df,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Of,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Kf,envmap_vertex:Bf,fog_vertex:zf,fog_pars_vertex:kf,fog_fragment:Hf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Vf,lightmap_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:qf,lights_lambert_pars_fragment:Yf,lights_pars_begin:$f,lights_toon_fragment:Zf,lights_toon_pars_fragment:jf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:ep,lights_physical_pars_fragment:tp,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:cp,map_fragment:lp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphcolor_vertex:mp,morphnormal_vertex:gp,morphtarget_pars_vertex:xp,morphtarget_vertex:_p,normal_fragment_begin:yp,normal_fragment_maps:vp,normal_pars_fragment:Mp,normal_pars_vertex:bp,normal_vertex:Sp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ap,iridescence_pars_fragment:Rp,opaque_fragment:Cp,packing:Pp,premultiplied_alpha_fragment:Lp,project_vertex:Ip,dithering_fragment:Np,dithering_pars_fragment:Dp,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Bp,shadowmap_vertex:zp,shadowmask_pars_fragment:kp,skinbase_vertex:Hp,skinning_pars_vertex:Gp,skinning_vertex:Vp,skinnormal_vertex:Wp,specularmap_fragment:Xp,specularmap_pars_fragment:qp,tonemapping_fragment:Yp,tonemapping_pars_fragment:$p,transmission_fragment:Kp,transmission_pars_fragment:Zp,uv_pars_fragment:jp,uv_pars_vertex:Jp,uv_vertex:Qp,worldpos_vertex:em,background_vert:tm,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:am,depth_vert:om,depth_frag:cm,distanceRGBA_vert:lm,distanceRGBA_frag:hm,equirect_vert:um,equirect_frag:dm,linedashed_vert:fm,linedashed_frag:pm,meshbasic_vert:mm,meshbasic_frag:gm,meshlambert_vert:xm,meshlambert_frag:_m,meshmatcap_vert:ym,meshmatcap_frag:vm,meshnormal_vert:Mm,meshnormal_frag:bm,meshphong_vert:Sm,meshphong_frag:Em,meshphysical_vert:wm,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:Rm,points_vert:Cm,points_frag:Pm,shadow_vert:Lm,shadow_frag:Im,sprite_vert:Nm,sprite_frag:Dm},ie={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},_n={basic:{uniforms:Gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new we(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Gt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Gt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new we(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Gt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Gt([ie.points,ie.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Gt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Gt([ie.common,ie.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Gt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Gt([ie.sprite,ie.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Gt([ie.common,ie.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Gt([ie.lights,ie.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};_n.physical={uniforms:Gt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var br={r:0,b:0,g:0};function Um(s,e,t,n,i,r,a){let o=new we(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(m,f){let y=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?t:e).get(_)),_===null?x(o,c):_&&_.isColor&&(x(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ca)?(u===void 0&&(u=new me(new Si(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:ls(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=Ze.getTransfer(_.colorSpace)!==lt,(h!==_||d!==_.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,p=s.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new me(new Ei(2,2),new Bn({name:"BackgroundMaterial",uniforms:ls(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(_.colorSpace)!==lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,p=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,f){m.getRGB(br,$h(s)),n.buffers.color.setClear(br.r,br.g,br.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),c=f,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(o,c)},render:g}}function Om(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,u=!1;function h(N,O,V,Y,q){let X=!1;if(a){let j=x(Y,V,O);l!==j&&(l=j,p(l.object)),X=f(N,Y,V,q),X&&y(N,Y,V,q)}else{let j=O.wireframe===!0;(l.geometry!==Y.id||l.program!==V.id||l.wireframe!==j)&&(l.geometry=Y.id,l.program=V.id,l.wireframe=j,X=!0)}q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(X||u)&&(u=!1,C(N,O,V,Y),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(N){return n.isWebGL2?s.bindVertexArray(N):r.bindVertexArrayOES(N)}function g(N){return n.isWebGL2?s.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function x(N,O,V){let Y=V.wireframe===!0,q=o[N.id];q===void 0&&(q={},o[N.id]=q);let X=q[O.id];X===void 0&&(X={},q[O.id]=X);let j=X[Y];return j===void 0&&(j=m(d()),X[Y]=j),j}function m(N){let O=[],V=[],Y=[];for(let q=0;q<i;q++)O[q]=0,V[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:Y,object:N,attributes:{},index:null}}function f(N,O,V,Y){let q=l.attributes,X=O.attributes,j=0,te=V.getAttributes();for(let le in te)if(te[le].location>=0){let $=q[le],oe=X[le];if(oe===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;j++}return l.attributesNum!==j||l.index!==Y}function y(N,O,V,Y){let q={},X=O.attributes,j=0,te=V.getAttributes();for(let le in te)if(te[le].location>=0){let $=X[le];$===void 0&&(le==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),le==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),q[le]=oe,j++}l.attributes=q,l.attributesNum=j,l.index=Y}function _(){let N=l.newAttributes;for(let O=0,V=N.length;O<V;O++)N[O]=0}function b(N){R(N,0)}function R(N,O){let V=l.newAttributes,Y=l.enabledAttributes,q=l.attributeDivisors;V[N]=1,Y[N]===0&&(s.enableVertexAttribArray(N),Y[N]=1),q[N]!==O&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,O),q[N]=O)}function A(){let N=l.newAttributes,O=l.enabledAttributes;for(let V=0,Y=O.length;V<Y;V++)O[V]!==N[V]&&(s.disableVertexAttribArray(V),O[V]=0)}function M(N,O,V,Y,q,X,j){j===!0?s.vertexAttribIPointer(N,O,V,q,X):s.vertexAttribPointer(N,O,V,Y,q,X)}function C(N,O,V,Y){if(n.isWebGL2===!1&&(N.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let q=Y.attributes,X=V.getAttributes(),j=O.defaultAttributeValues;for(let te in X){let le=X[te];if(le.location>=0){let G=q[te];if(G===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let $=G.normalized,oe=G.itemSize,ye=t.get(G);if(ye===void 0)continue;let _e=ye.buffer,Ne=ye.type,Oe=ye.bytesPerElement,Ae=n.isWebGL2===!0&&(Ne===s.INT||Ne===s.UNSIGNED_INT||G.gpuType===Dh);if(G.isInterleavedBufferAttribute){let Ke=G.data,F=Ke.stride,Bt=G.offset;if(Ke.isInstancedInterleavedBuffer){for(let be=0;be<le.locationSize;be++)R(le.location+be,Ke.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let be=0;be<le.locationSize;be++)b(le.location+be);s.bindBuffer(s.ARRAY_BUFFER,_e);for(let be=0;be<le.locationSize;be++)M(le.location+be,oe/le.locationSize,Ne,$,F*Oe,(Bt+oe/le.locationSize*be)*Oe,Ae)}else{if(G.isInstancedBufferAttribute){for(let Ke=0;Ke<le.locationSize;Ke++)R(le.location+Ke,G.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Ke=0;Ke<le.locationSize;Ke++)b(le.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,_e);for(let Ke=0;Ke<le.locationSize;Ke++)M(le.location+Ke,oe/le.locationSize,Ne,$,oe*Oe,oe/le.locationSize*Ke*Oe,Ae)}}else if(j!==void 0){let $=j[te];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(le.location,$);break;case 3:s.vertexAttrib3fv(le.location,$);break;case 4:s.vertexAttrib4fv(le.location,$);break;default:s.vertexAttrib1fv(le.location,$)}}}}A()}function v(){U();for(let N in o){let O=o[N];for(let V in O){let Y=O[V];for(let q in Y)g(Y[q].object),delete Y[q];delete O[V]}delete o[N]}}function E(N){if(o[N.id]===void 0)return;let O=o[N.id];for(let V in O){let Y=O[V];for(let q in Y)g(Y[q].object),delete Y[q];delete O[V]}delete o[N.id]}function L(N){for(let O in o){let V=o[O];if(V[N.id]===void 0)continue;let Y=V[N.id];for(let q in Y)g(Y[q].object),delete Y[q];delete V[N.id]}}function U(){ee(),u=!0,l!==c&&(l=c,p(l.object))}function ee(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:U,resetDefaultState:ee,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:b,disableUnusedAttributes:A}}function Fm(s,e,t,n){let i=n.isWebGL2,r;function a(u){r=u}function o(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function c(u,h,d){if(d===0)return;let p,g;if(i)p=s,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,u,h,d),t.update(h,r,d)}function l(u,h,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Bm(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,b=a||e.has("OES_texture_float"),R=_&&b,A=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:A}}function zm(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Dn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,_=y*4,b=f.clippingState||null;c.value=b,b=u(g,d,_,p);for(let R=0;R!==_;++R)b[R]=t[R];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,b=p;_!==x;++_,b+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function km(s){let e=new WeakMap;function t(a,o){return o===co?a.mapping=ns:o===lo&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===co||o===lo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new xo(c.height/2);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hs=class extends qr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ji=4,Gl=[.125,.215,.35,.446,.526,.582],xi=20,Ka=new hs,Vl=new we,Za=null,ja=0,Ja=0,mi=(1+Math.sqrt(5))/2,Xi=1/mi,Wl=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,mi,Xi),new P(0,mi,-Xi),new P(Xi,0,mi),new P(-Xi,0,mi),new P(mi,Xi,0),new P(-mi,Xi,0)],$r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Za=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,ja,Ja),e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Bs,format:sn,colorSpace:bt,depthBuffer:!1},i=Xl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Gm(r,e,t)}return i}_compileMaterial(e){let t=new me(this._lodPlanes[0],e);this._renderer.compile(t,Ka)}_sceneToCubeUV(e,t,n,i){let o=new yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Vl),u.toneMapping=jn,u.autoClear=!1;let p=new ft({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),g=new me(new Si,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Vl),x=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):y===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let _=this._cubeSize;Sr(i,y*_,f>2?_:0,_,_),u.setRenderTarget(i),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ns||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Sr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ka)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Wl[(i-1)%Wl.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new me(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let f=[],y=0;for(let M=0;M<xi;++M){let C=M/x,v=Math.exp(-C*C/2);f.push(v),M===0?y+=v:M<m&&(y+=2*v)}for(let M=0;M<f.length;M++)f[M]=f[M]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let b=this._sizeLods[i],R=3*b*(i>_-ji?i-_+ji:0),A=4*(this._cubeSize-b);Sr(t,R,A,3*b,2*b),c.setRenderTarget(t),c.render(h,Ka)}};function Hm(s){let e=[],t=[],n=[],i=s,r=s-ji+1+Gl.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-ji?c=Gl[a-s+ji-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let A=0;A<p;A++){let M=A%3*2/3-1,C=A>2?0:-1,v=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];y.set(v,x*g*A),_.set(d,m*g*A);let E=[A,A,A,A,A,A];b.set(E,f*g*A)}let R=new gt;R.setAttribute("position",new ct(y,x)),R.setAttribute("uv",new ct(_,m)),R.setAttribute("faceIndex",new ct(b,f)),e.push(R),i>ji&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xl(s,e,t){let n=new Fn(s,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Gm(s,e,t){let n=new Float32Array(xi),i=new P(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ql(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Yl(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ko(){return`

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
	`}function Vm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===co||c===lo,u=c===ns||c===is;if(l||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new $r(s)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(l&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new $r(s));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Wm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xm(s,e,t,n){let i={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],s.ARRAY_BUFFER)}}function l(h){let d=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,b=y.length;_<b;_+=3){let R=y[_+0],A=y[_+1],M=y[_+2];d.push(R,A,A,M,M,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let R=_+0,A=_+1,M=_+2;d.push(R,A,A,M,M,R)}}else return;let m=new(qh(d)?Xr:Wr)(d,1);m.version=x;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function qm(s,e,t,n){let i=n.isWebGL2,r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function u(p,g){s.drawElements(r,g,o,p*c),t.update(g,r,1)}function h(p,g,x){if(x===0)return;let m,f;if(i)m=s,f="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,o,p*c,x),t.update(g,r,x)}function d(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<x;f++)this.render(p[f]/c,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let f=0;for(let y=0;y<x;y++)f+=g[y];t.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Ym(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function $m(s,e){return s[0]-e[0]}function Km(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Zm(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new it,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,u,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(u);if(x===void 0||x.count!==g){let N=function(){U.dispose(),r.delete(u),u.removeEventListener("dispose",N)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,R=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],M=u.morphAttributes.color||[],C=0;y===!0&&(C=1),_===!0&&(C=2),b===!0&&(C=3);let v=u.attributes.position.count*C,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let L=new Float32Array(v*E*4*g),U=new Gr(L,v,E,g);U.type=Un,U.needsUpdate=!0;let ee=C*4;for(let O=0;O<g;O++){let V=R[O],Y=A[O],q=M[O],X=v*E*4*O;for(let j=0;j<V.count;j++){let te=j*ee;y===!0&&(a.fromBufferAttribute(V,j),L[X+te+0]=a.x,L[X+te+1]=a.y,L[X+te+2]=a.z,L[X+te+3]=0),_===!0&&(a.fromBufferAttribute(Y,j),L[X+te+4]=a.x,L[X+te+5]=a.y,L[X+te+6]=a.z,L[X+te+7]=0),b===!0&&(a.fromBufferAttribute(q,j),L[X+te+8]=a.x,L[X+te+9]=a.y,L[X+te+10]=a.z,L[X+te+11]=q.itemSize===4?a.w:1)}}x={count:g,texture:U,size:new Me(v,E)},r.set(u,x),u.addEventListener("dispose",N)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let f=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",f),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==p){g=[];for(let _=0;_<p;_++)g[_]=[_,0];n[u.id]=g}for(let _=0;_<p;_++){let b=g[_];b[0]=_,b[1]=d[_]}g.sort(Km);for(let _=0;_<8;_++)_<p&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort($m);let x=u.morphAttributes.position,m=u.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let b=o[_],R=b[0],A=b[1];R!==Number.MAX_SAFE_INTEGER&&A?(x&&u.getAttribute("morphTarget"+_)!==x[R]&&u.setAttribute("morphTarget"+_,x[R]),m&&u.getAttribute("morphNormal"+_)!==m[R]&&u.setAttribute("morphNormal"+_,m[R]),i[_]=A,f+=A):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),m&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),i[_]=0)}let y=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(s,"morphTargetBaseInfluence",y),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function jm(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Kr=class extends Pt{constructor(e,t,n,i,r,a,o,c,l,u){if(u=u!==void 0?u:vi,u!==vi&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===vi&&(n=$n),n===void 0&&u===ss&&(n=yi),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vt,this.minFilter=c!==void 0?c:vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zh=new Pt,jh=new Kr(1,1);jh.compareFunction=Wh;var Jh=new Gr,Qh=new mo,eu=new Yr,$l=[],Kl=[],Zl=new Float32Array(16),jl=new Float32Array(9),Jl=new Float32Array(4);function ys(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=$l[i];if(r===void 0&&(r=new Float32Array(i),$l[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ua(s,e){let t=Kl[e];t===void 0&&(t=new Int32Array(e),Kl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Jm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Qm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function ng(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Jl.set(n),s.uniformMatrix2fv(this.addr,!1,Jl),Et(t,n)}}function ig(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;jl.set(n),s.uniformMatrix3fv(this.addr,!1,jl),Et(t,n)}}function sg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Zl.set(n),s.uniformMatrix4fv(this.addr,!1,Zl),Et(t,n)}}function rg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function og(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function lg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function dg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function fg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?jh:Zh;t.setTexture2D(e||r,i)}function pg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qh,i)}function mg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||eu,i)}function gg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Jh,i)}function xg(s){switch(s){case 5126:return Jm;case 35664:return Qm;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return cg;case 5125:return lg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function _g(s,e){s.uniform1fv(this.addr,e)}function yg(s,e){let t=ys(e,this.size,2);s.uniform2fv(this.addr,t)}function vg(s,e){let t=ys(e,this.size,3);s.uniform3fv(this.addr,t)}function Mg(s,e){let t=ys(e,this.size,4);s.uniform4fv(this.addr,t)}function bg(s,e){let t=ys(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Sg(s,e){let t=ys(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Eg(s,e){let t=ys(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function wg(s,e){s.uniform1iv(this.addr,e)}function Tg(s,e){s.uniform2iv(this.addr,e)}function Ag(s,e){s.uniform3iv(this.addr,e)}function Rg(s,e){s.uniform4iv(this.addr,e)}function Cg(s,e){s.uniform1uiv(this.addr,e)}function Pg(s,e){s.uniform2uiv(this.addr,e)}function Lg(s,e){s.uniform3uiv(this.addr,e)}function Ig(s,e){s.uniform4uiv(this.addr,e)}function Ng(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Zh,r[a])}function Dg(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Qh,r[a])}function Ug(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||eu,r[a])}function Og(s,e,t){let n=this.cache,i=e.length,r=ua(t,i);St(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Jh,r[a])}function Fg(s){switch(s){case 5126:return _g;case 35664:return yg;case 35665:return vg;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return Eg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Lg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Og}}var _o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},yo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fg(t.type)}},vo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function Ql(s,e){s.seq.push(e),s.map[e.id]=e}function Bg(s,e,t){let n=s.name,i=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),a=Qa.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Ql(t,l===void 0?new _o(o,s,e):new yo(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new vo(o),Ql(t,h)),t=h}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Bg(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function eh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var zg=37297,kg=0;function Hg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Gg(s){let e=Ze.getPrimaries(Ze.workingColorSpace),t=Ze.getPrimaries(s),n;switch(e===t?n="":e===Fr&&t===Or?n="LinearDisplayP3ToLinearSRGB":e===Or&&t===Fr&&(n="LinearSRGBToLinearDisplayP3"),s){case bt:case ha:return[n,"LinearTransferOETF"];case je:case Yo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function th(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Hg(s.getShaderSource(e),a)}else return i}function Vg(s,e){let t=Gg(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Wg(s,e){let t;switch(e){case $u:t="Linear";break;case Ku:t="Reinhard";break;case Zu:t="OptimizedCineon";break;case Wo:t="ACESFilmic";break;case Ju:t="AgX";break;case ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Xg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ji).join(`
`)}function qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ji).join(`
`)}function Yg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $g(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ji(s){return s!==""}function nh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ih(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mo(s){return s.replace(Kg,jg)}var Zg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function jg(s,e){let t=Be[e];if(t===void 0){let n=Zg.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mo(t)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(s){return s.replace(Jg,Qg)}function Qg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function e0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vo?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function t0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function i0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case qu:e="ENVMAP_BLENDING_MIX";break;case Yu:e="ENVMAP_BLENDING_ADD";break}return e}function s0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function r0(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=e0(t),l=t0(t),u=n0(t),h=i0(t),d=s0(t),p=t.isWebGL2?"":Xg(t),g=qg(t),x=Yg(r),m=i.createProgram(),f,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ji).join(`
`),f.length>0&&(f+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ji).join(`
`),y.length>0&&(y+=`
`)):(f=[rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),y=[p,rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Be.tonemapping_pars_fragment:"",t.toneMapping!==jn?Wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Vg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),a=Mo(a),a=nh(a,t),a=ih(a,t),o=Mo(o),o=nh(o,t),o=ih(o,t),a=sh(a),o=sh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=_+f+a,R=_+y+o,A=eh(i,i.VERTEX_SHADER,b),M=eh(i,i.FRAGMENT_SHADER,R);i.attachShader(m,A),i.attachShader(m,M),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(U){if(s.debug.checkShaderErrors){let ee=i.getProgramInfoLog(m).trim(),N=i.getShaderInfoLog(A).trim(),O=i.getShaderInfoLog(M).trim(),V=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,A,M);else{let q=th(i,A,"vertex"),X=th(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+q+`
`+X)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(N===""||O==="")&&(Y=!1);Y&&(U.diagnostics={runnable:V,programLog:ee,vertexShader:{log:N,prefix:f},fragmentShader:{log:O,prefix:y}})}i.deleteShader(A),i.deleteShader(M),v=new ts(i,m),E=$g(i,m)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(m,zg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=M,this}var a0=0,bo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new So(e),t.set(e,n)),n}},So=class{constructor(e){this.id=a0++,this.code=e,this.usedTimes=0}};function o0(s,e,t,n,i,r,a){let o=new Vr,c=new bo,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function m(v,E,L,U,ee){let N=U.fog,O=ee.geometry,V=v.isMeshStandardMaterial?U.environment:null,Y=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),q=Y&&Y.mapping===ca?Y.image.height:null,X=g[v.type];v.precision!==null&&(p=i.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=j!==void 0?j.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let G,$,oe,ye;if(X){let zt=_n[X];G=zt.vertexShader,$=zt.fragmentShader}else G=v.vertexShader,$=v.fragmentShader,c.update(v),oe=c.getVertexShaderID(v),ye=c.getFragmentShaderID(v);let _e=s.getRenderTarget(),Ne=ee.isInstancedMesh===!0,Oe=ee.isBatchedMesh===!0,Ae=!!v.map,Ke=!!v.matcap,F=!!Y,Bt=!!v.aoMap,be=!!v.lightMap,Le=!!v.bumpMap,pe=!!v.normalMap,ht=!!v.displacementMap,ze=!!v.emissiveMap,T=!!v.metalnessMap,S=!!v.roughnessMap,z=v.anisotropy>0,J=v.clearcoat>0,Z=v.iridescence>0,Q=v.sheen>0,ge=v.transmission>0,ae=z&&!!v.anisotropyMap,he=J&&!!v.clearcoatMap,Te=J&&!!v.clearcoatNormalMap,ke=J&&!!v.clearcoatRoughnessMap,K=Z&&!!v.iridescenceMap,tt=Z&&!!v.iridescenceThicknessMap,Xe=Q&&!!v.sheenColorMap,Pe=Q&&!!v.sheenRoughnessMap,ve=!!v.specularMap,ue=!!v.specularColorMap,Fe=!!v.specularIntensityMap,et=ge&&!!v.transmissionMap,pt=ge&&!!v.thicknessMap,Ge=!!v.gradientMap,ne=!!v.alphaMap,I=v.alphaTest>0,se=!!v.alphaHash,re=!!v.extensions,Re=!!O.attributes.uv1,Se=!!O.attributes.uv2,st=!!O.attributes.uv3,rt=jn;return v.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(rt=s.toneMapping),{isWebGL2:u,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:$,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Oe,instancing:Ne,instancingColor:Ne&&ee.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:bt,map:Ae,matcap:Ke,envMap:F,envMapMode:F&&Y.mapping,envMapCubeUVHeight:q,aoMap:Bt,lightMap:be,bumpMap:Le,normalMap:pe,displacementMap:d&&ht,emissiveMap:ze,normalMapObjectSpace:pe&&v.normalMapType===ud,normalMapTangentSpace:pe&&v.normalMapType===Vh,metalnessMap:T,roughnessMap:S,anisotropy:z,anisotropyMap:ae,clearcoat:J,clearcoatMap:he,clearcoatNormalMap:Te,clearcoatRoughnessMap:ke,iridescence:Z,iridescenceMap:K,iridescenceThicknessMap:tt,sheen:Q,sheenColorMap:Xe,sheenRoughnessMap:Pe,specularMap:ve,specularColorMap:ue,specularIntensityMap:Fe,transmission:ge,transmissionMap:et,thicknessMap:pt,gradientMap:Ge,opaque:v.transparent===!1&&v.blending===Qi,alphaMap:ne,alphaTest:I,alphaHash:se,combine:v.combine,mapUv:Ae&&x(v.map.channel),aoMapUv:Bt&&x(v.aoMap.channel),lightMapUv:be&&x(v.lightMap.channel),bumpMapUv:Le&&x(v.bumpMap.channel),normalMapUv:pe&&x(v.normalMap.channel),displacementMapUv:ht&&x(v.displacementMap.channel),emissiveMapUv:ze&&x(v.emissiveMap.channel),metalnessMapUv:T&&x(v.metalnessMap.channel),roughnessMapUv:S&&x(v.roughnessMap.channel),anisotropyMapUv:ae&&x(v.anisotropyMap.channel),clearcoatMapUv:he&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Te&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(v.sheenRoughnessMap.channel),specularMapUv:ve&&x(v.specularMap.channel),specularColorMapUv:ue&&x(v.specularColorMap.channel),specularIntensityMapUv:Fe&&x(v.specularIntensityMap.channel),transmissionMapUv:et&&x(v.transmissionMap.channel),thicknessMapUv:pt&&x(v.thicknessMap.channel),alphaMapUv:ne&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pe||z),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Re,vertexUv2s:Se,vertexUv3s:st,pointsUvs:ee.isPoints===!0&&!!O.attributes.uv&&(Ae||ne),fog:!!N,useFog:v.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:ee.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mt,flipSided:v.side===Ct,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:re&&v.extensions.derivatives===!0,extensionFragDepth:re&&v.extensions.fragDepth===!0,extensionDrawBuffers:re&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:re&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:re&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function f(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)E.push(L),E.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(y(E,v),_(E,v),E.push(s.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function y(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function _(v,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),v.push(o.mask)}function b(v){let E=g[v.type],L;if(E){let U=_n[E];L=Kd.clone(U.uniforms)}else L=v.uniforms;return L}function R(v,E){let L;for(let U=0,ee=l.length;U<ee;U++){let N=l[U];if(N.cacheKey===E){L=N,++L.usedTimes;break}}return L===void 0&&(L=new r0(s,E,v,r),l.push(L)),L}function A(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),v.destroy()}}function M(v){c.remove(v)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:R,releaseProgram:A,releaseShaderCache:M,programs:l,dispose:C}}function c0(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function l0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ah(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function oh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,d,p,g,x,m){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),e++,f}function o(h,d,p,g,x,m){let f=a(h,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(h,d,p,g,x,m){let f=a(h,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||l0),n.length>1&&n.sort(d||ah),i.length>1&&i.sort(d||ah)}function u(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function h0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new oh,s.set(n,[a])):i>=r.length?(a=new oh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function u0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new we};break;case"SpotLight":t={position:new P,direction:new P,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function d0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var f0=0;function p0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function m0(s,e){let t=new u0,n=d0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new P);let r=new P,a=new Ue,o=new Ue;function c(u,h){let d=0,p=0,g=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let x=0,m=0,f=0,y=0,_=0,b=0,R=0,A=0,M=0,C=0,v=0;u.sort(p0);let E=h===!0?Math.PI:1;for(let U=0,ee=u.length;U<ee;U++){let N=u[U],O=N.color,V=N.intensity,Y=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=O.r*V*E,p+=O.g*V*E,g+=O.b*V*E;else if(N.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(N.sh.coefficients[X],V);v++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity*E),N.castShadow){let j=N.shadow,te=n.get(N);te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,i.directionalShadow[x]=te,i.directionalShadowMap[x]=q,i.directionalShadowMatrix[x]=N.shadow.matrix,b++}i.directional[x]=X,x++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(O).multiplyScalar(V*E),X.distance=Y,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,i.spot[f]=X;let j=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,j.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[f]=j.matrix,N.castShadow){let te=n.get(N);te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,i.spotShadow[f]=te,i.spotShadowMap[f]=q,A++}f++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(O).multiplyScalar(V),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=X,y++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity*E),X.distance=N.distance,X.decay=N.decay,N.castShadow){let j=N.shadow,te=n.get(N);te.shadowBias=j.bias,te.shadowNormalBias=j.normalBias,te.shadowRadius=j.radius,te.shadowMapSize=j.mapSize,te.shadowCameraNear=j.camera.near,te.shadowCameraFar=j.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=N.shadow.matrix,R++}i.point[m]=X,m++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(V*E),X.groundColor.copy(N.groundColor).multiplyScalar(V*E),i.hemi[_]=X,_++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=g;let L=i.hash;(L.directionalLength!==x||L.pointLength!==m||L.spotLength!==f||L.rectAreaLength!==y||L.hemiLength!==_||L.numDirectionalShadows!==b||L.numPointShadows!==R||L.numSpotShadows!==A||L.numSpotMaps!==M||L.numLightProbes!==v)&&(i.directional.length=x,i.spot.length=f,i.rectArea.length=y,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=A+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=v,L.directionalLength=x,L.pointLength=m,L.spotLength=f,L.rectAreaLength=y,L.hemiLength=_,L.numDirectionalShadows=b,L.numPointShadows=R,L.numSpotShadows=A,L.numSpotMaps=M,L.numLightProbes=v,i.version=f0++)}function l(u,h){let d=0,p=0,g=0,x=0,m=0,f=h.matrixWorldInverse;for(let y=0,_=u.length;y<_;y++){let b=u[y];if(b.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(b.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(b.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:i}}function ch(s,e){let t=new m0(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(h){n.push(h)}function o(h){i.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function g0(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new ch(s,e),t.set(r,[c])):a>=o.length?(c=new ch(s,e),o.push(c)):c=o[a],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var Eo=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`;function y0(s,e,t){let n=new ks,i=new Me,r=new Me,a=new it,o=new Eo({depthPacking:hd}),c=new wo,l={},u=t.maxTextureSize,h={[vn]:Ct,[Ct]:vn,[Mt]:Mt},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:x0,fragmentShader:_0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let f=this.type;this.render=function(A,M,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=s.getRenderTarget(),E=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Zn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let ee=f!==Nn&&this.type===Nn,N=f===Nn&&this.type!==Nn;for(let O=0,V=A.length;O<V;O++){let Y=A[O],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let X=q.getFrameExtents();if(i.multiply(X),r.copy(q.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,q.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,q.mapSize.y=r.y)),q.map===null||ee===!0||N===!0){let te=this.type!==Nn?{minFilter:vt,magFilter:vt}:{};q.map!==null&&q.map.dispose(),q.map=new Fn(i.x,i.y,te),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let j=q.getViewportCount();for(let te=0;te<j;te++){let le=q.getViewport(te);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),U.viewport(a),q.updateMatrices(Y,te),n=q.getFrustum(),b(M,C,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Nn&&y(q,C),q.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(v,E,L)};function y(A,M){let C=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(M,null,C,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(M,null,C,p,x,null)}function _(A,M,C,v){let E=null,L=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?c:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let U=E.uuid,ee=M.uuid,N=l[U];N===void 0&&(N={},l[U]=N);let O=N[ee];O===void 0&&(O=E.clone(),N[ee]=O,M.addEventListener("dispose",R)),E=O}if(E.visible=M.visible,E.wireframe=M.wireframe,v===Nn?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:h[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=s.properties.get(E);U.light=C}return E}function b(A,M,C,v,E){if(A.visible===!1)return;if(A.layers.test(M.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Nn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let ee=e.update(A),N=A.material;if(Array.isArray(N)){let O=ee.groups;for(let V=0,Y=O.length;V<Y;V++){let q=O[V],X=N[q.materialIndex];if(X&&X.visible){let j=_(A,X,v,E);A.onBeforeShadow(s,A,M,C,ee,j,q),s.renderBufferDirect(C,null,ee,j,A,q),A.onAfterShadow(s,A,M,C,ee,j,q)}}}else if(N.visible){let O=_(A,N,v,E);A.onBeforeShadow(s,A,M,C,ee,O,null),s.renderBufferDirect(C,null,ee,O,A,null),A.onAfterShadow(s,A,M,C,ee,O,null)}}let U=A.children;for(let ee=0,N=U.length;ee<N;ee++)b(U[ee],M,C,v,E)}function R(A){A.target.removeEventListener("dispose",R);for(let C in l){let v=l[C],E=A.target.uuid;E in v&&(v[E].dispose(),delete v[E])}}}function v0(s,e,t){let n=t.isWebGL2;function i(){let I=!1,se=new it,re=null,Re=new it(0,0,0,0);return{setMask:function(Se){re!==Se&&!I&&(s.colorMask(Se,Se,Se,Se),re=Se)},setLocked:function(Se){I=Se},setClear:function(Se,st,rt,Tt,zt){zt===!0&&(Se*=Tt,st*=Tt,rt*=Tt),se.set(Se,st,rt,Tt),Re.equals(se)===!1&&(s.clearColor(Se,st,rt,Tt),Re.copy(se))},reset:function(){I=!1,re=null,Re.set(-1,0,0,0)}}}function r(){let I=!1,se=null,re=null,Re=null;return{setTest:function(Se){Se?Oe(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Se){se!==Se&&!I&&(s.depthMask(Se),se=Se)},setFunc:function(Se){if(re!==Se){switch(Se){case zu:s.depthFunc(s.NEVER);break;case ku:s.depthFunc(s.ALWAYS);break;case Hu:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case Gu:s.depthFunc(s.EQUAL);break;case Vu:s.depthFunc(s.GEQUAL);break;case Wu:s.depthFunc(s.GREATER);break;case Xu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}re=Se}},setLocked:function(Se){I=Se},setClear:function(Se){Re!==Se&&(s.clearDepth(Se),Re=Se)},reset:function(){I=!1,se=null,re=null,Re=null}}}function a(){let I=!1,se=null,re=null,Re=null,Se=null,st=null,rt=null,Tt=null,zt=null;return{setTest:function(at){I||(at?Oe(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(at){se!==at&&!I&&(s.stencilMask(at),se=at)},setFunc:function(at,kt,xn){(re!==at||Re!==kt||Se!==xn)&&(s.stencilFunc(at,kt,xn),re=at,Re=kt,Se=xn)},setOp:function(at,kt,xn){(st!==at||rt!==kt||Tt!==xn)&&(s.stencilOp(at,kt,xn),st=at,rt=kt,Tt=xn)},setLocked:function(at){I=at},setClear:function(at){zt!==at&&(s.clearStencil(at),zt=at)},reset:function(){I=!1,se=null,re=null,Re=null,Se=null,st=null,rt=null,Tt=null,zt=null}}}let o=new i,c=new r,l=new a,u=new WeakMap,h=new WeakMap,d={},p={},g=new WeakMap,x=[],m=null,f=!1,y=null,_=null,b=null,R=null,A=null,M=null,C=null,v=new we(0,0,0),E=0,L=!1,U=null,ee=null,N=null,O=null,V=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=X>=2);let te=null,le={},G=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),oe=new it().fromArray(G),ye=new it().fromArray($);function _e(I,se,re,Re){let Se=new Uint8Array(4),st=s.createTexture();s.bindTexture(I,st),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let rt=0;rt<re;rt++)n&&(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)?s.texImage3D(se,0,s.RGBA,1,1,Re,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(se+rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return st}let Ne={};Ne[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ne[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Oe(s.DEPTH_TEST),c.setFunc(Nr),ze(!1),T(Vc),Oe(s.CULL_FACE),pe(Zn);function Oe(I){d[I]!==!0&&(s.enable(I),d[I]=!0)}function Ae(I){d[I]!==!1&&(s.disable(I),d[I]=!1)}function Ke(I,se){return p[I]!==se?(s.bindFramebuffer(I,se),p[I]=se,n&&(I===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=se),I===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=se)),!0):!1}function F(I,se){let re=x,Re=!1;if(I)if(re=g.get(se),re===void 0&&(re=[],g.set(se,re)),I.isWebGLMultipleRenderTargets){let Se=I.texture;if(re.length!==Se.length||re[0]!==s.COLOR_ATTACHMENT0){for(let st=0,rt=Se.length;st<rt;st++)re[st]=s.COLOR_ATTACHMENT0+st;re.length=Se.length,Re=!0}}else re[0]!==s.COLOR_ATTACHMENT0&&(re[0]=s.COLOR_ATTACHMENT0,Re=!0);else re[0]!==s.BACK&&(re[0]=s.BACK,Re=!0);Re&&(t.isWebGL2?s.drawBuffers(re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(re))}function Bt(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let be={[gi]:s.FUNC_ADD,[Eu]:s.FUNC_SUBTRACT,[wu]:s.FUNC_REVERSE_SUBTRACT};if(n)be[qc]=s.MIN,be[Yc]=s.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(be[qc]=I.MIN_EXT,be[Yc]=I.MAX_EXT)}let Le={[Tu]:s.ZERO,[Au]:s.ONE,[Ru]:s.SRC_COLOR,[ao]:s.SRC_ALPHA,[Du]:s.SRC_ALPHA_SATURATE,[Iu]:s.DST_COLOR,[Pu]:s.DST_ALPHA,[Cu]:s.ONE_MINUS_SRC_COLOR,[oo]:s.ONE_MINUS_SRC_ALPHA,[Nu]:s.ONE_MINUS_DST_COLOR,[Lu]:s.ONE_MINUS_DST_ALPHA,[Uu]:s.CONSTANT_COLOR,[Ou]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Bu]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(I,se,re,Re,Se,st,rt,Tt,zt,at){if(I===Zn){f===!0&&(Ae(s.BLEND),f=!1);return}if(f===!1&&(Oe(s.BLEND),f=!0),I!==Su){if(I!==y||at!==L){if((_!==gi||A!==gi)&&(s.blendEquation(s.FUNC_ADD),_=gi,A=gi),at)switch(I){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qn:s.blendFunc(s.ONE,s.ONE);break;case Wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,R=null,M=null,C=null,v.set(0,0,0),E=0,y=I,L=at}return}Se=Se||se,st=st||re,rt=rt||Re,(se!==_||Se!==A)&&(s.blendEquationSeparate(be[se],be[Se]),_=se,A=Se),(re!==b||Re!==R||st!==M||rt!==C)&&(s.blendFuncSeparate(Le[re],Le[Re],Le[st],Le[rt]),b=re,R=Re,M=st,C=rt),(Tt.equals(v)===!1||zt!==E)&&(s.blendColor(Tt.r,Tt.g,Tt.b,zt),v.copy(Tt),E=zt),y=I,L=!1}function ht(I,se){I.side===Mt?Ae(s.CULL_FACE):Oe(s.CULL_FACE);let re=I.side===Ct;se&&(re=!re),ze(re),I.blending===Qi&&I.transparent===!1?pe(Zn):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),o.setMask(I.colorWrite);let Re=I.stencilWrite;l.setTest(Re),Re&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),z(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Oe(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function ze(I){U!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),U=I)}function T(I){I!==Mu?(Oe(s.CULL_FACE),I!==ee&&(I===Vc?s.cullFace(s.BACK):I===bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),ee=I}function S(I){I!==N&&(q&&s.lineWidth(I),N=I)}function z(I,se,re){I?(Oe(s.POLYGON_OFFSET_FILL),(O!==se||V!==re)&&(s.polygonOffset(se,re),O=se,V=re)):Ae(s.POLYGON_OFFSET_FILL)}function J(I){I?Oe(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function Z(I){I===void 0&&(I=s.TEXTURE0+Y-1),te!==I&&(s.activeTexture(I),te=I)}function Q(I,se,re){re===void 0&&(te===null?re=s.TEXTURE0+Y-1:re=te);let Re=le[re];Re===void 0&&(Re={type:void 0,texture:void 0},le[re]=Re),(Re.type!==I||Re.texture!==se)&&(te!==re&&(s.activeTexture(re),te=re),s.bindTexture(I,se||Ne[I]),Re.type=I,Re.texture=se)}function ge(){let I=le[te];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ae(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ke(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(I){oe.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),oe.copy(I))}function et(I){ye.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function pt(I,se){let re=h.get(se);re===void 0&&(re=new WeakMap,h.set(se,re));let Re=re.get(I);Re===void 0&&(Re=s.getUniformBlockIndex(se,I.name),re.set(I,Re))}function Ge(I,se){let Re=h.get(se).get(I);u.get(se)!==Re&&(s.uniformBlockBinding(se,Re,I.__bindingPointIndex),u.set(se,Re))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},te=null,le={},p={},g=new WeakMap,x=[],m=null,f=!1,y=null,_=null,b=null,R=null,A=null,M=null,C=null,v=new we(0,0,0),E=0,L=!1,U=null,ee=null,N=null,O=null,V=null,oe.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Oe,disable:Ae,bindFramebuffer:Ke,drawBuffers:F,useProgram:Bt,setBlending:pe,setMaterial:ht,setFlipSided:ze,setCullFace:T,setLineWidth:S,setPolygonOffset:z,setScissorTest:J,activeTexture:Z,bindTexture:Q,unbindTexture:ge,compressedTexImage2D:ae,compressedTexImage3D:he,texImage2D:ve,texImage3D:ue,updateUBOMapping:pt,uniformBlockBinding:Ge,texStorage2D:Xe,texStorage3D:Pe,texSubImage2D:Te,texSubImage3D:ke,compressedTexSubImage2D:K,compressedTexSubImage3D:tt,scissor:Fe,viewport:et,reset:ne}}function M0(s,e,t,n,i,r,a){let o=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return p?new OffscreenCanvas(T,S):zs("canvas")}function x(T,S,z,J){let Z=1;if((T.width>J||T.height>J)&&(Z=J/Math.max(T.width,T.height)),Z<1||S===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let Q=S?zr:Math.floor,ge=Q(Z*T.width),ae=Q(Z*T.height);h===void 0&&(h=g(ge,ae));let he=z?g(ge,ae):h;return he.width=ge,he.height=ae,he.getContext("2d").drawImage(T,0,0,ge,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+ge+"x"+ae+")."),he}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return fo(T.width)&&fo(T.height)}function f(T){return o?!1:T.wrapS!==Wt||T.wrapT!==Wt||T.minFilter!==vt&&T.minFilter!==Vt}function y(T,S){return T.generateMipmaps&&S&&T.minFilter!==vt&&T.minFilter!==Vt}function _(T){s.generateMipmap(T)}function b(T,S,z,J,Z=!1){if(o===!1)return S;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=S;if(S===s.RED&&(z===s.FLOAT&&(Q=s.R32F),z===s.HALF_FLOAT&&(Q=s.R16F),z===s.UNSIGNED_BYTE&&(Q=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.R8UI),z===s.UNSIGNED_SHORT&&(Q=s.R16UI),z===s.UNSIGNED_INT&&(Q=s.R32UI),z===s.BYTE&&(Q=s.R8I),z===s.SHORT&&(Q=s.R16I),z===s.INT&&(Q=s.R32I)),S===s.RG&&(z===s.FLOAT&&(Q=s.RG32F),z===s.HALF_FLOAT&&(Q=s.RG16F),z===s.UNSIGNED_BYTE&&(Q=s.RG8)),S===s.RGBA){let ge=Z?Ur:Ze.getTransfer(J);z===s.FLOAT&&(Q=s.RGBA32F),z===s.HALF_FLOAT&&(Q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Q=ge===lt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function R(T,S,z){return y(T,z)===!0||T.isFramebufferTexture&&T.minFilter!==vt&&T.minFilter!==Vt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function A(T){return T===vt||T===Dr||T===Is?s.NEAREST:s.LINEAR}function M(T){let S=T.target;S.removeEventListener("dispose",M),v(S),S.isVideoTexture&&u.delete(S)}function C(T){let S=T.target;S.removeEventListener("dispose",C),L(S)}function v(T){let S=n.get(T);if(S.__webglInit===void 0)return;let z=T.source,J=d.get(z);if(J){let Z=J[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(T),Object.keys(J).length===0&&d.delete(z)}n.remove(T)}function E(T){let S=n.get(T);s.deleteTexture(S.__webglTexture);let z=T.source,J=d.get(z);delete J[S.__cacheKey],a.memory.textures--}function L(T){let S=T.texture,z=n.get(T),J=n.get(S);if(J.__webglTexture!==void 0&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(z.__webglFramebuffer[Z]))for(let Q=0;Q<z.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(z.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(z.__webglFramebuffer[Z]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[Z])}else{if(Array.isArray(z.__webglFramebuffer))for(let Z=0;Z<z.__webglFramebuffer.length;Z++)s.deleteFramebuffer(z.__webglFramebuffer[Z]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let Z=0;Z<z.__webglColorRenderbuffer.length;Z++)z.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[Z]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let Z=0,Q=S.length;Z<Q;Z++){let ge=n.get(S[Z]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(S[Z])}n.remove(S),n.remove(T)}let U=0;function ee(){U=0}function N(){let T=U;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),U+=1,T}function O(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function V(T,S){let z=n.get(T);if(T.isVideoTexture&&ht(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(z,T,S);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function Y(T,S){let z=n.get(T);if(T.version>0&&z.__version!==T.version){oe(z,T,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function q(T,S){let z=n.get(T);if(T.version>0&&z.__version!==T.version){oe(z,T,S);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function X(T,S){let z=n.get(T);if(T.version>0&&z.__version!==T.version){ye(z,T,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let j={[rn]:s.REPEAT,[Wt]:s.CLAMP_TO_EDGE,[Fs]:s.MIRRORED_REPEAT},te={[vt]:s.NEAREST,[Dr]:s.NEAREST_MIPMAP_NEAREST,[Is]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[Xo]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},le={[dd]:s.NEVER,[_d]:s.ALWAYS,[fd]:s.LESS,[Wh]:s.LEQUAL,[pd]:s.EQUAL,[xd]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function G(T,S,z){if(z?(s.texParameteri(T,s.TEXTURE_WRAP_S,j[S.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,j[S.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,j[S.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,te[S.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,te[S.minFilter])):(s.texParameteri(T,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(T,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==Wt||S.wrapT!==Wt)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,s.TEXTURE_MAG_FILTER,A(S.magFilter)),s.texParameteri(T,s.TEXTURE_MIN_FILTER,A(S.minFilter)),S.minFilter!==vt&&S.minFilter!==Vt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===vt||S.minFilter!==Is&&S.minFilter!==Mn||S.type===Un&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===Bs&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function $(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",M));let J=S.source,Z=d.get(J);Z===void 0&&(Z={},d.set(J,Z));let Q=O(S);if(Q!==T.__cacheKey){Z[Q]===void 0&&(Z[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[Q].usedTimes++;let ge=Z[T.__cacheKey];ge!==void 0&&(Z[T.__cacheKey].usedTimes--,ge.usedTimes===0&&E(S)),T.__cacheKey=Q,T.__webglTexture=Z[Q].texture}return z}function oe(T,S,z){let J=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=s.TEXTURE_3D);let Z=$(T,S),Q=S.source;t.bindTexture(J,T.__webglTexture,s.TEXTURE0+z);let ge=n.get(Q);if(Q.version!==ge.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);let ae=Ze.getPrimaries(Ze.workingColorSpace),he=S.colorSpace===qt?null:Ze.getPrimaries(S.colorSpace),Te=S.colorSpace===qt||ae===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ke=f(S)&&m(S.image)===!1,K=x(S.image,ke,!1,i.maxTextureSize);K=ze(S,K);let tt=m(K)||o,Xe=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),ve=b(S.internalFormat,Xe,Pe,S.colorSpace,S.isVideoTexture);G(J,S,tt);let ue,Fe=S.mipmaps,et=o&&S.isVideoTexture!==!0&&ve!==kh,pt=ge.__version===void 0||Z===!0,Ge=R(S,K,tt);if(S.isDepthTexture)ve=s.DEPTH_COMPONENT,o?S.type===Un?ve=s.DEPTH_COMPONENT32F:S.type===$n?ve=s.DEPTH_COMPONENT24:S.type===yi?ve=s.DEPTH24_STENCIL8:ve=s.DEPTH_COMPONENT16:S.type===Un&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===vi&&ve===s.DEPTH_COMPONENT&&S.type!==qo&&S.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=$n,Pe=r.convert(S.type)),S.format===ss&&ve===s.DEPTH_COMPONENT&&(ve=s.DEPTH_STENCIL,S.type!==yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=yi,Pe=r.convert(S.type))),pt&&(et?t.texStorage2D(s.TEXTURE_2D,1,ve,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,ve,K.width,K.height,0,Xe,Pe,null));else if(S.isDataTexture)if(Fe.length>0&&tt){et&&pt&&t.texStorage2D(s.TEXTURE_2D,Ge,ve,Fe[0].width,Fe[0].height);for(let ne=0,I=Fe.length;ne<I;ne++)ue=Fe[ne],et?t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ue.width,ue.height,Xe,Pe,ue.data):t.texImage2D(s.TEXTURE_2D,ne,ve,ue.width,ue.height,0,Xe,Pe,ue.data);S.generateMipmaps=!1}else et?(pt&&t.texStorage2D(s.TEXTURE_2D,Ge,ve,K.width,K.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,Xe,Pe,K.data)):t.texImage2D(s.TEXTURE_2D,0,ve,K.width,K.height,0,Xe,Pe,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){et&&pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,ve,Fe[0].width,Fe[0].height,K.depth);for(let ne=0,I=Fe.length;ne<I;ne++)ue=Fe[ne],S.format!==sn?Xe!==null?et?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,K.depth,Xe,ue.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,ve,ue.width,ue.height,K.depth,0,ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,ue.width,ue.height,K.depth,Xe,Pe,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,ve,ue.width,ue.height,K.depth,0,Xe,Pe,ue.data)}else{et&&pt&&t.texStorage2D(s.TEXTURE_2D,Ge,ve,Fe[0].width,Fe[0].height);for(let ne=0,I=Fe.length;ne<I;ne++)ue=Fe[ne],S.format!==sn?Xe!==null?et?t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,ue.width,ue.height,Xe,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,ve,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ue.width,ue.height,Xe,Pe,ue.data):t.texImage2D(s.TEXTURE_2D,ne,ve,ue.width,ue.height,0,Xe,Pe,ue.data)}else if(S.isDataArrayTexture)et?(pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,ve,K.width,K.height,K.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Xe,Pe,K.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,K.width,K.height,K.depth,0,Xe,Pe,K.data);else if(S.isData3DTexture)et?(pt&&t.texStorage3D(s.TEXTURE_3D,Ge,ve,K.width,K.height,K.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Xe,Pe,K.data)):t.texImage3D(s.TEXTURE_3D,0,ve,K.width,K.height,K.depth,0,Xe,Pe,K.data);else if(S.isFramebufferTexture){if(pt)if(et)t.texStorage2D(s.TEXTURE_2D,Ge,ve,K.width,K.height);else{let ne=K.width,I=K.height;for(let se=0;se<Ge;se++)t.texImage2D(s.TEXTURE_2D,se,ve,ne,I,0,Xe,Pe,null),ne>>=1,I>>=1}}else if(Fe.length>0&&tt){et&&pt&&t.texStorage2D(s.TEXTURE_2D,Ge,ve,Fe[0].width,Fe[0].height);for(let ne=0,I=Fe.length;ne<I;ne++)ue=Fe[ne],et?t.texSubImage2D(s.TEXTURE_2D,ne,0,0,Xe,Pe,ue):t.texImage2D(s.TEXTURE_2D,ne,ve,Xe,Pe,ue);S.generateMipmaps=!1}else et?(pt&&t.texStorage2D(s.TEXTURE_2D,Ge,ve,K.width,K.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Xe,Pe,K)):t.texImage2D(s.TEXTURE_2D,0,ve,Xe,Pe,K);y(S,tt)&&_(J),ge.__version=Q.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ye(T,S,z){if(S.image.length!==6)return;let J=$(T,S),Z=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+z);let Q=n.get(Z);if(Z.version!==Q.__version||J===!0){t.activeTexture(s.TEXTURE0+z);let ge=Ze.getPrimaries(Ze.workingColorSpace),ae=S.colorSpace===qt?null:Ze.getPrimaries(S.colorSpace),he=S.colorSpace===qt||ge===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Te=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,K=[];for(let ne=0;ne<6;ne++)!Te&&!ke?K[ne]=x(S.image[ne],!1,!0,i.maxCubemapSize):K[ne]=ke?S.image[ne].image:S.image[ne],K[ne]=ze(S,K[ne]);let tt=K[0],Xe=m(tt)||o,Pe=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),ue=b(S.internalFormat,Pe,ve,S.colorSpace),Fe=o&&S.isVideoTexture!==!0,et=Q.__version===void 0||J===!0,pt=R(S,tt,Xe);G(s.TEXTURE_CUBE_MAP,S,Xe);let Ge;if(Te){Fe&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,pt,ue,tt.width,tt.height);for(let ne=0;ne<6;ne++){Ge=K[ne].mipmaps;for(let I=0;I<Ge.length;I++){let se=Ge[I];S.format!==sn?Pe!==null?Fe?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I,0,0,se.width,se.height,Pe,se.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I,ue,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I,0,0,se.width,se.height,Pe,ve,se.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I,ue,se.width,se.height,0,Pe,ve,se.data)}}}else{Ge=S.mipmaps,Fe&&et&&(Ge.length>0&&pt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,pt,ue,K[0].width,K[0].height));for(let ne=0;ne<6;ne++)if(ke){Fe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,K[ne].width,K[ne].height,Pe,ve,K[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ue,K[ne].width,K[ne].height,0,Pe,ve,K[ne].data);for(let I=0;I<Ge.length;I++){let re=Ge[I].image[ne].image;Fe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I+1,0,0,re.width,re.height,Pe,ve,re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I+1,ue,re.width,re.height,0,Pe,ve,re.data)}}else{Fe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Pe,ve,K[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ue,Pe,ve,K[ne]);for(let I=0;I<Ge.length;I++){let se=Ge[I];Fe?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I+1,0,0,Pe,ve,se.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,I+1,ue,Pe,ve,se.image[ne])}}}y(S,Xe)&&_(s.TEXTURE_CUBE_MAP),Q.__version=Z.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function _e(T,S,z,J,Z,Q){let ge=r.convert(z.format,z.colorSpace),ae=r.convert(z.type),he=b(z.internalFormat,ge,ae,z.colorSpace);if(!n.get(S).__hasExternalTextures){let ke=Math.max(1,S.width>>Q),K=Math.max(1,S.height>>Q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,Q,he,ke,K,S.depth,0,ge,ae,null):t.texImage2D(Z,Q,he,ke,K,0,ge,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),pe(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Z,n.get(z).__webglTexture,0,Le(S)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Z,n.get(z).__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(T,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,T),S.depthBuffer&&!S.stencilBuffer){let J=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(z||pe(S)){let Z=S.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Un?J=s.DEPTH_COMPONENT32F:Z.type===$n&&(J=s.DEPTH_COMPONENT24));let Q=Le(S);pe(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,J,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,J,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,J,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,T)}else if(S.depthBuffer&&S.stencilBuffer){let J=Le(S);z&&pe(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,s.DEPTH24_STENCIL8,S.width,S.height):pe(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,T)}else{let J=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let Z=0;Z<J.length;Z++){let Q=J[Z],ge=r.convert(Q.format,Q.colorSpace),ae=r.convert(Q.type),he=b(Q.internalFormat,ge,ae,Q.colorSpace),Te=Le(S);z&&pe(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,he,S.width,S.height):pe(S)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,he,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,he,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let J=n.get(S.depthTexture).__webglTexture,Z=Le(S);if(S.depthTexture.format===vi)pe(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(S.depthTexture.format===ss)pe(S)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ae(T){let S=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Oe(S.__webglFramebuffer,T)}else if(z){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]=s.createRenderbuffer(),Ne(S.__webglDepthbuffer[J],T,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Ne(S.__webglDepthbuffer,T,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(T,S,z){let J=n.get(T);S!==void 0&&_e(J.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ae(T)}function F(T){let S=T.texture,z=n.get(T),J=n.get(S);T.addEventListener("dispose",C),T.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=S.version,a.memory.textures++);let Z=T.isWebGLCubeRenderTarget===!0,Q=T.isWebGLMultipleRenderTargets===!0,ge=m(T)||o;if(Z){z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(o&&S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ae]=[];for(let he=0;he<S.mipmaps.length;he++)z.__webglFramebuffer[ae][he]=s.createFramebuffer()}else z.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ae=0;ae<S.mipmaps.length;ae++)z.__webglFramebuffer[ae]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Q)if(i.drawBuffers){let ae=T.texture;for(let he=0,Te=ae.length;he<Te;he++){let ke=n.get(ae[he]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&pe(T)===!1){let ae=Q?S:[S];z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let he=0;he<ae.length;he++){let Te=ae[he];z.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[he]);let ke=r.convert(Te.format,Te.colorSpace),K=r.convert(Te.type),tt=b(Te.internalFormat,ke,K,Te.colorSpace,T.isXRRenderTarget===!0),Xe=Le(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,tt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,z.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),G(s.TEXTURE_CUBE_MAP,S,ge);for(let ae=0;ae<6;ae++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)_e(z.__webglFramebuffer[ae][he],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else _e(z.__webglFramebuffer[ae],T,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(S,ge)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let ae=T.texture;for(let he=0,Te=ae.length;he<Te;he++){let ke=ae[he],K=n.get(ke);t.bindTexture(s.TEXTURE_2D,K.__webglTexture),G(s.TEXTURE_2D,ke,ge),_e(z.__webglFramebuffer,T,ke,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),y(ke,ge)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?ae=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ae,J.__webglTexture),G(ae,S,ge),o&&S.mipmaps&&S.mipmaps.length>0)for(let he=0;he<S.mipmaps.length;he++)_e(z.__webglFramebuffer[he],T,S,s.COLOR_ATTACHMENT0,ae,he);else _e(z.__webglFramebuffer,T,S,s.COLOR_ATTACHMENT0,ae,0);y(S,ge)&&_(ae),t.unbindTexture()}T.depthBuffer&&Ae(T)}function Bt(T){let S=m(T)||o,z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let J=0,Z=z.length;J<Z;J++){let Q=z[J];if(y(Q,S)){let ge=T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ae=n.get(Q).__webglTexture;t.bindTexture(ge,ae),_(ge),t.unbindTexture()}}}function be(T){if(o&&T.samples>0&&pe(T)===!1){let S=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],z=T.width,J=T.height,Z=s.COLOR_BUFFER_BIT,Q=[],ge=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=n.get(T),he=T.isWebGLMultipleRenderTargets===!0;if(he)for(let Te=0;Te<S.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Te=0;Te<S.length;Te++){Q.push(s.COLOR_ATTACHMENT0+Te),T.depthBuffer&&Q.push(ge);let ke=ae.__ignoreDepthValues!==void 0?ae.__ignoreDepthValues:!1;if(ke===!1&&(T.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),he&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ae.__webglColorRenderbuffer[Te]),ke===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ge]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ge])),he){let K=n.get(S[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,K,0)}s.blitFramebuffer(0,0,z,J,0,0,z,J,Z,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<S.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,ae.__webglColorRenderbuffer[Te]);let ke=n.get(S[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}}function Le(T){return Math.min(i.maxSamples,T.samples)}function pe(T){let S=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(T){let S=a.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function ze(T,S){let z=T.colorSpace,J=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===uo||z!==bt&&z!==qt&&(Ze.getTransfer(z)===lt?o===!1?e.has("EXT_sRGB")===!0&&J===sn?(T.format=uo,T.minFilter=Vt,T.generateMipmaps=!1):S=kr.sRGBToLinear(S):(J!==sn||Z!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}this.allocateTextureUnit=N,this.resetTextureUnits=ee,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=Ke,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=pe}function b0(s,e,t){let n=t.isWebGL2;function i(r,a=qt){let o,c=Ze.getTransfer(a);if(r===Jn)return s.UNSIGNED_BYTE;if(r===Uh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Oh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===ed)return s.BYTE;if(r===td)return s.SHORT;if(r===qo)return s.UNSIGNED_SHORT;if(r===Dh)return s.INT;if(r===$n)return s.UNSIGNED_INT;if(r===Un)return s.FLOAT;if(r===Bs)return n?s.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===nd)return s.ALPHA;if(r===sn)return s.RGBA;if(r===id)return s.LUMINANCE;if(r===sd)return s.LUMINANCE_ALPHA;if(r===vi)return s.DEPTH_COMPONENT;if(r===ss)return s.DEPTH_STENCIL;if(r===uo)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===rd)return s.RED;if(r===Fh)return s.RED_INTEGER;if(r===ad)return s.RG;if(r===Bh)return s.RG_INTEGER;if(r===zh)return s.RGBA_INTEGER;if(r===Ta||r===Aa||r===Ra||r===Ca)if(c===lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ta)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ta)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ra)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kc||r===Zc||r===jc||r===Jc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Kc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Jc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Qc||r===el)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Qc)return c===lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===el)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===tl||r===nl||r===il||r===sl||r===rl||r===al||r===ol||r===cl||r===ll||r===hl||r===ul||r===dl||r===fl||r===pl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===tl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===nl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===il)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===rl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===al)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ol)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ll)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ul)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===dl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===fl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===pl)return c===lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pa||r===ml||r===gl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Pa)return c===lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ml)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===gl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===od||r===xl||r===_l||r===yl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Pa)return o.COMPRESSED_RED_RGTC1_EXT;if(r===xl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_l)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yi?n?s.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var To=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ye=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class extends ei{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,x=t.getContextAttributes(),m=null,f=null,y=[],_=[],b=new Me,R=null,A=new yt;A.layers.enable(1),A.viewport=new it;let M=new yt;M.layers.enable(2),M.viewport=new it;let C=[A,M],v=new To;v.layers.enable(1),v.layers.enable(2);let E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=y[G];return $===void 0&&($=new Os,y[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=y[G];return $===void 0&&($=new Os,y[G]=$),$.getGripSpace()},this.getHand=function(G){let $=y[G];return $===void 0&&($=new Os,y[G]=$),$.getHandSpace()};function U(G){let $=_.indexOf(G.inputSource);if($===-1)return;let oe=y[$];oe!==void 0&&(oe.update(G.inputSource,G.frame,l||a),oe.dispatchEvent({type:G.type,data:G.inputSource}))}function ee(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",N);for(let G=0;G<y.length;G++){let $=_[G];$!==null&&(_[G]=null,y[G].disconnect($))}E=null,L=null,e.setRenderTarget(m),p=null,d=null,h=null,i=null,f=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Fn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let $=null,oe=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=x.stencil?ss:vi,oe=x.stencil?yi:$n);let _e={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new Fn(d.textureWidth,d.textureHeight,{format:sn,type:Jn,depthTexture:new Kr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ne=e.properties.get(f);Ne.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function N(G){for(let $=0;$<G.removed.length;$++){let oe=G.removed[$],ye=_.indexOf(oe);ye>=0&&(_[ye]=null,y[ye].disconnect(oe))}for(let $=0;$<G.added.length;$++){let oe=G.added[$],ye=_.indexOf(oe);if(ye===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=_.length){_.push(oe),ye=Ne;break}else if(_[Ne]===null){_[Ne]=oe,ye=Ne;break}if(ye===-1)break}let _e=y[ye];_e&&_e.connect(oe)}}let O=new P,V=new P;function Y(G,$,oe){O.setFromMatrixPosition($.matrixWorld),V.setFromMatrixPosition(oe.matrixWorld);let ye=O.distanceTo(V),_e=$.projectionMatrix.elements,Ne=oe.projectionMatrix.elements,Oe=_e[14]/(_e[10]-1),Ae=_e[14]/(_e[10]+1),Ke=(_e[9]+1)/_e[5],F=(_e[9]-1)/_e[5],Bt=(_e[8]-1)/_e[0],be=(Ne[8]+1)/Ne[0],Le=Oe*Bt,pe=Oe*be,ht=ye/(-Bt+be),ze=ht*-Bt;$.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ze),G.translateZ(ht),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let T=Oe+ht,S=Ae+ht,z=Le-ze,J=pe+(ye-ze),Z=Ke*Ae/S*T,Q=F*Ae/S*T;G.projectionMatrix.makePerspective(z,J,Z,Q,T,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function q(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;v.near=M.near=A.near=G.near,v.far=M.far=A.far=G.far,(E!==v.near||L!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,L=v.far);let $=G.parent,oe=v.cameras;q(v,$);for(let ye=0;ye<oe.length;ye++)q(oe[ye],$);oe.length===2?Y(v,A,M):v.projectionMatrix.copy(A.projectionMatrix),X(G,v,$)};function X(G,$,oe){oe===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(oe.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=as*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let j=null;function te(G,$){if(u=$.getViewerPose(l||a),g=$,u!==null){let oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let ye=!1;oe.length!==v.cameras.length&&(v.cameras.length=0,ye=!0);for(let _e=0;_e<oe.length;_e++){let Ne=oe[_e],Oe=null;if(p!==null)Oe=p.getViewport(Ne);else{let Ke=h.getViewSubImage(d,Ne);Oe=Ke.viewport,_e===0&&(e.setRenderTargetTextures(f,Ke.colorTexture,d.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(f))}let Ae=C[_e];Ae===void 0&&(Ae=new yt,Ae.layers.enable(_e),Ae.viewport=new it,C[_e]=Ae),Ae.matrix.fromArray(Ne.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ne.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),_e===0&&(v.matrix.copy(Ae.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ye===!0&&v.cameras.push(Ae)}}for(let oe=0;oe<y.length;oe++){let ye=_[oe],_e=y[oe];ye!==null&&_e!==void 0&&_e.update(ye,$,l||a)}j&&j(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let le=new Kh;le.setAnimationLoop(te),this.setAnimationLoop=function(G){j=G},this.dispose=function(){}}};function E0(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,$h(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,_,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ct&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ct&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*_,t(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ct&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function w0(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let b=_.program;n.uniformBlockBinding(y,b)}function l(y,_){let b=i[y.id];b===void 0&&(g(y),b=u(y),i[y.id]=b,y.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(y,R);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function u(y){let _=h();y.__bindingPointIndex=_;let b=s.createBuffer(),R=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,b),b}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=i[y.id],b=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,M=b.length;A<M;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,E=C.length;v<E;v++){let L=C[v];if(p(L,A,v,R)===!0){let U=L.__offset,ee=Array.isArray(L.value)?L.value:[L.value],N=0;for(let O=0;O<ee.length;O++){let V=ee[O],Y=x(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,U+N,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,_,b,R){let A=y.value,M=_+"_"+b;if(R[M]===void 0)return typeof A=="number"||typeof A=="boolean"?R[M]=A:R[M]=A.clone(),!0;{let C=R[M];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return R[M]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(y){let _=y.uniforms,b=0,R=16;for(let M=0,C=_.length;M<C;M++){let v=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,L=v.length;E<L;E++){let U=v[E],ee=Array.isArray(U.value)?U.value:[U.value];for(let N=0,O=ee.length;N<O;N++){let V=ee[N],Y=x(V),q=b%R;q!==0&&R-q<Y.boundary&&(b+=R-q),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=Y.storage}}}let A=b%R;return A>0&&(b+=R-A),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var Hs=class{constructor(e={}){let{canvas:t=Nd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,f=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;let _=this,b=!1,R=0,A=0,M=null,C=-1,v=null,E=new it,L=new it,U=null,ee=new we(0),N=0,O=t.width,V=t.height,Y=1,q=null,X=null,j=new it(0,0,O,V),te=new it(0,0,O,V),le=!1,G=new ks,$=!1,oe=!1,ye=null,_e=new Ue,Ne=new Me,Oe=new P,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return M===null?Y:1}let F=n;function Bt(w,D){for(let k=0;k<w.length;k++){let H=w[k],B=t.getContext(H,D);if(B!==null)return B}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Go}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",se,!1),F===null){let D=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&D.shift(),F=Bt(D,w),F===null)throw Bt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let be,Le,pe,ht,ze,T,S,z,J,Z,Q,ge,ae,he,Te,ke,K,tt,Xe,Pe,ve,ue,Fe,et;function pt(){be=new Wm(F),Le=new Bm(F,be,e),be.init(Le),ue=new b0(F,be,Le),pe=new v0(F,be,Le),ht=new Ym(F),ze=new c0,T=new M0(F,be,pe,ze,Le,ue,ht),S=new km(_),z=new Vm(_),J=new ef(F,Le),Fe=new Om(F,be,J,Le),Z=new Xm(F,J,ht,Fe),Q=new jm(F,Z,J,ht),Xe=new Zm(F,Le,T),ke=new zm(ze),ge=new o0(_,S,z,be,Le,Fe,ke),ae=new E0(_,ze),he=new h0,Te=new g0(be,Le),tt=new Um(_,S,z,pe,Q,d,c),K=new y0(_,Q,Le),et=new w0(F,ht,Le,pe),Pe=new Fm(F,be,ht,Le),ve=new qm(F,be,ht,Le),ht.programs=ge.programs,_.capabilities=Le,_.extensions=be,_.properties=ze,_.renderLists=he,_.shadowMap=K,_.state=pe,_.info=ht}pt();let Ge=new Ao(_,F);this.xr=Ge,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(O,V,!1))},this.getSize=function(w){return w.set(O,V)},this.setSize=function(w,D,k=!0){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,V=D,t.width=Math.floor(w*Y),t.height=Math.floor(D*Y),k===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(O*Y,V*Y).floor()},this.setDrawingBufferSize=function(w,D,k){O=w,V=D,Y=k,t.width=Math.floor(w*k),t.height=Math.floor(D*k),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(j)},this.setViewport=function(w,D,k,H){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,D,k,H),pe.viewport(E.copy(j).multiplyScalar(Y).floor())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,D,k,H){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,D,k,H),pe.scissor(L.copy(te).multiplyScalar(Y).floor())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){pe.setScissorTest(le=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(w=!0,D=!0,k=!0){let H=0;if(w){let B=!1;if(M!==null){let ce=M.texture.format;B=ce===zh||ce===Bh||ce===Fh}if(B){let ce=M.texture.type,xe=ce===Jn||ce===$n||ce===qo||ce===yi||ce===Uh||ce===Oh,Ee=tt.getClearColor(),Ce=tt.getClearAlpha(),He=Ee.r,Ie=Ee.g,De=Ee.b;xe?(p[0]=He,p[1]=Ie,p[2]=De,p[3]=Ce,F.clearBufferuiv(F.COLOR,0,p)):(g[0]=He,g[1]=Ie,g[2]=De,g[3]=Ce,F.clearBufferiv(F.COLOR,0,g))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT),k&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",se,!1),he.dispose(),Te.dispose(),ze.dispose(),S.dispose(),z.dispose(),Q.dispose(),Fe.dispose(),et.dispose(),ge.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",zt),Ge.removeEventListener("sessionend",at),ye&&(ye.dispose(),ye=null),kt.stop()};function ne(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=ht.autoReset,D=K.enabled,k=K.autoUpdate,H=K.needsUpdate,B=K.type;pt(),ht.autoReset=w,K.enabled=D,K.autoUpdate=k,K.needsUpdate=H,K.type=B}function se(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){let D=w.target;D.removeEventListener("dispose",re),Re(D)}function Re(w){Se(w),ze.remove(w)}function Se(w){let D=ze.get(w).programs;D!==void 0&&(D.forEach(function(k){ge.releaseProgram(k)}),w.isShaderMaterial&&ge.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,k,H,B,ce){D===null&&(D=Ae);let xe=B.isMesh&&B.matrixWorld.determinant()<0,Ee=xu(w,D,k,H,B);pe.setMaterial(H,xe);let Ce=k.index,He=1;if(H.wireframe===!0){if(Ce=Z.getWireframeAttribute(k),Ce===void 0)return;He=2}let Ie=k.drawRange,De=k.attributes.position,xt=Ie.start*He,Kt=(Ie.start+Ie.count)*He;ce!==null&&(xt=Math.max(xt,ce.start*He),Kt=Math.min(Kt,(ce.start+ce.count)*He)),Ce!==null?(xt=Math.max(xt,0),Kt=Math.min(Kt,Ce.count)):De!=null&&(xt=Math.max(xt,0),Kt=Math.min(Kt,De.count));let At=Kt-xt;if(At<0||At===1/0)return;Fe.setup(B,H,Ee,k,Ce);let Tn,ut=Pe;if(Ce!==null&&(Tn=J.get(Ce),ut=ve,ut.setIndex(Tn)),B.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*Ke()),ut.setMode(F.LINES)):ut.setMode(F.TRIANGLES);else if(B.isLine){let Ve=H.linewidth;Ve===void 0&&(Ve=1),pe.setLineWidth(Ve*Ke()),B.isLineSegments?ut.setMode(F.LINES):B.isLineLoop?ut.setMode(F.LINE_LOOP):ut.setMode(F.LINE_STRIP)}else B.isPoints?ut.setMode(F.POINTS):B.isSprite&&ut.setMode(F.TRIANGLES);if(B.isBatchedMesh)ut.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)ut.renderInstances(xt,At,B.count);else if(k.isInstancedBufferGeometry){let Ve=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ba=Math.min(k.instanceCount,Ve);ut.renderInstances(xt,At,ba)}else ut.render(xt,At)};function st(w,D,k){w.transparent===!0&&w.side===Mt&&w.forceSinglePass===!1?(w.side=Ct,w.needsUpdate=!0,tr(w,D,k),w.side=vn,w.needsUpdate=!0,tr(w,D,k),w.side=Mt):tr(w,D,k)}this.compile=function(w,D,k=null){k===null&&(k=w),m=Te.get(k),m.init(),y.push(m),k.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==k&&w.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(_._useLegacyLights);let H=new Set;return w.traverse(function(B){let ce=B.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let Ee=ce[xe];st(Ee,k,B),H.add(Ee)}else st(ce,k,B),H.add(ce)}),y.pop(),m=null,H},this.compileAsync=function(w,D,k=null){let H=this.compile(w,D,k);return new Promise(B=>{function ce(){if(H.forEach(function(xe){ze.get(xe).currentProgram.isReady()&&H.delete(xe)}),H.size===0){B(w);return}setTimeout(ce,10)}be.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let rt=null;function Tt(w){rt&&rt(w)}function zt(){kt.stop()}function at(){kt.start()}let kt=new Kh;kt.setAnimationLoop(Tt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(w){rt=w,Ge.setAnimationLoop(w),w===null?kt.stop():kt.start()},Ge.addEventListener("sessionstart",zt),Ge.addEventListener("sessionend",at),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(D),D=Ge.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,D,M),m=Te.get(w,y.length),m.init(),y.push(m),_e.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G.setFromProjectionMatrix(_e),oe=this.localClippingEnabled,$=ke.init(this.clippingPlanes,oe),x=he.get(w,f.length),x.init(),f.push(x),xn(w,D,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(q,X),this.info.render.frame++,$===!0&&ke.beginShadows();let k=m.state.shadowsArray;if(K.render(k,w,D),$===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(x,w),m.setupLights(_._useLegacyLights),D.isArrayCamera){let H=D.cameras;for(let B=0,ce=H.length;B<ce;B++){let xe=H[B];Fc(x,w,xe,xe.viewport)}}else Fc(x,w,D);M!==null&&(T.updateMultisampleRenderTarget(M),T.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(_,w,D),Fe.resetDefaultState(),C=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function xn(w,D,k,H){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||G.intersectsSprite(w)){H&&Oe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_e);let xe=Q.update(w),Ee=w.material;Ee.visible&&x.push(w,xe,Ee,k,Oe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||G.intersectsObject(w))){let xe=Q.update(w),Ee=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Oe.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Oe.copy(xe.boundingSphere.center)),Oe.applyMatrix4(w.matrixWorld).applyMatrix4(_e)),Array.isArray(Ee)){let Ce=xe.groups;for(let He=0,Ie=Ce.length;He<Ie;He++){let De=Ce[He],xt=Ee[De.materialIndex];xt&&xt.visible&&x.push(w,xe,xt,k,Oe.z,De)}}else Ee.visible&&x.push(w,xe,Ee,k,Oe.z,null)}}let ce=w.children;for(let xe=0,Ee=ce.length;xe<Ee;xe++)xn(ce[xe],D,k,H)}function Fc(w,D,k,H){let B=w.opaque,ce=w.transmissive,xe=w.transparent;m.setupLightsView(k),$===!0&&ke.setGlobalState(_.clippingPlanes,k),ce.length>0&&gu(B,ce,D,k),H&&pe.viewport(E.copy(H)),B.length>0&&er(B,D,k),ce.length>0&&er(ce,D,k),xe.length>0&&er(xe,D,k),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function gu(w,D,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;let ce=Le.isWebGL2;ye===null&&(ye=new Fn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Bs:Jn,minFilter:Mn,samples:ce?4:0})),_.getDrawingBufferSize(Ne),ce?ye.setSize(Ne.x,Ne.y):ye.setSize(zr(Ne.x),zr(Ne.y));let xe=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(ee),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear();let Ee=_.toneMapping;_.toneMapping=jn,er(w,k,H),T.updateMultisampleRenderTarget(ye),T.updateRenderTargetMipmap(ye);let Ce=!1;for(let He=0,Ie=D.length;He<Ie;He++){let De=D[He],xt=De.object,Kt=De.geometry,At=De.material,Tn=De.group;if(At.side===Mt&&xt.layers.test(H.layers)){let ut=At.side;At.side=Ct,At.needsUpdate=!0,Bc(xt,k,H,Kt,At,Tn),At.side=ut,At.needsUpdate=!0,Ce=!0}}Ce===!0&&(T.updateMultisampleRenderTarget(ye),T.updateRenderTargetMipmap(ye)),_.setRenderTarget(xe),_.setClearColor(ee,N),_.toneMapping=Ee}function er(w,D,k){let H=D.isScene===!0?D.overrideMaterial:null;for(let B=0,ce=w.length;B<ce;B++){let xe=w[B],Ee=xe.object,Ce=xe.geometry,He=H===null?xe.material:H,Ie=xe.group;Ee.layers.test(k.layers)&&Bc(Ee,D,k,Ce,He,Ie)}}function Bc(w,D,k,H,B,ce){w.onBeforeRender(_,D,k,H,B,ce),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,D,k,H,w,ce),B.transparent===!0&&B.side===Mt&&B.forceSinglePass===!1?(B.side=Ct,B.needsUpdate=!0,_.renderBufferDirect(k,D,H,B,w,ce),B.side=vn,B.needsUpdate=!0,_.renderBufferDirect(k,D,H,B,w,ce),B.side=Mt):_.renderBufferDirect(k,D,H,B,w,ce),w.onAfterRender(_,D,k,H,B,ce)}function tr(w,D,k){D.isScene!==!0&&(D=Ae);let H=ze.get(w),B=m.state.lights,ce=m.state.shadowsArray,xe=B.state.version,Ee=ge.getParameters(w,B.state,ce,D,k),Ce=ge.getProgramCacheKey(Ee),He=H.programs;H.environment=w.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(w.isMeshStandardMaterial?z:S).get(w.envMap||H.environment),He===void 0&&(w.addEventListener("dispose",re),He=new Map,H.programs=He);let Ie=He.get(Ce);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===xe)return kc(w,Ee),Ie}else Ee.uniforms=ge.getUniforms(w),w.onBuild(k,Ee,_),w.onBeforeCompile(Ee,_),Ie=ge.acquireProgram(Ee,Ce),He.set(Ce,Ie),H.uniforms=Ee.uniforms;let De=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=ke.uniform),kc(w,Ee),H.needsLights=yu(w),H.lightsStateVersion=xe,H.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function zc(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=ts.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function kc(w,D){let k=ze.get(w);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function xu(w,D,k,H,B){D.isScene!==!0&&(D=Ae),T.resetTextureUnits();let ce=D.fog,xe=H.isMeshStandardMaterial?D.environment:null,Ee=M===null?_.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:bt,Ce=(H.isMeshStandardMaterial?z:S).get(H.envMap||xe),He=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ie=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!k.morphAttributes.position,xt=!!k.morphAttributes.normal,Kt=!!k.morphAttributes.color,At=jn;H.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(At=_.toneMapping);let Tn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ut=Tn!==void 0?Tn.length:0,Ve=ze.get(H),ba=m.state.lights;if($===!0&&(oe===!0||w!==v)){let tn=w===v&&H.id===C;ke.setState(H,w,tn)}let mt=!1;H.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==ba.state.version||Ve.outputColorSpace!==Ee||B.isBatchedMesh&&Ve.batching===!1||!B.isBatchedMesh&&Ve.batching===!0||B.isInstancedMesh&&Ve.instancing===!1||!B.isInstancedMesh&&Ve.instancing===!0||B.isSkinnedMesh&&Ve.skinning===!1||!B.isSkinnedMesh&&Ve.skinning===!0||B.isInstancedMesh&&Ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ve.instancingColor===!1&&B.instanceColor!==null||Ve.envMap!==Ce||H.fog===!0&&Ve.fog!==ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ke.numPlanes||Ve.numIntersection!==ke.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==Ie||Ve.morphTargets!==De||Ve.morphNormals!==xt||Ve.morphColors!==Kt||Ve.toneMapping!==At||Le.isWebGL2===!0&&Ve.morphTargetsCount!==ut)&&(mt=!0):(mt=!0,Ve.__version=H.version);let li=Ve.currentProgram;mt===!0&&(li=tr(H,D,B));let Hc=!1,Ms=!1,Sa=!1,Nt=li.getUniforms(),hi=Ve.uniforms;if(pe.useProgram(li.program)&&(Hc=!0,Ms=!0,Sa=!0),H.id!==C&&(C=H.id,Ms=!0),Hc||v!==w){Nt.setValue(F,"projectionMatrix",w.projectionMatrix),Nt.setValue(F,"viewMatrix",w.matrixWorldInverse);let tn=Nt.map.cameraPosition;tn!==void 0&&tn.setValue(F,Oe.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&Nt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Nt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Ms=!0,Sa=!0)}if(B.isSkinnedMesh){Nt.setOptional(F,B,"bindMatrix"),Nt.setOptional(F,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(Le.floatVertexTextures?(tn.boneTexture===null&&tn.computeBoneTexture(),Nt.setValue(F,"boneTexture",tn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Nt.setOptional(F,B,"batchingTexture"),Nt.setValue(F,"batchingTexture",B._matricesTexture,T));let Ea=k.morphAttributes;if((Ea.position!==void 0||Ea.normal!==void 0||Ea.color!==void 0&&Le.isWebGL2===!0)&&Xe.update(B,k,li),(Ms||Ve.receiveShadow!==B.receiveShadow)&&(Ve.receiveShadow=B.receiveShadow,Nt.setValue(F,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(hi.envMap.value=Ce,hi.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),Ms&&(Nt.setValue(F,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&_u(hi,Sa),ce&&H.fog===!0&&ae.refreshFogUniforms(hi,ce),ae.refreshMaterialUniforms(hi,H,Y,V,ye),ts.upload(F,zc(Ve),hi,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ts.upload(F,zc(Ve),hi,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Nt.setValue(F,"center",B.center),Nt.setValue(F,"modelViewMatrix",B.modelViewMatrix),Nt.setValue(F,"normalMatrix",B.normalMatrix),Nt.setValue(F,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let tn=H.uniformsGroups;for(let wa=0,vu=tn.length;wa<vu;wa++)if(Le.isWebGL2){let Gc=tn[wa];et.update(Gc,li),et.bind(Gc,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function _u(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function yu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,D,k){ze.get(w.texture).__webglTexture=D,ze.get(w.depthTexture).__webglTexture=k;let H=ze.get(w);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,D){let k=ze.get(w);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,k=0){M=w,R=D,A=k;let H=!0,B=null,ce=!1,xe=!1;if(w){let Ce=ze.get(w);Ce.__useDefaultFramebuffer!==void 0?(pe.bindFramebuffer(F.FRAMEBUFFER,null),H=!1):Ce.__webglFramebuffer===void 0?T.setupRenderTarget(w):Ce.__hasExternalTextures&&T.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);let He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let Ie=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?B=Ie[D][k]:B=Ie[D],ce=!0):Le.isWebGL2&&w.samples>0&&T.useMultisampledRTT(w)===!1?B=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[k]:B=Ie,E.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else E.copy(j).multiplyScalar(Y).floor(),L.copy(te).multiplyScalar(Y).floor(),U=le;if(pe.bindFramebuffer(F.FRAMEBUFFER,B)&&Le.drawBuffers&&H&&pe.drawBuffers(w,B),pe.viewport(E),pe.scissor(L),pe.setScissorTest(U),ce){let Ce=ze.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ce.__webglTexture,k)}else if(xe){let Ce=ze.get(w.texture),He=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.__webglTexture,k||0,He)}C=-1},this.readRenderTargetPixels=function(w,D,k,H,B,ce,xe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){pe.bindFramebuffer(F.FRAMEBUFFER,Ee);try{let Ce=w.texture,He=Ce.format,Ie=Ce.type;if(He!==sn&&ue.convert(He)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let De=Ie===Bs&&(be.has("EXT_color_buffer_half_float")||Le.isWebGL2&&be.has("EXT_color_buffer_float"));if(Ie!==Jn&&ue.convert(Ie)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ie===Un&&(Le.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!De){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-H&&k>=0&&k<=w.height-B&&F.readPixels(D,k,H,B,ue.convert(He),ue.convert(Ie),ce)}finally{let Ce=M!==null?ze.get(M).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Ce)}}},this.copyFramebufferToTexture=function(w,D,k=0){let H=Math.pow(2,-k),B=Math.floor(D.image.width*H),ce=Math.floor(D.image.height*H);T.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,w.x,w.y,B,ce),pe.unbindTexture()},this.copyTextureToTexture=function(w,D,k,H=0){let B=D.image.width,ce=D.image.height,xe=ue.convert(k.format),Ee=ue.convert(k.type);T.setTexture2D(k,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment),D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,w.x,w.y,B,ce,xe,Ee,D.image.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,w.x,w.y,D.mipmaps[0].width,D.mipmaps[0].height,xe,D.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,H,w.x,w.y,xe,Ee,D.image),H===0&&k.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),pe.unbindTexture()},this.copyTextureToTexture3D=function(w,D,k,H,B=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ce=w.max.x-w.min.x+1,xe=w.max.y-w.min.y+1,Ee=w.max.z-w.min.z+1,Ce=ue.convert(H.format),He=ue.convert(H.type),Ie;if(H.isData3DTexture)T.setTexture3D(H,0),Ie=F.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)T.setTexture2DArray(H,0),Ie=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let De=F.getParameter(F.UNPACK_ROW_LENGTH),xt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Kt=F.getParameter(F.UNPACK_SKIP_PIXELS),At=F.getParameter(F.UNPACK_SKIP_ROWS),Tn=F.getParameter(F.UNPACK_SKIP_IMAGES),ut=k.isCompressedTexture?k.mipmaps[B]:k.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,ut.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,w.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,w.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,w.min.z),k.isDataTexture||k.isData3DTexture?F.texSubImage3D(Ie,B,D.x,D.y,D.z,ce,xe,Ee,Ce,He,ut.data):k.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(Ie,B,D.x,D.y,D.z,ce,xe,Ee,Ce,ut.data)):F.texSubImage3D(Ie,B,D.x,D.y,D.z,ce,xe,Ee,Ce,He,ut),F.pixelStorei(F.UNPACK_ROW_LENGTH,De),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,At),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Tn),B===0&&H.generateMipmaps&&F.generateMipmap(Ie),pe.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){R=0,A=0,M=null,pe.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Yo?"display-p3":"srgb",t.unpackColorSpace=Ze.workingColorSpace===ha?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===je?Mi:Gh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Mi?je:bt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ro=class extends Hs{};Ro.prototype.isWebGL1Renderer=!0;var Zr=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ho,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ht=new P,wi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bn=class extends $t{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qi,Ts=new P,Yi=new P,$i=new P,Ki=new Me,As=new Me,tu=new Ue,Er=new P,Rs=new P,wr=new P,lh=new Me,eo=new Me,hh=new Me,zn=class extends dt{constructor(e=new bn){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new us(t,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new wi(n,3,0,!1)),qi.setAttribute("uv",new wi(n,2,3,!1))}this.geometry=qi,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),tu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-$i.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Tr(Er.set(-.5,-.5,0),$i,a,Yi,i,r),Tr(Rs.set(.5,-.5,0),$i,a,Yi,i,r),Tr(wr.set(.5,.5,0),$i,a,Yi,i,r),lh.set(0,0),eo.set(1,0),hh.set(1,1);let o=e.ray.intersectTriangle(Er,Rs,wr,!1,Ts);if(o===null&&(Tr(Rs.set(-.5,.5,0),$i,a,Yi,i,r),eo.set(0,1),o=e.ray.intersectTriangle(Er,wr,Rs,!1,Ts),o===null))return;let c=e.ray.origin.distanceTo(Ts);c<e.near||c>e.far||t.push({distance:c,point:Ts.clone(),uv:_i.getInterpolation(Ts,Er,Rs,wr,lh,eo,hh,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Tr(s,e,t,n,i,r){Ki.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(As.x=r*Ki.x-i*Ki.y,As.y=i*Ki.x+r*Ki.y):As.copy(Ki),s.copy(e),s.x+=As.x,s.y+=As.y,s.applyMatrix4(tu)}var uh=new P,dh=new it,fh=new it,T0=new P,ph=new Ue,Ar=new P,to=new Qt,mh=new Ue,no=new os,jr=class extends me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$c,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ar),this.boundingBox.expandByPoint(Ar)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ar),this.boundingSphere.expandByPoint(Ar)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(i),e.ray.intersectsSphere(to)!==!1&&(mh.copy(i).invert(),no.copy(e.ray).applyMatrix4(mh),!(this.boundingBox!==null&&no.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$c?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;dh.fromBufferAttribute(i.attributes.skinIndex,e),fh.fromBufferAttribute(i.attributes.skinWeight,e),uh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=fh.getComponent(r);if(a!==0){let o=dh.getComponent(r);ph.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(T0.copy(uh).applyMatrix4(ph),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Vs=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Co=class extends Pt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=vt,u=vt,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gh=new Ue,A0=new Ue,Jr=class s{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:A0;gh.multiplyMatrices(o,t[r]),gh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Co(t,e,e,sn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Vs),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ti=class extends ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Ue,xh=new Ue,Rr=[],_h=new Yt,R0=new Ue,Cs=new me,Ps=new Qt,ds=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,R0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),_h.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(_h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Ps.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zi),xh.multiplyMatrices(n,Zi),Cs.matrixWorld=xh,Cs.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){let c=Rr[a];c.instanceId=r,c.object=this,t.push(c)}Rr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ws=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yh=new P,vh=new P,Mh=new Ue,io=new os,Cr=new Qt,fs=class extends dt{constructor(e=new gt,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)yh.fromBufferAttribute(t,i-1),vh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yh.distanceTo(vh);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;Mh.copy(i).invert(),io.copy(e.ray).applyMatrix4(Mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new P,u=new P,h=new P,d=new P,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let f=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let _=f,b=y-1;_<b;_+=p){let R=g.getX(_),A=g.getX(_+1);if(l.fromBufferAttribute(m,R),u.fromBufferAttribute(m,A),io.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(d);C<e.near||C>e.far||t.push({distance:C,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let _=f,b=y-1;_<b;_+=p){if(l.fromBufferAttribute(m,_),u.fromBufferAttribute(m,_+1),io.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(d);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},bh=new P,Sh=new P,Qr=class extends fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)bh.fromBufferAttribute(t,i),Sh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bh.distanceTo(Sh);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ti=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eh=new Ue,Po=new os,Pr=new Qt,Lr=new P,Ai=class extends dt{constructor(e=new gt,t=new ti){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;Eh.copy(i).invert(),Po.copy(e.ray).applyMatrix4(Eh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);Lr.fromBufferAttribute(h,m),wh(Lr,m,c,i,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p;g<x;g++)Lr.fromBufferAttribute(h,g),wh(Lr,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wh(s,e,t,n,i,r,a){let o=Po.distanceSqToPoint(s);if(o<t){let c=new P;Po.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var fn=class extends Pt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xs=class s extends gt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,u=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class s extends gt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,x=[],m=n/2,f=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(p,2));function y(){let b=new P,R=new P,A=0,M=(t-e)/n;for(let C=0;C<=r;C++){let v=[],E=C/r,L=E*(t-e)+e;for(let U=0;U<=i;U++){let ee=U/i,N=ee*c+o,O=Math.sin(N),V=Math.cos(N);R.x=L*O,R.y=-E*n+m,R.z=L*V,h.push(R.x,R.y,R.z),b.set(O,M,V).normalize(),d.push(b.x,b.y,b.z),p.push(ee,1-E),v.push(g++)}x.push(v)}for(let C=0;C<i;C++)for(let v=0;v<r;v++){let E=x[v][C],L=x[v+1][C],U=x[v+1][C+1],ee=x[v][C+1];u.push(E,L,ee),u.push(L,U,ee),A+=6}l.addGroup(f,A,0),f+=A}function _(b){let R=g,A=new Me,M=new P,C=0,v=b===!0?e:t,E=b===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),g++;let L=g;for(let U=0;U<=i;U++){let N=U/i*c+o,O=Math.cos(N),V=Math.sin(N);M.x=v*V,M.y=m*E,M.z=v*O,h.push(M.x,M.y,M.z),d.push(0,E,0),A.x=O*.5+.5,A.y=V*.5*E+.5,p.push(A.x,A.y),g++}for(let U=0;U<i;U++){let ee=R+U,N=L+U;b===!0?u.push(N,N+1,ee):u.push(N+1,N,ee),C+=3}l.addGroup(f,C,b===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ta=class s extends en{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ps=class s extends gt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new P,b=new P,R=new P;for(let A=0;A<t.length;A+=3)p(t[A+0],_),p(t[A+1],b),p(t[A+2],R),c(_,b,R,y)}function c(y,_,b,R){let A=R+1,M=[];for(let C=0;C<=A;C++){M[C]=[];let v=y.clone().lerp(b,C/A),E=_.clone().lerp(b,C/A),L=A-C;for(let U=0;U<=L;U++)U===0&&C===A?M[C][U]=v:M[C][U]=v.clone().lerp(E,U/L)}for(let C=0;C<A;C++)for(let v=0;v<2*(A-C)-1;v++){let E=Math.floor(v/2);v%2===0?(d(M[C][E+1]),d(M[C+1][E]),d(M[C][E])):(d(M[C][E+1]),d(M[C+1][E+1]),d(M[C+1][E]))}}function l(y){let _=new P;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function u(){let y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;a.push(b,1-R)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){let _=a[y+0],b=a[y+2],R=a[y+4],A=Math.max(_,b,R),M=Math.min(_,b,R);A>.9&&M<.1&&(_<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,_){let b=y*3;_.x=e[b+0],_.y=e[b+1],_.z=e[b+2]}function g(){let y=new P,_=new P,b=new P,R=new P,A=new Me,M=new Me,C=new Me;for(let v=0,E=0;v<r.length;v+=9,E+=6){y.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),A.set(a[E+0],a[E+1]),M.set(a[E+2],a[E+3]),C.set(a[E+4],a[E+5]),R.copy(y).add(_).add(b).divideScalar(3);let L=m(R);x(A,E+0,y,L),x(M,E+2,_,L),x(C,E+4,b,L)}}function x(y,_,b,R){R<0&&y.x===1&&(a[_]=y.x-1),b.x===0&&b.z===0&&(a[_]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},ni=class s extends ps{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var qs=class s extends ps{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},na=class s extends ps{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ms=class s extends gt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/i,p=new P,g=new Me;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=h*Math.cos(f),p.y=h*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let f=0;f<n;f++){let y=f+m,_=y,b=y+n+1,R=y+n+2,A=y+1;o.push(_,b,A),o.push(b,R,A)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Lt=class s extends gt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new P,d=new P,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],_=f/n,b=0;f===0&&a===0?b=.5/t:f===n&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let A=R/t;h.x=-e*Math.cos(i+A*r)*Math.sin(a+_*o),h.y=e*Math.cos(a+_*o),h.z=e*Math.sin(i+A*r)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(A+b,1-_),y.push(l++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let _=u[f][y+1],b=u[f][y],R=u[f+1][y],A=u[f+1][y+1];(f!==0||a>0)&&p.push(_,b,A),(f!==n-1||c<Math.PI)&&p.push(b,R,A)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ia=class s extends ps{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var $e=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ir(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function C0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function P0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Th(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function nu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var ii=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:r=e,o=2*t-n;break;case bl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ml:a=e,c=2*n-t;break;case bl:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,b=p*m-p*x;for(let R=0;R!==o;++R)r[R]=f*a[u+R]+y*a[l+R]+_*a[c+R]+b*a[h+R];return r}},Io=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},No=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rs:t=this.InterpolantFactoryMethodDiscrete;break;case bi:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return bi;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&C0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=bi;var si=class extends on{};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=rs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends on{};sa.prototype.ValueTypeName="color";var kn=class extends on{};kn.prototype.ValueTypeName="number";var Do=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let u=l+o;l!==u;l+=4)Jt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Sn=class extends on{InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};Sn.prototype.ValueTypeName="quaternion";Sn.prototype.DefaultInterpolation=bi;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends on{};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=rs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends on{};Hn.prototype.ValueTypeName="vector";var ra=class{constructor(e,t=-1,n,i=cd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=dn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(I0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(on.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=P0(c);c=Th(c,1,u),l=Th(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new kn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,g,x){if(p.length!==0){let m=[],f=[];nu(p,m,f,g),m.length!==0&&x.push(new h(d,m,f))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let _=d[g];m.push(_.time),f.push(_.morphTarget===x?1:0)}i.push(new kn(".morphTargetInfluence["+x+"]",m,f))}c=p.length*a}else{let p=".bones["+t[h].name+"]";n(Hn,p+".position",d,"pos",i),n(Sn,p+".quaternion",d,"rot",i),n(Hn,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function L0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kn;case"vector":case"vector2":case"vector3":case"vector4":return Hn;case"color":return sa;case"quaternion":return Sn;case"bool":case"boolean":return si;case"string":return ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function I0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=L0(s.type);if(s.times===void 0){let t=[],n=[];nu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Uo=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},N0=new Uo,Gn=class{constructor(e){this.manager=e!==void 0?e:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Gn.DEFAULT_MATERIAL_NAME="__DEFAULT";var In={},Oo=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends Gn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(In[e]!==void 0){In[e].push({onLoad:t,onProgress:n,onError:i});return}In[e]=[],In[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=In[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){h.read().then(({done:_,value:b})=>{if(_)f.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,M=u.length;A<M;A++){let C=u[A];C.onProgress&&C.onProgress(R)}f.enqueue(b),y()}})}}});return new Response(m)}else throw new Oo(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Kn.add(e,l);let u=In[e];delete In[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=In[e];if(u===void 0)throw this.manager.itemError(e),l;delete In[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Fo=class extends Gn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=zs("img");function c(){u(),Kn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ri=class extends Gn{constructor(e){super(e)}load(e,t,n,i){let r=new Pt,a=new Fo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},gs=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var so=new Ue,Ah=new P,Rh=new P,$s=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),so.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(so),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(so)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=class extends $s{constructor(){super(new yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xs=class extends gs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ch=new Ue,Ls=new P,ro=new P,zo=class extends $s{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),ro.copy(n.position),ro.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ro),n.updateMatrixWorld(),i.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch)}},pn=class extends gs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ko=class extends $s{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new ko}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_s=class extends gs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ai=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var aa=class extends Gn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kn.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Kn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Kn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(e,c),r.manager.itemStart(e)}};var oa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ph();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ph(){return(typeof performance>"u"?Date:performance).now()}var Zo="\\[\\]\\.:\\/",D0=new RegExp("["+Zo+"]","g"),jo="[^"+Zo+"]",U0="[^"+Zo.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",jo),F0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),k0=new RegExp("^"+O0+F0+B0+z0+"$"),H0=["material","materials","bones","map"],Ho=class{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=k0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);H0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Ho;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Go);function Qo(s,e){if(e===Hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ks||e===la){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ks)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var da=class extends Gn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ac(t)}),this.register(function(t){return new mc(t)}),this.register(function(t){return new gc(t)}),this.register(function(t){return new xc(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new lc(t)}),this.register(function(t){return new hc(t)}),this.register(function(t){return new uc(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new dc(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new pc(t)}),this.register(function(t){return new fc(t)}),this.register(function(t){return new ic(t)}),this.register(function(t){return new _c(t)}),this.register(function(t){return new yc(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ai.extractUrlBase(e);a=ai.resolveURL(l,this.path)}else a=ai.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ys(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ou){try{a[qe.KHR_BINARY_GLTF]=new vc(e)}catch(h){i&&i(h);return}r=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ac(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:a[h]=new sc;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new Mc(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[h]=new bc;break;case qe.KHR_MESH_QUANTIZATION:a[h]=new Sc;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function G0(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ic=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new we(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],bt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new mn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new pn(u),l.distance=h;break;case"spot":l=new xs(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},sc=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(e,t,n){let i=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],bt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,je))}return Promise.all(i)}},rc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ac=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(r)}},oc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},cc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],bt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,je)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},lc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},hc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(o[0],o[1],o[2],bt),Promise.all(r)}},uc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},dc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(o[0],o[1],o[2],bt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,je)),Promise.all(r)}},fc=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},pc=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:an}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},mc=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},gc=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xc=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_c=class{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,i.mode,i.filter),p})})}else return null}},yc=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==cn.TRIANGLES&&l.mode!==cn.TRIANGLE_STRIP&&l.mode!==cn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(let g of h){let x=new Ue,m=new P,f=new Jt,y=new P(1,1,1),_=new ds(g.geometry,g.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),_.setMatrixAt(b,x.compose(m,f,y));for(let b in c)if(b==="_COLOR_0"){let R=c[b];_.instanceColor=new Ti(R.array,R.itemSize,R.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);dt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},ou="glTF",Zs=12,iu={JSON:1313821514,BIN:5130562},vc=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ou)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Zs,r=new DataView(e,Zs),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===iu.JSON){let l=new Uint8Array(e,Zs+a,o);this.content=n.decode(l)}else if(c===iu.BIN){let l=Zs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=wc[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=wc[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],p=vs[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(p)},o,l,bt,d)})})}},bc=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Sc=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},fa=class extends ii{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,p=d*h,g=e*l,x=g-l,m=-2*p+3*d,f=p-d,y=1-m,_=f-d+h;for(let b=0;b!==o;b++){let R=a[x+b+o],A=a[x+b+c]*u,M=a[g+b+o],C=a[g+b]*u;r[b]=y*R+_*A+m*M+f*C}return r}},V0=new Jt,Ec=class extends fa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return V0.fromArray(r).normalize().toArray(r),r}},cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},su={9728:vt,9729:Vt,9984:Dr,9985:Xo,9986:Is,9987:Mn},ru={33071:Wt,33648:Fs,10497:rn},ec={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W0={CUBICSPLINE:void 0,LINEAR:bi,STEP:rs},tc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X0(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),s.DefaultMaterial}function Ci(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q0(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Y0(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $0(s){let e,t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nc(t.attributes):e=s.indices+":"+nc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+nc(s.targets[n]);return e}function nc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function K0(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Z0=new Ue,Ac=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Ri(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ci(r,o,i),ci(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(ai.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=ec[i.type],o=vs[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new ct(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ec[i.type],l=vs[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==h){let f=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,_=t.cache.get(y);_||(x=new l(o,f*p,i.count*p/u),_=new us(x,p/u),t.cache.add(y,_)),m=new wi(_,c,d%p/u,g)}else o===null?x=new l(i.count*c):x=new l(o,d,i.count*c),m=new ct(x,c,g);if(i.sparse!==void 0){let f=ec.SCALAR,y=vs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,R=new y(a[1],_,i.sparse.count*f),A=new l(a[2],b,i.sparse.count*c);o!==null&&(m=new ct(m.array.slice(),m.itemSize,m.normalized));for(let M=0,C=R.length;M<C;M++){let v=R[M];if(m.setX(v,A[M*c]),c>=2&&m.setY(v,A[M*c+1]),c>=3&&m.setZ(v,A[M*c+2]),c>=4&&m.setW(v,A[M*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=su[d.magFilter]||Vt,u.minFilter=su[d.minFilter]||Mn,u.wrapS=ru[d.wrapS]||rn,u.wrapT=ru[d.wrapT]||rn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Pt(x);m.needsUpdate=!0,d(m)}),t.load(ai.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),h.userData.mimeType=a.mimeType||K0(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ti,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ws,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $e}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){let h=i[qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],bt),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,je)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Mt);let u=r.alphaMode||tc.OPAQUE;if(u===tc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===tc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ft&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ft&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ft){let h=r.emissiveFactor;o.emissive=new we().setRGB(h[0],h[1],h[2],bt)}return r.emissiveTexture!==void 0&&a!==ft&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,je)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ci(i,h,r),h})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return au(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=$0(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=au(new gt,l,t),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?X0(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],m=a[p],f,y=l[p];if(m.mode===cn.TRIANGLES||m.mode===cn.TRIANGLE_STRIP||m.mode===cn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new jr(x,y):new me(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===cn.TRIANGLE_STRIP?f.geometry=Qo(f.geometry,la):m.mode===cn.TRIANGLE_FAN&&(f.geometry=Qo(f.geometry,Ks));else if(m.mode===cn.LINES)f=new Qr(x,y);else if(m.mode===cn.LINE_STRIP)f=new fs(x,y);else if(m.mode===cn.LINE_LOOP)f=new ea(x,y);else if(m.mode===cn.POINTS)f=new Ai(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Y0(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ci(f,r),m.extensions&&Ci(i,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Ci(i,h[0],r),h[0];let d=new Ye;r.extensions&&Ci(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yt(Xh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Ue;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let p=i.channels[h],g=i.samplers[p.sampler],x=p.target,m=x.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],x=h[3],m=h[4],f=[];for(let y=0,_=d.length;y<_;y++){let b=d[y],R=p[y],A=g[y],M=x[y],C=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let v=n._createAnimationTracks(b,R,A,M,C);if(v)for(let E=0;E<v.length;E++)f.push(v[E])}return new ra(r,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,Z0)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Vs:l.length>1?u=new Ye:l.length===1?u=l[0]:u=new dt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ci(u,r),r.extensions&&Ci(n,u,r),r.matrix!==void 0){let h=new Ue;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ye;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&Ci(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,p]of i.associations)(d instanceof $t||d instanceof Pt)&&h.set(d,p);return u.traverse(d=>{let p=i.associations.get(d);p!=null&&h.set(d,p)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];oi[r.path]===oi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(oi[r.path]){case oi.weights:l=kn;break;case oi.rotation:l=Sn;break;case oi.position:case oi.scale:l=Hn;break;default:switch(n.itemSize){case 1:l=kn;break;case 2:case 3:default:l=Hn;break}break}let u=i.interpolation!==void 0?W0[i.interpolation]:bi,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let g=new l(c[d]+"."+oi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Sn?Ec:fa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function j0(s,e,t){let n=e.attributes,i=new Yt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let u=Tc(vs[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Tc(vs[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Qt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function au(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=wc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ze.workingColorSpace!==bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),ci(s,e),j0(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?q0(s,e.targets,t):s})}var Ft=Math.PI/180,J0=Math.PI*2,cu=[{id:"mercury",name:"\u6C34\u661F",en:"Mercury",model:"mercury_4878.glb",color:"#b9b2a8",a:.387,e:.2056,i:7,om:48.3,w:29.1,L0:252.25,period:.2408,R:2440,tilt:.03,ang:2},{id:"venus",name:"\u91D1\u661F",en:"Venus",model:"venus_12103.glb",color:"#e8cf9a",a:.723,e:.0068,i:3.39,om:76.7,w:54.9,L0:181.98,period:.6152,R:6052,tilt:177.4,ang:3},{id:"earth",name:"\u5730\u7403",en:"Earth",model:"earth_12756.glb",color:"#7fb6ff",a:1,e:.0167,i:0,om:0,w:102.9,L0:100.46,period:1,R:6371,tilt:23.44,ang:4.2},{id:"mars",name:"\u706B\u661F",en:"Mars",model:"mars.jpg",color:"#e08a5a",tex:!0,a:1.524,e:.0934,i:1.85,om:49.6,w:286.5,L0:355.45,period:1.8808,R:3390,tilt:25.19,ang:2.6},{id:"jupiter",name:"\u6728\u661F",en:"Jupiter",model:"jupiter_142984.glb",color:"#d9b08c",a:5.203,e:.0489,i:1.3,om:100.5,w:273.9,L0:34.4,period:11.862,R:69911,tilt:3.13,ang:3.6},{id:"saturn",name:"\u571F\u661F",en:"Saturn",model:"saturn_120536.glb",color:"#e6d3a8",a:9.537,e:.0565,i:2.49,om:113.7,w:339.4,L0:50.08,period:29.457,R:58232,tilt:26.73,ang:4.4},{id:"uranus",name:"\u5929\u738B\u661F",en:"Uranus",model:"uranus_51118.glb",color:"#9fe6e8",a:19.19,e:.0463,i:.77,om:74,w:96.9,L0:314.04,period:84.011,R:25362,tilt:97.77,ang:2.2},{id:"neptune",name:"\u6D77\u738B\u661F",en:"Neptune",model:"neptune_49528.glb",color:"#6f9dff",a:30.07,e:.0086,i:1.77,om:131.8,w:273.2,L0:304.88,period:164.79,R:24622,tilt:28.32,ang:2.2}];function ma(s=new Date){return s.getTime()/864e5+24405875e-1-2451545}function lu(s,e){let t=360/(s.period*365.25),n=(s.L0+t*e-(s.om+s.w))*Ft,i=n;for(let m=0;m<8;m++)i-=(i-s.e*Math.sin(i)-n)/(1-s.e*Math.cos(i));let r=Math.cos(i)-s.e,a=Math.sqrt(1-s.e*s.e)*Math.sin(i),o=Math.atan2(a,r),c=s.a*(1-s.e*Math.cos(i)),l=o+s.w*Ft,u=Math.cos(l),h=Math.sin(l),d=Math.cos(s.om*Ft),p=Math.sin(s.om*Ft),g=Math.cos(s.i*Ft),x=Math.sin(s.i*Ft);return[c*(d*u-p*h*g),c*(d*h*g+p*u),c*h*x]}var uu=1495978707e-1,pa=23.4392911*Ft;function Q0(s){let e=s/36525,t=(218.3164477+481267.88123421*e-.0015786*e*e)*Ft,n=(297.8501921+445267.1114034*e-.0018819*e*e)*Ft,i=(357.5291092+35999.0502909*e-1536e-7*e*e)*Ft,r=(134.9633964+477198.8675055*e+.0087414*e*e)*Ft,a=(93.272095+483202.0175233*e-.0036539*e*e)*Ft,o=6.289*Math.sin(r)+1.274*Math.sin(2*n-r)+.658*Math.sin(2*n)+.214*Math.sin(2*r)-.186*Math.sin(i)-.114*Math.sin(2*a)+.059*Math.sin(2*n-2*r)+.057*Math.sin(2*n-i-r)+.053*Math.sin(2*n+r)+.046*Math.sin(2*n-i)-.041*Math.sin(i-r)-.035*Math.sin(n)-.031*Math.sin(i+r)-.015*Math.sin(2*n-2*a)+.011*Math.sin(r-2*a),c=5.128*Math.sin(a)+.281*Math.sin(r+a)+.278*Math.sin(r-a)+.173*Math.sin(2*n-a)+.055*Math.sin(2*n-r+a)+.046*Math.sin(2*n-r-a)+.033*Math.sin(2*n+a)+.017*Math.sin(2*r+a),l=385000.56-20905*Math.cos(r)-3699*Math.cos(2*n-r)-2956*Math.cos(2*n)-570*Math.cos(2*r)+246*Math.cos(2*r-2*n)-205*Math.cos(i-2*n)-171*Math.cos(r+2*n)-152*Math.cos(r+i-2*n),u=t+o*Ft,h=c*Ft,d=l/uu;return[d*Math.cos(h)*Math.cos(u),d*Math.cos(h)*Math.sin(u),d*Math.sin(h)]}function ex(s){return[s[0],s[1]*Math.cos(pa)-s[2]*Math.sin(pa),s[1]*Math.sin(pa)+s[2]*Math.cos(pa)]}function hu(s){let e=ex(s),t=Math.hypot(e[0],e[1],e[2]);return{ra:Math.atan2(e[1],e[0]),dec:Math.asin(e[2]/t),dist:t}}function Rc(s){let e=lu(cu[2],s),t=Q0(s),n=[e[0]+t[0],e[1]+t[1],e[2]+t[2]],i=[];for(let a of cu){let o=lu(a,s),c=[o[0]-n[0],o[1]-n[1],o[2]-n[2]],l=hu(c);i.push({...a,...l,angReal:2*Math.atan(a.R/(l.dist*uu))/Ft})}let r=hu([-n[0],-n[1],-n[2]]);return{bodies:i,sun:r,moon:n}}function Cc(s,e,t,n){let i=t*Ft,r=n,a=Math.sin(e)*Math.sin(i)+Math.cos(e)*Math.cos(i)*Math.cos(r),o=Math.asin(Math.max(-1,Math.min(1,a))),c=-Math.cos(e)*Math.sin(r),l=Math.sin(e)*Math.cos(i)-Math.cos(e)*Math.cos(r)*Math.sin(i),u=Math.atan2(c,l);return u<0&&(u+=J0),{alt:o,az:u}}var tx=1737400,En=null,Pc=null;function It(s,e,t=0){let n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453123;return n-Math.floor(n)}function Lc(s,e,t=0){let n=Math.floor(s),i=Math.floor(e),r=s-n,a=e-i,o=r*r*(3-2*r),c=a*a*(3-2*a),l=It(n,i,t),u=It(n+1,i,t),h=It(n,i+1,t),d=It(n+1,i+1,t);return(l*(1-o)+u*o)*(1-c)+(h*(1-o)+d*o)*c}function js(s,e,t=4,n=0){let i=0,r=.5,a=1;for(let o=0;o<t;o++)i+=r*(Lc(s*a,e*a,n+o)-.5),r*=.5,a*=2.03;return i}function nx(s=128,e=3){let t=document.createElement("canvas");t.width=t.height=s;let n=t.getContext("2d"),i=n.createImageData(s,s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let c=(a*s+o)*4,l=128+(Lc(o*.22,a*.22,e)-.5)*90+(Lc(o*.9,a*.9,e+1)-.5)*40;i.data[c]=i.data[c+1]=i.data[c+2]=l,i.data[c+3]=255}n.putImageData(i,0,0);let r=new fn(t);return r.wrapS=r.wrapT=rn,r}function ix(s,e=1){let t=s.image,n=t.width,i=t.height,r=document.createElement("canvas");r.width=n,r.height=i;let a=r.getContext("2d"),o=a.createImageData(n,i),c=t.getContext("2d").getImageData(0,0,n,i).data,l=(h,d)=>c[((d+i)%i*n+(h+n)%n)*4]/255;for(let h=0;h<i;h++)for(let d=0;d<n;d++){let p=(l(d+1,h)-l(d-1,h))*e,g=(l(d,h+1)-l(d,h-1))*e,x=(h*n+d)*4;o.data[x]=(-p*.5+.5)*255,o.data[x+1]=(g*.5+.5)*255,o.data[x+2]=255,o.data[x+3]=255}a.putImageData(o,0,0);let u=new fn(r);return u.wrapS=u.wrapT=rn,u}var W={suit:new $e({color:15198700,roughness:.82,metalness:.04}),suitShade:new $e({color:12172998,roughness:.9}),visor:new $e({color:2825480,roughness:.18,metalness:.9,emissive:7031312,emissiveIntensity:.28}),pack:new $e({color:14146270,roughness:.78}),dark:new $e({color:2764598,roughness:.7,metalness:.4}),metal:new $e({color:12107977,roughness:.38,metalness:.82}),gold:new $e({color:14198337,roughness:.3,metalness:.9}),white:new $e({color:15922422,roughness:.6}),black:new $e({color:1316635,roughness:.5}),orange:new $e({color:14185260,roughness:.65}),glass:new $e({color:9425128,roughness:.15,metalness:.2,transparent:!0,opacity:.35}),solar:new $e({color:1715013,roughness:.35,metalness:.55,emissive:727603,emissiveIntensity:.2}),ice:new $e({color:10478847,roughness:.2,metalness:.1,emissive:1928326,emissiveIntensity:.35,transparent:!0,opacity:.88}),h3:new $e({color:15255927,roughness:.8,emissive:5915152,emissiveIntensity:.3}),rock:new $e({color:9275261,roughness:.95}),darkrock:new $e({color:5656649,roughness:.95}),rare:new $e({color:11701759,roughness:.4,emissive:3808619,emissiveIntensity:.4}),glow:new ft({color:16765562})};function fe(s,e,t,n,i=0,r=0,a=0){let o=new me(new Si(s,e,t),n);return o.position.set(i,r,a),o.castShadow=o.receiveShadow=!0,o}function Je(s,e,t,n,i=14,r=0,a=0,o=0){let c=new me(new en(s,e,t,i),n);return c.position.set(r,a,o),c.castShadow=c.receiveShadow=!0,c}function Js(s,e,t=0,n=0,i=0){let r=new me(new Lt(s,20,14),e);return r.position.set(t,n,i),r.castShadow=r.receiveShadow=!0,r}function sx(){let s=new Ye;for(let y of[-1,1]){let _=fe(.24,.13,.38,W.dark,y*.16,.065,.05);s.add(_);let b=fe(.25,.04,.39,W.black,y*.16,.02,.05);s.add(b)}let e=new Ye;e.position.set(-.17,.86,0);let t=new Ye;t.position.set(.17,.86,0);let n=y=>{let _=Je(.145,.13,.4,W.suit,12,0,-.2,0);y.add(_)},i=new Ye;i.position.set(0,-.4,0);let r=new Ye;r.position.set(0,-.4,0),n(e),n(t);let a=y=>{let _=Je(.13,.115,.38,W.suitShade,12,0,-.19,0);y.add(_);let b=Js(.14,W.suit,0,0,.02);y.add(b)};a(i),a(r),e.add(i),t.add(r),s.add(e,t);let o=fe(.5,.24,.32,W.suitShade,0,.96,0);s.add(o);let c=Je(.275,.315,.56,W.suit,16,0,1.3,0);c.scale.z=.82,s.add(c);let l=fe(.48,.3,.24,W.suitShade,0,1.46,.09);s.add(l);let u=fe(.26,.16,.05,W.dark,0,1.46,.23);s.add(u);for(let y=0;y<3;y++)s.add(fe(.04,.04,.02,W.glow,-.08+y*.08,1.5,.26));let h=fe(.5,.66,.26,W.pack,0,1.36,-.29);s.add(h),s.add(fe(.54,.1,.3,W.dark,0,1.7,-.29)),s.add(fe(.08,.34,.08,W.metal,.17,1.1,-.44)),s.add(fe(.05,.18,.05,W.orange,-.18,1.24,-.44));let d=Js(.275,W.white,0,1.86,.015);s.add(d);let p=new me(new Lt(.252,24,16,-1.15,2.3,.55,1.15),W.visor);p.position.set(0,1.86,.03),p.rotation.x=.08,s.add(p),s.add(fe(.1,.08,.07,W.metal,.25,1.94,.08));let g=Js(.032,W.glow,.25,1.94,.12);s.add(g);let x=y=>{let _=new Ye;_.position.set(y*.35,1.6,0);let b=Je(.105,.095,.34,W.suit,12,0,-.17,0);_.add(b),_.add(Js(.115,W.suit,0,0,0));let R=new Ye;return R.position.set(0,-.32,0),R.add(Je(.095,.085,.3,W.suitShade,12,0,-.15,0)),R.add(Js(.1,W.orange,0,-.32,.01)),_.add(R),{up:_,fore:R}},m=x(-1),f=x(1);return s.add(m.up,f.up),s.userData={armL:m.up,armR:f.up,legL:e,legR:t,foreL:m.fore,foreR:f.fore,shinL:i,shinR:r},s.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),s}function fu(){let s=new Ye;s.add(fe(3.2,.16,2,W.dark,0,.62,0)),s.add(fe(2.9,.1,1.85,W.gold,0,.72,0));let e=fe(2.35,.5,1.55,W.white,0,.98,.02);s.add(e),s.add(fe(2,.12,.9,W.suitShade,0,1.24,-.18));for(let a of[-.55,.55])s.add(fe(.52,.1,.45,W.dark,a,1.3,.18)),s.add(fe(.52,.46,.08,W.dark,a,1.54,.4));s.add(fe(.9,.3,.18,W.metal,0,1.32,-.52)),s.add(fe(.34,.16,.03,W.glow,0,1.36,-.61)),s.add(fe(.2,.16,.1,W.glow,-.72,.98,-.78)),s.add(fe(.2,.16,.1,W.glow,.72,.98,-.78));let t=Je(.035,.035,1.5,W.metal,8,.95,1.85,-.55);s.add(t),s.add(fe(.3,.22,.26,W.dark,.95,2.62,-.55)),s.add(fe(.12,.12,.12,W.visor,.95,2.62,-.7)),s.add(Je(.015,.015,.8,W.metal,5,.95,2.55,-.95));let n=fe(2.15,.05,1,W.solar,0,1.62,.55);n.rotation.x=-.18,s.add(n),s.add(fe(.1,.18,.1,W.metal,0,1.48,.55)),s.add(fe(1.9,.12,.95,W.metal,0,.88,.92)),s.add(fe(.55,.38,.45,W.orange,-.62,1.1,.92)),s.add(fe(.55,.38,.45,W.suitShade,.62,1.1,.92));let i=[],r=.47;return[[-1.02,.86],[0,.92],[1.02,.86]].forEach(([a,o])=>{[-1,1].forEach(c=>{let l=new me(new en(r,r,.3,18),W.dark);l.rotation.z=Math.PI/2,l.position.set(a,r,o*c),l.userData.spin=!0,i.push(l),s.add(l);let u=new me(new en(.18,.18,.32,12),W.metal);u.rotation.z=Math.PI/2,u.position.copy(l.position),s.add(u),s.add(fe(.72,.1,.42,W.suitShade,a,r+.34,o*c))})}),s.userData={wheels:i,panel:n},s.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0)}),s}function rx(){let s=new Ye,e=Je(1.9,2.1,.5,W.gold,8,0,.55,0);s.add(e);let t=Je(1.55,1.8,1.35,W.metal,8,0,1.45,0);s.add(t);let n=Je(1.2,1.45,.55,W.gold,8,0,2.35,0);s.add(n);let i=fe(1.5,1.15,1.5,W.white,0,3,0);s.add(i);let r=fe(1.1,.5,.06,W.visor,0,3.18,.75);s.add(r),s.add(fe(.9,.18,.9,W.metal,0,3.7,0));for(let c=0;c<4;c++){let l=Math.PI/4+c*Math.PI/2,u=Je(.07,.07,2.2,W.metal,6,Math.cos(l)*1.7,1,Math.sin(l)*1.7);u.rotation.z=Math.cos(l)*.35,u.rotation.x=-Math.sin(l)*.35,s.add(u),s.add(Je(.3,.34,.12,W.gold,10,Math.cos(l)*2.35,.06,Math.sin(l)*2.35))}for(let c=0;c<5;c++)s.add(fe(.5,.05,.05,W.metal,.6,.35+c*.28,1.55));s.add(fe(.06,1.4,.06,W.metal,.35,1,1.55)),s.add(fe(.06,1.4,.06,W.metal,.85,1,1.55));let a=new me(new Lt(.55,16,8,0,Math.PI*2,0,Math.PI/2),W.white);a.rotation.x=-1.1,a.position.set(-1.1,3.4,-.8),s.add(a);let o=new Ye;return o.add(Je(.03,.03,1.7,W.metal,5,0,.85,0)),o.add(fe(.76,.46,.02,W.white,.4,1.42,0)),o.position.set(2.5,0,1.5),s.add(o),s.userData={dish:a,flag:o},s.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),s}function ax(s){let e=new Ye;if(s==="solar"){e.add(fe(3.8,.12,2.3,W.metal,0,.18,0));let t=fe(3.5,.06,2,W.solar,0,1,0);t.rotation.x=-.42,e.add(t);for(let n=0;n<3;n++)e.add(fe(.06,.85,.06,W.metal,-1.5+n*1.5,.55,-.3));e.add(Je(.1,.1,.9,W.metal,6,0,.6,.9))}else if(s==="batterybank"){e.add(fe(2,1,1.9,W.dark,0,.6,0));for(let t=0;t<4;t++)e.add(fe(.4,.55,.06,W.glow,-.7+t*.45,.9,.98));for(let t=0;t<4;t++)e.add(fe(.4,.55,.06,W.glow,-.7+t*.45,.9,-.98));e.add(fe(2.1,.08,2,W.metal,0,1.15,0))}else if(s==="o2plant")e.add(Je(1,1.1,1.4,W.white,12,0,.75,0)),e.add(Je(.45,.45,2.1,W.metal,10,-.6,1.9,0)),e.add(Je(.45,.45,1.7,W.metal,10,.6,1.7,0)),e.add(fe(1.4,.5,.3,W.dark,0,1.9,.95)),e.add(fe(.24,.24,.05,W.glow,.35,2,1.12)),e.add(fe(.24,.24,.05,W.glow,-.35,2,1.12));else if(s==="habitat"){let t=new me(new en(1.9,1.9,4.2,18,1,!1,0,Math.PI),W.white);t.rotation.z=Math.PI/2,t.position.set(0,.35,0),t.scale.set(1,1,.8),e.add(t),e.add(fe(4.3,.25,3.1,W.metal,0,.14,0)),e.add(Je(.55,.55,.22,W.glass,12,1.4,1.3,1.5)),e.add(fe(.9,.9,.12,W.dark,-1.6,1.3,1.6)),e.add(Je(.12,.12,.9,W.metal,6,0,2.4,.4)),e.add(fe(.7,.08,.5,W.solar,0,2.86,.4))}else if(s==="storage")e.add(fe(2.3,1.5,1.7,W.white,0,.85,0)),e.add(fe(2.35,.1,1.75,W.metal,0,1.65,0)),e.add(fe(.06,.55,1.2,W.dark,.9,.9,0)),e.add(fe(.5,.3,.02,W.glow,-.6,1,.87));else if(s==="drillrig"){e.add(fe(2.2,.3,2.2,W.dark,0,.2,0));for(let n=0;n<4;n++){let i=Math.PI/4+n*Math.PI/2;e.add(Je(.06,.06,3.6,W.metal,6,Math.cos(i)*.85,1.9,Math.sin(i)*.85))}e.add(fe(2,.18,2,W.metal,0,3.7,0));let t=Je(.13,.1,2.6,W.gold,8,0,2.4,0);e.add(t),e.add(Je(.35,.35,.5,W.orange,10,0,3.9,0)),e.userData.spin=t}else if(s==="comms"){e.add(Je(.4,.55,.6,W.dark,10,0,.35,0)),e.add(Je(.1,.1,3.4,W.metal,8,0,2,0));let t=new me(new Lt(1.35,24,12,0,Math.PI*2,0,Math.PI/2.2),W.white);t.rotation.x=-1.15,t.rotation.z=0,t.position.set(0,3.6,.2),e.add(t),e.add(Je(.05,.05,1.1,W.metal,6,0,3.7,1)),e.add(fe(.15,.15,.15,W.glow,0,4.2,1.35))}else if(s==="greenhouse"){e.add(Je(1.35,1.35,2,W.glass,14,0,1.15,0)),e.add(Je(1.45,1.45,.16,W.metal,14,0,.15,0)),e.add(Je(1.45,1.45,.16,W.metal,14,0,2.15,0));for(let t=0;t<6;t++){let n=fe(.06,.7,.06,new $e({color:5212746,roughness:.9}),Math.cos(t)*.7,.75,Math.sin(t)*.7);n.rotation.z=.12,e.add(n)}e.add(fe(.8,.08,.5,W.solar,1.3,2.4,0))}else if(s==="beacon"){e.add(Je(.24,.3,.22,W.dark,8,0,.12,0)),e.add(Je(.045,.06,2.9,W.metal,6,0,1.6,0));let t=new me(new Lt(.16,10,8),W.glow);t.position.set(0,3.05,0),e.add(t),e.userData.light=t}else if(s==="rover")return fu();return e.traverse(t=>{t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)}),e}var ga={regolith:{color:10263186,r:1.1,label:"\u6708\u58E4"},ilmenite:{color:7170659,r:1.2,label:"\u949B\u94C1\u77FF"},ice:{color:9430783,r:1,label:"\u6C34\u51B0"},helium3:{color:16765803,r:1.1,label:"\u6C26-3"},sample:{color:13154202,r:1.3,label:"\u5CA9\u6837"},rareEarth:{color:13081599,r:1,label:"\u7A00\u571F"},basalt:{color:7040885,r:1.2,label:"\u7384\u6B66\u5CA9"},anorthosite:{color:14146530,r:1.25,label:"\u659C\u957F\u5CA9"}};function du(s,e=1){let t=new Ye,n=ga[s]||ga.regolith,i=a=>It(e,a,7);if(s==="ice"){for(let o=0;o<5;o++){let c=new me(new ta(.28+i(o)*.2,.7+i(o+3)*.8,5),W.ice);c.position.set((i(o+5)-.5)*1.7,.3+i(o+6)*.3,(i(o+7)-.5)*1.7),c.rotation.set(i(o+8)*.5,i(o+9)*3,i(o+10)*.5),c.castShadow=!0,t.add(c)}let a=new pn(7329535,.35,8);a.position.y=1,t.add(a)}else if(s==="helium3"){let a=new me(new Lt(1.15,14,8,0,Math.PI*2,0,Math.PI/2),W.h3);a.scale.y=.45,a.castShadow=!0,t.add(a);for(let o=0;o<4;o++){let c=new me(new qs(.16,0),W.glow);c.position.set((i(o)-.5)*1.4,.45+i(o+2)*.25,(i(o+3)-.5)*1.4),t.add(c)}}else if(s==="ilmenite")for(let a=0;a<6;a++){let o=new me(new ni(.34+i(a)*.36,0),W.darkrock);o.position.set((i(a+1)-.5)*1.8,.18+i(a+4)*.3,(i(a+5)-.5)*1.8),o.rotation.set(i(a)*3,i(a+2)*3,0),o.castShadow=!0,t.add(o)}else if(s==="sample"){let a=new me(new ni(1.05,0),W.rock);a.scale.set(1.2,.65,1),a.position.y=.4,a.castShadow=!0,t.add(a);let o=new me(new en(.09,.09,1.4,8),W.metal);o.rotation.z=.5,o.position.set(.4,.75,.2),t.add(o)}else if(s==="basalt")for(let a=0;a<5;a++){let o=new me(new ni(.3+i(a)*.3,0),W.darkrock);o.position.set((i(a+1)-.5)*1.9,.16+i(a+2)*.22,(i(a+4)-.5)*1.9),o.rotation.set(i(a)*2,i(a+3)*3,0),o.castShadow=!0,t.add(o)}else if(s==="anorthosite"){let a=new me(new ni(.85,0),W.rock);a.scale.set(1.1,.7,1),a.position.y=.34,a.castShadow=!0,t.add(a);for(let o=0;o<4;o++){let c=new me(new ia(.22,0),W.rock);c.position.set((i(o)-.5)*2,.2+i(o+2)*.2,(i(o+3)-.5)*2),t.add(c)}}else if(s==="rareEarth")for(let a=0;a<5;a++){let o=new me(new na(.22+i(a)*.2,0),W.rare);o.position.set((i(a+1)-.5)*1.5,.3+i(a+2)*.5,(i(a+3)-.5)*1.5),o.rotation.set(i(a)*2,i(a+4)*3,0),o.castShadow=!0,t.add(o)}else{let a=new me(new Lt(1.05,12,8,0,Math.PI*2,0,Math.PI/2),W.rock);a.scale.y=.32,a.castShadow=!0,t.add(a);for(let o=0;o<3;o++){let c=new me(new ni(.12,0),W.darkrock);c.position.set((i(o)-.5)*1.2,.3,(i(o+1)-.5)*1.2),t.add(c)}}let r=new me(new ms(1.45,1.55,28),new ft({color:n.color,transparent:!0,opacity:0,side:Mt}));return r.rotation.x=-Math.PI/2,r.position.y=.05,t.add(r),t.userData={type:s,cfg:n,ring:r,label:n.label},t}var xa=class{constructor(e){this.renderer=e,this.clock=new oa,this.menu=null,this.surface=null,this.t=0,this.stars=null,this.tmp=new P,this._texCache={}}async showMenu(e){this.disposeSurface(),this.scene=new Gs,this.camera=new yt(38,innerWidth/innerHeight,.1,200),this.camera.position.set(1.15,.5,5.4),this.scene.add(new _s(10070715,.55));let t=new mn(16774112,4.4);t.position.set(-5,2.5,4),this.scene.add(t);let n=new mn(7329535,1.1);n.position.set(5,-2,-4),this.scene.add(n);let i=this.makeStarSky(2600);this.scene.add(i),this.stars=i;let a=(await new Promise((l,u)=>{let h=new XMLHttpRequest;h.open("GET","assets/moon.glb",!0),h.responseType="arraybuffer",h.onprogress=d=>{d.lengthComputable&&e&&e(d.loaded/d.total*.8)},h.onload=()=>{if(h.status!==200&&h.status!==0)return u(new Error("moon.glb HTTP "+h.status));try{new da().parse(h.response,"",d=>l(d),d=>u(d))}catch(d){u(d)}},h.onerror=()=>u(new Error("moon.glb \u8BFB\u53D6\u5931\u8D25")),h.send()})).scene;a.traverse(l=>{l.isMesh&&(l.material.metalness=0,l.material.roughness=.92,l.material.map&&(l.material.map.anisotropy=4,l.material.map.colorSpace=je))});let c=new Yt().setFromObject(a).getSize(new P).length()/2;return a.scale.setScalar(1.28/c),a.rotation.y=-1.9,a.rotation.z=.12,this.moonModel=a,this.moonPivot=new Ye,this.moonPivot.add(a),this.moonPivot.position.x=1.15,this.scene.add(this.moonPivot),e&&e(1),this.menuScene=this.scene,this.scene}makeStarSky(e=2500){let t=new Ri().load("assets/starmap.jpg");t.colorSpace=je,t.anisotropy=4;let n=new ft({map:t,side:Ct,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),i=new me(new Lt(e,64,32),n);return i.rotation.set(Math.PI/2,1.2,0),n.color.setHex(16777215),i.renderOrder=-1e3,i.frustumCulled=!1,i}async ensureSkyAssets(){if(En)return En;if(Pc)return Pc;let e=(f,y=!0)=>new Promise(_=>{let b=new Image;b.onload=()=>{let R=new fn(b);R.colorSpace=y?je:qt,R.anisotropy=8,R.wrapS=rn,R.minFilter=Mn,_(R)},b.onerror=()=>_(null),b.src=f}),t=(f,y,_={})=>{let b=new Ye,R=new Lt(1,256,128),A=new $e({map:y,color:_.color||16777215,roughness:_.roughness??.94,metalness:0,bumpMap:_.bump?y:null,bumpScale:_.bump||0,emissive:_.emissive||0,emissiveMap:_.emissiveMap||null,emissiveIntensity:_.emissiveIntensity||0}),M=new me(R,A);return M.frustumCulled=!1,M.layers.set(1),_.order&&(M.renderOrder=_.order),b.add(M),b.userData={mat:A,mesh:M,id:f},b},n=(f,y,_=512)=>{let b=[],R=[],A=[];for(let C=0;C<=_;C++){let v=C/_*Math.PI*2,E=Math.cos(v),L=Math.sin(v);b.push(E*f,0,L*f,E*y,0,L*y),R.push(0,C/_,1,C/_)}for(let C=0;C<_;C++){let v=C*2;A.push(v,v+1,v+2,v+1,v+3,v+2)}let M=new gt;return M.setAttribute("position",new Qe(b,3)),M.setAttribute("uv",new Qe(R,2)),M.setIndex(A),M.computeVertexNormals(),M},i="assets/planets_hd/",r=["earth","mercury","venus","jupiter","saturn","uranus","neptune","mars","sun"],a=await Promise.all(r.map(f=>e(i+"low_"+f+".jpg"))),[o,c]=await Promise.all([e(i+"low_earth_clouds.png"),e(i+"low_earth_night.jpg")]),l=await e(i+"saturn_ring.png"),u={};r.forEach((f,y)=>u[f]=a[y]);let h=new Ye;{let f=t("earth",u.earth,{roughness:.82,emissive:16767392,emissiveMap:c,emissiveIntensity:.22});h.add(f);let y=new me(new Lt(1.006,192,96),new $e({color:16777215,alphaMap:o,transparent:!0,opacity:.94,roughness:1,metalness:0,depthWrite:!1}));y.name="earth-clouds",y.layers.set(1),y.frustumCulled=!1,y.renderOrder=2,h.add(y);let _=new me(new Lt(1.035,128,64),new ft({color:6725119,transparent:!0,opacity:.22,side:Ct,depthWrite:!1,blending:Qn,toneMapped:!1}));_.layers.set(1),_.frustumCulled=!1,_.renderOrder=1,h.add(_),h.userData={surfMat:f.userData.mat,cloudMat:y.material,clouds:y}}let d={earth:h,mercury:t("mercury",u.mercury,{bump:.018}),venus:t("venus",u.venus,{color:16769720,bump:.006}),jupiter:t("jupiter",u.jupiter,{roughness:.98}),mars:t("mars",u.mars,{bump:.02}),uranus:t("uranus",u.uranus,{color:13168895,roughness:.9}),neptune:t("neptune",u.neptune,{color:12178687,roughness:.9})};{let f=t("saturn",u.saturn,{color:16773583,roughness:.95}),y=new me(n(1.24,2.27),new $e({map:l,transparent:!0,opacity:.95,side:Mt,roughness:1,metalness:0,depthWrite:!1,alphaTest:.02}));y.layers.set(1),y.frustumCulled=!1,y.renderOrder=1,f.add(y),d.saturn=f}let p=new Ye;{let f=new me(new Lt(1,192,96),new ft({map:u.sun,toneMapped:!1}));f.layers.set(1),f.frustumCulled=!1,p.add(f),p.userData={mat:f.material,mesh:f}}let g=(()=>{let f=document.createElement("canvas");f.width=f.height=128;let y=f.getContext("2d"),_=y.createRadialGradient(64,64,4,64,64,64);return _.addColorStop(0,"rgba(255,255,255,.95)"),_.addColorStop(.28,"rgba(255,244,214,.55)"),_.addColorStop(.62,"rgba(255,214,150,.16)"),_.addColorStop(1,"rgba(255,190,110,0)"),y.fillStyle=_,y.fillRect(0,0,128,128),new fn(f)})(),x={earth:async()=>{let[f,y,_,b]=await Promise.all([e(i+"earth_day.jpg"),e(i+"earth_clouds.png"),e(i+"earth_normal.jpg"),e(i+"earth_night.jpg")]),R=d.earth.userData;return f&&(R.surfMat.map=f),b&&(R.surfMat.emissiveMap=b),_&&(R.surfMat.normalMap=_,R.surfMat.normalScale.set(.9,.9)),y&&(R.cloudMat.alphaMap=y),R.surfMat.needsUpdate=!0,R.cloudMat.needsUpdate=!0,[f,y,_,b].filter(Boolean)},sun:async()=>{let f=await e(i+"sun.jpg");return f&&(d.sun.userData.mat.map=f),d.sun.userData.mat.needsUpdate=!0,[f].filter(Boolean)}};["mercury","venus","jupiter","mars","saturn","uranus","neptune"].forEach(f=>{x[f]=async()=>{let y=await e(i+f+".jpg");if(!y)return;let _=d[f].userData.mat;return _.map=y,_.bumpMap&&(_.bumpMap=y),_.needsUpdate=!0,[y]}});let m={earth:()=>{let f=d.earth.userData;f.surfMat.map=u.earth,f.surfMat.normalMap=null,f.surfMat.emissiveMap=c,f.cloudMat.alphaMap=o,f.surfMat.needsUpdate=f.cloudMat.needsUpdate=!0},sun:()=>{let f=d.sun.userData.mat;f.map=u.sun,f.needsUpdate=!0}};return["mercury","venus","jupiter","mars","saturn","uranus","neptune"].forEach(f=>{m[f]=()=>{let y=d[f].userData.mat;y.map=u[f],y.bumpMap&&(y.bumpMap=u[f]),y.needsUpdate=!0}}),En={sun:p,earth:h,mercury:d.mercury,venus:d.venus,jupiter:d.jupiter,saturn:d.saturn,uranus:d.uranus,neptune:d.neptune,mars:d.mars,glowTex:g,hd:x,reset:m},Pc}buildSky(e){let t=En;if(!t||!this.skyGroup)return;let n=9e3;this.skyDist=n,this.skyBodies=[],this.realSky=!0,this.epochDays=ma(new Date),this.orbitDays=this.orbitDays||0,this.skyBase=Rc(this.epochDays+this.orbitDays);let i=this.skyBase.bodies;for(let l of i){let u=l.id==="mars"?t.mars.clone(!0):t[l.id].clone(!0),h=new Ye,d=new Ye,p=new Ye;d.rotation.z=-(l.tilt||0)*Math.PI/180,d.add(p),p.add(u),h.add(d);let g=n*Math.tan((l.ang||.5)*Math.PI/360);if(h.scale.setScalar(g),l.id==="venus"){let x=new zn(new bn({color:16769184,transparent:!0,opacity:.22,depthWrite:!1,blending:Qn,map:t.glowTex}));x.scale.set(2.4,2.4,1),h.add(x)}{let x=document.createElement("canvas");x.width=192,x.height=64;let m=x.getContext("2d");m.font='600 50px "PingFang SC","Noto Sans SC",sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillStyle="rgba(225,236,247,.9)",m.fillText(l.name,96,33);let f=new fn(x);f.colorSpace=je;let y=new zn(new bn({map:f,transparent:!0,depthWrite:!1,opacity:.88}));y.layers.set(1),y.position.set(0,-2.7,0),y.scale.set(2.6,.85,1),h.add(y);var r=y}this.skyGroup.add(h),this.skyBodies.push({...l,group:h,spin:p,label:r,D:n,radius:g,phase:1.4+l.ang*2,idx:this.skyBodies.length})}let a=new Ye;a.add(t.sun.clone(!0));let o=new zn(new bn({map:t.glowTex,color:16773583,transparent:!0,opacity:.95,depthWrite:!1,blending:Qn}));o.scale.set(5.2,5.2,1);let c=new zn(new bn({map:t.glowTex,color:16757859,transparent:!0,opacity:.45,depthWrite:!1,blending:Qn}));c.scale.set(13,13,1),a.add(o,c),a.scale.setScalar(7e3*Math.tan(.62*Math.PI/360)),this.sunModel=a,this.skyGroup.add(a)}refreshOrbit(){if(!this.epochDays)return;let e=this.realSky?ma(new Date):this.epochDays+(this.orbitDays||0),t=Rc(e);this.skyBase=t,(this.skyBodies||[]).forEach(n=>{let i=t.bodies.find(r=>r.id===n.id);i&&(n.ra=i.ra,n.dec=i.dec,n.dist=i.dist)}),this._orbitStamp=performance.now()}stepOrbit(e){this.orbitDemo&&(this.orbitDays=(this.orbitDays||0)+e/2,(!this._orbitStamp||performance.now()-this._orbitStamp>350)&&this.refreshOrbit())}async loadPlanetHD(e){if(!(!En||!En.hd||!En.hd[e])){this._hdP=this._hdP||{},this._hdTex=this._hdTex||{};for(let t in this._hdTex)t!==e&&this._hdTex[t]&&(this._hdTex[t].forEach(n=>{try{n.dispose()}catch{}}),En.reset[t]&&En.reset[t](),delete this._hdTex[t],delete this._hdP[t]);return this._hdP[e]||(this._hdP[e]=En.hd[e]().then(t=>(this._hdTex[e]=t||[],t)).catch(()=>{})),this._hdP[e]}}updateSky(e){if(!this.skyGroup||!this.playerPos)return;this.stepOrbit(e),this.stars&&!this.skyViewTarget&&(this.stars.visible=(this.camera.fov||62)>28),this.skyGroup.position.copy(this.playerPos);let t=this.sunAz||0;this.skyYaw==null&&(this.skyYaw=(this.camYaw||0)+.45-(t+Math.PI));for(let n of this.skyBodies||[]){let r=((Number.isFinite(this.timePhase)?this.timePhase:.36)*24-12)*15*Math.PI/180,a=Cc(n.ra,n.dec,this.site.lat,r+this.skyBase.sun.ra-n.ra),o=a.az,c=a.alt,l=Math.cos(c);if(n.group.visible=c>-.02,n.group.position.set(Math.sin(o)*l*n.D,Math.sin(c)*n.D,Math.cos(o)*l*n.D),n.az=o,n.elDeg=c*180/Math.PI,n.label){let d=Math.max(.18,(this.camera.fov||62)/62);n.label.scale.set(2.6*d,.85*d,1)}let u={mercury:1407.6,venus:-5832.5,earth:23.93,mars:24.62,jupiter:9.92,saturn:10.66,uranus:-17.24,neptune:16.11},h=2*Math.PI*24/((u[n.id]||24)*960);if(n.spin.rotation.y+=e*h*1.5,n.id==="earth"){let d=n.spin.children[0],p=d&&d.getObjectByName&&d.getObjectByName("earth-clouds");p&&(p.rotation.y+=e*.012)}if(n.az=o,n.elDeg=c*180/Math.PI,n.label){let d=Math.max(.18,(this.camera.fov||62)/62);n.label.scale.set(2.6*d,.85*d,1)}}if(this.skyFill){this.skyFill.position.copy(this.camera.position);let n=new P;this.camera.getWorldDirection(n),this.skyFill.target.position.copy(this.camera.position).addScaledVector(n,100),this.skyFill.target.updateMatrixWorld()}this.sunModel&&this.sunDir&&this.sunModel.position.copy(this.sunDir).multiplyScalar(7e3)}makeStars(e,t){let n=new gt,i=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e);for(let l=0;l<e;l++){let u=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1),d=t*(.75+Math.random()*.25);i[l*3]=Math.sin(h)*Math.cos(u)*d,i[l*3+1]=Math.cos(h)*d,i[l*3+2]=Math.sin(h)*Math.sin(u)*d;let p=.72+Math.random()*.28,g=.8+Math.random()*.2;r[l*3]=g,r[l*3+1]=g*(.95+Math.random()*.05),r[l*3+2]=g*(.92+Math.random()*.08),a[l]=Math.random()<.06?2.4:Math.random()<.2?1.6:1}n.setAttribute("position",new ct(i,3)),n.setAttribute("color",new ct(r,3)),n.setAttribute("size",new ct(a,1));let o=new ti({size:1.7,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1}),c=new Ai(n,o);return c.frustumCulled=!1,this.stars=c,c}async enterSite(e,t,n={}){this.disposeMenu();let i=new Gs;this.scene=i,i.fog=new Zr(461328,7e-5);let r=new yt(62,innerWidth/innerHeight,.08,42e3);this.camera=r,r.layers.enable(1),this.dem=t,this.size=3e4,this.site=e,this.nodes=[],this.buildings=[],this.footprints=[],this.dust=[],this.sun=new mn(16774370,3.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);let a=this.sun.shadow.camera;a.near=1,a.far=900,a.left=-160,a.right=160,a.top=160,a.bottom=-160,this.sun.shadow.bias=-6e-4,this.sun.layers.enable(1),i.add(this.sun,this.sun.target),this.skyFill=new mn(13623551,1.6),this.skyFill.layers.set(1),i.add(this.skyFill,this.skyFill.target),this.planetAmbient=new _s(12571886,.26),this.planetAmbient.layers.set(1),i.add(this.planetAmbient),this.planetSun=new mn(16774888,2.9),this.planetSun.layers.set(1),i.add(this.planetSun,this.planetSun.target),this.earthLight=new mn(7315408,.3),this.earthLight.position.set(1,.25,-.3),i.add(this.earthLight),i.add(new _s(4610156,.38)),this.playerLight=new pn(12375274,0,12,2),i.add(this.playerLight),this.headlamp=new xs(16773846,0,60,.55,.45,1.2),this.headlamp.castShadow=!1,i.add(this.headlamp,this.headlamp.target),this.skyGroup=new Ye,i.add(this.skyGroup),this.stars=this.makeStarSky(14e3),this.skyGroup.add(this.stars),this.earth=null,this.sunDisc=null,await this.ensureSkyAssets(),this.buildSky(i),this.buildTerrain(),this.mapBase=null,this.buildPois(e),this.lander=rx();let o=-e.spawn.x,c=-e.spawn.z,l=this.heightAt(o,c);this.lander.position.set(o,l-.15,c),this.lander.rotation.y=e.spawn.rot||0,i.add(this.lander),this.astronaut=sx();let u=(e.spawn.rot||0)+Math.PI*.5;return this.playerPos=new P(o+Math.sin(u)*20,0,c+Math.cos(u)*20),this.playerPos.y=this.heightAt(this.playerPos.x,this.playerPos.z),this.astronaut.position.copy(this.playerPos),i.add(this.astronaut),this.rover=null,this.scatterRocks(),this.genNodes(e),this.initDust(),this.camYaw=Math.atan2(o-this.playerPos.x,c-this.playerPos.z),this.camPitch=-.05,this.camDist=10.5,this.camMode=2,this.updateCamera(0,!0),this}disposeMenu(){this.menuScene,this.scene,this.moonModel&&this.moonModel.traverse(e=>{e.isMesh&&e.geometry?.dispose?.()}),this.scene=null}disposeSurface(){this.surfaceScene&&(this.surfaceScene.traverse(e=>{e.isMesh&&(e.geometry?.dispose?.(),e.material&&!Array.isArray(e.material)&&e.material.map?.dispose?.())}),this.surfaceScene=null)}makeEarth(){let e=new Ri().load("assets/earth.png");e.colorSpace=je;let t=new bn({map:e,transparent:!0,depthWrite:!1,opacity:.96}),n=new zn(t);return n.scale.set(84,84,1),n}makeSunDisc(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,244,214,.95)"),n.addColorStop(.55,"rgba(255,220,150,.25)"),n.addColorStop(1,"rgba(255,200,120,0)"),t.fillStyle=n,t.fillRect(0,0,128,128);let i=new fn(e),r=new zn(new bn({map:i,transparent:!0,depthWrite:!1,blending:Qn}));return r.scale.set(58,58,1),r}heightRaw(e,t){let n=this.dem,i=n.cx+e/n.res,r=n.cy-t/n.res,a=Math.max(0,Math.min(n.n-1,i)),o=Math.max(0,Math.min(n.n-1,r)),c=Math.floor(a),l=Math.floor(o),u=Math.min(n.n-1,c+1),h=Math.min(n.n-1,l+1),d=a-c,p=o-l,g=(x,m)=>n.data[m*n.n+x]*.5-n.centerH;return(g(c,l)*(1-d)+g(u,l)*d)*(1-p)+(g(c,h)*(1-d)+g(u,h)*d)*p}heightAt(e,t){let n=this.dem,i=n.cx+e/n.res,r=n.cy-t/n.res,a=Math.max(0,Math.min(n.n-1,i)),o=Math.max(0,Math.min(n.n-1,r)),c=Math.floor(a),l=Math.floor(o),u=Math.min(n.n-1,c+1),h=Math.min(n.n-1,l+1),d=a-c,p=o-l,g=(f,y)=>n.data[y*n.n+f]*.5-n.centerH,x=(g(c,l)*(1-d)+g(u,l)*d)*(1-p)+(g(c,h)*(1-d)+g(u,h)*d)*p,m=js(e*.0022,t*.0022,4,11)*4.2+js(e*.011,t*.011,3,23)*.85+js(e*.05,t*.05,2,31)*.18;return x+m}addLandmark(e){if(!e)return;let t=new Ye,n=e.x,i=e.z,r=this.heightAt(n,i);t.position.set(n,r,i);let a=Je(.035,.035,2.6,W.metal,8,0,1.3,0);t.add(a);let o=fe(.9,.55,.02,W.orange,.45,2.35,0);t.add(o);let c=new me(new ms(3.6,4.1,40),new ft({color:16758085,transparent:!0,opacity:.35,side:Mt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.05,t.add(c);let l=new me(new en(.5,.5,26,12,1,!0),new ft({color:16758085,transparent:!0,opacity:.1,side:Mt,depthWrite:!1}));l.position.y=13,t.add(l),this.scene.add(t),this.landmarkObj=t}addFootprint(e,t,n){this.footprints||(this.footprints=[]);let i=new Xs(.16,10),r=new ft({color:3092268,transparent:!0,opacity:.42,depthWrite:!1}),a=new me(i,r);if(a.rotation.x=-Math.PI/2,a.rotation.z=n,a.scale.set(1,1.55,1),a.position.set(e,this.heightAt(e,t)+.03,t),this.scene.add(a),this.footprints.push(a),this.footprints.length>140){let o=this.footprints.shift();this.scene.remove(o),o.geometry.dispose(),o.material.dispose()}}scatterRocks(){let e=new qs(1,0),t=new $e({color:9145224,roughness:.95,metalness:.02,flatShading:!0}),n=170,i=new ds(e,t,n),r=new Ue,a=new Jt,o=new P,c=new P,l=this.playerPos,u=0;for(let h=0;h<n*3&&u<n;h++){let d=12+Math.pow(It(h,3,41),.6)*320,p=It(h,7,43)*Math.PI*2,g=l.x+Math.cos(p)*d,x=l.z+Math.sin(p)*d;if(Math.hypot(g-l.x,x-l.z)<10)continue;let m=.22+Math.pow(It(h,11,47),2.2)*1.5;o.set(g,this.heightAt(g,x)+m*.35,x),a.setFromEuler(new cs(It(h,13,51)*3.14,It(h,17,53)*3.14,It(h,19,59)*3.14)),c.set(m*(.8+It(h,23,61)*.6),m*(.55+It(h,29,67)*.6),m*(.8+It(h,31,71)*.6)),r.compose(o,a,c),i.setMatrixAt(u++,r)}i.count=u,i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1,this.scene.add(i),this.rocks=i}demNormalTexture(){let e=this.dem,t=e.n,n=document.createElement("canvas");n.width=t,n.height=t;let i=n.getContext("2d"),r=i.createImageData(t,t),a=e.res,o=1.35,c=(u,h)=>e.data[h*t+u]*.5-e.centerH;for(let u=0;u<t;u++)for(let h=0;h<t;h++){let d=Math.max(0,h-1),p=Math.min(t-1,h+1),g=Math.max(0,u-1),x=Math.min(t-1,u+1),m=(c(p,u)-c(d,u))/((p-d)*a),f=(c(h,g)-c(h,x))/((x-g)*a),y=-m*o,_=-f*o,b=1,R=Math.hypot(y,_,b);y/=R,_/=R;let A=(u*t+h)*4;r.data[A]=(y*.5+.5)*255,r.data[A+1]=(_*.5+.5)*255,r.data[A+2]=(b/R*.5+.5)*255,r.data[A+3]=255}i.putImageData(r,0,0);let l=new fn(n);return l.wrapS=l.wrapT=Wt,l.anisotropy=4,l}regolithTexture(){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),i=n.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){let c=js(o*.05,a*.05,5,71)*.55+js(o*.22,a*.22,3,97)*.3,l=It(o*.5,a*.5,13);c=.72+c*.22+l*.06;let u=(a*512+o)*4;i.data[u]=i.data[u+1]=i.data[u+2]=Math.max(0,Math.min(255,c*255)),i.data[u+3]=255}n.putImageData(i,0,0);let r=new fn(t);return r.wrapS=r.wrapT=rn,r.repeat.set(54,54),r.anisotropy=4,r}buildTerrain(){let t=this.size,n=new Ei(t,t,512,512);n.rotateX(-Math.PI/2);let i=n.attributes.position,r=new Float32Array(i.count*3),a=this.albedo(),o=this.dem,c=Math.cos(this.site.lat*Math.PI/180);for(let p=0;p<i.count;p++){let g=i.getX(p),x=i.getZ(p),m=this.heightAt(g,x);i.setY(p,m-(g*g+x*x)/(2*tx));let f=this.site.lat-x/111320*(1/c||1),_=(this.site.lon+g/(111320*c||1)+180)/360%1,b=(90-f)/180,R=a(_,b),A=It(g*.01,x*.01,5),M=t/512,C=this.heightAt(g-M,x),v=this.heightAt(g+M,x),E=this.heightAt(g,x-M),L=this.heightAt(g,x+M),ee=.28+.72/(1+Math.hypot(v-C,L-E)/(2*M)*4.2),N=(.86+A*.28)*ee;r[p*3]=Math.min(1,R[0]*N),r[p*3+1]=Math.min(1,R[1]*N),r[p*3+2]=Math.min(1,R[2]*N)}n.setAttribute("color",new ct(r,3)),n.computeVertexNormals();let l=this.demNormalTexture(),u=nx(128,7);this.grainNormal=ix(u,1),this.grainNormal.repeat.set(900,900);let h=new $e({vertexColors:!0,map:this.regolithTexture(),roughness:.96,metalness:0,normalMap:l,normalScale:new Me(1.1,1.1)}),d=new me(n,h);d.rotation.x=0,d.receiveShadow=!0,d.castShadow=!1,d.frustumCulled=!1,this.terrain=d,this.scene.add(d)}albedo(){if(this._alb)return this._alb;let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d"),n=this.mapImage;if(!n)return()=>[.55,.54,.52];t.drawImage(n,0,0,1024,512);let i=t.getImageData(0,0,1024,512).data;return this._alb=(r,a)=>{let o=Math.max(0,Math.min(1023,Math.floor((r%1+1)%1*1024))),l=(Math.max(0,Math.min(511,Math.floor(Math.max(0,Math.min(1,a))*512)))*1024+o)*4,u=(i[l]*.3+i[l+1]*.59+i[l+2]*.11)/255,h=Math.min(1,u*.62);return[h*1.02,h*1,h*.975]},this._alb}genNodes(e){let t=-e.spawn.x,n=-e.spawn.z,i=l=>It(l,e.seed||1,13),r=[],a=e.resource;for(let l=0;l<4;l++)r.push(a);for(let l=0;l<12;l++)r.push("regolith");for(let l=0;l<6;l++)r.push("ilmenite");for(let l=0;l<4;l++)r.push("sample");for(let l=0;l<3;l++)r.push("rareEarth");for(let l=0;l<3;l++)r.push("basalt");for(let l=0;l<3;l++)r.push("anorthosite");if(e.resource==="ice")for(let l=0;l<6;l++)r.push("ice");for(let l=0;l<4;l++){let u=l*1.7+.4,h=9+l*4,d=t+Math.cos(u)*h,p=n+Math.sin(u)*h,g=this.heightAt(d,p),x=du(l===0?a:l===1?"ilmenite":"regolith",100+l);x.position.set(d,g,p),x.scale.setScalar(1.45+i(l)*.35);let m=new pn(l===0?8381439:16761963,.45,20,1.5);m.position.set(0,2.2,0),x.add(m),this.nodes.push({obj:x,type:x.userData.type,amount:3+Math.floor(i(l+9)*3),x:d,z:p}),this.scene.add(x)}let o=0,c=4;for(;r.length&&o<600;){o++;let l=i(o)*Math.PI*2,u=40+Math.sqrt(i(o+100))*7400,h=t+Math.cos(l)*u,d=n+Math.sin(l)*u;if(Math.abs(h)>9800||Math.abs(d)>9800)continue;let p=this.heightAt(h,d),g=this.heightAt(h+6,d)-this.heightAt(h-6,d),x=this.heightAt(h,d+6)-this.heightAt(h,d-6);if(Math.hypot(g,x)/12>.55)continue;for(let y of this.buildings)Math.hypot(y.position.x-h,y.position.z-d)<12;let m=r.pop();if(m==="ice"&&u>3e3&&e.lat>-80)continue;let f=du(m,o);f.position.set(h,p,d),f.rotation.y=i(o+3)*6.28,f.scale.setScalar(1.6+i(o+4)*.8),this.nodes.push({obj:f,type:m,amount:2+Math.floor(i(o+5)*3),x:h,z:d}),this.scene.add(f)}this.scene.userData.nodeCount=this.nodes.length}initDust(){let t=new gt,n=new Float32Array(90*3),i=new Float32Array(90);for(let a=0;a<90;a++)n[a*3+1]=-999,i[a]=0;t.setAttribute("position",new ct(n,3)),t.setAttribute("life",new ct(i,1));let r=new ti({color:13619919,size:.09,transparent:!0,opacity:.5,depthWrite:!1,sizeAttenuation:!0});this.dustPoints=new Ai(t,r),this.dustPoints.frustumCulled=!1,this.scene.add(this.dustPoints),this.dustI=0}puff(e,t,n,i=3){let r=this.dustPoints.geometry,a=r.attributes.position.array;for(let o=0;o<i;o++){let c=this.dustI++%90;a[c*3]=e+(Math.random()-.5)*.8,a[c*3+1]=t+.08,a[c*3+2]=n+(Math.random()-.5)*.8}r.attributes.position.needsUpdate=!0,this.dustLife=this.dustLife||[]}addFootprint(e,t,n,i){let r=new me(new Xs(.16,12),new ft({color:2237738,transparent:!0,opacity:.55,depthWrite:!1}));if(r.rotation.x=-Math.PI/2,r.position.set(e,t+.02,n),this.scene.add(r),this.footprints.push(r),this.footprints.length>160){let a=this.footprints.shift();this.scene.remove(a),a.geometry.dispose(),a.material.dispose()}}addBuilding(e,t,n,i=0){let r=ax(e),a=this.heightAt(t,n);r.position.set(t,a-.02,n),r.rotation.y=i,this.scene.add(r);let o={type:e,obj:r,x:t,z:n,rot:i,power:0,o2:0,cap:0};return this.buildings.push(o),o}addRover(e,t,n=0){if(this.rover)return this.rover;let i=fu(),r=this.heightAt(e,t);return i.position.set(e,r,t),i.rotation.y=n,this.scene.add(i),this.rover={obj:i,x:e,z:t,rot:n,entered:!1},this.rover}scanPulse(e,t){this.scene.children.filter(a=>a.name==="scanRing").forEach(a=>{this.scene.remove(a),a.geometry.dispose(),a.material.dispose()}),this.scanRing&&(this.scanRing=null);let n=new ms(.93,1,72),i=new ft({color:9427455,transparent:!0,opacity:.5,side:Mt,depthWrite:!1}),r=new me(n,i);r.rotation.x=-Math.PI/2,r.position.set(e,this.heightAt(e,t)+.3,t),r.name="scanRing",this.scene.add(r),this.scanRing=r,this.scanT=0,setTimeout(()=>{r.parent&&(r.parent.remove(r),r.geometry.dispose(),r.material.dispose()),this.scanRing===r&&(this.scanRing=null)},1300),this.scanCenter=[e,t]}updateCamera(e,t=!1){let n=this.camera,i=this.playerPos;if(i)if(this.camMode===1){n.position.set(i.x,i.y+1.72,i.z);let r=new P(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch));n.lookAt(i.x+r.x,i.y+1.72+r.y,i.z+r.z)}else{let r=this.vehicle?9.5:this.camDist,a=new P(i.x,i.y+1.55,i.z),o=new P(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch)),c=a.clone().sub(o.multiplyScalar(r));c.y=Math.max(c.y,this.heightAt(c.x,c.z)+.6),t?n.position.copy(c):n.position.lerp(c,Math.min(1,e*9)),n.lookAt(a)}}setTimePhase(e){if(this.realSky&&this.site){let a=new Date;e=((a.getUTCHours()+a.getUTCMinutes()/60+a.getUTCSeconds()/3600+(this.site.lon||0)/15+12)%24+24)%24/24,this.timePhase=e;let l=Math.floor(ma(a));this._skyDayNo!==l&&(this._skyDayNo=l,this.refreshOrbit())}else this.timePhase=e,this._lastPhase!=null&&e<this._lastPhase-.3&&(this.orbitDays=(this.orbitDays||0)+1,this.refreshOrbit()),this._lastPhase=e;let t,n;if(this.skyBase){let a=(e*24-12)*15*Math.PI/180,o=Cc(this.skyBase.sun.ra,this.skyBase.sun.dec,this.site.lat,a);t=Math.sin(o.alt),n=o.az}else{let a=(e-.25)*Math.PI*2;t=Math.sin(a),n=a+.9}let i=Math.sqrt(Math.max(0,1-t*t)),r=new P(Math.sin(n)*i,t,Math.cos(n)*i);return this.sunAz=n,this.sunElev=t,this.sunDir=r,this.planetSun&&(this.planetSun.position.copy(this.playerPos).addScaledVector(r,500),this.planetSun.target.position.copy(this.playerPos),this.planetSun.target.updateMatrixWorld()),this.sun.position.copy(this.playerPos).addScaledVector(r,300),this.sun.target.position.copy(this.playerPos),this.sun.target.updateMatrixWorld(),this.sun.intensity=t>0?2.7*Math.min(1,t*2.4):0,this.earthLight.intensity=t>0?.22:.45,this.sunModel&&(this.sunModel.visible=t>-.02,this.sunModel.position.copy(r).multiplyScalar(7e3),this.skyGroup.position.copy(this.playerPos)),{elev:t,az:n}}update(e){if(this.t+=e,this.scene===this.menuScene&&this.moonPivot&&(this.moonPivot.rotation.y+=e*.03,this.moonModel&&(this.moonModel.rotation.y+=e*.012),this.camera.position.x=1.15+Math.sin(this.t*.05)*.12,this.camera.lookAt(1.15,.02,0)),this.updateSky(e),this.astronaut&&this.headlamp){let t=this.playerPos;this.headlamp.position.set(t.x,t.y+1.95,t.z),this.playerLight&&this.playerLight.position.set(t.x,t.y+1.6,t.z);let n=this.camMode===1?this.camYaw:this.camYaw;this.headlamp.target.position.set(t.x+Math.sin(n)*10,t.y-1,t.z+Math.cos(n)*10),this.headlamp.target.updateMatrixWorld()}if(this.dustPoints){let t=this.dustPoints.geometry.attributes.position.array;for(let n=0;n<90;n++)t[n*3+1]>-900&&(t[n*3+1]-=e*.12,t[n*3+1]<-200&&(t[n*3+1]=-999));this.dustPoints.geometry.attributes.position.needsUpdate=!0}if(this.scanRing){this.scanT+=e;let t=1+this.scanT*26;this.scanRing.scale.setScalar(t),this.scanRing.material.opacity=Math.max(0,.7-this.scanT*.7),this.scanT>1.1&&(this.scene.remove(this.scanRing),this.scanRing.geometry.dispose(),this.scanRing.material.dispose(),this.scanRing=null)}this.moonMaterial&&this.moonModel&&(this.moonModel.rotation.y+=0)}buildPois(e){let i=null,r=null,a=null;for(let o=-1e4;o<=1e4;o+=400)for(let c=-1e4;c<=1e4;c+=400){let l=this.heightAt(o,c);(!i||l>i.h)&&(i={x:o,z:c,h:l}),(!r||l<r.h)&&(r={x:o,z:c,h:l});let u=(this.heightAt(o+40,c)-this.heightAt(o-40,c))/80,h=(this.heightAt(o,c+40)-this.heightAt(o,c-40))/80,d=Math.hypot(u,h);Math.hypot(o,c)<8e3&&(!a||d>a.sl)&&(a={x:o,z:c,sl:d})}this.pois=[{name:"\u6700\u9AD8\u70B9",type:"peak",x:i.x,z:i.z,note:`+${Math.round(i.h)} m`},{name:"\u6700\u4F4E\u70B9",type:"pit",x:r.x,z:r.z,note:`${Math.round(r.h)} m`},{name:"\u9661\u5761",type:"slope",x:a.x,z:a.z,note:`${Math.round(Math.atan(a.sl)*57.3)}\xB0`},{name:e.target.name,type:"target",x:e.target.x,z:e.target.z,note:"\u4EFB\u52A1\u5730\u6807"}]}getMapBase(){if(this.mapBase)return this.mapBase;let e=1024,t=1e4,n=t*2,i=document.createElement("canvas");i.width=i.height=e;let r=i.getContext("2d"),a=r.createImageData(e,e),o=new Float32Array(e*e),c=-.62,l=-.78,u=1e9,h=-1e9;for(let p=0;p<e;p++){let g=(p/e-.5)*n;for(let x=0;x<e;x++){let m=(x/e-.5)*n,f=this.heightRaw(m,g);o[p*e+x]=f,f<u&&(u=f),f>h&&(h=f)}}let d=40;for(let p=0;p<e;p++){let g=(p/e-.5)*n;for(let x=0;x<e;x++){let m=p*e+x,f=o[m],y=x+2<e?o[m+2]:f,_=p+2<e?o[m+2*e]:f,b=(f-y)/(n/e*2),R=(f-_)/(n/e*2),A=.82+(b*c+R*l)*3.4;A=Math.max(.32,Math.min(1.15,A));let M=(f-u)/Math.max(1,h-u),C=62+M*126,v=68+M*120,E=78+M*104,L=m*4;a.data[L]=Math.min(255,C*A+6),a.data[L+1]=Math.min(255,v*A+7),a.data[L+2]=Math.min(255,E*A+9),a.data[L+3]=255;let U=Math.round(f/100);x+1<e&&p+1<e&&(Math.round(y/100)!==U||Math.round(_/100)!==U)&&(a.data[L]=88,a.data[L+1]=108,a.data[L+2]=130)}}return r.putImageData(a,0,0),this.mapH=[u,h],this.mapBase=i,i}drawMinimap(e,t,n){let i=e.getContext("2d"),r=e.width,a=e.height,o=1e4,c=Math.max(1,Math.min(8,n.zoom||1)),l=Math.max(-o,Math.min(o,n.cx||0)),u=Math.max(-o,Math.min(o,n.cz||0)),h=o*2/c,d=r/h;i.setTransform(1,0,0,1,0,0),i.fillStyle="#070a0e",i.fillRect(0,0,r,a),i.imageSmoothingEnabled=!0,i.setTransform(d,0,0,-d,r/2-l*d,a/2+u*d),i.drawImage(this.getMapBase(),-o,-o,o*2,o*2),i.lineWidth=1/d,i.strokeStyle="rgba(150,180,210,.14)";let p=c>4?500:1e3,g=Math.floor((l-h/2)/p)*p,x=l+h/2,m=Math.floor((u-h/2)/p)*p,f=u+h/2;for(let L=g;L<=x;L+=p)i.beginPath(),i.moveTo(L,u-h/2),i.lineTo(L,u+h/2),i.stroke();for(let L=m;L<=f;L+=p)i.beginPath(),i.moveTo(l-h/2,L),i.lineTo(l+h/2,L),i.stroke();let y=5/d;for(let L of this.pois||[]){let U=L.type==="target"?"#ffb545":L.type==="peak"?"#ffd8a0":L.type==="pit"?"#8fd9ff":"#d2a6ff";i.fillStyle=U,i.strokeStyle="rgba(0,0,0,.55)",i.lineWidth=1.5/d,i.beginPath(),i.arc(L.x,L.z,y,0,7),i.fill(),i.stroke(),c>=2.5&&(i.font=`${11/d}px ui-monospace,monospace`,i.fillStyle="rgba(232,240,248,.9)",i.fillText(L.name,L.x+7/d,L.z+3/d))}for(let L of this.buildings)i.fillStyle=L.type==="solar"?"#ffb545":"#6fd6ff",i.fillRect(L.x-2.2/d,L.z-2.2/d,4.4/d,4.4/d);for(let L of this.nodes){if(!L.scanned||L.picked)continue;let U=ga[L.type]?.color||16777215;i.fillStyle="#"+U.toString(16).padStart(6,"0"),i.beginPath(),i.arc(L.x,L.z,2/d,0,7),i.fill()}this.lander&&(i.fillStyle="#fff",i.beginPath(),i.arc(this.lander.position.x,this.lander.position.z,3/d,0,7),i.fill(),i.strokeStyle="rgba(255,255,255,.4)",i.lineWidth=1/d,i.beginPath(),i.arc(this.lander.position.x,this.lander.position.z,7/d,0,7),i.stroke());let _=this.playerPos;_&&(i.fillStyle="#7cf0c0",i.beginPath(),i.arc(_.x,_.z,3.2/d,0,7),i.fill(),i.strokeStyle="#7cf0c0",i.lineWidth=1.4/d,i.beginPath(),i.moveTo(_.x,_.z),i.lineTo(_.x+Math.sin(this.camYaw)*9/d,_.z+Math.cos(this.camYaw)*9/d),i.stroke()),i.setTransform(1,0,0,1,0,0);let b=r*.26,R=[50,100,200,300,500,1e3,2e3,3e3,5e3],A=R[0],M=1e9;for(let L of R){let U=Math.abs(L*d-b);U<M&&(M=U,A=L)}let C=A*d;i.fillStyle="rgba(210,225,240,.82)",i.strokeStyle="rgba(210,225,240,.82)",i.lineWidth=1.2;let v=14,E=a-44;i.beginPath(),i.rect(v,E-3,C,3),i.stroke(),i.fillRect(v,E-3,C/2,3),i.font="10px ui-monospace,monospace",i.fillText(A>=1e3?A/1e3+" km":A+" m",v+C+6,E+2)}drawMinimapLegacy(e,t){let n=e.getContext("2d"),i=e.width,r=e.height,a=1e4,o=n.createImageData(i,r),c=a*2,l=-.62,u=-.78;for(let p=0;p<r;p++){let g=(p/r-.5)*c;for(let x=0;x<i;x++){let m=(x/i-.5)*c,f=this.heightRaw(m,g),y=(f-this.heightRaw(m+36,g))/36,_=(f-this.heightRaw(m,g+36))/36,b=.62+(y*l+_*u)*2.6;b=Math.max(.12,Math.min(.98,b));let R=(p*i+x)*4;o.data[R]=46*b+10,o.data[R+1]=48*b+11,o.data[R+2]=52*b+13,o.data[R+3]=255}}n.putImageData(o,0,0),n.save(),n.translate(i/2,r/2);let h=i/c;for(let p of[2,5,10])n.strokeStyle="rgba(140,170,200,.18)",n.lineWidth=1,n.beginPath(),n.arc(0,0,p*1e3*h,0,7),n.stroke(),n.fillStyle="rgba(150,175,200,.45)",n.font="9px ui-monospace,monospace",n.fillText(p+"km",4,-p*1e3*h+11);for(let p of this.buildings)n.fillStyle=p.type==="solar"?"#ffb545":"#6fd6ff",n.fillRect(p.x*h-2.5,-p.z*h-2.5,5,5);for(let p of this.nodes){if(!p.scanned&&!p.picked)continue;let g=ga[p.type]?.color||16777215;n.fillStyle="#"+g.toString(16).padStart(6,"0"),n.beginPath(),n.arc(p.x*h,-p.z*h,2.4,0,7),n.fill()}this.lander&&(n.fillStyle="#fff",n.beginPath(),n.arc(this.lander.position.x*h,-this.lander.position.z*h,3.4,0,7),n.fill(),n.strokeStyle="rgba(255,255,255,.35)",n.beginPath(),n.arc(this.lander.position.x*h,-this.lander.position.z*h,7,0,7),n.stroke());let d=this.playerPos;n.fillStyle="#7cf0c0",n.beginPath(),n.arc(d.x*h,-d.z*h,3,0,7),n.fill(),n.strokeStyle="#7cf0c0",n.beginPath(),n.moveTo(d.x*h,-d.z*h),n.lineTo(d.x*h+Math.sin(this.camYaw)*12,-d.z*h-Math.cos(this.camYaw)*12),n.stroke(),n.restore(),n.fillStyle="rgba(210,225,240,.75)",n.font="bold 12px ui-monospace,monospace",n.fillText("N",12,22),n.beginPath(),n.moveTo(12,30),n.lineTo(16,42),n.lineTo(20,30),n.strokeStyle="rgba(210,225,240,.55)",n.stroke(),n.strokeStyle="rgba(255,255,255,.12)",n.strokeRect(.5,.5,i-1,r-1)}};var Ic={ice:"\u6C34\u51B0",helium3:"\u6C26-3",titanium:"\u949B\u94C1\u77FF",sample:"\u5CA9\u6837"},wt={regolith:{name:"\u6708\u58E4",icon:"\u58E4",color:"#9c9a92",kind:"res",desc:"\u7EC6\u7C92\u98CE\u5316\u5C42\uFF0C\u542B\u6C27\u3001\u7845\u3001\u94DD\uFF0C\u662F\u6708\u9762\u5DE5\u4E1A\u7684\u57FA\u7840\u539F\u6599\u3002"},ilmenite:{name:"\u949B\u94C1\u77FF",icon:"\u949B",color:"#6d6a63",kind:"res",desc:"\u5BCC\u542B\u94C1\u4E0E\u949B\u7684\u77FF\u7269\uFF0C\u53EF\u8FD8\u539F\u5236\u6C27\u3001\u51B6\u70BC\u5408\u91D1\u3002"},ice:{name:"\u6C34\u51B0",icon:"\u51B0",color:"#7fd4ff",kind:"res",desc:"\u6765\u81EA\u6C38\u4E45\u9634\u5F71\u533A\u7684\u6C34\u51B0\uFF0C\u53EF\u5236\u6C27\u3001\u5236\u6C22\u548C\u8865\u7ED9\u751F\u547D\u7EF4\u6301\u3002"},helium3:{name:"\u6C26-3",icon:"\u6C26",color:"#ffd36b",kind:"res",desc:"\u592A\u9633\u98CE\u6CE8\u5165\u6708\u58E4\u7684\u7A00\u6709\u540C\u4F4D\u7D20\uFF0C\u805A\u53D8\u71C3\u6599\u7684\u6F5C\u5728\u6765\u6E90\u3002"},sample:{name:"\u5CA9\u6837",icon:"\u5CA9",color:"#c8b79a",kind:"res",desc:"\u5177\u6709\u5730\u8D28\u4FE1\u606F\u7684\u5CA9\u77F3\u6837\u672C\uFF0C\u4EFB\u52A1\u4EA4\u4ED8\u7269\u3002"},rareEarth:{name:"\u7A00\u571F",icon:"\u7A00",color:"#c79bff",kind:"res",desc:"\u7528\u4E8E\u5236\u9020\u9AD8\u5BC6\u5EA6\u7535\u5B50\u5143\u4EF6\u3002"},basalt:{name:"\u7384\u6B66\u5CA9",icon:"\u7384",color:"#5c5f63",kind:"res",desc:"\u6708\u6D77\u7194\u5CA9\u51B7\u5374\u5F62\u6210\u7684\u7EC6\u7C92\u706B\u5C71\u5CA9\uFF0C\u53EF\u62C9\u5236\u7384\u6B66\u5CA9\u7EA4\u7EF4\u3002"},anorthosite:{name:"\u659C\u957F\u5CA9",icon:"\u659C",color:"#bfc3c9",kind:"res",desc:"\u660E\u4EAE\u7684\u9AD8\u5730\u539F\u59CB\u6708\u58F3\u5CA9\u77F3\uFF0C\u8BB0\u5F55\u6708\u7403\u65E9\u671F\u5CA9\u6D46\u6D0B\u5386\u53F2\u3002"},aluminum:{name:"\u94DD",icon:"\u94DD",color:"#cfd6dd",kind:"mat",desc:"\u7531\u6708\u58E4\u51B6\u70BC\u5F97\u5230\u7684\u7ED3\u6784\u91D1\u5C5E\u3002"},silicon:{name:"\u7845",icon:"\u7845",color:"#8fa3b8",kind:"mat",desc:"\u5149\u4F0F\u7535\u6C60\u4E0E\u82AF\u7247\u7684\u539F\u6599\u3002"},alloy:{name:"\u5408\u91D1",icon:"\u5408",color:"#b9c2cc",kind:"mat",desc:"\u94DD\u949B\u5408\u91D1\uFF0C\u7528\u4E8E\u627F\u529B\u7ED3\u6784\u4E0E\u94BB\u5177\u3002"},circuit:{name:"\u7535\u8DEF",icon:"\u8DEF",color:"#7cf0c0",kind:"mat",desc:"\u6708\u9762\u7EA7\u63A7\u5236\u7535\u8DEF\u677F\u3002"},glass:{name:"\u6708\u58E4\u73BB\u7483",icon:"\u73BB",color:"#9fd7d2",kind:"mat",desc:"\u5FAE\u6CE2\u70E7\u7ED3\u6708\u58E4\u5F97\u5230\u7684\u73BB\u7483\u9676\u74F7\uFF0C\u53EF\u505A\u7A97\u7247\u4E0E\u7EDD\u7F18\u4EF6\u3002"},ceramic:{name:"\u9676\u74F7",icon:"\u9676",color:"#d8cfc0",kind:"mat",desc:"\u70E7\u7ED3\u6210\u578B\u7684\u8010\u9AD8\u6E29\u9676\u74F7\uFF0C\u7528\u4E8E\u94BB\u5934\u4E0E\u9694\u70ED\u5C42\u3002"},battery:{name:"\u7535\u6C60",icon:"\u7535",color:"#ffb545",kind:"mat",desc:"\u9AD8\u80FD\u91CF\u5BC6\u5EA6\u50A8\u80FD\u5355\u5143\u3002"},o2can:{name:"\u6C27\u6C14\u7F50",icon:"\u6C27",color:"#8fe7ff",kind:"use",desc:"\u4FBF\u643A\u6C27\u6C14\u8865\u5145\uFF0C\u6062\u590D 35% \u751F\u547D\u7EF4\u6301\u3002"},batpack:{name:"\u7535\u6C60\u5305",icon:"\u5145",color:"#ffd166",kind:"use",desc:"\u4FBF\u643A\u7535\u6E90\uFF0C\u6062\u590D 40% \u7535\u91CF\u3002"},repairkit:{name:"\u7EF4\u4FEE\u5305",icon:"\u4FEE",color:"#ff9a7a",kind:"use",desc:"\u4FEE\u8865\u5B87\u822A\u670D\uFF0C\u6062\u590D 30% \u5B8C\u6574\u5EA6\u3002"},flare:{name:"\u4FE1\u53F7\u5F39",icon:"\u7130",color:"#ff6b6b",kind:"use",desc:"\u7167\u4EAE\u5468\u56F4 30 \u7C73\uFF0C\u6301\u7EED 90 \u79D2\u3002"},flag:{name:"\u65D7\u5E1C",icon:"\u65D7",color:"#ffffff",kind:"use",desc:"\u5728\u6708\u9762\u7559\u4E0B\u4EBA\u7C7B\u5B58\u5728\u7684\u6807\u8BB0\u3002"},camera:{name:"\u76F8\u673A",icon:"\u6444",color:"#9ad0ff",kind:"tool",desc:"\u62CD\u6444\u6708\u9762\u4E0E\u5730\u7403\u5408\u5F71\uFF0C\u5B8C\u6210\u4EFB\u52A1\u8BB0\u5F55\u3002"},scanner:{name:"\u626B\u63CF\u4EEA",icon:"\u626B",color:"#6fd6ff",kind:"tool",desc:"\u8109\u51B2\u626B\u63CF\u5468\u56F4\u8D44\u6E90\u70B9\uFF0C\u6807\u8BB0 120 \u7C73\u5185\u7684\u76EE\u6807\u3002"},drill:{name:"\u94BB\u673A",icon:"\u94BB",color:"#ffb545",kind:"tool",desc:"\u94BB\u53D6\u5CA9\u82AF\u4E0E\u6DF1\u5C42\u8D44\u6E90\uFF0C\u91C7\u96C6\u901F\u5EA6 +120%\u3002"},corebit:{name:"\u91D1\u521A\u77F3\u94BB\u5934",icon:"\u82AF",color:"#e8e2c9",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u91C7\u96C6\u901F\u5EA6 +60%\uFF0C\u6BCF\u6B21\u591A\u91C7 1 \u4EFD\u3002"},oxypack:{name:"\u4FBF\u643A\u5236\u6C27\u5668",icon:"\u5236",color:"#8fe7ff",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u6C27\u6C14\u6D88\u8017 -25%\uFF0C\u53EF\u4E0E\u5236\u6C27\u7AD9\u53E0\u52A0\u3002"},solarpack:{name:"\u6298\u53E0\u592A\u9633\u80FD\u677F",icon:"\u5149",color:"#ffd166",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u6708\u663C\u81EA\u52A8\u5145\u7535 +0.5%/\u79D2\u3002"},samplebox:{name:"\u6837\u54C1\u7BB1",icon:"\u7BB1",color:"#b98b5e",kind:"tool",equip:!0,desc:"\u88C5\u5907\u540E\u643A\u5E26\u4E0A\u9650 +12 \u5355\u4F4D\u3002"},lamp:{name:"\u7167\u660E\u706F",icon:"\u706F",color:"#ffe7b2",kind:"use",place:!0,desc:"\u653E\u7F6E\u5728\u6708\u9762\uFF0C\u63D0\u4F9B 40 \u7C73\u8303\u56F4\u7167\u660E\uFF0C\u6301\u7EED\u5230\u4E0B\u6B21\u6708\u591C\u3002"},medkit:{name:"\u6025\u6551\u5305",icon:"\u533B",color:"#ff9a9a",kind:"use",desc:"\u6062\u590D\u4F53\u6E29\u4E0E\u5B87\u822A\u670D\u5B8C\u6574\u5EA6\uFF0C\u5404 +35%\u3002"},thermo:{name:"\u4FDD\u6E29\u6BEF",icon:"\u6696",color:"#ffb27a",kind:"use",desc:"\u77ED\u65F6\u63D0\u5347\u4FDD\u6E29\uFF0C\u4F53\u6E29 +45%\uFF0C\u6D88\u8017 8% \u7535\u91CF\u3002"},pick:{name:"\u91C7\u6837\u9524",icon:"\u9524",color:"#c9a36b",kind:"tool",desc:"\u6572\u53D6\u5CA9\u77F3\u6837\u672C\u7684\u57FA\u7840\u5DE5\u5177\u3002"},roverkit:{name:"\u6708\u7403\u8F66",icon:"\u8F66",color:"#8fe3ff",kind:"use",desc:"\u516D\u8F6E\u52A0\u538B\u6708\u7403\u8F66\uFF0C\u53EF\u5728\u6708\u9762\u9A7E\u9A76\uFF0C\u643A\u5E26\u7269\u8D44\u4E0E\u6C27\u6C14\u3002"}},_a=[{id:"aluminum",out:"aluminum",n:1,cost:{regolith:3},time:6,name:"\u51B6\u70BC\u94DD"},{id:"silicon",out:"silicon",n:1,cost:{regolith:3},time:6,name:"\u63D0\u7EAF\u7845"},{id:"alloy",out:"alloy",n:1,cost:{aluminum:2,ilmenite:1},time:8,name:"\u51B6\u70BC\u94DD\u949B\u5408\u91D1"},{id:"circuit",out:"circuit",n:1,cost:{silicon:1,rareEarth:1},time:8,name:"\u5370\u5236\u7535\u8DEF\u677F"},{id:"battery",out:"battery",n:1,cost:{alloy:1,rareEarth:1,ice:1},time:9,name:"\u7EC4\u88C5\u7535\u6C60"},{id:"o2can",out:"o2can",n:1,cost:{ice:1,aluminum:1},time:5,name:"\u7535\u89E3\u5236\u6C27\u7F50"},{id:"batpack",out:"batpack",n:1,cost:{battery:1,aluminum:1},time:5,name:"\u4FBF\u643A\u7535\u6C60\u5305"},{id:"repairkit",out:"repairkit",n:1,cost:{alloy:1,circuit:1},time:6,name:"\u5B87\u822A\u670D\u7EF4\u4FEE\u5305"},{id:"flare",out:"flare",n:2,cost:{aluminum:1,ice:1},time:3,name:"\u4FE1\u53F7\u7167\u660E\u5F39"},{id:"flag",out:"flag",n:1,cost:{aluminum:2,regolith:1},time:4,name:"\u6708\u9762\u65D7\u5E1C"},{id:"camera",out:"camera",n:1,cost:{circuit:1,aluminum:1},time:6,name:"\u6708\u9762\u76F8\u673A"},{id:"pick",out:"pick",n:1,cost:{alloy:1,regolith:2},time:4,name:"\u91C7\u6837\u9524"},{id:"roverkit",out:"roverkit",n:1,cost:{regolith:8,aluminum:5,battery:1},time:10,name:"\u6708\u7403\u8F66"},{id:"drill",out:"drill",n:1,cost:{alloy:2,circuit:1,aluminum:2},time:8,name:"\u624B\u6301\u94BB\u673A"},{id:"glass",out:"glass",n:1,cost:{regolith:2},time:4,name:"\u70E7\u7ED3\u6708\u58E4\u73BB\u7483"},{id:"ceramic",out:"ceramic",n:1,cost:{regolith:2,aluminum:1},time:5,name:"\u70E7\u7ED3\u9676\u74F7"},{id:"corebit",out:"corebit",n:1,cost:{alloy:1,ceramic:2},time:8,name:"\u91D1\u521A\u77F3\u94BB\u5934"},{id:"oxypack",out:"oxypack",n:1,cost:{ice:1,aluminum:1,circuit:1},time:6,name:"\u4FBF\u643A\u5236\u6C27\u5668"},{id:"solarpack",out:"solarpack",n:1,cost:{silicon:2,aluminum:1,circuit:1},time:8,name:"\u6298\u53E0\u592A\u9633\u80FD\u677F"},{id:"samplebox",out:"samplebox",n:1,cost:{aluminum:2,ceramic:1},time:5,name:"\u6837\u54C1\u7BB1"},{id:"lamp",out:"lamp",n:1,cost:{aluminum:1,battery:1,circuit:1},time:5,name:"\u6708\u9762\u7167\u660E\u706F"},{id:"medkit",out:"medkit",n:1,cost:{ice:1,aluminum:1,circuit:1},time:6,name:"\u6025\u6551\u5305"},{id:"thermo",out:"thermo",n:1,cost:{aluminum:1,glass:1},time:4,name:"\u4FDD\u6E29\u6BEF"}],ya={solar:{name:"\u592A\u9633\u80FD\u9635\u5217",icon:"\u9633",cost:{regolith:6,silicon:2,aluminum:2},time:10,desc:"\u6708\u663C\u53D1\u7535 1.2 kW\uFF0C\u591C\u95F4\u505C\u6B62\u8F93\u51FA\u3002",power:1.2,size:[4.2,.4,2.6]},batterybank:{name:"\u50A8\u80FD\u7535\u7AD9",icon:"\u50A8",cost:{battery:2,aluminum:3},time:10,desc:"\u50A8\u80FD\u4E0A\u9650 +60%\uFF0C\u591C\u95F4\u4E3A\u57FA\u5730\u4F9B\u7535\u3002",storage:60,size:[2.4,1.2,2.4]},o2plant:{name:"\u5236\u6C27\u7AD9",icon:"\u6C27",cost:{ilmenite:4,aluminum:3,circuit:1},time:12,desc:"\u8FD8\u539F\u949B\u94C1\u77FF\u5236\u6C27\uFF0C\u4E3A\u57FA\u5730\u8865\u7ED9\u6C27\u6C14\u3002",o2:.9,size:[2.2,3.4,2.2]},habitat:{name:"\u5C45\u4F4F\u8231",icon:"\u8231",cost:{regolith:10,aluminum:6,alloy:2},time:16,desc:"\u589E\u538B\u8231\u4F53\uFF0C\u9760\u8FD1\u53EF\u8865\u6C27\u3001\u4FDD\u6E29\u5E76\u6062\u590D\u4F53\u529B\u3002",size:[5.2,2.6,4.2]},storage:{name:"\u7269\u8D44\u4ED3",icon:"\u4ED3",cost:{regolith:4,aluminum:2},time:8,desc:"\u643A\u5E26\u4E0A\u9650 +25 \u5355\u4F4D\u3002",cap:25,size:[2.6,1.8,2]},drillrig:{name:"\u94BB\u63A2\u5E73\u53F0",icon:"\u94BB",cost:{alloy:3,circuit:2,aluminum:3},time:14,desc:"\u81EA\u52A8\u94BB\u53D6\u6708\u58E4\u4E0E\u949B\u94C1\u77FF\uFF0C\u6BCF 40 \u79D2\u4EA7\u51FA\u4E00\u6B21\u3002",size:[2.2,4.2,2.2]},comms:{name:"\u901A\u8BAF\u5929\u7EBF",icon:"\u8BAF",cost:{circuit:3,aluminum:4,alloy:2},time:15,desc:"\u5EFA\u7ACB\u4E0E\u5730\u7403\u7684\u901A\u8BAF\u94FE\u8DEF\uFF0C\u5B8C\u6210\u4EFB\u52A1\u5FC5\u9700\u3002",size:[3,4.6,3]},greenhouse:{name:"\u751F\u6001\u8231",icon:"\u751F",cost:{regolith:6,ice:4,circuit:1},time:14,desc:"\u5229\u7528\u6C34\u51B0\u4E0E\u5149\u7167\u57F9\u517B\u690D\u7269\uFF0C\u7F13\u6162\u8865\u5145\u6C27\u6C14\u3002",o2:.4,size:[3.6,2.2,3.6]},beacon:{name:"\u5BFC\u822A\u4FE1\u6807",icon:"\u6807",cost:{circuit:1,aluminum:2},time:6,desc:"\u5728\u6708\u9762\u6807\u8BB0\u822A\u7EBF\uFF0C\u53EF\u5728\u4EFB\u610F\u4F4D\u7F6E\u653E\u7F6E\u3002",size:[.6,3,.6]},rover:{name:"\u6708\u7403\u8F66",icon:"\u8F66",cost:{alloy:6,circuit:3,battery:2},time:18,desc:"\u516D\u8F6E\u9A71\u52A8\uFF0C\u53EF\u9A7E\u9A76\u5E76\u643A\u5E26\u7269\u8D44\u3002",size:[3.6,2,2.4]}},pu=s=>{let e=Ic[s.resource]||"\u5CA9\u6837";return[{id:"m1",title:"\u51FA\u8231\u8BC4\u4F30",desc:"\u4F7F\u7528\u626B\u63CF\u4EEA\uFF0C\u6807\u8BB0 3 \u4E2A\u8D44\u6E90\u70B9",target:3},{id:"m2",title:"\u6708\u58E4\u91C7\u6837",desc:"\u91C7\u96C6 8 \u4EFD\u6708\u58E4",target:8},{id:"m3",title:"\u5EFA\u7ACB\u7535\u529B",desc:"\u5EFA\u9020\u4E00\u5EA7\u592A\u9633\u80FD\u9635\u5217",target:1},{id:"m4",title:"\u751F\u547D\u7EF4\u6301",desc:"\u5EFA\u9020\u5236\u6C27\u7AD9\u5E76\u8865\u5145\u6C27\u6C14",target:1},{id:"m5",title:`\u79D1\u5B66\u6837\u672C\uFF1A${e}`,desc:`\u91C7\u96C6 3 \u4EFD${e}`,target:3},{id:"m6",title:"\u5730\u8D28\u52D8\u63A2",desc:`\u62B5\u8FBE\u300C${s.target.name}\u300D\u5E76\u5B8C\u6210\u62CD\u7167`,target:1},{id:"m7",title:"\u6708\u591C\u751F\u5B58",desc:"\u5728\u6708\u591C\u4E2D\u5B58\u6D3B\uFF0C\u4FDD\u6301\u5B87\u822A\u670D\u5B8C\u6574",target:1},{id:"m8",title:"\u5EFA\u7ACB\u901A\u8BAF",desc:"\u5EFA\u9020\u901A\u8BAF\u5929\u7EBF\u5E76\u653E\u7F6E\u5BFC\u822A\u4FE1\u6807",target:2},{id:"m9",title:"\u8FD4\u56DE\u7740\u9646\u5668",desc:"\u643A\u5E26\u6837\u672C\u8FD4\u56DE\u7740\u9646\u5668\uFF0C\u63D0\u4EA4\u4EFB\u52A1",target:1}]},Nc=["\u6708\u7403\u91CD\u529B\u4EC5\u4E3A\u5730\u7403\u7684 1/6\uFF0C\u8DF3\u8DC3\u4F1A\u66F4\u6162\u3001\u66F4\u8FDC\u3002","\u6708\u663C\u7EA6 14 \u4E2A\u5730\u7403\u65E5\uFF0C\u6708\u591C\u540C\u6837\u6F2B\u957F\uFF0C\u592A\u9633\u80FD\u4F1A\u505C\u6B62\u8F93\u51FA\u3002","\u9760\u8FD1\u7740\u9646\u5668\u6216\u5C45\u4F4F\u8231\u53EF\u4EE5\u8865\u5145\u6C27\u6C14\u4E0E\u7535\u91CF\u3002","\u5728\u6C38\u4E45\u9634\u5F71\u5751\u4E2D\u624D\u53EF\u80FD\u627E\u5230\u6C34\u51B0\u3002","\u6C26-3 \u5BCC\u96C6\u4E8E\u6708\u6D77\u7384\u6B66\u5CA9\u6708\u58E4\u4E2D\u3002","\u949B\u94C1\u77FF\u53EF\u4EE5\u7528\u6C22\u6C14\u6216\u78B3\u8FD8\u539F\u5236\u6C27\u3002"],mu=[["\u6708\u7403\u5168\u7403\u6A21\u578B","NASA SVS\u300AMoon 3D Models for Web, AR, and Animation\u300B(2026)\uFF0Cmoon_small.glb"],["\u6708\u9762\u5730\u5F62","NASA LRO LOLA / SELENE Kaguya TC \u5408\u5E76\u9AD8\u7A0B SLDEM2015\uFF0C\u7EA6 59 m/\u50CF\u7D20\uFF08USGS Astrogeology \u5206\u53D1\uFF09"],["\u6708\u9762\u5F71\u50CF","NASA LRO LROC WAC \u5F69\u8272\u6708\u9762\u56FE 4K\uFF08NASA SVS CGI Moon Kit\uFF09"],["\u5730\u7403\u5F71\u50CF","NASA Apollo 17\u300CBlue Marble\u300DAS17-148-22727\uFF081972\uFF09"]];var wn=[{id:"apollo11",name:"\u9759\u6D77\u57FA\u5730",en:"Apollo 11 / Mare Tranquillitatis",lat:.6741,lon:23.473,year:"1969",agency:"NASA",diam:null,desc:"\u4EBA\u7C7B\u9996\u6B21\u8F7D\u4EBA\u767B\u6708\u7740\u9646\u70B9\u3002\u963F\u6CE2\u7F57 11 \u53F7\u4E8E 1969 \u5E74 7 \u6708 20 \u65E5\u964D\u843D\u5728\u9759\u6D77\uFF0C\u5B87\u822A\u5458\u5728\u6708\u9762\u505C\u7559\u7EA6 21.5 \u5C0F\u65F6\u3002",target:{name:"\u897F\u4FA7\u6708\u58E4\u9AD8\u5730",dlat:0,dlon:-.055,x:-6122.2,z:0},resource:"helium3",demMin:-4214,demMax:3300,demCenter:-1932,slopeMean:6.9,patchKm:30.3,demFile:"assets/sites/apollo11.dem",demN:512,demRes:59.2252938,centerH:-1929.5,spawn:{x:1421.41,z:947.6,rot:0,yaw:.7},elevation:-1930},{id:"apollo17",name:"\u9676\u62C9\u65AF-\u5229\u7279\u7F57",en:"Apollo 17 / Taurus-Littrow",lat:20.1908,lon:30.7717,year:"1972",agency:"NASA",diam:null,desc:"\u963F\u6CE2\u7F57\u8BA1\u5212\u6700\u540E\u4E00\u6B21\u8F7D\u4EBA\u767B\u6708\uFF081972 \u5E74 12 \u6708\uFF09\uFF0C\u5730\u8D28\u5B66\u5BB6\u54C8\u91CC\u68EE\xB7\u65BD\u5BC6\u7279\u5728\u6708\u9762\u5DE5\u4F5C\uFF0C\u5E26\u56DE 111 kg \u6708\u6837\u3002",target:{name:"\u5317\u4FA7\u5C71\u810A",dlat:.03,dlon:.012,x:1253.8,z:3339.6},resource:"titanium",demMin:-4618,demMax:1845,demCenter:-2636,slopeMean:41.3,patchKm:30.3,demFile:"assets/sites/apollo17.dem",demN:512,demRes:59.2252938,centerH:-2629,spawn:{x:-473.8,z:-473.8,rot:0,yaw:.7},elevation:-1989.5},{id:"apollo15",name:"\u54C8\u5FB7\u5229\u6708\u6EAA",en:"Apollo 15 / Hadley-Apennine",lat:26.1322,lon:3.6339,year:"1971",agency:"NASA",diam:null,desc:"\u9996\u6B21\u4F7F\u7528\u6708\u7403\u8F66\uFF08LRV\uFF09\u7684\u4EFB\u52A1\uFF0C\u7740\u9646\u70B9\u4F4D\u4E8E\u4E9A\u5E73\u5B81\u5C71\u8109\u811A\u4E0B\u7684\u54C8\u5FB7\u5229\u6708\u6EAA\u9644\u8FD1\u3002",target:{name:"\u54C8\u5FB7\u5229\u6708\u6EAA\u8FB9\u7F18",dlat:-.012,dlon:.024,x:2398.6,z:-1335.8},resource:"titanium",demMin:-4721,demMax:3231,demCenter:-1938,slopeMean:40.3,patchKm:30.3,demFile:"assets/sites/apollo15.dem",demN:512,demRes:59.2252938,centerH:-1926.5,spawn:{x:1421.41,z:947.6,rot:0,yaw:.7},elevation:-1890},{id:"tycho",name:"\u7B2C\u8C37\u73AF\u5F62\u5C71",en:"Tycho",lat:-43.31,lon:-11.36,year:"\u7EA61.08\u4EBF\u5E74\u524D",agency:"\u5929\u7136\u5730\u8C8C",diam:"85 km",desc:"\u6708\u7403\u5357\u90E8\u9AD8\u5730\u6700\u9192\u76EE\u7684\u5E74\u8F7B\u649E\u51FB\u5751\uFF0C\u62E5\u6709\u7EF5\u5EF6\u6570\u5343\u516C\u91CC\u7684\u8F90\u5C04\u7EB9\uFF0C\u662F\u6708\u7403\u5C04\u7EB9\u7CFB\u7EDF\u7684\u4EE3\u8868\u3002",target:{name:"\u7B2C\u8C37\u5751\u4E2D\u592E\u5CF0",dlat:-.032,dlon:.004,x:324,z:-3562.2},resource:"sample",demMin:-5285,demMax:2066,demCenter:-1335,slopeMean:32.8,patchKm:30.3,demFile:"assets/sites/tycho.dem",demN:512,demRes:59.2252938,centerH:-1560,spawn:{x:947.6,z:-1421.41,rot:0,yaw:.7},elevation:-3264},{id:"copernicus",name:"\u54E5\u767D\u5C3C\u73AF\u5F62\u5C71",en:"Copernicus",lat:9.62,lon:-20.08,year:"\u7EA68\u4EBF\u5E74\u524D",agency:"\u5929\u7136\u5730\u8C8C",diam:"93 km",desc:"\u98CE\u66B4\u6D0B\u4E1C\u7F18\u7684\u5178\u578B\u590D\u6742\u649E\u51FB\u5751\uFF0C\u5177\u6709\u4E2D\u592E\u5CF0\u3001\u9636\u5730\u72B6\u5185\u58C1\u548C\u5E7F\u9614\u7684\u6E85\u5C04\u6BEF\uFF0C\u88AB\u79F0\u4E3A\u201C\u6708\u7403\u7684\u660E\u73E0\u201D\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:.03,dlon:.006,x:658.5,z:3339.6},resource:"sample",demMin:-3567,demMax:2170,demCenter:-3387,slopeMean:26.5,patchKm:30.3,demFile:"assets/sites/copernicus.dem",demN:512,demRes:59.2252938,centerH:-3379.5,spawn:{x:-1421.41,z:-0,rot:0,yaw:.7},elevation:-3490},{id:"shackleton",name:"\u6C99\u514B\u5C14\u987F\u5751",en:"Shackleton",lat:-89.9,lon:0,year:"\u6C38\u4E45\u9634\u5F71\u533A",agency:"\u5929\u7136\u5730\u8C8C",diam:"21 km",desc:"\u6708\u7403\u5357\u6781\u7684\u6781\u5730\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u6C38\u4E45\u5904\u4E8E\u9634\u5F71\u4E2D\uFF0C\u6E29\u5EA6\u4F4E\u4E8E -170\xB0C\uFF0C\u662F\u6708\u7403\u6C34\u51B0\u6700\u5BCC\u96C6\u7684\u533A\u57DF\u4E4B\u4E00\u3002",target:{name:"\u5751\u7F18\u6C38\u663C\u5CF0",dlat:.045,dlon:.03,x:5.8,z:5009.4},resource:"ice",demMin:-3892,demMax:5068,demCenter:625,slopeMean:22.3,patchKm:604.8,demFile:"assets/sites/shackleton.dem",demN:320,demRes:1890,centerH:625.5,spawn:{x:0,z:0,rot:0,yaw:.7},elevation:1009.5},{id:"vonkarman",name:"\u51AF\xB7\u5361\u95E8\u5751",en:"Von K\xE1rm\xE1n (Chang'e-4)",lat:-45.5,lon:177.6,year:"2019",agency:"CNSA",diam:"186 km",desc:"\u5AE6\u5A25\u56DB\u53F7\u4E8E 2019 \u5E74 1 \u6708 3 \u65E5\u5728\u51AF\xB7\u5361\u95E8\u5751\u5185\u7740\u9646\uFF0C\u5B9E\u73B0\u4EBA\u7C7B\u9996\u6B21\u6708\u7403\u80CC\u9762\u8F6F\u7740\u9646\u3002",target:{name:"\u7389\u5154\u4E8C\u53F7\u884C\u9A76\u533A",dlat:.02,dlon:-.02,x:-1560.5,z:2226.4},resource:"sample",demMin:-7737,demMax:-231,demCenter:-5928,slopeMean:2.1,patchKm:30.3,demFile:"assets/sites/vonkarman.dem",demN:512,demRes:59.2252938,centerH:-5931,spawn:{x:-1895.21,z:-1895.21,rot:0,yaw:.7},elevation:-5924},{id:"crisium",name:"\u5371\u6D77",en:"Mare Crisium",lat:17,lon:59.1,year:"\u7EA639\u4EBF\u5E74\u524D",agency:"\u5929\u7136\u5730\u8C8C",diam:"556 km",desc:"\u6708\u7403\u6B63\u9762\u4E1C\u5317\u90E8\u7684\u4E00\u5EA7\u5706\u5F62\u6708\u6D77\uFF0C\u8FB9\u7F18\u88AB\u9AD8\u5730\u73AF\u7ED5\uFF0C\u7384\u6B66\u5CA9\u586B\u5145\u539A\u5EA6\u4F30\u8BA1\u8D85\u8FC7 1 km\u3002",target:{name:"\u5371\u6D77\u4E1C\u7F18",dlat:0,dlon:.032,x:3406.6,z:0},resource:"helium3",demMin:-5449,demMax:2327,demCenter:-3592,slopeMean:2.2,patchKm:30.3,demFile:"assets/sites/crisium.dem",demN:512,demRes:59.2252938,centerH:-3591.5,spawn:{x:2369.01,z:-0,rot:0,yaw:.7},elevation:-3580.5},{id:"apollo12",name:"\u98CE\u66B4\u6D0B\xB7\u52D8\u6D4B\u8005",en:"Apollo 12 / Oceanus Procellarum",lat:-3.0124,lon:-23.4216,year:"1969",agency:"NASA",diam:null,desc:"\u963F\u6CE2\u7F57 12 \u53F7\u5728\u98CE\u66B4\u6D0B\u7CBE\u786E\u7740\u9646\u4E8E\u52D8\u6D4B\u8005 3 \u53F7\u63A2\u6D4B\u5668\u65C1\uFF0C\u53D6\u56DE\u5176\u90E8\u4EF6\u4EE5\u9A8C\u8BC1\u6708\u7403\u7740\u9646\u6280\u672F\uFF0C\u5E76\u90E8\u7F72\u6708\u9762\u5B9E\u9A8C\u5305\u3002",target:{name:"\u52D8\u6D4B\u8005 3 \u53F7\u6B8B\u9AB8",dlat:.014,dlon:.012,x:363.3,z:424.5},resource:"titanium",demMin:-1736,demMax:-1287,demCenter:-1423,slopeMean:2.1,patchKm:30.3,demFile:"assets/sites/apollo12.dem",demN:512,demRes:59.2252938,centerH:-1423.5,spawn:{x:1421.4,z:-0,rot:.6,yaw:.62},elevation:-1423.5},{id:"apollo14",name:"\u5F17\u62C9\xB7\u6BDB\u7F57\u9AD8\u5730",en:"Apollo 14 / Fra Mauro",lat:-3.6453,lon:-17.4714,year:"1971",agency:"NASA",diam:null,desc:"\u963F\u6CE2\u7F57 14 \u53F7\u964D\u843D\u5728\u5F17\u62C9\xB7\u6BDB\u7F57\u9AD8\u5730\uFF0C\u5B87\u822A\u5458\u5F92\u6B65\u524D\u5F80\u9525\u5F62\u5751\uFF0C\u5E26\u56DE 42.8 kg \u6708\u6837\uFF0C\u662F\u9996\u6B21\u9AD8\u5730\u91C7\u6837\u4EFB\u52A1\u3002",target:{name:"\u9525\u5F62\u5751\u8FB9\u7F18",dlat:-.02,dlon:.016,x:484.1,z:-606.4},resource:"sample",demMin:-1307,demMax:-750,demCenter:-1064,slopeMean:3.6,patchKm:30.3,demFile:"assets/sites/apollo14.dem",demN:512,demRes:59.2252938,centerH:-1064.5,spawn:{x:-355.4,z:-2369,rot:1.42,yaw:.42},elevation:-1064.5},{id:"apollo16",name:"\u7B1B\u5361\u5C14\u9AD8\u5730",en:"Apollo 16 / Descartes",lat:-8.973,lon:15.5002,year:"1972",agency:"NASA",diam:null,desc:"\u9996\u6B21\u4E13\u4E3A\u6708\u7403\u9AD8\u5730\u8BBE\u8BA1\u7684\u8F7D\u4EBA\u4EFB\u52A1\uFF0C\u5728\u7B1B\u5361\u5C14\u9AD8\u5730\u91C7\u96C6\u53E4\u8001\u659C\u957F\u5CA9\u4E0E\u89D2\u783E\u5CA9\uFF0C\u6708\u7403\u8F66\u884C\u9A76 26.7 km\u3002",target:{name:"\u77F3\u9635\u91C7\u6837\u70B9",dlat:.018,dlon:-.014,x:-419.3,z:545.8},resource:"sample",demMin:-203,demMax:768,demCenter:11,slopeMean:3.7,patchKm:30.3,demFile:"assets/sites/apollo16.dem",demN:512,demRes:59.2252938,centerH:11,spawn:{x:2842.8,z:-533,rot:.38,yaw:.6},elevation:11},{id:"luna17",name:"\u96E8\u6D77\xB7\u6708\u7403\u8F661\u53F7",en:"Luna 17 / Lunokhod 1",lat:38.2378,lon:-35.0017,year:"1970",agency:"\u82CF\u8054",diam:null,desc:"\u4EBA\u7C7B\u7B2C\u4E00\u8F86\u6708\u9762\u9065\u63A7\u5DE1\u89C6\u5668\uFF0C\u5728\u96E8\u6D77\u897F\u7F18\u5DE5\u4F5C 322 \u5929\u3001\u884C\u9A76 10.5 km\uFF0C\u4F20\u56DE\u4E24\u4E07\u4F59\u5F20\u56FE\u50CF\u3002",target:{name:"\u6708\u7403\u8F661\u53F7\u7EC8\u70B9",dlat:.012,dlon:-.02,x:-476.3,z:363.8},resource:"titanium",demMin:-2639,demMax:-2389,demCenter:-2473,slopeMean:1.9,patchKm:30.3,demFile:"assets/sites/luna17.dem",demN:512,demRes:59.2252938,centerH:-2473.5,spawn:{x:-2428.2,z:1421.4,rot:.98,yaw:.87},elevation:-2473.5},{id:"luna21",name:"\u52D2\u83AB\u5C3C\u514B\u5751\xB7\u6708\u7403\u8F662\u53F7",en:"Luna 21 / Lunokhod 2",lat:25.85,lon:30.45,year:"1973",agency:"\u82CF\u8054",diam:null,desc:"\u6708\u7403\u8F66 2 \u53F7\u5728\u52D2\u83AB\u5C3C\u514B\u5751\u5185\u884C\u9A76\u7EA6 42 km\uFF0C\u7A7F\u8D8A\u6708\u6D77\u4E0E\u9AD8\u5730\u8FC7\u6E21\u5E26\uFF0C\u62CD\u6444 86 \u5E45\u5168\u666F\u3002",target:{name:"\u76F4\u7EBF\u6C9F",dlat:-.016,dlon:.018,x:491.2,z:-485.1},resource:"helium3",demMin:-2819,demMax:-916,demCenter:-2671,slopeMean:2.5,patchKm:30.3,demFile:"assets/sites/luna21.dem",demN:512,demRes:59.2252938,centerH:-2671.5,spawn:{x:-2309.8,z:-414.6,rot:1.01,yaw:1.6},elevation:-2671.5},{id:"ce3",name:"\u8679\u6E7E\xB7\u5AE6\u5A25\u4E09\u53F7",en:"Chang'e-3 / Sinus Iridum",lat:44.12,lon:-19.51,year:"2013",agency:"CNSA",diam:null,desc:"\u4E2D\u56FD\u9996\u6B21\u6708\u9762\u8F6F\u7740\u9646\uFF0C\u7389\u5154\u53F7\u5DE1\u89C6\u5668\u5728\u8679\u6E7E\u7384\u6B66\u5CA9\u5E73\u539F\u5DE5\u4F5C\uFF0C\u83B7\u53D6\u6708\u58E4\u539A\u5EA6\u4E0E\u6708\u58F3\u7ED3\u6784\u6570\u636E\u3002",target:{name:"\u7389\u5154\u53F7\u5DE1\u89C6\u533A",dlat:.01,dlon:-.018,x:-391.8,z:303.2},resource:"sample",demMin:-2870,demMax:-2571,demCenter:-2635,slopeMean:3,patchKm:30.3,demFile:"assets/sites/ce3.dem",demN:512,demRes:59.2252938,centerH:-2635.5,spawn:{x:-0,z:2605.9,rot:1.18,yaw:1.28},elevation:-2635.5},{id:"ce5",name:"\u5415\u59C6\u514B\u5C71\xB7\u5AE6\u5A25\u4E94\u53F7",en:"Chang'e-5 / Mons R\xFCmker",lat:43.06,lon:-51.92,year:"2020",agency:"CNSA",diam:null,desc:"\u4E2D\u56FD\u9996\u6B21\u6708\u7403\u91C7\u6837\u8FD4\u56DE\u4EFB\u52A1\uFF0C\u7740\u9646\u4E8E\u5415\u59C6\u514B\u5C71\u4EE5\u5317\u7684\u5E74\u8F7B\u7384\u6B66\u5CA9\u533A\uFF0C\u5E26\u56DE 1731 g \u6708\u6837\u3002",target:{name:"\u5E74\u8F7B\u7384\u6B66\u5CA9\u810A",dlat:.014,dlon:.012,x:265.8,z:424.5},resource:"helium3",demMin:-2633,demMax:-1987,demCenter:-2551,slopeMean:2.6,patchKm:30.3,demFile:"assets/sites/ce5.dem",demN:512,demRes:59.2252938,centerH:-2551,spawn:{x:533,z:1303,rot:1.34,yaw:1.31},elevation:-2551},{id:"ce6",name:"\u963F\u6CE2\u7F57\u76C6\u5730\xB7\u5AE6\u5A25\u516D\u53F7",en:"Chang'e-6 / Apollo Basin",lat:-41.625,lon:-153.978,year:"2024",agency:"CNSA",diam:null,desc:"\u4EBA\u7C7B\u9996\u6B21\u6708\u7403\u80CC\u9762\u91C7\u6837\u8FD4\u56DE\uFF0C\u7740\u9646\u4E8E\u5357\u6781-\u827E\u7279\u80AF\u76C6\u5730\u5185\u963F\u6CE2\u7F57\u76C6\u5730\u5357\u7F18\uFF0C\u5E26\u56DE 1935.3 g \u6708\u6837\u3002",target:{name:"\u5357\u7F18\u7384\u6B66\u5CA9\u5E73\u539F",dlat:-.012,dlon:.016,x:362.6,z:-363.8},resource:"sample",demMin:-5332,demMax:-5074,demCenter:-5254,slopeMean:2,patchKm:30.3,demFile:"assets/sites/ce6.dem",demN:512,demRes:59.2252938,centerH:-5254.5,spawn:{x:-1066.1,z:-947.6,rot:1.21,yaw:.5},elevation:-5254.5},{id:"schroteri",name:"\u65BD\u52D2\u7279\u5C14\u6708\u6EAA",en:"Vallis Schr\xF6teri",lat:25.3,lon:-49.6,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"160 km \u957F",desc:"\u6708\u7403\u6700\u957F\u7684\u873F\u8712\u6708\u6EAA\uFF0C\u6E90\u5934\u662F\u76F4\u5F84 6 km \u7684\u201C\u773C\u955C\u86C7\u5934\u201D\u706B\u5C71\u53E3\uFF0C\u8C37\u5E95\u53EF\u89C1\u7194\u5CA9\u6D41\u75D5\u8FF9\u3002",target:{name:"\u773C\u955C\u86C7\u5934",dlat:.02,dlon:.02,x:548.2,z:606.4},resource:"titanium",demMin:-1827,demMax:278,demCenter:-877,slopeMean:5.3,patchKm:30.3,demFile:"assets/sites/schroteri.dem",demN:512,demRes:59.2252938,centerH:-877.5,spawn:{x:1895.2,z:1066.1,rot:.34,yaw:.72},elevation:-877.5},{id:"aristarchus",name:"\u963F\u91CC\u65AF\u5854\u514B\u65AF\u9AD8\u539F",en:"Aristarchus Plateau",lat:23.7,lon:-47.4,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"200 km",desc:"\u6708\u7403\u8868\u9762\u53CD\u7167\u7387\u6700\u9AD8\u7684\u533A\u57DF\uFF0C\u9AD8\u539F\u4E0A\u5206\u5E03\u706B\u5C71\u7A79\u4E18\u4E0E\u873F\u8712\u6708\u6EAA\uFF0C\u662F\u6708\u9762\u6700\u4EAE\u7684\u5730\u6807\u3002",target:{name:"\u9AD8\u539F\u4E2D\u592E\u7A79\u4E18",dlat:-.012,dlon:.014,x:388.7,z:-363.8},resource:"helium3",demMin:-3310,demMax:90,demCenter:-3258,slopeMean:2.5,patchKm:30.3,demFile:"assets/sites/aristarchus.dem",demN:512,demRes:59.2252938,centerH:-3258.5,spawn:{x:-2783.6,z:473.8,rot:1.24,yaw:.6},elevation:-3258.5},{id:"plato",name:"\u67CF\u62C9\u56FE\u5751",en:"Plato",lat:51.6,lon:-9.3,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"101 km",desc:"\u6F84\u6D77\u5317\u5CB8\u7684\u590D\u6742\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u88AB\u6697\u8272\u7384\u6B66\u5CA9\u7194\u5CA9\u586B\u5145\uFF0C\u5E73\u5766\u5982\u955C\uFF0C\u8FB9\u7F18\u9AD8\u51FA\u5751\u5E95\u7EA6 2 km\u3002",target:{name:"\u5751\u5E95\u4E2D\u592E",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-2928,demMax:-2416,demCenter:-2531,slopeMean:2.7,patchKm:30.3,demFile:"assets/sites/plato.dem",demN:512,demRes:59.2252938,centerH:-2531.5,spawn:{x:-1421.4,z:1184.5,rot:.31,yaw:1.51},elevation:-2531.5},{id:"clavius",name:"\u514B\u62C9\u7EF4\u4E4C\u65AF\u5751",en:"Clavius",lat:-58.4,lon:-14.4,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"231 km",desc:"\u6708\u7403\u6B63\u9762\u6700\u5927\u7684\u649E\u51FB\u5751\u4E4B\u4E00\uFF0C\u5751\u5E95\u5BC6\u5E03\u5927\u5C0F\u73AF\u5F62\u5751\uFF0C\u5357\u4FA7\u58C1\u88AB\u5C0F\u5751\u4E32\u8D2F\u7A7F\uFF0C\u662F\u6708\u9762\u6700\u53E4\u8001\u7684\u5730\u8C8C\u4E4B\u4E00\u3002",target:{name:"\u5751\u5E95\u5C0F\u5751\u7FA4",dlat:-.015,dlon:.012,x:190.6,z:-454.8},resource:"titanium",demMin:-4405,demMax:-1612,demCenter:-2926,slopeMean:2,patchKm:30.3,demFile:"assets/sites/clavius.dem",demN:512,demRes:59.2252938,centerH:-2926,spawn:{x:1125.3,z:355.4,rot:1.28,yaw:1.11},elevation:-2926},{id:"gassendi",name:"\u4F3D\u6851\u72C4\u5751",en:"Gassendi",lat:-17.6,lon:-40,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"110 km",desc:"\u6E7F\u6D77\u5317\u7F18\u7684\u65AD\u88C2\u5751\u5E95\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u88AB\u7194\u5CA9\u586B\u5145\u5E76\u53D1\u80B2\u5E73\u884C\u88C2\u9699\uFF0C\u4E2D\u592E\u5CF0\u7FA4\u6E05\u6670\u53EF\u89C1\u3002",target:{name:"\u5751\u5E95\u88C2\u9699",dlat:.012,dlon:-.016,x:-462.4,z:363.8},resource:"helium3",demMin:-2604,demMax:-641,demCenter:-2334,slopeMean:5.8,patchKm:30.3,demFile:"assets/sites/gassendi.dem",demN:512,demRes:59.2252938,centerH:-2334.5,spawn:{x:2487.5,z:-947.6,rot:1.16,yaw:.69},elevation:-2334.5},{id:"tsiolkovsky",name:"\u9F50\u5965\u5C14\u79D1\u592B\u65AF\u57FA\u5751",en:"Tsiolkovsky",lat:-20.4,lon:129.1,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"185 km",desc:"\u6708\u7403\u80CC\u9762\u9AD8\u53CD\u7167\u7387\u649E\u51FB\u5751\uFF0C\u6697\u8272\u5751\u5E95\u4E0E\u660E\u4EAE\u4E2D\u592E\u5CF0\u5F62\u6210\u5F3A\u70C8\u5BF9\u6BD4\uFF0C\u662F\u4E1C\u65B9\u6D77\u4E4B\u5916\u6700\u9192\u76EE\u7684\u80CCside\u5730\u6807\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:.01,x:284.2,z:0},resource:"sample",demMin:-2034,demMax:1697,demCenter:-1760,slopeMean:3.3,patchKm:30.3,demFile:"assets/sites/tsiolkovsky.dem",demN:512,demRes:59.2252938,centerH:-1760.5,spawn:{x:-947.6,z:2665.1,rot:.91,yaw:1.48},elevation:-1760.5},{id:"orientale",name:"\u4E1C\u6D77\u76C6\u5730",en:"Orientale Basin",lat:-19.4,lon:-92.8,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"930 km",desc:"\u6708\u7403\u6700\u5E74\u8F7B\u7684\u591A\u73AF\u649E\u51FB\u76C6\u5730\uFF0C\u5185\u73AF\u3001\u5916\u73AF\u5C71\u810A\u5982\u5DE8\u6D6A\u51DD\u56FA\uFF0C\u662F\u7814\u7A76\u76C6\u5730\u5F62\u6210\u8FC7\u7A0B\u7684\u5929\u7136\u5B9E\u9A8C\u5BA4\u3002",target:{name:"\u5185\u73AF\u5C71\u810A",dlat:-.018,dlon:.02,x:572,z:-545.8},resource:"titanium",demMin:-2994,demMax:-2527,demCenter:-2740,slopeMean:2.6,patchKm:30.3,demFile:"assets/sites/orientale.dem",demN:512,demRes:59.2252938,centerH:-2740,spawn:{x:-2132.1,z:-1836,rot:1.37,yaw:1.26},elevation:-2740},{id:"marius",name:"\u9A6C\u91CC\u4E4C\u65AF\u4E18\u9675",en:"Marius Hills",lat:12,lon:-50,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"125 km",desc:"\u98CE\u66B4\u6D0B\u4E2D\u7684\u706B\u5C71\u7A79\u4E18\u7FA4\uFF0C\u6570\u767E\u5EA7\u4F4E\u7F13\u4E18\u9675\u4E0E\u873F\u8712\u6708\u6EAA\u4EA4\u9519\uFF0C\u88AB\u8BA4\u4E3A\u5B58\u5728\u5730\u4E0B\u7194\u5CA9\u7BA1\u3002",target:{name:"\u7A79\u4E18\u7FA4",dlat:.014,dlon:-.01,x:-296.6,z:424.5},resource:"helium3",demMin:-2441,demMax:-615,demCenter:-975,slopeMean:3.8,patchKm:30.3,demFile:"assets/sites/marius.dem",demN:512,demRes:59.2252938,centerH:-975,spawn:{x:-2013.7,z:1184.5,rot:.41,yaw:1.26},elevation:-975},{id:"reinergamma",name:"\u8D56\u7EB3\u5C14\u4F3D\u9A6C\u6DA1\u65CB",en:"Reiner Gamma",lat:7.5,lon:-59,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"70 km",desc:"\u6708\u7403\u6700\u5178\u578B\u7684\u6708\u9762\u6DA1\u65CB\uFF0C\u660E\u4EAE\u6761\u7EB9\u4E0E\u5F3A\u78C1\u5F02\u5E38\u91CD\u5408\uFF0C\u5730\u8868\u5F02\u5E38\u5E73\u5766\uFF0C\u662F\u672A\u89E3\u4E4B\u8C1C\u4E4B\u4E00\u3002",target:{name:"\u6DA1\u65CB\u4EAE\u7EB9\u4E2D\u5FC3",dlat:.012,dlon:-.014,x:-420.8,z:363.8},resource:"helium3",demMin:-2009,demMax:-1615,demCenter:-1757,slopeMean:2.6,patchKm:30.3,demFile:"assets/sites/reinergamma.dem",demN:512,demRes:59.2252938,centerH:-1757,spawn:{x:-414.6,z:2546.7,rot:.53,yaw:.55},elevation:-1757},{id:"ina",name:"\u4F0A\u7EB3\u6784\u9020",en:"Ina",lat:18.65,lon:5.3,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"3 km",desc:"\u76F4\u5F84\u7EA6 3 km \u7684\u6D45\u6D3C\u5730\uFF0C\u5185\u90E8\u4E18\u9675\u72B6\u5730\u5F62\u88AB\u89E3\u91CA\u4E3A\u8FD1\u671F\u706B\u5C71\u6216\u8131\u6C14\u6D3B\u52A8\u9057\u8FF9\u3002",target:{name:"\u6D3C\u5730\u4E2D\u592E",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-1110,demMax:69,demCenter:-326,slopeMean:3.8,patchKm:30.3,demFile:"assets/sites/ina.dem",demN:512,demRes:59.2252938,centerH:-326,spawn:{x:-2665.1,z:947.6,rot:1.03,yaw:1.51},elevation:-326},{id:"aristillus",name:"\u963F\u91CC\u65AF\u57FA\u5C14\u5751",en:"Aristillus",lat:33.9,lon:1.2,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"55 km",desc:"\u6F84\u6D77\u4E1C\u7F18\u7684\u590D\u6742\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u5E73\u5766\uFF0C\u5C04\u7EB9\u6E05\u6670\uFF0C\u662F\u6F84\u6D77\u7384\u6B66\u5CA9\u4E0E\u9AD8\u5730\u8FC7\u6E21\u5E26\u7684\u5730\u6807\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:.008,x:201.3,z:0},resource:"sample",demMin:-4873,demMax:-2881,demCenter:-4287,slopeMean:15.3,patchKm:30.3,demFile:"assets/sites/aristillus.dem",demN:512,demRes:59.2252938,centerH:-4287.5,spawn:{x:-177.7,z:1125.3,rot:1.34,yaw:1.68},elevation:-4287.5},{id:"theophilus",name:"\u897F\u5965\u83F2\u52D2\u65AF\u5751",en:"Theophilus",lat:-11.4,lon:26.4,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"100 km",desc:"\u9152\u6D77\u4E1C\u7F18\u7684\u5E74\u8F7B\u649E\u51FB\u5751\uFF0C\u4E2D\u592E\u5CF0\u9AD8\u7EA6 1.5 km\uFF0C\u5751\u58C1\u9636\u5730\u6E05\u6670\uFF0C\u4E0E\u897F\u91CC\u5C14\u5751\u76F8\u8FDE\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-4943,demMax:-1902,demCenter:-1968,slopeMean:25.2,patchKm:30.3,demFile:"assets/sites/theophilus.dem",demN:512,demRes:59.2252938,centerH:-1968.5,spawn:{x:-355.4,z:-2369,rot:1.15,yaw:1.58},elevation:-1968.5},{id:"piccolomini",name:"\u76AE\u79D1\u6D1B\u7C73\u5C3C\u5751",en:"Piccolomini",lat:-29.7,lon:32.2,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"88 km",desc:"\u5357\u90E8\u9AD8\u5730\u7684\u5E74\u8F7B\u649E\u51FB\u5751\uFF0C\u4E2D\u592E\u5CF0\u3001\u9636\u5730\u5185\u58C1\u4E0E\u5751\u5E95\u7194\u5CA9\u5E73\u539F\u6784\u6210\u5178\u578B\u590D\u6742\u5751\u7ED3\u6784\u3002",target:{name:"\u4E2D\u592E\u5CF0",dlat:0,dlon:0,x:0,z:0},resource:"sample",demMin:-2023,demMax:895,demCenter:-26,slopeMean:23,patchKm:30.3,demFile:"assets/sites/piccolomini.dem",demN:512,demRes:59.2252938,centerH:-26,spawn:{x:2605.9,z:-473.8,rot:.54,yaw:.84},elevation:-26},{id:"janssen",name:"\u8BA9\u68EE\u5751",en:"Janssen",lat:-45,lon:41,year:"\u5929\u7136\u5730\u8C8C",agency:"\u5929\u7136\u5730\u8C8C",diam:"190 km",desc:"\u5357\u90E8\u9AD8\u5730\u7684\u5927\u578B\u53E4\u8001\u649E\u51FB\u5751\uFF0C\u5751\u5E95\u5E03\u6EE1\u5C0F\u5751\u4E0E\u5C71\u810A\uFF0C\u4FDD\u7559\u65E9\u671F\u6708\u58F3\u7684\u649E\u51FB\u8BB0\u5F55\u3002",target:{name:"\u5751\u5E95\u5C71\u810A",dlat:.015,dlon:-.012,x:-257.3,z:454.8},resource:"titanium",demMin:-2519,demMax:-441,demCenter:-1224,slopeMean:6.6,patchKm:30.3,demFile:"assets/sites/janssen.dem",demN:512,demRes:59.2252938,centerH:-1224.5,spawn:{x:1421.4,z:-1658.3,rot:1.28,yaw:1.65},elevation:-1224.5}];function ox(s){return new Promise((e,t)=>{let n=new XMLHttpRequest;n.open("GET",s,!0),n.responseType="arraybuffer",n.onload=()=>n.status===200||n.status===0?e(n.response):t(new Error(s+" "+n.status)),n.onerror=()=>t(new Error("load fail "+s)),n.send()})}function cx(s){return new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=s})}var Dc=class{constructor(){this.on=!0,this.ctx=null}init(){if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{this.ctx=null}}tone(e,t,n="sine",i=.05,r=0){if(!this.on||!this.ctx)return;let a=this.ctx.currentTime,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,a),r&&o.frequency.linearRampToValueAtTime(e+r,a+t),c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(c).connect(this.ctx.destination),o.start(a),o.stop(a+t+.02)}noise(e=.12,t=.05,n=900){if(!this.on||!this.ctx)return;let i=this.ctx,r=i.sampleRate*e,a=i.createBuffer(1,r,i.sampleRate),o=a.getChannelData(0);for(let h=0;h<r;h++)o[h]=(Math.random()*2-1)*(1-h/r);let c=i.createBufferSource();c.buffer=a;let l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=n;let u=i.createGain();u.gain.value=t,c.connect(l).connect(u).connect(i.destination),c.start()}click(){this.tone(620,.05,"square",.02)}step(){this.noise(.09,.035,700+Math.random()*300)}beep(){this.tone(880,.08,"sine",.035),this.tone(1320,.06,"sine",.02)}good(){this.tone(660,.12,"sine",.05),setTimeout(()=>this.tone(990,.18,"sine",.05),90)}bad(){this.tone(220,.22,"sawtooth",.05,-60)}alarm(){this.tone(520,.18,"square",.05),setTimeout(()=>this.tone(380,.18,"square",.05),200)}drill(){this.noise(.35,.05,420)}ambient(){if(!this.ctx||!this.on||this.hum)return;let e=this.ctx,t=e.createOscillator(),n=e.createGain(),i=e.createOscillator();t.type="sine",t.frequency.value=62,i.type="sine",i.frequency.value=118,n.gain.value=.012,t.connect(n),i.connect(n),n.connect(e.destination),t.start(),i.start(),this.hum=!0}},va=class{constructor(e,t){this.renderer=e,this.ui=t,this.world=new xa(e),this.audio=new Dc,this.state=this.newState(),this.keys={},this.joy={x:0,y:0,active:!1},this.look={dragging:!1,x:0,y:0,id:null},this.paused=!1,this.panel=null,this.stepAcc=0,this.lastStep=0,this.bindInput(),this.loop=this.loop.bind(this),this.lastT=performance.now(),requestAnimationFrame(this.loop)}newState(){return{started:!1,siteId:null,site:null,met:0,phase:0,inv:{roverkit:1},stats:{scanned:0,regolith:0,special:0,samples:0,photos:0,built:0,distance:0},flags:{o2refill:!1,nightIn:!1,nightDone:!1,target:!1,returned:!1,complete:!1},hp:{o2:100,pw:100,temp:20,dmg:100,jet:100},base:{power:0,storage:0},missions:[],craftQueue:[],timeScale:30,rover:null,inRover:!1,equip:{},savedAt:0}}async bootMenu(e){this.mode="menu",this.world.menuScene=await this.world.showMenu(e),this.world.scene=this.world.menuScene,this.world.camera.aspect=innerWidth/innerHeight,this.world.camera.updateProjectionMatrix(),this.ui.show("menu")}async startSite(e,t=null){let n=wn.find(r=>r.id===e);this.state=t||this.newState(),Number.isFinite(this.state.met)||(this.state.met=0),Number.isFinite(this.state.phase)||(this.state.phase=.3),Number.isFinite(this.state.timeScale)||(this.state.timeScale=1),this.state.siteId=e,this.state.site=n,this.state.missions=this.state.missions.length?this.state.missions:pu(n).map(r=>({...r,done:!1,prog:0})),this.ui.setLoading("\u88C5\u8F7D\u771F\u5B9E\u9AD8\u7A0B\u2026");let i=await this.loadDem(n);return this.world.mapImage=await cx("assets/moon_map.jpg"),t||(this.state.inv={scanner:1,pick:1,flag:1,roverkit:1},this.state.hp={o2:100,pw:100,temp:21,dmg:100,jet:100},this.applyCheats(!0)),await this.world.enterSite({...n,seed:3},i),this.applyCheats(!0),!t&&n.target&&(n.target={...n.target,x:this.world.playerPos.x-1500,z:this.world.playerPos.z+300}),this.world.landmark=n.target,n.target&&this.world.addLandmark(n.target),this.mode="surface",this.ui.show("hud"),this.ui.setSite(n),this.ui.renderObjectives(this.state),this.ui.updateVitals(this.state),t&&this.restoreWorld(t),this.state.started=!0,this.audio.init(),this.audio.ambient(),this.ui.toast(`\u5DF2\u7740\u9646\uFF1A${n.name} \xB7 ${n.lat.toFixed(2)}\xB0 ${n.lon.toFixed(2)}\xB0`,"good"),this.paused=!1,this.save(),n}async loadDem(e){let t=await ox(e.demFile),n=new Int16Array(t);return{n:e.demN,res:e.demRes,data:n,cx:Math.floor(e.demN/2),cy:Math.floor(e.demN/2),centerH:e.centerH}}restoreWorld(e){for(let t of e.buildings||[]){let n=this.world.addBuilding(t.type,t.x,t.z,t.rot);t.type==="rover"&&(this.state.rover=this.world.rover)}for(let t of this.world.nodes){let n=`${Math.round(t.x)}:${Math.round(t.z)}`;(e.picked||[]).includes(n)&&(t.obj.visible=!1,t.picked=!0),(e.scannedNodes||[]).includes(n)&&(t.scanned=!0,t.obj.userData.ring.material.opacity=.28)}e.playerPos&&this.world.playerPos.set(e.playerPos[0],e.playerPos[1],e.playerPos[2])}loop(e){requestAnimationFrame(this.loop);let t=Math.min(.05,(e-this.lastT)/1e3);if(this.lastT=e,this.mode==="menu"){this.world.update(t),this.renderer.render(this.world.scene,this.world.camera);return}if(this.mode==="surface"){if(!this.paused)try{this.update(t)}catch(n){console.error("update error",n)}if(this.world.update(t),!this._lowQ&&this.state.met>10&&this.fps&&this.fps<22){this._lowQ=!0;try{this.world.renderer.setPixelRatio(1),this.world.sun&&(this.world.sun.castShadow=!1),this.ui.toast("\u5DF2\u81EA\u52A8\u964D\u4F4E\u753B\u8D28\u4EE5\u4FDD\u8BC1\u6D41\u7545","info")}catch{}}this.renderer.render(this.world.scene,this.world.camera)}}applyCheats(e=!1){let t=this.state,n=this.cheatCfg;!n||!t||!t.hp||(n.infO2&&(t.hp.o2=100),n.infPw&&(t.hp.pw=100),n.god&&(t.hp.dmg=100,t.hp.temp=22),e&&(Number.isFinite(n.o2)&&(t.hp.o2=n.o2),Number.isFinite(n.pw)&&(t.hp.pw=n.pw),Number.isFinite(n.temp)&&(t.hp.temp=n.temp),Number.isFinite(n.dmg)&&(t.hp.dmg=n.dmg),Number.isFinite(n.jet)&&(t.hp.jet=n.jet),Number.isFinite(n.timeScale)&&(t.timeScale=n.timeScale)))}cheatAdd(e,t=1){wt[e]&&(this.state.inv[e]=(this.state.inv[e]||0)+t,this.ui.updateBag(),this.save())}cheatGift(e=50){let t=this.state;for(let n of["regolith","ilmenite","ice","helium3","sample","rareEarth","basalt","anorthosite","aluminum","silicon","alloy","circuit","battery","glass","ceramic"])t.inv[n]=(t.inv[n]||0)+e;this.ui.updateBag(),this.save()}update(e){let t=this.state,n=this.world;this.applyCheats(!1),t.met+=e,t.phase+=e/960,t.phase>=1&&(t.phase-=1);let i=n.setTimePhase(t.phase);this.updateEnvironment(e,i),this.move(e),this.updateNeeds(e,i),this.updateMissions(),this.updatePrompt(),n.updateCamera(e),this.ui.updateVitals(t),this.ui.updateClock(t,i)}updateEnvironment(e,t){let n=this.state,i=this.world,r=t.elev;r>.22?i.sun.color.setHex(16775920):r>0&&i.sun.color.setHex(16770240),i.playerLight&&(i.playerLight.intensity=r<.02?1.4:0),r<.02&&this.state.hp.pw>1?i.headlamp.intensity=200:this.headlight&&this.state.hp.pw>1?i.headlamp.intensity=260:i.headlamp.intensity=0;let a=0;for(let l of i.buildings)l.type==="solar"&&(a+=1.2);n.base.generation=a*Math.max(0,Math.min(1,r*3)),n.base.power=Math.min(100,n.base.power+(n.base.generation>0?n.base.generation*e*.5:0)),r<0&&(n.base.power=Math.max(0,n.base.power-1.2*e*.35)),n.hp.temp=20+(r>0?r*85:r*95),n.hp.pw>0&&(n.hp.pw=Math.max(0,n.hp.pw-e*(r<0?.1:.02))),(i.buildings.some(l=>Math.hypot(l.x-i.playerPos.x,l.z-i.playerPos.z)<10)||Math.hypot(i.lander.position.x-i.playerPos.x,i.lander.position.z-i.playerPos.z)<10)&&n.base.power>5&&(n.hp.pw=Math.min(100,n.hp.pw+e*1.1)),this.equipped("solarpack")&&r>.18&&(n.hp.pw=Math.min(100,n.hp.pw+e*.5))}move(e){let t=this.world,n=this.state,i=t.playerPos,r=this.keys.shift||this.ui.sprint,a=n.inRover&&t.rover,o=a?13:r?6.2:3.4,c=this.slopeAt(i.x,i.z);c>.5&&(o*=Math.max(.2,1-(c-.5)*1.2));let l=this.joy.x+(this.keys.d?1:0)-(this.keys.a?1:0),u=this.joy.y+(this.keys.w?1:0)-(this.keys.s?1:0),h=0,d=0;if(Math.hypot(l,u)>.08){let x=Math.hypot(l,u),m=-Math.sin(this.world.camYaw),f=-Math.cos(this.world.camYaw),y=Math.cos(this.world.camYaw),_=-Math.sin(this.world.camYaw);h=(m*-u+y*l)/x,d=(f*-u+_*l)/x}let p=Math.hypot(h,d)>.05;if(a){let x=t.rover;p&&(x.rot=Math.atan2(h,d),x.x+=h*o*e,x.z+=d*o*e,x.x=Math.max(-9600,Math.min(9600,x.x)),x.z=Math.max(-9600,Math.min(9600,x.z)),x.obj.rotation.y=x.rot,x.obj.position.set(x.x,t.heightAt(x.x,x.z),x.z),i.set(x.x,t.heightAt(x.x,x.z)+1,x.z),x.obj.userData.wheels.forEach(m=>m.rotation.x+=o*e*2.2),n.hp.pw=Math.max(0,n.hp.pw-e*.05),Math.random()<e*6&&t.puff(i.x,i.y,i.z,1)),t.camYaw+=0,this.world.astronaut.visible=!1}else{if(t.astronaut.visible=t.camMode!==1,p){let y=i.x+h*o*e,_=i.z+d*o*e;Math.abs(y)<9600&&Math.abs(_)<9600&&(i.x=y,i.z=_),this.world.astronaut.rotation.y=Math.atan2(h,d),this.stepAcc+=o*e,this.stepAcc>1.25&&(this.stepAcc=0,this.audio.step(),this.world.puff(i.x-h*.3,t.heightAt(i.x,i.z),i.z-d*.3,2),this.world.addFootprint(i.x-h*.2,t.heightAt(i.x,i.z),i.z-d*.2,Math.atan2(h,d))),n.stats.distance+=o*e,n.hp.pw=Math.max(0,n.hp.pw-e*(r?.09:.04)),n.hp.o2=Math.max(0,n.hp.o2-e*(r?.09:.055)*(this.equipped("oxypack")?.75:1))}else n.hp.o2=Math.max(0,n.hp.o2-e*.018*(this.equipped("oxypack")?.75:1));let x=Math.sin(this.world.t*(p?7:1.2))*(p?.5:.05),m=t.astronaut.userData;m&&(m.armL.rotation.x=x,m.armR.rotation.x=-x,m.legL.rotation.x=-x*.9,m.legR.rotation.x=x*.9),this.vy=(this.vy||0)-1.62*e,i.y+=this.vy*e;let f=t.heightAt(i.x,i.z);i.y<=f+.02?(this.vy<-3.2&&(n.hp.dmg=Math.max(0,n.hp.dmg-Math.min(12,Math.abs(this.vy)*.9)),this.audio.bad(),this.ui.toast("\u7740\u9646\u51B2\u51FB\uFF0C\u5B87\u822A\u670D\u53D7\u635F","bad")),i.y=f,this.vy=0,this.onGround=!0):this.onGround=!1,t.astronaut.position.copy(i),this.jetting&&n.hp.jet>0&&(this.vy=Math.min(4.4,this.vy+6.5*e),n.hp.jet=Math.max(0,n.hp.jet-e*3.2),n.hp.pw=Math.max(0,n.hp.pw-e*.12),t.puff(i.x,i.y-.4,i.z,1))}this.world.camMode===2&&(this.world.camDist=a?10.5:7.2),(Math.hypot(t.lander.position.x-i.x,t.lander.position.z-i.z)<6||t.buildings.some(x=>(x.type==="habitat"||x.type==="o2plant")&&Math.hypot(x.x-i.x,x.z-i.z)<8))&&(n.hp.o2<100&&(n.hp.o2=Math.min(100,n.hp.o2+e*1.5),n.flags.o2refill=!0),n.hp.jet=Math.min(100,n.hp.jet+e*1.2)),t.rover&&!n.inRover&&Math.hypot(t.rover.x-i.x,t.rover.z-i.z)<3.4&&(this.promptText="\u6309 E \u9A7E\u9A76\u6708\u7403\u8F66")}updatePrompt(){let e=this.world,t=this.state;if(this.panel||this.ui.panelOpen){this.ui.setPrompt("");return}if(t.inRover){this.ui.setPrompt("E \u4E0B\u8F66 \xB7 \u6447\u6746\u9A7E\u9A76");return}if(e.rover&&Math.hypot(e.rover.x-e.playerPos.x,e.rover.z-e.playerPos.z)<3.6){this.ui.setPrompt("E \u9A7E\u9A76\u6708\u7403\u8F66");return}let n=this.nearestNode();if(n){this.ui.setPrompt(`E \u91C7\u96C6 ${n.obj.userData.label}`);return}if(Math.hypot(e.lander.position.x-e.playerPos.x,e.lander.position.z-e.playerPos.z)<7){this.ui.setPrompt("E \u4F7F\u7528\u7740\u9646\u5668\u5236\u9020\u8231");return}let r=e.buildings.find(a=>Math.hypot(a.x-e.playerPos.x,a.z-e.playerPos.z)<7);if(r){this.ui.setPrompt(`E \u68C0\u67E5 ${r.type}`);return}this.ui.setPrompt("")}updateNeeds(e,t){let n=this.state;t.elev<-.05&&(n.hp.pw<=0||!this.heater)&&(n.hp.dmg=Math.max(0,n.hp.dmg-e*.35)),n.hp.o2<=0&&this.rescue("\u6C27\u6C14\u8017\u5C3D"),n.hp.dmg<=0&&this.rescue("\u5B87\u822A\u670D\u5931\u6548"),n.hp.o2<18&&!this._o2warn&&(this._o2warn=!0,this.audio.alarm(),this.ui.toast("\u6C27\u6C14\u4E0D\u8DB3 18%","bad")),n.hp.o2>25&&(this._o2warn=!1),n.hp.temp=t.elev>0?21+t.elev*92:21+t.elev*130;let i=t.elev<-.02;i&&!n.flags.nightIn&&(n.flags.nightIn=!0,this.ui.toast("\u8FDB\u5165\u6708\u591C\uFF0C\u6CE8\u610F\u4FDD\u6E29\u4E0E\u7535\u91CF","info")),!i&&n.flags.nightIn&&!n.flags.nightDone&&n.hp.dmg>20&&(n.flags.nightDone=!0,n.flags.nightIn=!1,this.ui.toast("\u71AC\u8FC7\u6708\u591C\uFF0C\u592A\u9633\u91CD\u65B0\u5347\u8D77","good"),this.audio.good());let r=this.world;r.buildings.some(o=>o.type==="o2plant"&&Math.hypot(o.x-r.playerPos.x,o.z-r.playerPos.z)<10)&&n.base.power>2&&(n.hp.o2=Math.min(100,n.hp.o2+e*.9),n.flags.o2refill=!0),n.hp.dmg<100&&n.hp.pw>50&&(n.hp.dmg=Math.min(100,n.hp.dmg+e*.02))}rescue(e){if(this._rescuing)return;this._rescuing=!0;let t=this.state;setTimeout(()=>{this.showModal("\u7D27\u6025\u6551\u63F4",`${e}\u3002\u57FA\u5730\u9065\u63A7\u542F\u52A8\u4E86\u6551\u63F4\u7A0B\u5E8F\uFF0C\u4F60\u88AB\u9001\u56DE\u7740\u9646\u5668\uFF0C\u90E8\u5206\u968F\u8EAB\u7269\u8D44\u5728\u8F6C\u79FB\u4E2D\u4E22\u5931\u3002`,[{label:"\u7EE7\u7EED",cb:()=>{let n=this.world;n.playerPos.set(n.lander.position.x+5,n.heightAt(n.lander.position.x+5,n.lander.position.z+3),n.lander.position.z+3),this.vy=0,t.hp={o2:80,pw:60,temp:20,dmg:70,jet:40};let i={},r=0;for(let c in t.inv)r+=t.inv[c];let a=Math.ceil(r*.3),o=0;for(let c in t.inv){let l=Math.min(t.inv[c],a-o);if(l>0&&(t.inv[c]-=l,o+=l,i[c]=l),o>=a)break}this.ui.toast("\u635F\u5931\u7269\u8D44\uFF1A"+(Object.entries(i).map(([c,l])=>wt[c].name+"\xD7"+l).join("\u3001")||"\u65E0"),"bad"),this._rescuing=!1}}])},400)}slopeAt(e,t){let n=this.world,i=n.heightAt(e,t),r=(n.heightAt(e+3,t)-n.heightAt(e-3,t))/6,a=(n.heightAt(e,t+3)-n.heightAt(e,t-3))/6;return Math.hypot(r,a)}nearestNode(e=3.6){let t=this.world,n=t.playerPos,i=null,r=e;for(let a of t.nodes){if(a.picked)continue;let o=Math.hypot(a.x-n.x,a.z-n.z);o<r&&(r=o,i=a)}return i}interact(){let e=this.state,t=this.world;if(e.inRover){e.inRover=!1,this.ui.toast("\u5DF2\u79BB\u5F00\u6708\u7403\u8F66","info"),t.playerPos.set(t.rover.x+2.2,t.heightAt(t.rover.x+2.2,t.rover.z),t.rover.z);return}if(t.rover&&Math.hypot(t.rover.x-t.playerPos.x,t.rover.z-t.playerPos.z)<3.6){e.inRover=!0,this.ui.toast("\u8FDB\u5165\u6708\u7403\u8F66\uFF0CW/\u6447\u6746 \u524D\u8FDB","info");return}let n=this.nearestNode();if(n){this.harvest(n);return}if(Math.hypot(t.lander.position.x-t.playerPos.x,t.lander.position.z-t.playerPos.z)<7){this.openCraft();return}this.ui.toast("\u9644\u8FD1\u6CA1\u6709\u53EF\u4EA4\u4E92\u76EE\u6807","info")}harvest(e){let t=this.state;if(this._harvesting)return;this._harvesting=!0;let n=this.world,i=1+(this.equipped("drill")?1.2:0)+(this.equipped("corebit")?.6:0),r=this.equipped("corebit")?1:0;this.ui.toast(`\u6B63\u5728\u91C7\u96C6 ${e.obj.userData.label}\u2026`,"info"),this.audio.drill(),setTimeout(()=>{let a=e.amount+r,o=e.type;this.addItem(o,a),t.stats[o]=(t.stats[o]||0)+a,o==="regolith"&&(t.stats.regolith+=0),e.picked=!0,e.obj.visible=!1,n.puff(e.x,n.heightAt(e.x,e.z)+.4,e.z,8),this.ui.toast(`\u83B7\u5F97 ${e.obj.userData.label} \xD7${a}`,"good"),this.audio.beep(),this._harvesting=!1,this.save()},Math.round(1400/i))}scan(){let e=this.world,t=this.state;e.scanPulse(e.playerPos.x,e.playerPos.z),this.audio.beep();let n=0;for(let i of e.nodes)i.picked||Math.hypot(i.x-e.playerPos.x,i.z-e.playerPos.z)<160&&(i.scanned=!0,i.obj.userData.ring.material.opacity=.3,n++);t.stats.scanned=Math.max(t.stats.scanned,e.nodes.filter(i=>i.scanned&&!i.picked).length),this.ui.toast(`\u626B\u63CF\u5B8C\u6210\uFF1A\u6807\u8BB0 ${n} \u4E2A\u8D44\u6E90\u70B9\uFF08120 m\uFF09`,"info"),this.ui.renderObjectives(t)}addItem(e,t=1){this.state.inv[e]=(this.state.inv[e]||0)+t,this.ui.updateBag()}equipped(e){return!!(this.state.equip&&this.state.equip[e])}useItem(e){let t=this.state;if(!t.inv[e])return;let n=wt[e];if(n?.equip){t.equip=t.equip||{},t.equip[e]=!t.equip[e],this.ui.toast(`${n.name}\u5DF2${t.equip[e]?"\u88C5\u5907":"\u5378\u4E0B"}`,"info"),this.audio.click(),this.ui.renderInventory(),this.ui.updateBag(),this.save();return}if(e==="o2can")t.hp.o2=Math.min(100,t.hp.o2+35),this.ui.toast("\u8865\u5145\u6C27\u6C14 +35%","good");else if(e==="batpack")t.hp.pw=Math.min(100,t.hp.pw+40),this.ui.toast("\u8865\u5145\u7535\u91CF +40%","good");else if(e==="repairkit")t.hp.dmg=Math.min(100,t.hp.dmg+30),this.ui.toast("\u4FEE\u8865\u5B87\u822A\u670D +30%","good");else if(e==="medkit")t.hp.dmg=Math.min(100,t.hp.dmg+35),t.hp.temp+=35,this.ui.toast("\u6025\u6551\u5305\uFF1A\u670D\u635F +35%\uFF0C\u4F53\u6E29 +35%","good");else if(e==="thermo")t.hp.temp+=45,t.hp.pw=Math.max(0,t.hp.pw-8),this.ui.toast("\u4FDD\u6E29\u6BEF\u5DF2\u5C55\u5F00\uFF1A\u4F53\u6E29 +45%","good");else if(e==="flare")this.lightFlare(),this.ui.toast("\u4FE1\u53F7\u5F39\u5DF2\u70B9\u4EAE","info");else if(e==="lamp")this.placeLamp(),this.ui.toast("\u7167\u660E\u706F\u5DF2\u653E\u7F6E","good");else if(e==="flag"){this.plantFlag();return}else if(e==="roverkit"){let i=this.world;if(i.rover){this.ui.toast("\u5DF2\u6709\u6708\u7403\u8F66","bad");return}let r=i.camYaw,a=i.playerPos.x+Math.sin(r)*11,o=i.playerPos.z+Math.cos(r)*11,c=i.addRover(a,o,r+Math.PI);t.rover={x:c.x,z:c.z,rot:c.rot},this.ui.toast("\u6708\u7403\u8F66\u5DF2\u90E8\u7F72\uFF1A\u9760\u8FD1\u6309 E \u9A7E\u9A76","good")}else return;t.inv[e]--,t.inv[e]||delete t.inv[e],this.audio.good(),this.ui.renderInventory(),this.ui.updateBag(),this.save()}lightFlare(){let e=this.world,t=new pn(16739149,2.4,34,1.6);t.position.set(e.playerPos.x,e.heightAt(e.playerPos.x,e.playerPos.z)+1.2,e.playerPos.z),e.scene.add(t),setTimeout(()=>{e.scene.remove(t)},18e3)}placeLamp(){let e=this.world,t=this.state,n=e.playerPos.x+Math.sin(e.camYaw)*1.2,i=e.playerPos.z+Math.cos(e.camYaw)*1.2,r=e.heightAt(n,i),a=new pn(16773840,1.9,40,1.5);a.position.set(n,r+.9,i);let o=new me(new en(.03,.04,1.1,8),new $e({color:13620957,metalness:.8,roughness:.4}));o.position.set(n,r+.55,i);let c=new me(new Lt(.14,10,8),new ft({color:16774351}));c.position.set(n,r+1.12,i),e.scene.add(a,o,c),t.lamps=t.lamps||[],t.lamps.push({x:n,z:i}),this.audio.good()}plantFlag(){let e=this.world,t=new Ye;t.add(new me(new en(.025,.03,2.2,6),new $e({color:13620957,metalness:.8,roughness:.4})));let n=new me(new Ei(.95,.6),new $e({color:16758085,roughness:.8,side:Mt}));n.position.set(.5,.85,0),t.add(n),t.position.set(e.playerPos.x,e.heightAt(e.playerPos.x,e.playerPos.z),e.playerPos.z),t.children.forEach(i=>i.castShadow=!0),e.scene.add(t),this.ui.toast("\u65D7\u5E1C\u5DF2\u63D2\u5728\u6708\u9762\u4E0A","good")}canCraft(e){let t=this.state.inv;return Object.entries(e.cost).every(([n,i])=>(t[n]||0)>=i)}craft(e){let t=_a.find(n=>n.id===e);if(!(!t||!this.canCraft(t))){for(let[n,i]of Object.entries(t.cost))this.state.inv[n]-=i,this.state.inv[n]||delete this.state.inv[n];this.addItem(t.out,t.n),this.ui.toast(`\u5408\u6210\u5B8C\u6210\uFF1A${wt[t.out].name} \xD7${t.n}`,"good"),this.audio.good(),this.ui.renderCraft(),this.ui.updateBag(),this.save()}}build(e){let t=this.state,n=this.world,i=ya[e];if(!i)return!1;if(e!=="rover"&&!Object.entries(i.cost).every(([h,d])=>(t.inv[h]||0)>=d))return this.ui.toast("\u8D44\u6E90\u4E0D\u8DB3","bad"),!1;if(e==="rover"&&n.rover)return this.ui.toast("\u5DF2\u6709\u6708\u7403\u8F66","bad"),!1;let r=this.world.camYaw,a=e==="rover"?9:6.5,o=n.playerPos.x+Math.sin(r)*a,c=n.playerPos.z+Math.cos(r)*a;if(o=Math.max(-9400,Math.min(9400,o)),c=Math.max(-9400,Math.min(9400,c)),this.slopeAt(o,c)>.45)return this.ui.toast("\u5730\u9762\u5761\u5EA6\u8FC7\u5927\uFF0C\u65E0\u6CD5\u5EFA\u9020","bad"),!1;for(let h of n.buildings)if(Math.hypot(h.x-o,h.z-c)<5)return this.ui.toast("\u4E0E\u65E2\u6709\u8BBE\u65BD\u91CD\u53E0","bad"),!1;for(let[h,d]of Object.entries(i.cost))t.inv[h]-=d,t.inv[h]||delete t.inv[h];let u=Math.atan2(Math.sin(r),Math.cos(r))+Math.PI;if(e==="rover"){let h=n.addRover(o,c,u);t.rover={x:o,z:c,rot:u}}else n.addBuilding(e,o,c,u),t.buildings=t.buildings||[],t.buildings.push({type:e,x:o,z:c,rot:u});return t.stats.built++,this.ui.toast(`\u5EFA\u9020\u5B8C\u6210\uFF1A${i.name}`,"good"),this.audio.good(),this.ui.renderObjectives(t),this.ui.renderBuild(),this.ui.updateBag(),this.save(),!0}updateMissions(){let e=this.state,t=this.world,n=d=>e.missions.find(p=>p.id===d)?.done,i=(d,p)=>{let g=e.missions.find(x=>x.id===d);!g||g.done||(g.prog=Math.max(g.prog||0,p),g.prog>=g.target&&(g.done=!0,this.ui.toast(`\u76EE\u6807\u5B8C\u6210\uFF1A${g.title}`,"good"),this.audio.good(),this.ui.renderObjectives(e),this.save()))};i("m1",e.stats.scanned),i("m2",this.count("regolith")),t.buildings.some(d=>d.type==="solar")&&i("m3",1),t.buildings.some(d=>d.type==="o2plant")&&e.flags.o2refill&&i("m4",1);let r=e.site.resource;i("m5",this.count(r));let a=e.site.target.x,o=e.site.target.z;Math.hypot(a-t.playerPos.x,o-t.playerPos.z)<12&&!e.flags.target&&(e.flags.target=!0,e.inv.camera?(e.flags.photo=!0,this.ui.toast("\u5DF2\u62CD\u6444\u5730\u6807\u5168\u666F","good"),this.cameraFlash()):this.ui.toast("\u5DF2\u62B5\u8FBE\u5730\u6807\uFF0C\u9700\u8981\u76F8\u673A\u8BB0\u5F55\uFF08\u53EF\u5728\u7740\u9646\u5668\u5408\u6210\uFF09","info")),i("m6",e.flags.target&&e.flags.photo?1:0),i("m7",e.flags.nightDone?1:0);let l=t.buildings.some(d=>d.type==="beacon"),u=t.buildings.some(d=>d.type==="comms");i("m8",(l?1:0)+(u?1:0)),Math.hypot(t.lander.position.x-t.playerPos.x,t.lander.position.z-t.playerPos.z)<8&&this.count("sample")>=2&&e.missions.filter(d=>d.id!=="m9").every(d=>d.done)&&(e.flags.returned||(e.flags.returned=!0,this.completeMission()))}count(e){let t=this.state;return e==="regolith"?t.stats.regolith||0:e==="sample"?t.stats.sample||0:t.stats[e]||0}cameraFlash(){let e=document.createElement("div");e.style.cssText="position:fixed;inset:0;background:#fff;opacity:.9;z-index:60;pointer-events:none;transition:opacity .25s",document.body.appendChild(e),requestAnimationFrame(()=>e.style.opacity="0"),setTimeout(()=>e.remove(),300),this.audio.tone(1200,.06,"square",.04)}completeMission(){let e=this.state;e.flags.complete=!0,this.paused=!0;let t=e.missions;this.showModal("\u4EFB\u52A1\u5B8C\u6210",`\u524D\u54E8\u7AD9\u5DF2\u5EFA\u7ACB\uFF0C\u6837\u672C\u5DF2\u5F52\u6863\u3002
\u7AD9\u70B9\uFF1A${e.site.name}
\u7528\u65F6\uFF1A${Math.floor(e.met/60)} \u5206 ${Math.floor(e.met%60)} \u79D2
\u91C7\u96C6\u8D44\u6E90\uFF1A${Object.values(e.inv).reduce((n,i)=>n+i,0)} \u4EF6`,[{label:"\u7EE7\u7EED\u63A2\u7D22",cb:()=>{this.paused=!1}},{label:"\u8FD4\u56DE\u9009\u70B9",cb:()=>{this.save(),location.reload()}}]),this.audio.good()}save(){try{let e=this.state,t={siteId:e.siteId,met:e.met,phase:e.phase,timeScale:e.timeScale,inv:e.inv,stats:e.stats,flags:e.flags,hp:e.hp,base:e.base,missions:e.missions,buildings:e.buildings,equip:e.equip,picked:this.world.nodes.filter(n=>n.picked).map(n=>`${Math.round(n.x)}:${Math.round(n.z)}`),scannedNodes:this.world.nodes.filter(n=>n.scanned).map(n=>`${Math.round(n.x)}:${Math.round(n.z)}`),playerPos:[this.world.playerPos.x,this.world.playerPos.y,this.world.playerPos.z],ts:Date.now()};localStorage.setItem("lunar_save",JSON.stringify(t)),e.savedAt=t.ts}catch{}}loadSave(){try{let e=JSON.parse(localStorage.getItem("lunar_save"));if(e&&e.siteId)return e}catch{}return null}openBag(){this.panel="bag",this.ui.renderInventory(),this.ui.openPanel("\u80CC\u5305",`${Object.values(this.state.inv).reduce((e,t)=>e+t,0)} / ${60+this.capacity()}`)}capacity(){return this.world.buildings.filter(e=>e.type==="storage").length*25+(this.equipped("samplebox")?12:0)}openCraft(){this.panel="craft",this.ui.renderCraft(),this.ui.openPanel("\u5408\u6210\u53F0","\u7740\u9646\u5668\u5236\u9020\u8231 \xB7 \u5C31\u5730\u8D44\u6E90\u5229\u7528")}openBuild(){this.panel="build",this.ui.renderBuild(),this.ui.openPanel("\u5EFA\u9020","\u9009\u62E9\u8BBE\u65BD\uFF0C\u653E\u7F6E\u5728\u9762\u524D 6 \u7C73\u5904")}openLocalMap(){this.panel="map",this.ui.renderLocalMap(),this.ui.openPanel("\u533A\u57DF\u5730\u56FE","\u62D6\u52A8\u5E73\u79FB \xB7 \u53CC\u6307/\u6EDA\u8F6E\u7F29\u653E \xB7 100 m \u7B49\u9AD8\u7EBF")}openPause(){this.paused=!0,this.panel="pause",this.ui.renderPause()}closePanel(){this.panel=null,this.paused=!1,this.ui.closePanel()}openCredits(){this.panel="credits",this.ui.renderCredits(),this.ui.openPanel("\u6570\u636E\u4E0E\u81F4\u8C22","\u5168\u90E8\u79BB\u7EBF\u5185\u5D4C")}openHelp(){this.panel="help",this.ui.renderHelp(),this.ui.openPanel("\u64CD\u4F5C\u8BF4\u660E","")}showModal(e,t,n){this.ui.modal(e,t,n)}bindInput(){let e=this.world,t=(h,d)=>{this.joy.x=h,this.joy.y=d,this.ui.setStick(h,d)},n=document.getElementById("stick"),i=null,r=()=>n.getBoundingClientRect(),a=h=>{let d=r(),p=d.left+d.width/2,g=d.top+d.height/2,x=(h.clientX-p)/(d.width/2),m=(h.clientY-g)/(d.height/2),f=Math.hypot(x,m);f>1&&(x/=f,m/=f),t(x,-m)};n.addEventListener("pointerdown",h=>{i=h.pointerId,n.setPointerCapture(i),a(h),h.preventDefault()}),n.addEventListener("pointermove",h=>{i===h.pointerId&&a(h)});let o=h=>{i===h.pointerId&&(i=null,t(0,0))};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o);let c=this.renderer.domElement;c.addEventListener("pointerdown",h=>{this.ui.panelOpen||(h.clientX>innerWidth*.32||this.mode==="menu")&&(this.look.dragging=!0,this.look.id=h.pointerId,this.look.x=h.clientX,this.look.y=h.clientY,c.setPointerCapture(h.pointerId))}),c.addEventListener("pointermove",h=>{if(!this.look.dragging||h.pointerId!==this.look.id)return;let d=h.clientX-this.look.x,p=h.clientY-this.look.y;this.look.x=h.clientX,this.look.y=h.clientY,this.mode==="menu"&&this.world.moonPivot?(this.world.moonPivot.rotation.y+=d*.008,this.world.moonPivot.rotation.x=Math.max(-.6,Math.min(.6,this.world.moonPivot.rotation.x+p*.004))):this.mode==="surface"&&(this.world.camYaw-=d*.0055,this.world.camPitch=Math.max(-.95,Math.min(this.skyView?1.28:.55,this.world.camPitch-p*.004)),this.state.inRover&&(this.world.rover.rot=this.world.camYaw))});let l=h=>{h.pointerId===this.look.id&&(this.look.dragging=!1,this.look.id=null)};c.addEventListener("pointerup",l),c.addEventListener("pointercancel",l),addEventListener("keydown",h=>{let d=h.key.toLowerCase();this.keys[d]=!0,this.mode==="surface"&&(d==="e"&&this.interact(),d==="q"&&this.scan(),d==="b"&&this.openBuild(),d==="i"&&this.openBag(),d==="m"&&this.openLocalMap(),d==="tab"&&(h.preventDefault(),this.openLocalMap()),d==="escape"&&(this.ui.panelOpen?this.closePanel():this.openPause()),d==="f"&&(this.jetting=!0),d===" "&&(this.jump(),h.preventDefault()),d==="l"&&this.toggleLight(),d==="v"&&this.toggleView())}),addEventListener("keyup",h=>{let d=h.key.toLowerCase();this.keys[d]=!1,d==="f"&&(this.jetting=!1)}),addEventListener("blur",()=>{this.keys={},this.jetting=!1});let u=(h,d)=>document.getElementById(h).addEventListener("click",p=>{p.stopPropagation(),this.audio.init(),this.audio.click(),d()});u("btnJump",()=>this.jump()),u("btnJet",()=>this.toggleJet()),u("btnScan",()=>this.scan()),u("btnGrab",()=>this.interact()),u("btnBuild",()=>this.openBuild()),u("btnBag",()=>this.openBag()),u("btnCraft",()=>this.openCraft()),u("btnMap",()=>this.openLocalMap()),u("btnLight",()=>this.toggleLight()),u("btnView",()=>this.toggleView()),u("btnPause",()=>this.openPause()),u("btnLog",()=>this.ui.renderLog()),u("btnSprint",()=>{this.ui.sprint=!this.ui.sprint,document.getElementById("btnSprint").classList.toggle("on",this.ui.sprint)}),document.getElementById("panelClose").addEventListener("click",()=>this.closePanel()),document.getElementById("panel").addEventListener("click",h=>{h.target.id==="panel"&&this.closePanel()}),document.getElementById("modal").addEventListener("click",h=>{h.target.id==="modal"&&this.ui.closeModal()}),addEventListener("resize",()=>{this.world.camera&&(this.world.camera.aspect=innerWidth/innerHeight,this.world.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight))})}jump(){if(this.state.inRover||!this.onGround)return;this.vy=3.4,this.onGround=!1,this.audio.tone(300,.08,"sine",.02);let e=this.world;e.puff(e.playerPos.x,e.playerPos.y,e.playerPos.z,4)}toggleJet(){this.jetting=!this.jetting,document.getElementById("btnJet").classList.toggle("on",this.jetting)}toggleSkyView(e){let t=this.world;typeof e!="boolean"&&(e=!this.skyView),this.skyView=e;let n=document.getElementById("hud");if(e){this._skyPrev={mode:t.camMode,pitch:t.camPitch,dist:t.camDist,yaw:t.camYaw},t.camMode=1;let i=(t.skyBodies||[]).find(o=>o.id==="earth");i&&i.elDeg>5?(t.camYaw=i.az,t.camPitch=Math.min(1.25,i.elDeg*Math.PI/180)):t.camPitch=.4,t.astronaut&&(t.astronaut.visible=!1),t.camera.fov=12,t.camera.updateProjectionMatrix(),n.classList.add("sky"),document.getElementById("skyBar").classList.remove("hidden"),this.buildSkyNav(),document.getElementById("skyNav").classList.remove("hidden");let r=document.querySelector("#skyBar span"),a=()=>{let o=document.querySelector("#skyBar span");o&&o.textContent.indexOf("\u771F\u5B9E\u5929\u8C61")===0&&(o.textContent="\u771F\u5B9E\u5929\u8C61 \xB7 "+new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date))};r&&(r.textContent="\u771F\u5B9E\u5929\u8C61 \xB7 "+new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date)),a(),clearInterval(this._skyClock),this._skyClock=setInterval(a,3e4),this.bindSkyZoom(),this.ui.toast("\u62AC\u5934\u4EF0\u671B \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u52A8\u73AF\u89C6\u5929\u7A7A","info")}else{let i=this._skyPrev||{};t.camMode=i.mode||2,t.camPitch=i.pitch??-.05,t.camDist=i.dist||10.5,t.astronaut&&(t.astronaut.visible=t.camMode!==1),n.classList.remove("sky"),document.getElementById("skyBar").classList.add("hidden"),document.getElementById("skyNav").classList.add("hidden"),t.camera.fov=62,t.camera.updateProjectionMatrix(),(t.skyBodies||[]).forEach(a=>{a.label&&(a.label.visible=!0),a.group&&(a.group.visible=!0)}),t.sunModel&&(t.sunModel.visible=!0),clearInterval(this._skyClock);let r=document.querySelector("#skyBar span");r&&(r.textContent="\u62AC\u5934\u4EF0\u671B \xB7 \u62D6\u52A8\u73AF\u89C6 \xB7 \u516B\u5927\u884C\u661F"),t.stars&&(t.stars.visible=!0),t.updateCamera(0,!0)}}bindSkyZoom(){this._skyWheel||(this._skyWheel=!0,addEventListener("wheel",e=>{if(!this.skyView)return;e.preventDefault();let t=this.world;t.camera.fov=Math.max(2.5,Math.min(62,t.camera.fov+e.deltaY*.02)),t.camera.updateProjectionMatrix()},{passive:!1}))}buildSkyNav(){let e=document.getElementById("skyNav");if(!e||!this.world)return;let t=this.world.skyBodies||[],n={id:"sun",name:"\u592A\u9633"};e.innerHTML='<button class="sky-chip" data-act="orbit">\u516C\u8F6C\u6F14\u793A</button>'+t.map(r=>`<button class="sky-chip" data-pid="${r.id}">${r.name}</button>`).join("");let i=e.querySelector('[data-act="orbit"]');i&&(i.onclick=()=>{let r=this.world;r.orbitDemo=!r.orbitDemo,i.textContent=r.orbitDemo?"\u505C\u6B62\u516C\u8F6C":"\u516C\u8F6C\u6F14\u793A",this.ui.toast(r.orbitDemo?"\u6708\u7403\u5F00\u59CB\u7ED5\u5730\u7403\u516C\u8F6C\uFF08\u7EA6 59 \u79D2\u4E00\u5708\uFF0C\u65F6\u95F4\u52A0\u901F\uFF09":"\u516C\u8F6C\u6F14\u793A\u5DF2\u505C\u6B62","info")}),e.querySelectorAll("[data-pid]").forEach(r=>{r.onclick=()=>{let a=t.find(h=>h.id===r.dataset.pid);if(!a)return;if(a.elDeg!=null&&a.elDeg<0){this.ui.toast(a.name+" \u6B64\u65F6\u5728\u5730\u5E73\u7EBF\u4EE5\u4E0B","warn");return}this.world.camYaw=a.az,this.world.camPitch=Math.max(.02,Math.min(1.28,a.elDeg*Math.PI/180));let o=Math.min(860,Math.max(420,innerHeight*.78)),c=a.id==="saturn"?2.3:1;this.world.camera.fov=Math.min(15,Math.max(3,(a.ang||3)*innerHeight/o*c)),this.world.camera.updateProjectionMatrix(),t.forEach(h=>{h.label&&(h.label.visible=!1),h.group&&(h.group.visible=h.id===a.id)}),this.world.sunModel&&(this.world.sunModel.visible=!1);let l=document.querySelector("#skyBar span");l&&(l.textContent=a.name+" \xB7 \u9AD8\u6E05\u6A21\u578B\u52A0\u8F7D\u4E2D"),this.world.stars&&(this.world.stars.visible=!1);let u=this;this.world.loadPlanetHD(a.id).then(()=>{l&&l.textContent.indexOf(a.name)===0&&(l.textContent=a.name+" \xB7 \u62D6\u52A8\u73AF\u89C6")}),this.ui.toast(a.name+" \xB7 \u65B9\u4F4D\u5DF2\u5BF9\u51C6","info")}})}toggleView(){let e=this.world;e.camMode=e.camMode===1?2:1,e.astronaut&&(e.astronaut.visible=e.camMode!==1),e.camMode===1?(e.camPitch=Math.max(-.15,Math.min(.15,e.camPitch)),e.camDist=10.5):e.camPitch=-.16,document.getElementById("btnView")?.classList.toggle("on",e.camMode===1),this.ui.toast(e.camMode===1?"\u7B2C\u4E00\u4EBA\u79F0\u89C6\u89D2":"\u7B2C\u4E09\u4EBA\u79F0\u89C6\u89D2","info"),this.audio.click()}toggleLight(){this.headlight=!this.headlight,document.getElementById("btnLight").classList.toggle("on",this.headlight),this.audio.click()}snapshot(){let e=this.state,t=this.world;return{screen:this.mode,site:e.site?.name,o2:e.hp.o2,pw:e.hp.pw,dmg:e.hp.dmg,pos:[t.playerPos?.x,t.playerPos?.y,t.playerPos?.z],inv:e.inv,missions:e.missions,buildings:t.buildings.map(n=>n.type),nodes:t.nodes.length,fps:this.fps}}};var de=s=>document.getElementById(s),Uc=s=>{let e=s.replace("#",""),t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16);return t*.6+n*.3+i*.1>168?"#161c22":"#fff"},Xt=s=>String(s).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Qs=s=>String(s).padStart(2,"0"),Ma=class{constructor(){this.panelOpen=!1,this.sprint=!1,this._toasts=[],this.selectedSite=null,this.buildPins(),this.bindMapZoom(),de("panelClose").onclick=null}show(e){de("boot").classList.add("hidden");for(let t of["menu","map","hud"])de(t).classList.toggle("hidden",t!==e);e==="map"&&!this.selectedSite&&this.renderSiteList(),e==="map"&&(requestAnimationFrame(()=>this.fitMap()),setTimeout(()=>this.fitMap(),260))}renderSiteList(){this.selectedSite=null;let e=de("siteCard");e.classList.add("list"),e.innerHTML=`<div class="sc-empty">\u9009\u62E9\u7740\u9646\u70B9\uFF0C\u6216\u76F4\u63A5\u70B9\u6708\u9762\u5149\u70B9</div>
      <div class="site-chips">${wn.map(t=>`<button class="site-chip" data-site="${t.id}" style="color:${t.color||"#cfd8e2"}">${t.name}<i>${t.year}</i></button>`).join("")}</div>`,e.querySelectorAll("[data-site]").forEach(t=>{t.onclick=()=>this.selectSite(wn.find(n=>n.id===t.dataset.site),null)})}setLoading(e,t){de("boot").classList.remove("hidden"),e&&(de("bootLog").textContent=e),t!=null&&(de("bootBar").style.width=Math.round(t*100)+"%")}buildPins(){let e=de("pins");e.innerHTML="";let t=[["\u9759\u6D77",8.5,31.4],["\u6F84\u6D77",17,59.1],["\u5371\u6D77",17,59],["\u4E30\u5BCC\u6D77",-8,51],["\u96E8\u6D77",33,-15],["\u98CE\u66B4\u6D0B",18,-57],["\u4E91\u6D77",-10,-23],["\u6E7F\u6D77",-24,-39],["\u9152\u6D77",-30,-38],["\u7B2C\u8C37\u5751",-43.3,-11.2],["\u54E5\u767D\u5C3C\u5751",9.6,-20.1],["\u5F00\u666E\u52D2\u5751",8.1,-38],["\u67CF\u62C9\u56FE\u5751",51.6,-9.3],["\u963F\u91CC\u65AF\u5854\u514B\u65AF",23.7,-47.4],["\u4F3D\u5229\u7565\u5751",10.5,-23],["\u8679\u6E7E",44,-31],["\u5415\u59C6\u514B\u5C71",42,-58],["\u54C8\u5FB7\u5229\u6708\u6EAA",26,3],["\u7B1B\u5361\u5C14\u9AD8\u5730",16,16],["\u5F17\u62C9\xB7\u6BDB\u7F57",-6,-17],["\u5357\u6781-\u827E\u7279\u80AF",-53,-169],["\u6C99\u514B\u5C14\u987F\u5751",-89,0],["\u51AF\xB7\u5361\u95E8\u5751",-45,176]];for(let[n,i,r]of t){let a=document.createElement("span");a.className="map-feature",a.style.left=(r+180)/360*100+"%",a.style.top=(90-i)/180*100+"%",a.textContent=n,e.appendChild(a)}for(let n of wn){let i=document.createElement("button"),r=wn.indexOf(n);i.className="pin "+(n.agency==="CNSA"?"cnsa":n.agency==="NASA"?"nasa":"geo")+(r%2?" up":""),i.style.left=(n.lon+180)/360*100+"%",i.style.top=(90-n.lat)/180*100+"%",i.style.color=n.agency==="CNSA"?"#ffb545":n.agency==="NASA"?"#6fd6ff":"#d5dde6",i.innerHTML=`<span class="lbl">${Xt(n.name)}</span>`,i.classList.add(r%2?"lbl-left":"lbl-right"),i.onclick=()=>{this.selectSite(n,i)},e.appendChild(i)}}selectSite(e,t){document.querySelectorAll(".pin").forEach(i=>i.classList.remove("on")),t&&t.classList.add("on"),this.selectedSite=e;let n=de("siteCard");n.classList.remove("list"),n.classList.add("fade"),n.innerHTML=`
      <div class="sc-main">
        <div class="sc-name">${Xt(e.name)}</div>
        <div class="sc-en">${Xt(e.en)} \xB7 ${Xt(e.year)}</div>
        <div class="sc-desc">${Xt(e.desc)}</div>
        <div class="sc-stat">
          <span>\u7EAC\u5EA6 <b>${Math.abs(e.lat).toFixed(2)}\xB0${e.lat>=0?"N":"S"}</b></span>
          <span>\u7ECF\u5EA6 <b>${Math.abs(e.lon).toFixed(2)}\xB0${e.lon>=0?"E":"W"}</b></span>
          <span>\u9AD8\u7A0B <b>${Math.round(e.elevation)} m</b></span>
          <span>\u5730\u5F62 <b>${e.patchKm} km / ${e.demRes<100?Math.round(e.demRes)+" m":(e.demRes/1e3).toFixed(1)+" km"}</b></span>
          <span>\u7279\u5F81\u8D44\u6E90 <b>${Xt(Ic[e.resource]||"\u5CA9\u6837")}</b></span>
        </div>
      </div>
      <div class="sc-go"><button class="btn ghost" id="btnReselect">\u91CD\u9009</button><button class="btn primary" id="btnLand">\u7740\u9646</button></div>`,de("btnReselect").onclick=()=>this.renderSiteList(),de("btnLand").onclick=()=>this.onLand&&this.onLand(e.id),setTimeout(()=>n.classList.remove("fade"),320)}setSite(e){de("siteTag").textContent=`${e.name} \xB7 ${Math.abs(e.lat).toFixed(2)}\xB0${e.lat>=0?"N":"S"} ${Math.abs(e.lon).toFixed(2)}\xB0${e.lon>=0?"E":"W"}`}fitMap(){let e=document.querySelector(".map-frame");if(!e)return;let t=e.parentElement,n=t.clientWidth,i=t.clientHeight;if(!n||!i)return;let r=Math.min(n,i*2);e.style.width=r+"px",e.style.height=r/2+"px"}bindMapZoom(){let e=document.querySelector(".map-frame"),t=de("mapZoom");if(!e||!t||e._zoomBound)return;e._zoomBound=!0;let n=1,i=8,r=1,a=0,o=0,c=!1,l=!1,u=0,h=0,d=0,p=0,g=0,x=null,m=de("mapZreset"),f=()=>{let M=e.clientWidth,C=e.clientHeight;a=Math.min(0,Math.max(-(r-1)*M,a)),o=Math.min(0,Math.max(-(r-1)*C,o))},y=()=>{f(),t.style.transform=`translate(${a}px,${o}px) scale(${r})`,m&&(m.textContent=r.toFixed(1).replace(".0","")+"\xD7")},_=(M,C,v)=>{let E=e.getBoundingClientRect(),L=(C-E.left-a)/r,U=(v-E.top-o)/r;r=Math.min(i,Math.max(n,M)),a=C-E.left-L*r,o=v-E.top-U*r,y()};e.addEventListener("wheel",M=>{M.preventDefault(),_(r*Math.pow(1.0016,-M.deltaY),M.clientX,M.clientY)},{passive:!1}),e.addEventListener("pointerdown",M=>{M.target.closest(".zoom-ctl")||(e.setPointerCapture?.(M.pointerId),!(M.pointerType==="touch"&&x)&&(l=!0,g=0,u=M.clientX,h=M.clientY,d=a,p=o))}),e.addEventListener("pointermove",M=>{if(M.pointerType==="touch"&&(M.pointerType==="touch"?[...e._pts||[]]:[]).length===2||!l)return;let C=M.clientX-u,v=M.clientY-h;g=Math.max(g,Math.hypot(C,v)),a=d+C,o=p+v,y()});let b=()=>{l=!1};e.addEventListener("pointerup",b),e.addEventListener("pointercancel",b),e.addEventListener("click",M=>{g>7&&(M.stopPropagation(),M.preventDefault(),g=0)},!0);let R=new Map;e.addEventListener("pointerdown",M=>{M.pointerType==="touch"&&R.set(M.pointerId,{x:M.clientX,y:M.clientY})}),e.addEventListener("pointermove",M=>{if(R.has(M.pointerId)&&(R.set(M.pointerId,{x:M.clientX,y:M.clientY}),R.size===2)){let[C,v]=[...R.values()],E=Math.hypot(C.x-v.x,C.y-v.y);x?(_(x.s*E/x.d,(C.x+v.x)/2,(C.y+v.y)/2),x.d=E,x.s=r,l=!1):x={d:E,s:r}}});let A=M=>{R.delete(M.pointerId),R.size<2&&(x=null)};e.addEventListener("pointerup",A),e.addEventListener("pointercancel",A),e.addEventListener("pointerleave",A),de("mapZin")?.addEventListener("click",M=>{M.stopPropagation();let C=e.getBoundingClientRect();_(r*1.5,C.left+C.width/2,C.top+C.height/2)}),de("mapZout")?.addEventListener("click",M=>{M.stopPropagation();let C=e.getBoundingClientRect();_(r/1.5,C.left+C.width/2,C.top+C.height/2)}),de("mapZreset")?.addEventListener("click",M=>{M.stopPropagation(),r=1,a=0,o=0,y()}),y()}updateVitals(e){let t=e.hp,n=(i,r,a,o)=>{let c=de(i);c.style.width=Math.max(0,Math.min(100,r))+"%",c.style.background=o?"#ff5f4d":"";let l=de(i.replace("bar","val"));l&&(l.textContent=a)};n("barO2",t.o2,Math.round(t.o2)+"%",t.o2<25),n("barPw",t.pw,Math.round(t.pw)+"%",t.pw<20),n("barTp",(t.temp+180)/300*100,(t.temp>=0?"+":"")+Math.round(t.temp)+"\xB0C",t.temp<-60),n("barDg",t.dmg,Math.round(t.dmg)+"%",t.dmg<40),de("bagCount").textContent=Object.values(e.inv).reduce((i,r)=>i+r,0)}updateClock(e,t){let n=Math.floor(e.met*e.timeScale),i=Math.floor(n/86400),r=Math.floor(n%86400/3600),a=Math.floor(n%3600/60),o=Math.floor(n%60);de("clockMain").textContent=`T+ ${Qs(i)}:${Qs(r)}:${Qs(a)}:${Qs(o)}`;let c=t.elev>0;de("phaseTag").className="tag "+(c?"day":"night"),de("phaseTag").textContent=c?"\u6708\u663C":"\u6708\u591C",de("sunElev").textContent=`\u592A\u9633\u9AD8\u5EA6 ${t.elev>=0?"+":""}${Math.round(t.elev*90)}\xB0`}updateBag(){this.game&&(de("bagCount").textContent=Object.values(this.game.state.inv).reduce((e,t)=>e+t,0))}setPrompt(e){let t=de("prompt");if(!e){t.classList.remove("on");return}t.textContent=e,t.classList.add("on")}setStick(e,t){let n=de("stickKnob");n.style.transform=`translate(${e*34}px,${-t*34}px)`}toast(e,t="info"){let n=document.createElement("div");for(n.className="toast "+t,n.textContent=e,de("toastWrap").appendChild(n),setTimeout(()=>{n.style.transition="opacity .3s",n.style.opacity="0",setTimeout(()=>n.remove(),300)},2600);de("toastWrap").children.length>4;)de("toastWrap").firstChild.remove()}renderObjectives(e){let t=de("objList");t.innerHTML="";for(let n of e.missions){let i=document.createElement("li");i.className=n.done?"done":n.prog>0?"on":"",i.textContent=n.done?n.title:`${n.title}${n.target>1?` (${Math.min(n.prog||0,n.target)}/${n.target})`:""}`,t.appendChild(i)}}renderLog(){this.openPanel("\u4EFB\u52A1\u65E5\u5FD7","\u5B9E\u65F6\u8BB0\u5F55");let e=this.game.state,t=de("panelBody");t.innerHTML=`<div class="help-list">${e.missions.map(n=>`
      <div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);display:flex;gap:10px">
        <b style="color:${n.done?"#7cf0c0":"#ffb545"};font-weight:500;min-width:18px">${n.done?"\u2713":"\xB7"}</b>
        <div><b style="color:#e6edf4;font-weight:500">${Xt(n.title)}</b><div style="color:#8b98a4;font-size:11.5px;margin-top:2px">${Xt(n.desc)}</div></div>
      </div>`).join("")}
      <div style="margin-top:16px;color:#6f7c89">\u63D0\u793A\uFF1A${Xt(Nc[Math.floor(e.met/20)%Nc.length])}</div></div>`}openPanel(e,t=""){this.panelOpen=!0,de("panelTitle").textContent=e,de("panelMeta").textContent=t,de("panel").classList.remove("hidden")}closePanel(){this.panelOpen=!1,clearInterval(this._mapTimer),this._mapTimer=null,de("panel").classList.add("hidden"),this.game&&(this.game.paused=!1)}renderInventory(e){let t=this.game.state,n=de("panelBody");this.bagTab=e||this.bagTab||"all";let i=Object.values(t.inv).reduce((u,h)=>u+h,0),r=60+this.game.capacity(),a=[["all","\u5168\u90E8"],["res","\u8D44\u6E90"],["mat","\u6750\u6599"],["tool","\u5DE5\u5177"],["use","\u6D88\u8017\u54C1"]],o=`<div class="bag-head"><div class="bag-cap"><span>\u643A\u5E26 ${i} / ${r} \u5355\u4F4D</span>
      <i><b style="width:${Math.min(100,i/r*100)}%"></b></i></div>
      <div class="bag-tabs">${a.map(([u,h])=>`<button class="bag-tab ${this.bagTab===u?"on":""}" data-tab="${u}">${h}</button>`).join("")}</div></div>`,l=Object.entries(t.inv).filter(([u,h])=>h>0&&wt[u]).filter(([u])=>this.bagTab==="all"||wt[u].kind===this.bagTab);if(!l.length)o+='<div class="inv-empty">\u8FD9\u4E00\u9875\u662F\u7A7A\u7684\u3002\u5230\u6708\u9762\u4E0A\u91C7\u96C6\u8D44\u6E90\uFF0C\u6216\u5728\u5408\u6210\u53F0\u5236\u9020\u9053\u5177\u3002</div>';else{o+='<div class="inv-grid bag-grid">';for(let[u,h]of l){let d=wt[u],p=this.game.equipped(u);o+=`<div class="inv-item ${d.equip?"equipable":""} ${p?"equipped":""}" data-item="${u}">
          <div class="ic" style="background:${d.color};color:${Uc(d.color)}">${d.icon}</div>
          <div class="nm">${d.name}${p?" <em>\u5DF2\u88C5\u5907</em>":""}</div><div class="ct">\xD7${h}</div>
          <div class="ds">${Xt(d.desc||"")}</div></div>`}o+="</div>"}o+=`<div class="inv-sec">\u5B87\u822A\u670D\u72B6\u6001</div><div class="help-list">
      <div>\u5B8C\u6574\u5EA6 <b>${Math.round(t.hp.dmg)}%</b> \xB7 \u6C27\u6C14 <b>${Math.round(t.hp.o2)}%</b> \xB7 \u7535\u91CF <b>${Math.round(t.hp.pw)}%</b> \xB7 \u4F53\u6E29 <b>${Math.round(t.hp.temp)}\xB0C</b></div>
      <div style="color:#6f7c89;margin-top:6px">\u88C5\u5907\u6548\u679C\uFF1A${["drill","corebit","oxypack","solarpack","samplebox"].filter(u=>this.game.equipped(u)).map(u=>wt[u].name).join("\u3001")||"\u672A\u88C5\u5907\u5DE5\u5177"}</div></div>`,n.innerHTML=o,n.querySelectorAll("[data-tab]").forEach(u=>u.onclick=()=>this.renderInventory(u.dataset.tab)),n.querySelectorAll("[data-item]").forEach(u=>u.onclick=()=>this.renderItemDetail(u.dataset.item)),this.openPanel("\u80CC\u5305",`${i} \u4EF6 \xB7 ${r} \u5BB9\u91CF`)}renderItemDetail(e){let t=this.game.state,n=wt[e],i=t.inv[e]||0,r=de("panelBody");if(!i){this.renderInventory();return}let a=this.game.equipped(e),o="";n.equip?o=`<button class="btn primary" data-act="use">${a?"\u5378\u4E0B\u88C5\u5907":"\u88C5\u5907"}</button>`:n.kind==="use"&&(o=`<button class="btn primary" data-act="use">${n.place?"\u653E\u7F6E":"\u4F7F\u7528"}</button>`),r.innerHTML=`<div class="item-detail">
      <div class="ic big" style="background:${n.color};color:${Uc(n.color)}">${n.icon}</div>
      <h3>${n.name} <small>\xD7${i}</small></h3>
      <p>${Xt(n.desc||"")}</p>
      <div class="tags"><span>${{res:"\u8D44\u6E90",mat:"\u6750\u6599",tool:"\u5DE5\u5177",use:"\u6D88\u8017\u54C1"}[n.kind]||"\u9053\u5177"}</span>${n.equip?'<span class="eq">\u53EF\u88C5\u5907</span>':""}${a?'<span class="on">\u5DF2\u88C5\u5907</span>':""}</div>
      <div class="ops"><button class="btn ghost" data-act="back">\u8FD4\u56DE</button>${o}
      <button class="btn ghost danger" data-act="drop">\u4E22\u5F03 1</button></div></div>`,r.querySelector('[data-act="back"]').onclick=()=>this.renderInventory();let c=r.querySelector('[data-act="use"]');c&&(c.onclick=()=>{this.game.useItem(e),this.renderInventory()}),r.querySelector('[data-act="drop"]').onclick=()=>{t.inv[e]--,t.inv[e]?this.renderItemDetail(e):(delete t.inv[e],this.renderInventory()),this.game.ui.updateBag(),this.game.save()}}renderCraft(){let e=this.game.state,t=de("panelBody");t.innerHTML='<div class="recipes">'+_a.map(n=>{let i=wt[n.out],r=this.game.canCraft(n),a=Object.entries(n.cost).map(([o,c])=>{let l=e.inv[o]||0;return`<span class="${l>=c?"ok":"no"}">${wt[o].name} ${l}/${c}</span>`}).join("");return`<div class="recipe"><div class="ic" style="background:${i.color};color:${Uc(i.color)}">${i.icon}</div>
        <div class="info"><b>${Xt(n.name)}</b><div class="cost">${a} \xB7 ${n.time}s</div></div>
        <button class="act-btn" data-craft="${n.id}" ${r?"":"disabled"}>\u5236\u9020 \xD7${n.n}</button></div>`}).join("")+"</div>",t.querySelectorAll("[data-craft]").forEach(n=>n.onclick=()=>this.game.craft(n.dataset.craft))}renderBuild(){let e=this.game.state,t=de("panelBody");t.innerHTML='<div class="builds">'+Object.entries(ya).map(([n,i])=>{let r=wt[i.icon]?wt[i.icon]:null,a=Object.entries(i.cost).every(([c,l])=>(e.inv[c]||0)>=l),o=Object.entries(i.cost).map(([c,l])=>{let u=e.inv[c]||0;return`<span class="${u>=l?"":"no"}" style="${u>=l?"color:#9fe6c5":""}">${wt[c].name} ${u}/${l}</span>`}).join("");return`<div class="build-card">
        <h4>${Xt(i.name)}</h4><p>${Xt(i.desc)}</p>
        <div class="cost">${o}</div>
        <button class="btn" data-build="${n}" ${a?"":"disabled"}>${n==="rover"?"\u90E8\u7F72":"\u5EFA\u9020"}</button></div>`}).join("")+"</div>",t.querySelectorAll("[data-build]").forEach(n=>n.onclick=()=>{this.game.build(n.dataset.build)&&this.game.closePanel()})}renderLocalMap(){this.openPanel("\u533A\u57DF\u5730\u56FE","\u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E/\u53CC\u6307\u7F29\u653E");let e=this.game,t=e.world,n=t.playerPos,i=de("panelBody");i.innerHTML=`<div class="mapx-wrap"><div class="mapx">
      <canvas id="lmCanvas" width="900" height="900"></canvas>
      <div class="mapx-top"><span id="lmCoord">\u2014</span><span>N \u2191 \xB7 <b id="lmZoom">2.0\xD7</b></span></div>
      <div class="mapx-btns">
        <button data-z="in">\uFF0B</button><button data-z="out">\uFF0D</button>
        <button data-z="home">\u56DE\u4E2D</button><button data-z="me">\u5B9A\u4F4D</button>
      </div>
      <div class="mapx-legend"><span><i style="background:#7cf0c0"></i>\u4F60</span><span><i style="background:#fff"></i>\u7740\u9646\u5668</span>
        <span><i style="background:#ffb545"></i>\u5730\u6807</span><span><i style="background:#8fd9ff"></i>\u8D44\u6E90</span><span><i style="background:#d2a6ff"></i>\u5730\u5F62</span></div>
    </div>
    <div class="mapx-list">${(t.pois||[]).map((g,x)=>`<button class="poi-row" data-poi="${x}"><b>${Xt(g.name)}</b><span>${g.note}</span><i>${(Math.hypot(g.x-n.x,g.z-n.z)/1e3).toFixed(2)} km</i></button>`).join("")}
      <button class="poi-row" data-poi="base"><b>\u7740\u9646\u5668</b><span>\u57FA\u5730</span><i>${(Math.hypot(t.lander.position.x-n.x,t.lander.position.z-n.z)/1e3).toFixed(2)} km</i></button></div></div>`;let r=de("lmCanvas"),a=r.getContext("2d"),o=this.mapView=this.mapView||{cx:n.x,cz:n.z,zoom:2},c=()=>{let g=e.state;t.drawMinimap(r,g,o),de("lmCoord").textContent=`E ${(o.cx/1e3).toFixed(2)} km \xB7 N ${(o.cz/1e3).toFixed(2)} km`,de("lmZoom").textContent=o.zoom.toFixed(1)+"\xD7"};c();let l=(g,x,m)=>{let f=r.getBoundingClientRect(),y=o.cx+((x-f.left)/f.width-.5)*(2e4/o.zoom),_=o.cz-((m-f.top)/f.height-.5)*(2e4/o.zoom);this.setMapZoom(o.zoom*g,y,_),c()};this.setMapZoom=(g,x,m)=>{let f=Math.max(1,Math.min(8,g)),y=o.zoom/f;o.cx=x+(o.cx-x)*y,o.cz=m+(o.cz-m)*y,o.zoom=f,c()};let u=new Map,h=0,d=null;r.addEventListener("wheel",g=>{g.preventDefault(),l(g.deltaY<0?1.18:1/1.18,g.clientX,g.clientY)},{passive:!1}),r.addEventListener("pointerdown",g=>{u.set(g.pointerId,{x:g.clientX,y:g.clientY});try{r.setPointerCapture(g.pointerId)}catch{}if(u.size===1&&(d={x:g.clientX,y:g.clientY}),u.size===2){let x=[...u.values()];h=Math.hypot(x[0].x-x[1].x,x[0].y-x[1].y),d=null}}),r.addEventListener("pointermove",g=>{if(!u.has(g.pointerId))return;let x=u.get(g.pointerId);if(u.set(g.pointerId,{x:g.clientX,y:g.clientY}),u.size===2){let m=[...u.values()],f=Math.hypot(m[0].x-m[1].x,m[0].y-m[1].y);h&&l(f/h,(m[0].x+m[1].x)/2,(m[0].y+m[1].y)/2),h=f}else if(d){let m=r.getBoundingClientRect();o.cx-=(g.clientX-d.x)/m.width*(2e4/o.zoom),o.cz+=(g.clientY-d.y)/m.height*(2e4/o.zoom),d={x:g.clientX,y:g.clientY},this.clampMap(o),c()}});let p=g=>{u.delete(g.pointerId),u.size<2&&(h=0),u.size||(d=null)};r.addEventListener("pointerup",p),r.addEventListener("pointercancel",p),i.querySelectorAll("[data-poi]").forEach(g=>g.onclick=()=>{let x=g.dataset.poi,m=x==="base"?{x:t.lander.position.x,z:t.lander.position.z}:t.pois[+x];o.cx=m.x,o.cz=m.z,o.zoom=Math.max(o.zoom,3),c()}),i.querySelectorAll("[data-z]").forEach(g=>g.onclick=()=>{let x=g.dataset.z;x==="in"?this.setMapZoom(o.zoom*1.5,o.cx,o.cz):x==="out"?this.setMapZoom(o.zoom/1.5,o.cx,o.cz):x==="home"?(o.cx=0,o.cz=0,o.zoom=1,c()):(o.cx=t.playerPos.x,o.cz=t.playerPos.z,o.zoom=Math.max(o.zoom,2),c())}),clearInterval(this._mapTimer),this._mapTimer=setInterval(()=>{this.panel==="map"&&this.game.panel==="map"&&c()},500),this.drawLocalMap=c}clampMap(e){e.cx=Math.max(-9500,Math.min(9500,e.cx)),e.cz=Math.max(-9500,Math.min(9500,e.cz))}renderPause(){this.openPanel("\u6682\u505C","\u8FDB\u5EA6\u5DF2\u81EA\u52A8\u4FDD\u5B58");let e=this.game.state;de("panelBody").innerHTML=`<div class="stat-grid">
      <div class="stat"><b>${Math.floor(e.met/60)}:${Qs(Math.floor(e.met%60))}</b><span>\u4EFB\u52A1\u7528\u65F6</span></div>
      <div class="stat"><b>${e.stats.built}</b><span>\u5EFA\u9020\u8BBE\u65BD</span></div>
      <div class="stat"><b>${Object.values(e.inv).reduce((t,n)=>t+n,0)}</b><span>\u968F\u8EAB\u7269\u8D44</span></div></div>
      <div class="help-list"><b style="color:#e6edf4">\u64CD\u4F5C</b>
      <div>\u684C\u9762\uFF1AWASD \u79FB\u52A8 \xB7 \u62D6\u52A8\u9F20\u6807\u8F6C\u5411 \xB7 \u7A7A\u683C\u8DF3\u8DC3 \xB7 F \u63A8\u8FDB \xB7 E \u4EA4\u4E92 \xB7 Q \u626B\u63CF \xB7 B \u5EFA\u9020 \xB7 I \u80CC\u5305 \xB7 M \u5730\u56FE</div>
      <div>\u89E6\u5C4F\uFF1A\u5DE6\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u534A\u5C4F\u62D6\u52A8\u8F6C\u5411 \xB7 \u53F3\u4E0B\u6309\u94AE\u884C\u52A8</div>
      <div style="margin-top:8px;color:#6f7c89">STRESS\uFF1A\u6C27\u6C14\u3001\u7535\u91CF\u3001\u4F53\u6E29\u3001\u5B87\u822A\u670D\u5B8C\u6574\u5EA6\u4E2D\u4EFB\u610F\u4E00\u9879\u5F52\u96F6\u4F1A\u89E6\u53D1\u7D27\u6025\u6551\u63F4\uFF08\u635F\u5931 30% \u968F\u8EAB\u7269\u8D44\uFF09\u3002</div></div>`,de("panelFoot").innerHTML='<button class="btn primary" id="fResume">\u7EE7\u7EED</button><button class="btn" id="fHelp">\u64CD\u4F5C</button><button class="btn" id="fCredits">\u6570\u636E</button><button class="btn" id="fMenu">\u8FD4\u56DE\u9009\u70B9</button>',de("fResume").onclick=()=>this.game.closePanel(),de("fHelp").onclick=()=>this.renderHelp(),de("fCredits").onclick=()=>this.renderCredits(),de("fMenu").onclick=()=>{this.game.save(),location.reload()}}renderHelp(){this.openPanel("\u64CD\u4F5C\u8BF4\u660E",""),de("panelBody").innerHTML=`<div class="help-list">
      <b style="color:#e6edf4">\u76EE\u6807</b>
      <div>\u5728\u771F\u5B9E\u6708\u9762\u5EFA\u7ACB\u524D\u54E8\u7AD9\uFF1A\u91C7\u96C6\u8D44\u6E90 \u2192 \u5408\u6210\u6750\u6599 \u2192 \u5EFA\u9020\u7535\u529B/\u5236\u6C27/\u5C45\u4F4F\u8BBE\u65BD \u2192 \u71AC\u8FC7\u6708\u591C \u2192 \u62B5\u8FBE\u771F\u5B9E\u5730\u6807 \u2192 \u5EFA\u7ACB\u901A\u8BAF \u2192 \u5E26\u56DE\u6837\u672C\u3002</div>
      <b style="color:#e6edf4">\u8D44\u6E90</b>
      <div>\u6708\u58E4\uFF1A\u5904\u5904\u90FD\u6709\uFF0C\u51B6\u70BC\u94DD\u3001\u7845\u3002\u949B\u94C1\u77FF\uFF1A\u6708\u6D77\u533A\u57DF\uFF0C\u5236\u6C27\u4E0E\u5408\u91D1\u3002\u6C34\u51B0\uFF1A\u6C38\u4E45\u9634\u5F71\u5751\u3002\u6C26-3\uFF1A\u6708\u6D77\u6708\u58E4\u3002\u5CA9\u6837\uFF1A\u9AD8\u5730\u5CA9\u77F3\u3002</div>
      <b style="color:#e6edf4">\u751F\u5B58</b>
      <div>\u6C27\u6C14\u8017\u5C3D\u4F1A\u89E6\u53D1\u6551\u63F4\u3002\u6708\u591C\u6E29\u5EA6\u4F4E\u81F3 -130\xB0C\uFF0C\u4FDD\u6E29\u4F1A\u6301\u7EED\u6D88\u8017\u7535\u91CF\u3002\u592A\u9633\u80FD\u53EA\u5728\u6708\u663C\u53D1\u7535\u3002</div>
      <b style="color:#e6edf4">\u64CD\u4F5C</b>
      <div>WASD/\u5DE6\u6447\u6746\u79FB\u52A8 \xB7 \u62D6\u52A8\u8F6C\u5411 \xB7 \u7A7A\u683C\u8DF3\u8DC3 \xB7 F \u63A8\u8FDB\u5668 \xB7 E \u91C7\u96C6/\u9A7E\u9A76/\u8865\u6C27 \xB7 Q \u626B\u63CF \xB7 B \u5EFA\u9020 \xB7 I \u80CC\u5305 \xB7 M \u5730\u56FE\uFF08\u53EF\u7F29\u653E\uFF09 \xB7 V \u7B2C\u4E00\u4EBA\u79F0</div>
      <b style="color:#e6edf4">\u6570\u636E</b>
      <div>\u5730\u5F62\u6765\u81EA NASA LRO LOLA \u4E0E SELENE Kaguya \u5408\u5E76\u7684 SLDEM2015\uFF08\u7EA6 59 m/\u50CF\u7D20\uFF09\uFF1B\u6708\u9762\u5F71\u50CF\u6765\u81EA LROC WAC\uFF1B\u5168\u7403\u6A21\u578B\u6765\u81EA NASA SVS \u53D1\u5E03\u7684 moon_small.glb\uFF084K \u8D34\u56FE\u300146,464 \u9876\u70B9\uFF09\uFF0C\u5171 30 \u4E2A\u771F\u5B9E\u7740\u9646\u533A\uFF0C\u5168\u90E8\u79BB\u7EBF\u5185\u5D4C\u3002</div>
    </div>`,de("panelFoot").innerHTML=""}renderCredits(){this.openPanel("\u6570\u636E\u4E0E\u81F4\u8C22","NASA \u516C\u5F00\u6570\u636E"),de("panelBody").innerHTML='<div class="credits">'+mu.map(([e,t])=>`<b>${e}</b>${t}`).join("")+`<b>\u4F7F\u7528\u8BF4\u660E</b>\u672C\u4F5C\u4EC5\u7528\u4E8E\u79D1\u666E\u4E0E\u5A31\u4E50\uFF0C\u5730\u5F62\u4E0E\u5F71\u50CF\u7ECF\u8FC7\u91CD\u91C7\u6837\u4EE5\u9002\u914D\u79FB\u52A8\u7AEF\u6E32\u67D3\uFF1B\u6708\u9762\u7EC6\u8282\u5C42\u4E3A\u7A0B\u5E8F\u5316\u8865\u5145\u3002\u6A21\u578B\u4E2D\u5305\u542B NASA \u5B98\u65B9\u53D1\u5E03\u7684\u6708\u7403 3D \u6A21\u578B\uFF0C\u7248\u6743\u5F52 NASA \u6240\u6709\u3002
       <b>\u6280\u672F</b>Three.js WebGL \xB7 \u79BB\u7EBF\u5355\u6587\u4EF6\u8D44\u6E90 \xB7 Android WebView</div>`,de("panelFoot").innerHTML=""}modal(e,t,n){de("modalTitle").textContent=e,de("modalBody").textContent=t,de("modalActions").innerHTML="";for(let i of n){let r=document.createElement("button");r.className="btn "+(i.primary?"primary":""),r.textContent=i.label,r.onclick=()=>{this.closeModal(),i.cb&&i.cb()},de("modalActions").appendChild(r)}de("modal").classList.remove("hidden")}closeModal(){de("modal").classList.add("hidden")}};var gn=s=>document.getElementById(s);function Oc(s){gn("bootLog").textContent=s,gn("bootLog").style.color="#ff8a7a"}async function lx(){try{location.protocol==="file:"&&(window.createImageBitmap=void 0)}catch{}let s=gn("gl"),e;try{e=new Hs({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch(M){Oc("\u5F53\u524D\u8BBE\u5907\u4E0D\u652F\u6301 WebGL\uFF1A"+M.message);return}let t=matchMedia("(pointer:coarse)").matches;e.setPixelRatio(Math.min(devicePixelRatio||1,t?1.35:1.7)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Vo,e.outputColorSpace=je,e.toneMapping=Wo,e.toneMappingExposure=1;let n=new Ma,i=new va(e,n);n.game=i;let r=0,a=performance.now();setInterval(()=>{i.fps=Math.round(r/((performance.now()-a)/1e3)),r=0,a=performance.now()},1e3);let o=e.render.bind(e);e.render=(M,C)=>{r++,o(M,C)},n.setLoading("\u52A0\u8F7D NASA \u6708\u7403\u6A21\u578B moon_small.glb\u2026",0);try{await i.bootMenu(M=>n.setLoading("\u52A0\u8F7D NASA \u6708\u7403\u6A21\u578B moon_small.glb\u2026",M))}catch(M){Oc("\u6708\u7403\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF1A"+M.message);return}n.setLoading("\u5C31\u7EEA",1),setTimeout(()=>n.show("menu"),260);let c=i.loadSave();if(gn("btnContinue").disabled=!c,c){let M=wn.find(C=>C.id===c.siteId);gn("btnContinue").textContent=M?`\u7EE7\u7EED\uFF1A${M.name}`:"\u7EE7\u7EED\u5B58\u6863"}gn("btnSkyView").onclick=()=>i.toggleSkyView(),gn("skyBack").onclick=()=>i.toggleSkyView(!1),gn("btnNew").onclick=()=>{i.audio.init(),n.show("map")},gn("btnContinue").onclick=async()=>{c&&(i.audio.init(),n.setLoading("\u6062\u590D\u5B58\u6863\u2026",.2),await i.startSite(c.siteId,c))},gn("btnCredits").onclick=()=>{n.renderCredits()};let l="lunar_cheat_unlocked",u="lunar_cheat_cfg",h={};try{h=JSON.parse(localStorage.getItem(u)||"{}")||{}}catch{h={}}i.cheatCfg=h;let d=document.createElement("button");d.id="btnCheat",d.className="btn ghost",d.textContent="\u4F5C\u5F0A\u5668";let p=document.querySelector(".menu-actions");p&&p.appendChild(d);let g=localStorage.getItem(l)==="1";d.style.display=g?"":"none";function x(M){let C=document.getElementById("cheatOverlay");C&&C.remove();let v=document.createElement("div");return v.id="cheatOverlay",v.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(3,7,11,.82);display:flex;align-items:center;justify-content:center;padding:24px;",v.innerHTML=M,document.body.appendChild(v),v}function m(){let M=document.getElementById("cheatOverlay");M&&M.remove()}function f(){let M=x(`<div style="width:min(440px,92vw);background:#0d131a;border:1px solid rgba(120,200,255,.25);border-radius:16px;padding:24px;color:#dfe8f2;font:14px/1.6 system-ui,sans-serif">
      <div style="font-size:19px;font-weight:700;letter-spacing:.06em;margin-bottom:10px">\u89E3\u9501\u4F5C\u5F0A\u5668</div>
      <div style="color:#9fb0c2;margin-bottom:12px">\u8BF7\u8F93\u5165\u53E3\u4EE4\uFF1A</div>
      <input id="cheatPass" autocomplete="off" style="width:100%;box-sizing:border-box;background:#060a0e;border:1px solid #24313d;border-radius:9px;color:#eaf4ff;padding:11px 12px;font-size:15px;outline:none" placeholder="\u8F93\u5165\u53E3\u4EE4">
      <div id="cheatErr" style="color:#ff8f7a;font-size:12px;height:18px;margin-top:6px"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px">
        <button id="cheatCancel" class="btn ghost">\u53D6\u6D88</button>
        <button id="cheatOk" class="btn primary">\u786E\u8BA4</button>
      </div></div>`),C=M.querySelector("#cheatPass");setTimeout(()=>C.focus(),60),M.querySelector("#cheatCancel").onclick=m,M.querySelector("#cheatOk").onclick=()=>{C.value.trim()==="\u8FD9\u4E2A\u6E38\u620F\u662F\u6700\u68D2\u7684"?(localStorage.setItem(l,"1"),d.style.display="",m(),i.ui.toast&&i.ui.toast("\u4F5C\u5F0A\u5668\u5DF2\u89E3\u9501","good")):M.querySelector("#cheatErr").textContent="\u53E3\u4EE4\u4E0D\u5BF9\uFF0C\u518D\u60F3\u60F3\u3002"},C.onkeydown=v=>{v.key==="Enter"&&M.querySelector("#cheatOk").click()}}let y=0,_=0,b=document.querySelector(".brand h1");b&&(b.style.cursor="pointer",b.addEventListener("click",()=>{clearTimeout(_),y++,_=setTimeout(()=>{y=0},1400),y>=5&&(y=0,f())}));function R(){let M=i.cheatCfg||(i.cheatCfg={}),C=(L,U,ee)=>`<label style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin:7px 0"><span style="color:#a9bccd">${U}</span><input id="${L}" type="number" value="${ee}" style="width:110px;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:7px 9px;text-align:right"></label>`,v=x(`<div style="width:min(460px,94vw);max-height:88vh;overflow:auto;background:#0d131a;border:1px solid rgba(120,200,255,.25);border-radius:16px;padding:22px;color:#dfe8f2;font:14px/1.5 system-ui,sans-serif">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px"><b style="font-size:19px;letter-spacing:.06em">\u4F5C\u5F0A\u5668</b><button id="cheatClose" class="btn ghost" style="padding:4px 10px">\u5173\u95ED</button></div>
      ${C("cO2","\u6C27\u6C14 %",M.o2??100)}
      ${C("cPw","\u7535\u91CF %",M.pw??100)}
      ${C("cTemp","\u4F53\u6E29 \xB0C",M.temp??21)}
      ${C("cDmg","\u5B87\u822A\u670D %",M.dmg??100)}
      ${C("cJet","\u55B7\u6C14\u71C3\u6599 %",M.jet??100)}
      ${C("cScale","\u65F6\u95F4\u500D\u901F",M.timeScale??30)}
      <div style="display:flex;gap:16px;margin:12px 0;flex-wrap:wrap">
        <label><input type="checkbox" id="cInfO2" ${M.infO2?"checked":""}> \u65E0\u9650\u6C27\u6C14</label>
        <label><input type="checkbox" id="cInfPw" ${M.infPw?"checked":""}> \u65E0\u9650\u7535\u91CF</label>
        <label><input type="checkbox" id="cGod" ${M.god?"checked":""}> \u65E0\u654C\u6A21\u5F0F</label>
      </div>
      <div style="margin:14px 0 4px;color:#a9bccd">\u5355\u9879\u8D44\u6E90</div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
        <select id="cRes" style="flex:1;min-width:0;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:8px">${Object.entries(wt).map(([L,U])=>`<option value="${L}">${U.name}${U.kind==="res"?" \xB7 \u8D44\u6E90":""}</option>`).join("")}</select>
        <input id="cQty" type="number" value="50" min="1" style="width:84px;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:8px;text-align:right">
        <button id="cAdd" class="btn">\u6DFB\u52A0</button>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
        <button id="cApply" class="btn primary">\u5E94\u7528\u6570\u503C</button>
        <button id="cGift" class="btn">\u5168\u8D44\u6E90 +50</button>
        <button id="cFull" class="btn">\u8865\u6EE1\u751F\u547D\u7EF4\u6301</button>
      </div>
      <div style="color:#7f93a7;font-size:12px;margin-top:12px">\u4F5C\u5F0A\u5668\u4F1A\u5199\u5165\u5B58\u6863\uFF1B\u4E0D\u60F3\u7528\u4E86\u53EF\u4EE5\u91CD\u5F00\u65B0\u4EFB\u52A1\u3002</div>
    </div>`),E=(L,U)=>Number(v.querySelector("#"+L).value)||U;v.querySelector("#cheatClose").onclick=m,v.querySelector("#cApply").onclick=()=>{let L=i.cheatCfg={o2:E("cO2",100),pw:E("cPw",100),temp:E("cTemp",21),dmg:E("cDmg",100),jet:E("cJet",100),timeScale:Math.max(1,E("cScale",30)),infO2:v.querySelector("#cInfO2").checked,infPw:v.querySelector("#cInfPw").checked,god:v.querySelector("#cGod").checked};localStorage.setItem(u,JSON.stringify(L)),i.applyCheats(!0),i.save&&i.save(),i.ui.updateVitals(i.state),i.ui.toast("\u4F5C\u5F0A\u6570\u503C\u5DF2\u751F\u6548","good"),m()},v.querySelector("#cAdd").onclick=()=>{let L=v.querySelector("#cRes").value,U=Math.max(1,Math.min(9999,Number(v.querySelector("#cQty").value)||1));i.cheatAdd(L,U),i.ui.toast(`${wt[L]?.name||L} +${U}`,"good")},v.querySelector("#cGift").onclick=()=>{i.cheatGift(50),i.ui.toast("\u5168\u8D44\u6E90 +50","good")},v.querySelector("#cFull").onclick=()=>{let L=i.state;L.hp.o2=100,L.hp.pw=100,L.hp.temp=22,L.hp.dmg=100,L.hp.jet=100,i.ui.updateVitals(L),i.ui.toast("\u751F\u547D\u7EF4\u6301\u5DF2\u8865\u6EE1","good")}}d.onclick=R,gn("mapBack").onclick=()=>n.show("menu");let A=()=>{localStorage.getItem("lunar_seen")||i.mode==="surface"&&setTimeout(()=>{i.paused=!0,n.modal("\u6708\u9762\u524D\u54E8",`\u4F60\u5DF2\u62B5\u8FBE\u6708\u9762\u3002

\u5148\u626B\u63CF\u5468\u56F4\u8D44\u6E90\u70B9\uFF0C\u91C7\u96C6\u6708\u58E4\uFF0C\u5728\u7740\u9646\u5668\u65C1\u5EFA\u9020\u592A\u9633\u80FD\u9635\u5217\u4E0E\u5236\u6C27\u7AD9\u3002

\u6C27\u6C14\u3001\u7535\u91CF\u3001\u4F53\u6E29\u4E0E\u5B87\u822A\u670D\u5B8C\u6574\u5EA6\u662F\u56DB\u9879\u751F\u547D\u6307\u6807\uFF0C\u4EFB\u610F\u4E00\u9879\u5F52\u96F6\u90FD\u4F1A\u89E6\u53D1\u6551\u63F4\u3002`,[{label:"\u5F00\u59CB",primary:!0,cb:()=>{i.paused=!1,localStorage.setItem("lunar_seen","1")}}])},600)};n.onLand=async M=>{n.setLoading("\u88C5\u8F7D\u7740\u9646\u533A\u9AD8\u7A0B\u2026",.15);try{await i.startSite(M),A()}catch(C){Oc("\u7740\u9646\u5931\u8D25\uFF1A"+C.message),n.show("menu"),console.error(C)}},window.__LUNAR={game:i,ui:n,SITES:wn,start:M=>i.startSite(M),snapshot:()=>i.snapshot(),tp:(M,C)=>{i.world.playerPos.x=M,i.world.playerPos.z=C,i.world.playerPos.y=i.world.heightAt(M,C)},interact:()=>i.interact(),scan:()=>i.scan(),craft:M=>i.craft(M),build:M=>i.build(M),use:M=>i.useItem(M),addItem:(M,C=1)=>i.addItem(M,C),phase:M=>{i.state.phase=M},complete:()=>i.completeMission(),travel:(M,C)=>{let v=i.world;v.playerPos.x=M,v.playerPos.z=C,v.playerPos.y=v.heightAt(M,C)},state:()=>i.state},window.addEventListener("error",M=>console.error("ERR",M.message))}lx();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
