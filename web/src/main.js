import * as THREE from 'three';
import { Game } from './game.js';
import { UI } from './ui.js';
import { SITES } from './sites.js';
import { ITEMS } from './data.js';

const $ = id => document.getElementById(id);

function fail(msg) {
  $('bootLog').textContent = msg;
  $('bootLog').style.color = '#ff8a7a';
}

async function main() {
  // Android WebView 的 file:// 页面无法 fetch；强制 GLTFLoader 走 <img> 解码贴图
  try { if (location.protocol === 'file:') window.createImageBitmap = undefined; } catch (e) {}
  const canvas = $('gl');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  } catch (e) {
    fail('当前设备不支持 WebGL：' + e.message); return;
  }
  const coarse = matchMedia('(pointer:coarse)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.35 : 1.7));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const ui = new UI();
  const game = new Game(renderer, ui);
  ui.game = game;

  // ================= 设置 =================
  const SET_KEY = 'lunar_settings';
  try { Object.assign(game.settings, JSON.parse(localStorage.getItem(SET_KEY) || '{}') || {}); } catch (e) { }
  game.applySettings();

  // FPS
  let frames = 0, fpsT = performance.now();
  setInterval(() => { game.fps = Math.round(frames / ((performance.now() - fpsT) / 1000)); frames = 0; fpsT = performance.now(); }, 1000);
  const oldRender = renderer.render.bind(renderer);
  renderer.render = (s, c) => { frames++; oldRender(s, c); };

  // 加载 NASA 模型
  ui.setLoading('加载 NASA 月球模型 moon_small.glb…', 0);
  try {
    await game.bootMenu(p => ui.setLoading('加载 NASA 月球模型 moon_small.glb…', p));
  } catch (e) {
    fail('月球模型加载失败：' + e.message);
    return;
  }
  ui.setLoading('就绪', 1);
  setTimeout(() => ui.show('menu'), 260);

  // 继续存档
  const save = game.loadSave();
  $('btnContinue').disabled = !save;
  if (save) {
    const s = SITES.find(x => x.id === save.siteId);
    $('btnContinue').textContent = s ? `继续：${s.name}` : '继续存档';
  }

  $('btnSkyView').onclick = () => game.toggleSkyView();
  $('skyBack').onclick = () => game.toggleSkyView(false);
  $('btnNew').onclick = () => {
    game.audio.init();
    const old = game.loadSave();
    if (!old) { ui.show('map'); return; }
    const os = SITES.find(x => x.id === old.siteId);
    const mins = Math.floor((old.met || 0) / 60);
    ui.modal('开始新任务？', `当前存档：${os ? os.name : old.siteId}，任务用时 ${mins} 分钟。\n\n开始新任务会覆盖主存档；旧存档会自动保留为备份（主存档损坏时才回退读取）。`, [
      { label: '取消', cb: () => { } },
      { label: '覆盖并继续', primary: true, cb: () => ui.show('map') }
    ]);
  };
  $('btnSettings').onclick = () => { game.audio.init(); ui.renderSettings(); };
  $('btnContinue').onclick = async () => {
    if (!save) return;
    game.audio.init();
    ui.setLoading('恢复存档…', .2);
    await game.startSite(save.siteId, save);
  };
  $('btnCredits').onclick = () => { ui.renderCredits(); };

  // ================= 作弊器 =================
  const CHEAT_KEY = 'lunar_cheat_unlocked', CFG_KEY = 'lunar_cheat_cfg';
  let cheatCfg = {};
  try { cheatCfg = JSON.parse(localStorage.getItem(CFG_KEY) || '{}') || {}; } catch (e) { cheatCfg = {}; }
  game.cheatCfg = cheatCfg;

  const cheatBtn = document.createElement('button');
  cheatBtn.id = 'btnCheat'; cheatBtn.className = 'btn ghost'; cheatBtn.textContent = '作弊器';
  const actions = document.querySelector('.menu-actions');
  if (actions) actions.appendChild(cheatBtn);
  const unlocked = localStorage.getItem(CHEAT_KEY) === '1';
  cheatBtn.style.display = unlocked ? '' : 'none';

  function overlay(html) {
    const old = document.getElementById('cheatOverlay'); if (old) old.remove();
    const el = document.createElement('div'); el.id = 'cheatOverlay';
    el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(3,7,11,.82);display:flex;align-items:center;justify-content:center;padding:24px;';
    el.innerHTML = html; document.body.appendChild(el); return el;
  }
  function closeCheat() { const o = document.getElementById('cheatOverlay'); if (o) o.remove(); }

  function gate() {
    const el = overlay(`<div style="width:min(440px,92vw);background:#0d131a;border:1px solid rgba(120,200,255,.25);border-radius:16px;padding:24px;color:#dfe8f2;font:14px/1.6 system-ui,sans-serif">
      <div style="font-size:19px;font-weight:700;letter-spacing:.06em;margin-bottom:10px">解锁作弊器</div>
      <div style="color:#9fb0c2;margin-bottom:12px">请输入口令：</div>
      <input id="cheatPass" autocomplete="off" style="width:100%;box-sizing:border-box;background:#060a0e;border:1px solid #24313d;border-radius:9px;color:#eaf4ff;padding:11px 12px;font-size:15px;outline:none" placeholder="输入口令">
      <div id="cheatErr" style="color:#ff8f7a;font-size:12px;height:18px;margin-top:6px"></div>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px">
        <button id="cheatCancel" class="btn ghost">取消</button>
        <button id="cheatOk" class="btn primary">确认</button>
      </div></div>`);
    const inp = el.querySelector('#cheatPass'); setTimeout(() => inp.focus(), 60);
    el.querySelector('#cheatCancel').onclick = closeCheat;
    el.querySelector('#cheatOk').onclick = () => {
      if (inp.value.trim() === '这个游戏是最棒的') {
        localStorage.setItem(CHEAT_KEY, '1'); cheatBtn.style.display = ''; closeCheat();
        game.ui.toast && game.ui.toast('作弊器已解锁', 'good');
      } else { el.querySelector('#cheatErr').textContent = '口令不对，再想想。'; }
    };
    inp.onkeydown = (e) => { if (e.key === 'Enter') el.querySelector('#cheatOk').click(); };
  }

  let taps = 0, tapTimer = 0;
  const titleEl = document.querySelector('.brand h1');
  if (titleEl) {
    titleEl.style.cursor = 'pointer';
    titleEl.addEventListener('click', () => {
      clearTimeout(tapTimer);
      taps++;
      tapTimer = setTimeout(() => { taps = 0; }, 1400);
      if (taps >= 5) { taps = 0; gate(); }
    });
  }

  function openCheatPanel() {
    const c = game.cheatCfg || (game.cheatCfg = {});
    const num = (id, label, val) => `<label style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin:7px 0"><span style="color:#a9bccd">${label}</span><input id="${id}" type="number" value="${val}" style="width:110px;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:7px 9px;text-align:right"></label>`;
    const el = overlay(`<div style="width:min(460px,94vw);max-height:88vh;overflow:auto;background:#0d131a;border:1px solid rgba(120,200,255,.25);border-radius:16px;padding:22px;color:#dfe8f2;font:14px/1.5 system-ui,sans-serif">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px"><b style="font-size:19px;letter-spacing:.06em">作弊器</b><button id="cheatClose" class="btn ghost" style="padding:4px 10px">关闭</button></div>
      ${num('cO2','氧气 %',c.o2??100)}
      ${num('cPw','电量 %',c.pw??100)}
      ${num('cTemp','体温 °C',c.temp??21)}
      ${num('cDmg','宇航服 %',c.dmg??100)}
      ${num('cJet','喷气燃料 %',c.jet??100)}
      ${num('cScale','时间倍速（1=真实时间）',c.timeScale??1)}
      <div style="display:flex;gap:16px;margin:12px 0;flex-wrap:wrap">
        <label><input type="checkbox" id="cInfO2" ${c.infO2?'checked':''}> 无限氧气</label>
        <label><input type="checkbox" id="cInfPw" ${c.infPw?'checked':''}> 无限电量</label>
        <label><input type="checkbox" id="cGod" ${c.god?'checked':''}> 无敌模式</label>
      </div>
      <div style="margin:14px 0 4px;color:#a9bccd">单项资源</div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
        <select id="cRes" style="flex:1;min-width:0;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:8px">${Object.entries(ITEMS).map(([k,v])=>`<option value="${k}">${v.name}${v.kind==='res'?' · 资源':''}</option>`).join('')}</select>
        <input id="cQty" type="number" value="50" min="1" style="width:84px;background:#060a0e;border:1px solid #24313d;border-radius:7px;color:#eaf4ff;padding:8px;text-align:right">
        <button id="cAdd" class="btn">添加</button>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
        <button id="cApply" class="btn primary">应用数值</button>
        <button id="cGift" class="btn">全资源 +50</button>
        <button id="cFull" class="btn">补满生命维持</button>
      </div>
      <div style="color:#7f93a7;font-size:12px;margin-top:12px">作弊器会写入存档；不想用了可以重开新任务。</div>
    </div>`);
    const val = (id, d) => Number(el.querySelector('#' + id).value) || d;
    el.querySelector('#cheatClose').onclick = closeCheat;
    el.querySelector('#cApply').onclick = () => {
      const cfg = game.cheatCfg = {
        o2: val('cO2',100), pw: val('cPw',100), temp: val('cTemp',21), dmg: val('cDmg',100), jet: val('cJet',100),
        timeScale: Math.max(1, val('cScale',1)), infO2: el.querySelector('#cInfO2').checked,
        infPw: el.querySelector('#cInfPw').checked, god: el.querySelector('#cGod').checked
      };
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
      game.applyCheats(true); game.save && game.save(); game.ui.updateVitals(game.state);
      game.ui.toast('作弊数值已生效', 'good'); closeCheat();
    };
    el.querySelector('#cAdd').onclick = () => {
      const k = el.querySelector('#cRes').value, n = Math.max(1, Math.min(9999, Number(el.querySelector('#cQty').value) || 1));
      game.cheatAdd(k, n); game.ui.toast(`${ITEMS[k]?.name || k} +${n}`, 'good');
    };
    el.querySelector('#cGift').onclick = () => { game.cheatGift(50); game.ui.toast('全资源 +50', 'good'); };
    el.querySelector('#cFull').onclick = () => {
      const S = game.state; S.hp.o2 = 100; S.hp.pw = 100; S.hp.temp = 22; S.hp.dmg = 100; S.hp.jet = 100;
      game.ui.updateVitals(S); game.ui.toast('生命维持已补满', 'good');
    };
  }
  cheatBtn.onclick = openCheatPanel;

  $('mapBack').onclick = () => ui.show('menu');
  const maybeIntro = () => {
    if (localStorage.getItem('lunar_seen')) return;
    if (game.mode !== 'surface') return;
    setTimeout(() => {
      game.paused = true;
      ui.modal('月面前哨', '你已抵达月面。\n\n先扫描周围资源点，采集月壤，在着陆器旁建造太阳能阵列与制氧站。\n\n氧气、电量、体温与宇航服完整度是四项生命指标，任意一项归零都会触发救援。', [
        { label: '开始', primary: true, cb: () => { game.paused = false; localStorage.setItem('lunar_seen', '1'); } }
      ]);
    }, 600);
  };
  ui.onLand = async (id) => {
    ui.setLoading('装载着陆区高程…', .15);
    try { await game.startSite(id); maybeIntro(); }
    catch (e) { fail('着陆失败：' + e.message); ui.show('menu'); console.error(e); }
  };


  // 测试 / 调试接口
  window.__LUNAR = {
    game, ui, SITES,
    start: (id) => game.startSite(id),
    snapshot: () => game.snapshot(),
    tp: (x, z) => { game.world.playerPos.x = x; game.world.playerPos.z = z; game.world.playerPos.y = game.world.heightAt(x, z); },
    interact: () => game.interact(),
    scan: () => game.scan(),
    craft: (id) => game.craft(id),
    build: (t) => game.build(t),
    startPlacement: (t) => game.startPlacement(t),
    rotatePlacement: () => game.rotatePlacement(),
    confirmPlacement: () => game.confirmPlacement(),
    cancelPlacement: () => game.cancelPlacement(),
    sleep: () => game.sleep(),
    settings: game.settings,
    saveSettings: () => game.saveSettings(),
    objectiveTarget: () => game.objectiveTarget(),
    use: (k) => game.useItem(k),
    addItem: (k, n = 1) => game.addItem(k, n),
    phase: (p) => { game.state.phase = p; },
    complete: () => game.completeMission(),
    travel: (x, z) => {
      const W = game.world;
      W.playerPos.x = x; W.playerPos.z = z; W.playerPos.y = W.heightAt(x, z);
    },
    state: () => game.state,
    // 测试/调试：按固定步长推进模拟（不依赖渲染帧率）
    tick: (sec, step = 0.05) => {
      const n = Math.max(1, Math.round(sec / step));
      for (let i = 0; i < n; i++) { if (!game.paused) game.update(step); game.world.update(step); }
    }
  };

  window.addEventListener('error', e => console.error('ERR', e.message));
}

main();
