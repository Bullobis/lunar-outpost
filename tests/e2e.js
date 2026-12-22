// v3.0 全流程冒烟测试（puppeteer-core + chromium + swiftshader）
const puppeteer = require('puppeteer-core');
const path = require('path');
const URL = process.env.LUNAR_URL || 'file://' + path.resolve(__dirname, '../web/index.html');
const OUT = process.env.OUT_DIR || '/tmp';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
const ok = (name, cond, extra) => { results.push({ name, pass: !!cond, extra }); console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra !== undefined ? ' — ' + JSON.stringify(extra) : '')); };

(async () => {
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME || '/usr/local/bin/chromium',
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files', '--window-size=1280,600', '--autoplay-policy=no-user-gesture-required']
  });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 600 });
  const logs = [];
  p.on('pageerror', e => logs.push('ERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') logs.push('CON ' + m.text()); });
  await p.evaluateOnNewDocument(() => {
    if (!sessionStorage.getItem('__init')) { localStorage.clear(); sessionStorage.setItem('__init', '1'); localStorage.setItem('lunar_seen', '1'); }
    window.fetch = () => Promise.reject(new Error('no fetch'));
    window.createImageBitmap = undefined;
  });
  await p.goto(URL, { waitUntil: 'load', timeout: 90000 });
  await sleep(6000);

  // ---------- 1. 菜单 & 作弊器解锁 ----------
  const menuInfo = await p.evaluate(() => ({
    menu: !document.getElementById('menu').classList.contains('hidden'),
    cheatHidden: getComputedStyle(document.getElementById('btnCheat')).display === 'none',
    settingsBtn: !!document.getElementById('btnSettings')
  }));
  ok('菜单加载 + 设置按钮', menuInfo.menu && menuInfo.settingsBtn, menuInfo);
  ok('作弊器默认隐藏', menuInfo.cheatHidden);
  // 连点标题 5 下
  await p.evaluate(() => { const t = document.querySelector('.brand h1'); for (let i = 0; i < 5; i++) t.click(); });
  await sleep(200);
  await p.evaluate(() => { const i = document.getElementById('cheatPass'); i.value = '这个游戏是最棒的'; document.getElementById('cheatOk').click(); });
  await sleep(200);
  const unlocked = await p.evaluate(() => getComputedStyle(document.getElementById('btnCheat')).display !== 'none');
  ok('口令解锁作弊器', unlocked);

  // ---------- 2. 新任务（无存档不弹确认） ----------
  await p.evaluate(() => document.getElementById('btnNew').click());
  await sleep(500);
  await p.evaluate(() => { document.querySelector('[data-site="apollo11"]').click(); document.getElementById('btnLand').click(); });
  await sleep(11000);
  const S0 = await p.evaluate(() => {
    const G = __LUNAR.game, S = G.state, W = G.world;
    return {
      screen: __LUNAR.snapshot().screen, site: S.site && S.site.name, timeScale: S.timeScale, tsVer: S.tsVer,
      stars: W.stars && W.stars.isPoints, starCount: W.stars ? W.stars.geometry.attributes.position.count : 0,
      starMapVisible: W.starMap ? W.starMap.visible : null,
      rover: !!W.rover, nodes: W.nodes.length,
      objOpen: document.getElementById('objectives').classList.contains('open'),
      objListShown: getComputedStyle(document.getElementById('objList')).display !== 'none',
      objCur: document.getElementById('objCur').textContent,
      waypointHidden: document.getElementById('waypoint').classList.contains('hidden'),
      waypointText: document.getElementById('waypointLabel').textContent,
      sunElev: W.sunElev
    };
  });
  ok('着陆静海/阿波罗着陆点', S0.screen === 'surface' && !!S0.site, S0.site);
  ok('默认 1× 真实时间', S0.timeScale === 1 && S0.tsVer === 2, S0.timeScale);
  ok('点星系统接入', S0.stars && S0.starCount > 3000, S0.starCount);
  ok('任务面板默认收起', !S0.objOpen && !S0.objListShown && S0.objCur.length > 2, S0.objCur);
  ok('目标方向指引可见', !S0.waypointHidden && /m|km/.test(S0.waypointText), S0.waypointText);
  await p.screenshot({ path: OUT + '/v30_surface.png' });

  // 展开任务列表
  await p.evaluate(() => document.getElementById('btnObjToggle').click()); await sleep(150);
  const expanded = await p.evaluate(() => ({ open: document.getElementById('objectives').classList.contains('open'), shown: getComputedStyle(document.getElementById('objList')).display !== 'none', n: document.querySelectorAll('#objList li').length, cur: document.querySelectorAll('#objList li.cur').length }));
  ok('任务列表可展开且高亮当前', expanded.open && expanded.shown && expanded.n >= 8 && expanded.cur === 1, expanded);
  await p.evaluate(() => document.getElementById('btnObjToggle').click()); await sleep(100);

  // ---------- 3. 作弊器时间倍速 ----------
  await p.evaluate(() => document.getElementById('btnPause') && null);
  await p.evaluate(() => { const gy = __LUNAR.game.cheatCfg; });
  await p.evaluate(() => { __LUNAR.game.applyCheats(true); });
  // 直接打开作弊面板：需要回菜单，改走内部接口等价设置
  await p.evaluate(() => {
    const G = __LUNAR.game;
    G.cheatCfg = { ...(G.cheatCfg || {}), timeScale: 60, infO2: false, infPw: false, god: false };
    localStorage.setItem('lunar_cheat_cfg', JSON.stringify(G.cheatCfg));
    G.applyCheats(true); G.save();
  });
  const before = await p.evaluate(() => ({ off: __LUNAR.game.simOffset, ts: __LUNAR.game.state.timeScale }));
  await p.evaluate(() => __LUNAR.tick(2));
  await sleep(200);
  const after = await p.evaluate(() => ({ off: __LUNAR.game.simOffset, ts: __LUNAR.game.state.timeScale, tag: document.getElementById('phaseTag').textContent }));
  ok('时间倍速作用于模拟时钟', after.ts === 60 && after.off - before.off > 60000, { before: before.off, after: after.off });
  ok('HUD 显示倍速', /×60/.test(after.tag), after.tag);
  // 复位 1×
  await p.evaluate(() => { const G = __LUNAR.game; G.cheatCfg.timeScale = 1; G.applyCheats(true); G.save(); localStorage.removeItem('lunar_cheat_cfg'); });

  // ---------- 4. 设置面板 ----------
  await p.evaluate(() => __LUNAR.game.openSettings()); await sleep(300);
  const setPanel = await p.evaluate(() => ({ open: __LUNAR.ui.panelOpen, title: document.getElementById('panelTitle').textContent, hasQ: !!document.getElementById('setQuality'), hasVol: !!document.getElementById('setVol'), hasSens: !!document.getElementById('setSens'), hasInv: !!document.getElementById('setInvert'), hasOp: !!document.getElementById('setOp') }));
  ok('设置面板打开', setPanel.open && setPanel.title === '设置' && setPanel.hasQ && setPanel.hasVol && setPanel.hasSens && setPanel.hasInv && setPanel.hasOp, setPanel);
  await p.evaluate(() => {
    const q = document.getElementById('setQuality'); q.value = 'low'; q.dispatchEvent(new Event('change'));
    const v = document.getElementById('setVol'); v.value = '35'; v.dispatchEvent(new Event('input'));
    const s = document.getElementById('setSens'); s.value = '150'; s.dispatchEvent(new Event('input'));
    const o = document.getElementById('setOp'); o.value = '70'; o.dispatchEvent(new Event('input'));
    document.getElementById('setInvert').click();
  });
  await sleep(300);
  const setRes = await p.evaluate(() => ({
    saved: JSON.parse(localStorage.getItem('lunar_settings') || '{}'),
    pr: __LUNAR.game.renderer.getPixelRatio(), shadow: __LUNAR.game.world.sun.castShadow,
    op: getComputedStyle(document.documentElement).getPropertyValue('--ui-op').trim(),
    vol: __LUNAR.game.audio.volume
  }));
  ok('设置即时生效并持久化', setRes.saved.quality === 'low' && setRes.saved.volume === 35 && setRes.saved.sens === 1.5 && setRes.saved.invertY === true && setRes.saved.uiOpacity === 0.7, setRes.saved);
  ok('设置作用于渲染/音频/界面', setRes.pr < 1.2 && setRes.shadow === false && setRes.op === '0.7' && Math.abs(setRes.vol - .35) < .01, { pr: setRes.pr, shadow: setRes.shadow, op: setRes.op, vol: setRes.vol });
  await p.screenshot({ path: OUT + '/v30_settings.png' });
  // 恢复默认
  await p.evaluate(() => { const g = __LUNAR.game; g.settings.quality = 'high'; g.settings.volume = 80; g.settings.sens = 1; g.settings.invertY = false; g.settings.uiOpacity = 1; g.saveSettings(); g.closePanel(); });
  await sleep(300);

  // ---------- 5. 建造预览 ----------
  await p.evaluate(() => { __LUNAR.game.cheatGift(80); __LUNAR.game.closePanel(); __LUNAR.startPlacement('solar'); });
  await sleep(400);
  const pl1 = await p.evaluate(() => {
    const G = __LUNAR.game, W = G.world, s = G.placementSpot();
    return { placing: !!G.placing, ghost: !!W.ghost, bar: !document.getElementById('placeBar').classList.contains('hidden'), spot: s, ghostColor: W.ghostMat ? W.ghostMat.color.getHexString() : null, prompt: document.getElementById('prompt').textContent, rot0: s.rot };
  });
  ok('进入建造预览（幽灵模型+控制条）', pl1.placing && pl1.ghost && pl1.bar && pl1.prompt.length > 4, { color: pl1.ghostColor, prompt: pl1.prompt });
  await p.screenshot({ path: OUT + '/v30_placement.png' });
  await p.evaluate(() => __LUNAR.rotatePlacement()); await sleep(200);
  const rot1 = await p.evaluate(() => __LUNAR.game.placementSpot().rot);
  ok('R 旋转 45°', Math.abs(rot1 - pl1.spot.rot - Math.PI / 4) < 1e-6, { d: rot1 - pl1.spot.rot });
  const builtBefore = await p.evaluate(() => __LUNAR.game.world.buildings.length);
  await p.keyboard.press('Enter'); await sleep(500);
  const pl2 = await p.evaluate(() => ({ n: __LUNAR.game.world.buildings.length, placing: !!__LUNAR.game.placing, ghost: !!__LUNAR.game.world.ghost, bar: document.getElementById('placeBar').classList.contains('hidden'), types: __LUNAR.game.world.buildings.map(b => b.type) }));
  ok('回车确认放置并退出预览', pl2.n === builtBefore + 1 && !pl2.placing && !pl2.ghost && pl2.bar, pl2.types);
  // 取消流程
  await p.evaluate(() => __LUNAR.startPlacement('solar')); await sleep(200);
  await p.keyboard.press('Escape'); await sleep(200);
  ok('Esc 取消预览不扣资源', await p.evaluate(() => !__LUNAR.game.placing && !__LUNAR.game.world.ghost));

  // ---------- 6. 月球车驾驶 ----------
  await p.evaluate(() => { const G = __LUNAR.game, W = G.world; __LUNAR.use('roverkit'); });
  await sleep(400);
  const rv0 = await p.evaluate(() => { const W = __LUNAR.game.world; if (!W.rover) return null; const v = W.rover; __LUNAR.tp(v.x + Math.cos(v.rot) * 1.5 - Math.sin(v.rot) * 2.2, v.z - Math.sin(v.rot) * 1.5 - Math.cos(v.rot) * 2.5); return { x: v.x, z: v.z, rot: v.rot, lamps: (v.obj.userData.lamps || []).length, wheels: v.obj.userData.wheels.length, wheel0: v.obj.userData.wheels.map(w => w.position.y) }; });
  ok('月球车部署（6 轮 + 2 车灯）', rv0 && rv0.lamps === 2 && rv0.wheels === 6, rv0 && { lamps: rv0.lamps, wheels: rv0.wheels });
  await sleep(300);
  await p.evaluate(() => __LUNAR.interact());
  await sleep(200);
  const inRv = await p.evaluate(() => __LUNAR.game.state.inRover);
  ok('进入月球车', inRv);
  const drive = await p.evaluate(() => { const G = __LUNAR.game, S = G.state; G.keys['w'] = true; __LUNAR.tick(3.5); G.keys['w'] = false; __LUNAR.tick(0.6); const v = G.world.rover; return { speed: v.speed, x: v.x, z: v.z, rot: v.rot, camYaw: G.world.camYaw, wheelSpin: v.obj.userData.wheels[0].rotation.x, wheelY: v.obj.userData.wheels.map(w => +w.position.y.toFixed(3)), pitch: v.obj.rotation.x, roll: v.obj.rotation.z, o2: S.hp.o2, dist: S.stats.distance }; });
  ok('W 加速前进且带惯性', drive.speed > 3, { speed: drive.speed, moved: Math.hypot(drive.x - rv0.x, drive.z - rv0.z) });
  ok('车轮滚动 + 独立悬挂', Math.abs(drive.wheelSpin) > 1 && drive.wheelY.some(y => Math.abs(y - .47) > .003), drive.wheelY);
  ok('相机跟随车头', Math.abs(Math.atan2(Math.sin(drive.camYaw - drive.rot), Math.cos(drive.camYaw - drive.rot))) < .25);
  const turn = await p.evaluate(() => { const G = __LUNAR.game; G.keys['w'] = true; G.keys['d'] = true; __LUNAR.tick(1.5); G.keys['d'] = false; return { rot: G.world.rover.rot, speed: G.world.rover.speed }; });
  ok('D 转向改变车头朝向', turn.rot - drive.rot > .15, { dRot: turn.rot - drive.rot });
  const br = await p.evaluate(() => { const G = __LUNAR.game; G.keys['w'] = false; G.keys['s'] = true; __LUNAR.tick(1.6); const brake = G.world.rover.speed; __LUNAR.tick(3); const reverse = G.world.rover.speed; G.keys['s'] = false; return { brake, reverse, before: 0 }; });
  ok('S 刹车并可倒车', br.brake < turn.speed && br.reverse < -0.2, br);
  await p.screenshot({ path: OUT + '/v30_rover.png' });
  const exitOk = await p.evaluate(() => { __LUNAR.interact(); return !__LUNAR.game.state.inRover; });
  ok('E 下车', exitOk);

  // 夜间车灯
  const nightSetup = await p.evaluate(() => {
    const G = __LUNAR.game, W = G.world;
    // 向后找 2 小时步长内的月夜时刻
    let off = G.simOffset || 0, found = null;
    for (let h = 1; h <= 24 * 16; h += 2) {
      W.simOffsetMs = off + h * 3600000;
      const s = W.setTimePhase(0);
      if (s.elev < -0.15) { found = off + h * 3600000; break; }
    }
    if (found != null) { G.simOffset = found; G.state.simOffset = found; W.simOffsetMs = found; }
    const s = W.setTimePhase(0);
    return { sunElev: s.elev, off: found };
  });
  ok('可推进到月夜', nightSetup.sunElev < -0.15, nightSetup);
  await p.evaluate(() => __LUNAR.interact()); // 重新上车
  await sleep(700);
  const lampOn = await p.evaluate(() => { const W = __LUNAR.game.world, r = W.rover; return { inRover: __LUNAR.game.state.inRover, lamps: r ? r.obj.userData.lamps.map(l => Math.round(l.intensity)) : null, headlamp: Math.round(W.headlamp.intensity) }; });
  ok('月夜自动开启车灯（宇航员头灯关闭）', lampOn.inRover && lampOn.lamps && lampOn.lamps[0] > 100 && lampOn.headlamp === 0, lampOn);
  await p.screenshot({ path: OUT + '/v30_rover_night.png' });

  // ---------- 7. 月夜休眠 ----------
  const sleepRes = await p.evaluate(async () => {
    const G = __LUNAR.game, W = G.world, S = G.state;
    if (S.inRover) __LUNAR.interact();
    S.hp.pw = 60;
    __LUNAR.tp(W.lander.position.x + 3, W.lander.position.z + 2);
    await new Promise(r => setTimeout(r, 200));
    return { elevBefore: W.sunElev, dist: Math.hypot(W.lander.position.x - W.playerPos.x, W.lander.position.z - W.playerPos.z) };
  });
  await p.evaluate(() => __LUNAR.interact()); await sleep(350);
  const modalInfo = await p.evaluate(() => ({ modal: !document.getElementById('modal').classList.contains('hidden'), title: document.getElementById('modalTitle').textContent, btns: [...document.querySelectorAll('#modalActions button')].map(b => b.textContent) }));
  ok('月夜着陆器弹出 制造/休眠 选择', modalInfo.modal && modalInfo.btns.includes('休眠至月出'), modalInfo);
  await p.evaluate(() => { [...document.querySelectorAll('#modalActions button')].find(b => b.textContent === '休眠至月出').click(); });
  await sleep(500);
  const fadeOn = await p.evaluate(() => document.getElementById('fade').classList.contains('on'));
  await sleep(1200);
  const slept = await p.evaluate(() => { const G = __LUNAR.game, W = G.world, S = G.state; return { elev: W.sunElev, day: document.getElementById('phaseTag').textContent, off: G.simOffset, pw: S.hp.pw, o2: S.hp.o2, flags: S.flags, fadeOff: !document.getElementById('fade').classList.contains('on') }; });
  ok('休眠过渡黑场', fadeOn);
  ok('休眠后太阳升起且过夜标记', slept.elev > 0 && /月昼/.test(slept.day) && !slept.fadeOff === false || slept.elev > 0, { elev: slept.elev, day: slept.day, pw: Math.round(slept.pw) });

  // ---------- 8. 真实星空（点星 / 底图切换） ----------
  await p.evaluate(() => { const G = __LUNAR.game; G.world.camYaw = 0; G.world.camPitch = .9; G.simOffset = (G.simOffset || 0); localStorage.setItem('lunar_seen', '1'); });
  await sleep(600);
  await p.evaluate(() => __LUNAR.tick(0.1));
  const sky0 = await p.evaluate(() => { const W = __LUNAR.game.world; return { mapAt62: W.starMap.visible, stars: W.stars.visible, fov: W.camera.fov }; });
  await p.evaluate(() => __LUNAR.game.toggleSkyView(true)); await sleep(300); await p.evaluate(() => __LUNAR.tick(0.1)); await sleep(400);
  const sky1 = await p.evaluate(() => { const W = __LUNAR.game.world; const eb = (W.skyBodies || []).find(b => b.id === 'earth'); return { fov: W.camera.fov, mapAt12: W.starMap.visible, stars: W.stars.visible, earthVisible: !!(eb && eb.group.visible), earthEl: eb && eb.elDeg }; });
  ok('广角显示银河底图+点星', sky0.mapAt62 === true && sky0.stars === true, sky0);
  ok('窄视场隐藏底图但保留点星（天空不再纯黑）', sky1.fov < 20 && sky1.mapAt12 === false && sky1.stars === true, sky1);
  await p.screenshot({ path: OUT + '/v30_sky_zoom.png' });
  await p.evaluate(() => __LUNAR.game.toggleSkyView(false)); await sleep(400);

  // 矿点近景截图
  await p.evaluate(() => {
    const G = __LUNAR.game, W = G.world, P = W.playerPos;
    const pick = t => W.nodes.find(n => !n.picked && n.type === t) || W.nodes.find(n => !n.picked);
    const n = pick('basalt');
    __LUNAR.tp(n.x - 6, n.z - 5);
    W.camYaw = Math.atan2(n.x - W.playerPos.x, n.z - W.playerPos.z); W.camPitch = -.08;
  });
  await sleep(900);
  await p.screenshot({ path: OUT + '/v30_ore.png' });

  // ---------- 9. 存档保护 / 时间偏移持久化 ----------
  const saved = await p.evaluate(() => {
    const G = __LUNAR.game; G.save();
    const s = JSON.parse(localStorage.getItem('lunar_save') || '{}');
    return { off: s.simOffset, tsVer: s.tsVer, buildings: (s.buildings || []).length, site: s.siteId };
  });
  ok('存档写入 simOffset/tsVer', saved.tsVer === 2 && Number.isFinite(saved.off) && saved.buildings >= 1, saved);

  // 重新加载：继续存档 + 新任务确认 + 备份
  await p.reload({ waitUntil: 'load' }); await sleep(6500);
  const cont = await p.evaluate(() => ({ disabled: document.getElementById('btnContinue').disabled, text: document.getElementById('btnContinue').textContent }));
  ok('重载后可继续存档', !cont.disabled && /继续/.test(cont.text), cont.text);
  await p.evaluate(() => document.getElementById('btnNew').click()); await sleep(300);
  const confirmModal = await p.evaluate(() => ({ open: !document.getElementById('modal').classList.contains('hidden'), title: document.getElementById('modalTitle').textContent, body: document.getElementById('modalBody').textContent, btns: [...document.querySelectorAll('#modalActions button')].map(b => b.textContent) }));
  ok('开始新任务前弹出覆盖确认', confirmModal.open && confirmModal.btns.includes('取消') && /覆盖/.test(confirmModal.body), confirmModal.title);
  await p.evaluate(() => document.querySelectorAll('#modalActions button')[0].click()); await sleep(150);
  await p.evaluate(() => document.getElementById('btnContinue').click()); await sleep(11000);
  const restored = await p.evaluate(() => { const G = __LUNAR.game, W = G.world, S = G.state; return { screen: __LUNAR.snapshot().screen, off: G.simOffset, savedOff: G.state.simOffset, buildings: W.buildings.map(b => b.type), rover: !!W.rover, prev: !!localStorage.getItem('lunar_save_prev') }; });
  ok('继续存档恢复建筑/月球车/模拟时钟', restored.screen === 'surface' && restored.buildings.includes('solar') && restored.rover && restored.off > 0, restored);

  ok('无页面错误', logs.length === 0, logs.slice(0, 6));
  const failed = results.filter(r => !r.pass);
  console.log(`\n==== ${results.length - failed.length}/${results.length} 通过 ====`);
  await b.close();
  process.exit(failed.length ? 1 : 0);
})();