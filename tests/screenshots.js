// 生成 README / docs/screenshots 用的实机截图（输出到 OUT_DIR，默认 /tmp）
const puppeteer=require('puppeteer-core');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/local/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files','--window-size=1280,600']});const p=await b.newPage();await p.setViewport({width:1280,height:600});
const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));p.on('console',m=>{if(m.type()==='error')logs.push('CON '+m.text().slice(0,300))});
await p.evaluateOnNewDocument(()=>{localStorage.clear();localStorage.setItem('lunar_seen','1');window.fetch=()=>Promise.reject(new Error('x'));window.createImageBitmap=undefined;});
await p.goto('file://'+require('path').resolve(__dirname,'../web/index.html')+'',{waitUntil:'load',timeout:60000});await sleep(5000);
await p.evaluate(()=>document.getElementById('btnNew').click());await sleep(300);
await p.evaluate(()=>{document.querySelector('[data-site="apollo11"]').click();document.getElementById('btnLand').click();});
await sleep(10000);
const shot=async(name)=>{await p.evaluate(()=>__LUNAR.tick(0.1));await sleep(1400);await p.screenshot({path:(process.env.OUT_DIR||'/tmp')+'/'+name+'.png'});};
// 调到白天
await p.evaluate(()=>{const G=__LUNAR.game,W=G.world;let off=G.simOffset||0,found=null;for(let h=1;h<=24*16;h+=1){W.simOffsetMs=off+h*3600000;const s=W.setTimePhase(0);if(s.elev>0.5){found=off+h*3600000;break;}}G.simOffset=found;G.state.simOffset=found;W.simOffsetMs=found;W.setTimePhase(0);W.camPitch=-.12;});
await shot('s1_surface_day');
// 建造预览
await p.evaluate(()=>{const G=__LUNAR.game;G.cheatGift(80);G.closePanel();__LUNAR.tick(0.05);__LUNAR.startPlacement('solar');G.world.camPitch=-.3;});
await shot('s2_placement');
await p.evaluate(()=>__LUNAR.cancelPlacement());
// 矿点特写
for(const type of ['basalt','ilmenite','ice','rareEarth','sample']){
  const ok=await p.evaluate((type)=>{const G=__LUNAR.game,W=G.world;const n=W.nodes.find(n=>!n.picked&&n.type===type);if(!n)return null;const a=1.2;__LUNAR.tp(n.x-Math.sin(a)*4.2-Math.cos(a)*1.8,n.z-Math.cos(a)*4.2+Math.sin(a)*1.8);W.camYaw=a+.28;W.camPitch=-.22;W.camDist=5.2;return {type:n.type,x:n.x,z:n.z};},type);
  if(ok) await shot('s3_ore_'+type);
}
// 月球车
await p.evaluate(()=>{const G=__LUNAR.game,W=G.world;G.closePanel();__LUNAR.use('roverkit');G.closePanel();const v=W.rover;__LUNAR.tp(v.x+Math.cos(v.rot)*1.5-Math.sin(v.rot)*2.2,v.z-Math.sin(v.rot)*1.5-Math.cos(v.rot)*2.5);});
await sleep(300);
await p.evaluate(()=>{const G=__LUNAR.game;__LUNAR.interact();G.world.camPitch=-.2;G.keys['w']=true;__LUNAR.tick(2.2);G.keys['w']=false;G.keys['d']=true;__LUNAR.tick(0.8);G.keys['d']=false;});
await shot('s4_rover');
// 夜车灯
await p.evaluate(()=>{const G=__LUNAR.game,W=G.world;let off=G.simOffset||0,found=null;for(let h=1;h<=24*16;h+=1){W.simOffsetMs=off+h*3600000;const s=W.setTimePhase(0);if(s.elev<-0.35){found=off+h*3600000;break;}}G.simOffset=found;G.state.simOffset=found;W.simOffsetMs=found;G.world.camPitch=-.15;});
await shot('s5_rover_night');
// 星空：白天对准地球
await p.evaluate(()=>{const G=__LUNAR.game,W=G.world;let off=G.simOffset||0,found=null;for(let h=1;h<=24*16;h+=1){W.simOffsetMs=off+h*3600000;const s=W.setTimePhase(0);if(s.elev>0.3)  {found=off+h*3600000;break;}}G.simOffset=found;G.state.simOffset=found;W.simOffsetMs=found;G.toggleSkyView(true);});
await sleep(1200);
await p.evaluate(()=>{__LUNAR.tick(0.2);const el=document.querySelector('#skyNav [data-pid="earth"]');if(el)el.click();__LUNAR.tick(0.1);});
await sleep(2600);
await p.evaluate(()=>{__LUNAR.tick(0.05);});
await p.evaluate(()=>{__LUNAR.game.toggleSkyView(false);__LUNAR.game.openSettings();});
await shot('s7_settings');
console.log(logs.join('\n')||'no errors');await b.close();})();
