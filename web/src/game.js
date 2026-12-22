import * as THREE from 'three';
import { World } from './world.js';
import { ITEMS, RECIPES, BUILDINGS, MISSION_TEMPLATES, SITE_RESOURCE_NAME, TIPS, CREDITS } from './data.js';
import { SITES } from './sites.js';

// ---------- 资源加载（file:// 兼容：XHR） ----------
function loadBin(url) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest();
    x.open('GET', url, true); x.responseType = 'arraybuffer';
    x.onload = () => (x.status === 200 || x.status === 0) ? res(x.response) : rej(new Error(url + ' ' + x.status));
    x.onerror = () => rej(new Error('load fail ' + url));
    x.send();
  });
}
function loadImage(url) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
}

// ---------- 音效 ----------
class Audio {
  constructor() { this.on = true; this.ctx = null; this.volume = .8; }
  init() {
    if (this.ctx) return;
    try {
      const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = ctx.createGain(); this.master.gain.value = this.volume; this.master.connect(ctx.destination);
    } catch (e) { this.ctx = null; }
  }
  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master) this.master.gain.value = this.volume;
  }
  out() { return this.master || (this.ctx && this.ctx.destination); }
  tone(f, dur, type = 'sine', gain = .05, slide = 0) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(this.out()); o.start(t); o.stop(t + dur + .02);
  }
  noise(dur = .12, gain = .05, freq = 900) {
    if (!this.on || !this.ctx) return;
    const ctx = this.ctx, n = ctx.sampleRate * dur;
    const buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(f).connect(g).connect(this.out()); src.start();
  }
  click() { this.tone(620, .05, 'square', .02); }
  step() { this.noise(.09, .035, 700 + Math.random() * 300); }
  beep() { this.tone(880, .08, 'sine', .035); this.tone(1320, .06, 'sine', .02); }
  good() { this.tone(660, .12, 'sine', .05); setTimeout(() => this.tone(990, .18, 'sine', .05), 90); }
  bad() { this.tone(220, .22, 'sawtooth', .05, -60); }
  alarm() { this.tone(520, .18, 'square', .05); setTimeout(() => this.tone(380, .18, 'square', .05), 200); }
  drill() { this.noise(.35, .05, 420); }
  ambient() {
    if (!this.ctx || !this.on) return;
    if (this.hum) return;
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain(), o2 = ctx.createOscillator();
    o.type = 'sine'; o.frequency.value = 62; o2.type = 'sine'; o2.frequency.value = 118;
    g.gain.value = .012;
    o.connect(g); o2.connect(g); g.connect(this.out()); o.start(); o2.start();
    this.hum = true;
  }
}

// ---------- 主游戏 ----------
export class Game {
  constructor(renderer, ui) {
    this.renderer = renderer;
    this.ui = ui;
    this.world = new World(renderer);
    this.audio = new Audio();
    this.state = this.newState();
    this.settings = { quality: 'high', volume: 80, sens: 1, invertY: false, uiOpacity: 1 };
    this.placing = null;
    this.simOffset = 0;
    this.keys = {};
    this.joy = { x: 0, y: 0, active: false };
    this.look = { dragging: false, x: 0, y: 0, id: null };
    this.paused = false;
    this.panel = null;
    this.stepAcc = 0;
    this.lastStep = 0;
    this.bindInput();
    this.loop = this.loop.bind(this);
    this.lastT = performance.now();
    requestAnimationFrame(this.loop);
  }

  newState() {
    return {
      started: false, siteId: null, site: null, met: 0, phase: 0.0,
      inv: { roverkit: 1 }, stats: { scanned: 0, regolith: 0, special: 0, samples: 0, photos: 0, built: 0, distance: 0 },
      flags: { o2refill: false, nightIn: false, nightDone: false, target: false, returned: false, complete: false },
      hp: { o2: 100, pw: 100, temp: 20, dmg: 100, jet: 100 },
      base: { power: 0, storage: 0 },
      missions: [], craftQueue: [], timeScale: 1, simOffset: 0, tsVer: 2,
      rover: null, inRover: false, equip: {},
      savedAt: 0
    };
  }

  // ================= 启动 / 站点 =================
  async bootMenu(onProgress) {
    this.mode = 'menu';
    this.world.menuScene = await this.world.showMenu(onProgress);
    this.world.scene = this.world.menuScene;
    this.world.camera.aspect = innerWidth / innerHeight;
    this.world.camera.updateProjectionMatrix();
    this.ui.show('menu');
  }


  async startSite(siteId, save = null) {
    const site = SITES.find(s => s.id === siteId);
    // 开始新任务前备份旧存档（单槽主存档 + 上一个存档备份）
    if (!save) { try { const prev = localStorage.getItem('lunar_save'); if (prev) localStorage.setItem('lunar_save_prev', prev); } catch (e) { } }
    this.state = save || this.newState();
    if (!Number.isFinite(this.state.met)) this.state.met = 0;
    if (!Number.isFinite(this.state.phase)) this.state.phase = .3;
    // v2.4 旧存档的 timeScale=30 只是时钟显示倍数，迁移为真实时间 1×
    if (!save || !this.state.tsVer) { if (!Number.isFinite(this.state.timeScale) || this.state.timeScale === 30) this.state.timeScale = 1; this.state.tsVer = 2; }
    if (!Number.isFinite(this.state.timeScale) || this.state.timeScale <= 0) this.state.timeScale = 1;
    if (!Number.isFinite(this.state.simOffset)) this.state.simOffset = 0;
    this.simOffset = this.state.simOffset;
    this.world.simOffsetMs = this.simOffset;
    this.placing = null;
    this.state.siteId = siteId; this.state.site = site;
    this.state.missions = this.state.missions.length ? this.state.missions : MISSION_TEMPLATES(site).map(m => ({ ...m, done: false, prog: 0 }));
    this.ui.setLoading('装载真实高程…');
    const dem = await this.loadDem(site);
    this.world.mapImage = await loadImage('assets/moon_map.jpg');
    if (!save) {
      this.state.inv = { scanner: 1, pick: 1, flag: 1, roverkit: 1 };
      this.state.hp = { o2: 100, pw: 100, temp: 21, dmg: 100, jet: 100 };
      this.applyCheats(true);
    }
    await this.world.enterSite({ ...site, seed: 3 }, dem);
    this.applyCheats(true);
    if (!save && site.target) {
      site.target = { ...site.target, x: this.world.playerPos.x - 1500, z: this.world.playerPos.z + 300 };
    }
    this.world.landmark = site.target;
    if (site.target) this.world.addLandmark(site.target);
    this.mode = 'surface';
    this.ui.show('hud');
    this.ui.setSite(site);
    this.ui.renderObjectives(this.state);
    this.ui.updateVitals(this.state);
    if (save) this.restoreWorld(save);
    this.state.started = true;
    this.audio.init(); this.audio.ambient();
    this.ui.toast(`已着陆：${site.name} · ${site.lat.toFixed(2)}° ${site.lon.toFixed(2)}°`, 'good');
    this.paused = false;
    this.applySettings();
    this.save();
    return site;
  }

  async loadDem(site) {
    const buf = await loadBin(site.demFile);
    const data = new Int16Array(buf);
    return { n: site.demN, res: site.demRes, data, cx: Math.floor(site.demN / 2), cy: Math.floor(site.demN / 2), centerH: site.centerH };
  }

  restoreWorld(save) {
    // 建筑
    for (const b of save.buildings || []) {
      if (b.type === 'rover') {
        const r = this.world.addRover(b.x, b.z, b.rot);
        this.state.rover = { x: r.x, z: r.z, rot: r.rot };
      } else this.world.addBuilding(b.type, b.x, b.z, b.rot);
    }
    // 已采集节点
    for (const n of this.world.nodes) {
      const key = `${Math.round(n.x)}:${Math.round(n.z)}`;
      if ((save.picked || []).includes(key)) { n.obj.visible = false; n.picked = true; }
      if ((save.scannedNodes || []).includes(key)) { n.scanned = true; n.obj.userData.ring.material.opacity = .28; }
    }
    if (save.playerPos) { this.world.playerPos.set(save.playerPos[0], save.playerPos[1], save.playerPos[2]); }
  }

  // ================= 循环 =================
  loop(now) {
    requestAnimationFrame(this.loop);
    const dt = Math.min(.05, (now - this.lastT) / 1000); this.lastT = now;
    if (this.mode === 'menu') {
      this.world.update(dt);
      this.renderer.render(this.world.scene, this.world.camera);
      return;
    }
    if (this.mode !== 'surface') return;
    if (!this.paused) { try { this.update(dt); } catch (e) { console.error('update error', e); } }
    this.world.update(dt);
    // 自适应分辨率：持续低于 24 fps 逐级降采样（最低 0.5×），高帧率且未降档时逐级恢复
    if (this.state.met > 4 && this.fps) {
      const a = this._adapt || (this._adapt = { t: 0 });
      a.t += dt;
      if (a.t >= 2.5) {
        a.t = 0;
        const base = this._basePR || 1, cur = this._curPR || base;
        if (this.fps < 24 && cur > 0.52) {
          this._setPixelRatio(Math.max(0.5, cur * .85));
          this._adaptDirty = true;
          if (!this._lowQ) { this._lowQ = true; if (this.world.sun) this.world.sun.castShadow = false; this.ui.toast('帧率偏低，已自动降低渲染分辨率', 'info'); }
        } else if (this._adaptDirty && this.fps > 46 && cur < base - .01) {
          this._setPixelRatio(Math.min(base, cur * 1.08));
        }
      }
    }
    if (this.placing) { try { this.updatePlacement(dt); } catch (e) { } }
    try { this.ui.updateWaypoint(this.objectiveTarget(), this); } catch (e) { }
    this.renderer.render(this.world.scene, this.world.camera);
  }

  _setPixelRatio(pr) {
    this._curPR = pr;
    try { this.renderer.setPixelRatio(pr); this.renderer.setSize(innerWidth, innerHeight); } catch (e) { }
  }

  // ================= 设置 =================
  applySettings() {
    const st = this.settings || {}, W = this.world;
    this.audio.setVolume((Number.isFinite(st.volume) ? st.volume : 80) / 100);
    try { document.documentElement.style.setProperty('--ui-op', String(Math.max(.4, Math.min(1, st.uiOpacity ?? 1)))); } catch (e) { }
    if (W && W.renderer) {
      const coarse = matchMedia('(pointer:coarse)').matches;
      const dpr = Math.min(devicePixelRatio || 1, coarse ? 1.35 : 1.7);
      const q = st.quality || 'high';
      const mul = q === 'high' ? 1 : q === 'medium' ? .8 : .62;
      this._basePR = dpr * mul; this._curPR = this._basePR; this._adaptDirty = false;
      try { W.renderer.setPixelRatio(this._curPR); W.renderer.setSize(innerWidth, innerHeight); } catch (e) { }
      if (W.sun) W.sun.castShadow = q !== 'low';
    }
  }
  saveSettings() {
    try { localStorage.setItem('lunar_settings', JSON.stringify(this.settings)); } catch (e) { }
    this.applySettings();
  }

  applyCheats(now = false) {
    const S = this.state, c = this.cheatCfg; if (!c || !S || !S.hp) return;
    if (c.infO2) S.hp.o2 = 100;
    if (c.infPw) S.hp.pw = 100;
    if (c.god) { S.hp.dmg = 100; S.hp.temp = 22; }
    if (now) {
      if (Number.isFinite(c.o2)) S.hp.o2 = c.o2;
      if (Number.isFinite(c.pw)) S.hp.pw = c.pw;
      if (Number.isFinite(c.temp)) S.hp.temp = c.temp;
      if (Number.isFinite(c.dmg)) S.hp.dmg = c.dmg;
      if (Number.isFinite(c.jet)) S.hp.jet = c.jet;
      if (Number.isFinite(c.timeScale)) S.timeScale = Math.max(.25, Math.min(240, c.timeScale));
    }
  }

  cheatAdd(k, n = 1) {
    if (!ITEMS[k]) return;
    this.state.inv[k] = (this.state.inv[k] || 0) + n;
    this.ui.updateBag(); this.save();
  }

  cheatGift(n = 50) {
    const S = this.state;
    for (const k of ['regolith','ilmenite','ice','helium3','sample','rareEarth','basalt','anorthosite','aluminum','silicon','alloy','circuit','battery','glass','ceramic']) S.inv[k] = (S.inv[k] || 0) + n;
    this.ui.updateBag(); this.save();
  }

  update(dt) {
    const S = this.state, W = this.world;
    this.applyCheats(false);
    S.met += dt;
    // 时间倍速：默认 1×（真实时间）；>1 时天体/月相按倍率推进，并累积到模拟时钟偏移
    const ts = Math.max(.25, Math.min(240, Number(S.timeScale) || 1));
    this.simOffset = (this.simOffset || 0) + dt * (ts - 1) * 1000;
    S.simOffset = this.simOffset; W.simOffsetMs = this.simOffset;
    S.phase += dt / 86400 * ts; if (S.phase >= 1) S.phase -= 1; else if (S.phase < 0) S.phase += 1;
    const sun = W.setTimePhase(S.phase);
    this.updateEnvironment(dt, sun);
    this.move(dt);
    this.updateNeeds(dt, sun);
    this.updateMissions();
    this.updatePrompt();
    W.updateCamera(dt);
    this.ui.updateVitals(S);
    this.ui.updateClock(S, sun);
    // 阴影相机跟随
  }

  updateEnvironment(dt, sun) {
    const S = this.state, W = this.world;
    // 太阳角度影响光照色温
    const e = sun.elev;
    if (e > .22) { W.sun.color.setHex(0xfffaf0); }
    else if (e > 0) { W.sun.color.setHex(0xffe4c0); }
    // 头灯（驾驶月球车时用车灯）
    if (W.playerLight) W.playerLight.intensity = e < .02 ? 1.4 : 0;
    const inRover = S.inRover && W.rover;
    if (e < .02 && S.hp.pw > 1 && !inRover) W.headlamp.intensity = 200;
    else if (this.headlight && S.hp.pw > 1 && !inRover) W.headlamp.intensity = 260;
    else W.headlamp.intensity = 0;
    // 月球车前灯：月夜自动开启；月昼可用 L 头灯开关点亮
    if (W.rover) {
      const on = (e < .06 || this.headlight) && S.hp.pw > 1;
      (W.rover.obj.userData.lamps || []).forEach(l => { l.intensity = on ? 180 : 0; });
    }
    // 基地发电
    let solar = 0;
    for (const b of W.buildings) if (b.type === 'solar') solar += 1.2;
    S.base.generation = solar * Math.max(0, Math.min(1, e * 3));
    S.base.power = Math.min(100, S.base.power + (S.base.generation > 0 ? S.base.generation * dt * .5 : 0));
    if (e < 0) S.base.power = Math.max(0, S.base.power - (1.2) * dt * .35);
    // 夜间保温耗电
    S.hp.temp = 20 + (e > 0 ? e * 85 : e * 95);
    const heater = S.hp.pw > 0;
    if (heater) S.hp.pw = Math.max(0, S.hp.pw - dt * (e < 0 ? .10 : .02));
    // 太阳能充电（基地 8m 内）
    const nearBase = W.buildings.some(b => Math.hypot(b.x - W.playerPos.x, b.z - W.playerPos.z) < 10) || Math.hypot(W.lander.position.x - W.playerPos.x, W.lander.position.z - W.playerPos.z) < 10;
    if (nearBase && S.base.power > 5) S.hp.pw = Math.min(100, S.hp.pw + dt * 1.1);
    if (this.equipped('solarpack') && e > .18) S.hp.pw = Math.min(100, S.hp.pw + dt * .5);
  }

  move(dt) {
    const W = this.world, S = this.state;
    const p = W.playerPos;
    const sprint = this.keys['shift'] || this.ui.sprint;
    const inRover = S.inRover && W.rover;
    let speed = inRover ? 13 : (sprint ? 6.2 : 3.4);
    const slope = this.slopeAt(p.x, p.z);
    if (slope > .5) speed *= Math.max(.2, 1 - (slope - .5) * 1.2);
    // 输入方向（相机相对）
    const ix = this.joy.x + (this.keys['d'] ? 1 : 0) - (this.keys['a'] ? 1 : 0);
    const iz = this.joy.y + (this.keys['w'] ? 1 : 0) - (this.keys['s'] ? 1 : 0);
    let dx = 0, dz = 0;
    if (Math.hypot(ix, iz) > .08) {
      const len = Math.hypot(ix, iz);
      const fx = -Math.sin(this.world.camYaw), fz = -Math.cos(this.world.camYaw);
      const rx = Math.cos(this.world.camYaw), rz = -Math.sin(this.world.camYaw);
      dx = (fx * -iz + rx * ix) / len; dz = (fz * -iz + rz * ix) / len;
    }
    const moving = Math.hypot(dx, dz) > .05;

    if (inRover) {
      const v = W.rover;
      const throttle = Math.max(-1, Math.min(1, iz));
      const steer = Math.max(-1, Math.min(1, ix));
      let spd = Number.isFinite(v.speed) ? v.speed : 0;
      const hasPw = S.hp.pw > 0.01;
      // 油门/刹车/倒车（松开后靠滚动阻力与惯性滑行）
      if (hasPw) {
        if (throttle > .05) spd += (spd < -.3 ? 10 : 5.2) * throttle * dt;           // 前进 / 倒车中踩前进=刹车
        else if (throttle < -.05) spd += (spd > .3 ? -10.5 : -3.4) * (-throttle) * dt; // 前进中踩后退=刹车；停稳后倒车
      }
      // 松油门时滚动阻力 + 空气/传动阻尼
      if (Math.abs(throttle) < .05 || !hasPw) spd *= Math.exp(-dt * .55);
      const roll = dt * (hasPw ? .35 : 2.2);
      if (Math.abs(spd) <= roll) spd = 0; else spd -= Math.sign(spd) * roll;
      // 坡度：上坡减速、下坡加速
      const fx = Math.sin(v.rot), fz = Math.cos(v.rot);
      const hAhead = W.heightAt(v.x + fx * 1.3, v.z + fz * 1.3), hBack = W.heightAt(v.x - fx * 1.3, v.z - fz * 1.3);
      const slopeF = (hAhead - hBack) / 2.6;
      spd -= Math.max(-.55, Math.min(.55, slopeF)) * 7.0 * dt;
      spd = Math.max(-5, Math.min(13, spd));
      // 转向：随速度增益，倒车时方向相反
      if (Math.abs(spd) > .12) {
        const rate = 1.45 * Math.min(1, Math.abs(spd) / 4.5) * Math.sign(spd);
        v.rot += steer * rate * dt;
      }
      // 位移与边界
      let nx = v.x + fx * spd * dt, nz = v.z + fz * spd * dt;
      const LIM = 9550;
      if (Math.abs(nx) > LIM || Math.abs(nz) > LIM) {
        nx = Math.max(-LIM, Math.min(LIM, nx)); nz = Math.max(-LIM, Math.min(LIM, nz));
        spd = 0;
        this.edgeWarn(dt, true);
      } else this.edgeWarn(dt, false);
      v.x = nx; v.z = nz; v.speed = spd; v.steer = steer;
      const gy = W.heightAt(v.x, v.z);
      v.obj.position.set(v.x, gy, v.z); v.obj.rotation.y = v.rot;
      // 车身俯仰/侧倾贴地
      const rx = Math.cos(v.rot), rz = -Math.sin(v.rot);
      const hf = W.heightAt(v.x + fx, v.z + fz), hb = W.heightAt(v.x - fx, v.z - fz);
      const hr = W.heightAt(v.x + rx * .95, v.z + rz * .95), hl = W.heightAt(v.x - rx * .95, v.z - rz * .95);
      const pitchT = -Math.atan2(hf - hb, 2.0), rollT = Math.atan2(hr - hl, 1.9);
      v.obj.rotation.x += (pitchT - v.obj.rotation.x) * Math.min(1, dt * 8);
      v.obj.rotation.z += (rollT - v.obj.rotation.z) * Math.min(1, dt * 8);
      // 六轮独立悬挂：每个轮组按所在地面高度上下浮动，并随速度滚动
      for (const w of v.obj.userData.wheels) {
        const ud = w.userData || {};
        // 轮组挂在旋转了 180° 的内层模型里，取地面高度时局部坐标取反
        const wx = v.x - rx * (ud.lx || 0) - fx * (ud.lz || 0), wz = v.z - rz * (ud.lx || 0) - fz * (ud.lz || 0);
        const gh = W.heightAt(wx, wz);
        const targetY = Math.max(.2, Math.min(1.05, (gh - gy) + (ud.wr || .47)));
        w.position.y += (targetY - w.position.y) * Math.min(1, dt * 14);
        w.rotation.x += spd * dt / (ud.wr || .47);
      }
      p.set(v.x, gy + 1.0, v.z);
      // 相机自动跟随车头（拖动视角时不打断）
      if (!this.look.dragging) {
        if (!this.skyView) { let dA = v.rot - W.camYaw; dA = Math.atan2(Math.sin(dA), Math.cos(dA));
        W.camYaw += dA * Math.min(1, dt * 2.4); }
      }
      // 电量与扬尘
      if (Math.abs(spd) > .1) {
        S.stats.distance += Math.abs(spd) * dt;
        S.hp.pw = Math.max(0, S.hp.pw - dt * (0.03 + 0.055 * Math.abs(spd) / 13));
      }
      S.hp.o2 = Math.max(0, S.hp.o2 - dt * .03 * (this.equipped('oxypack') ? .75 : 1));
      if (Math.abs(spd) > 1.5 && Math.random() < dt * (4 + Math.abs(spd) * .8)) W.puff(v.x - fx * 1.2, gy, v.z - fz * 1.2, 1);
      const anim = W.astronaut.userData;
      if (anim) { anim.armL.rotation.x = 0; anim.armR.rotation.x = 0; anim.legL.rotation.x = 0; anim.legR.rotation.x = 0; }
      W.astronaut.visible = false;
    } else {
      W.astronaut.visible = W.camMode !== 1;
      if (moving) {
        const nx = p.x + dx * speed * dt, nz = p.z + dz * speed * dt;
        const nearEdge = Math.abs(p.x) > 9250 || Math.abs(p.z) > 9250;
        if (Math.abs(nx) < 9550 && Math.abs(nz) < 9550) { p.x = nx; p.z = nz; }
        this.edgeWarn(dt, nearEdge);
        this.world.astronaut.rotation.y = Math.atan2(dx, dz);
        // 步态
        this.stepAcc += speed * dt;
        if (this.stepAcc > 1.25) {
          this.stepAcc = 0; this.audio.step();
          this.world.puff(p.x - dx * .3, W.heightAt(p.x, p.z), p.z - dz * .3, 2);
          this.world.addFootprint(p.x - dx * .2, W.heightAt(p.x, p.z), p.z - dz * .2, Math.atan2(dx, dz));
        }
        S.stats.distance += speed * dt;
        S.hp.pw = Math.max(0, S.hp.pw - dt * (sprint ? .09 : .04));
        S.hp.o2 = Math.max(0, S.hp.o2 - dt * (sprint ? .09 : .055) * (this.equipped('oxypack') ? .75 : 1));
      } else {
        S.hp.o2 = Math.max(0, S.hp.o2 - dt * .018 * (this.equipped('oxypack') ? .75 : 1));
      }
      const walk = Math.sin(this.world.t * (moving ? 7 : 1.2)) * (moving ? .5 : .05);
      const anim = W.astronaut.userData;
      if (anim) {
        anim.armL.rotation.x = walk; anim.armR.rotation.x = -walk;
        anim.legL.rotation.x = -walk * .9; anim.legR.rotation.x = walk * .9;
      }
      // 重力
      this.vy = (this.vy || 0) - 1.62 * dt;
      p.y += this.vy * dt;
      const ground = W.heightAt(p.x, p.z);
      if (p.y <= ground + .02) {
        if (this.vy < -3.2) { S.hp.dmg = Math.max(0, S.hp.dmg - Math.min(12, Math.abs(this.vy) * .9)); this.audio.bad(); this.ui.toast('着陆冲击，宇航服受损', 'bad'); }
        p.y = ground; this.vy = 0; this.onGround = true;
      } else this.onGround = false;
      W.astronaut.position.copy(p);
      // 推进器
      if (this.jetting && S.hp.jet > 0) {
        this.vy = Math.min(4.4, this.vy + 6.5 * dt);
        S.hp.jet = Math.max(0, S.hp.jet - dt * 3.2);
        S.hp.pw = Math.max(0, S.hp.pw - dt * .12);
        W.puff(p.x, p.y - .4, p.z, 1);
      }
    }
    // 相机模式
    if (this.world.camMode === 2) {
      this.world.camDist = inRover ? 10.5 : 7.2;
    }
    // 着陆器舱门补氧
    const dLander = Math.hypot(W.lander.position.x - p.x, W.lander.position.z - p.z);
    if (dLander < 6 || W.buildings.some(b => (b.type === 'habitat' || b.type === 'o2plant') && Math.hypot(b.x - p.x, b.z - p.z) < 8)) {
      if (S.hp.o2 < 100) { S.hp.o2 = Math.min(100, S.hp.o2 + dt * 1.5); S.flags.o2refill = true; }
      S.hp.jet = Math.min(100, S.hp.jet + dt * 1.2);
    }
    // 车辆
    if (W.rover && !S.inRover && Math.hypot(W.rover.x - p.x, W.rover.z - p.z) < 3.4) this.promptText = '按 E 驾驶月球车';
  }

  edgeWarn(dt, active) {
    if (!active) { this._edgeT = 0; this._edgeOn = false; return; }
    this._edgeT = (this._edgeT || 0) + dt;
    if (this._edgeT > 4) {
      this._edgeT = 0;
      this.ui.toast('已接近地形边界（±9.4 km）：超出范围没有实测高程，请往回走', 'warn');
    }
  }

  updatePrompt() {
    const W = this.world, S = this.state;
    if (this.panel || this.ui.panelOpen || this.placing) { if (!this.placing) this.ui.setPrompt(''); return; }
    if (S.inRover) { this.ui.setPrompt('W/S 前进后退 · A/D 转向 · E 下车'); return; }
    if (W.rover && Math.hypot(W.rover.x - W.playerPos.x, W.rover.z - W.playerPos.z) < 3.6) { this.ui.setPrompt('E 驾驶月球车'); return; }
    const node = this.nearestNode();
    if (node) { this.ui.setPrompt(`E 采集 ${node.obj.userData.label}`); return; }
    const nearLander = Math.hypot(W.lander.position.x - W.playerPos.x, W.lander.position.z - W.playerPos.z) < 7;
    if (nearLander) {
      const night = (W.sunElev ?? 1) < -.02;
      this.ui.setPrompt(night ? 'E 使用着陆器（制造 / 休眠至月出）' : 'E 使用着陆器制造舱'); return;
    }
    const build = W.buildings.find(b => Math.hypot(b.x - W.playerPos.x, b.z - W.playerPos.z) < 7);
    if (build) {
      if (build.type === 'habitat') this.ui.setPrompt((W.sunElev ?? 1) < -.02 ? 'E 进入居住舱休眠至月出' : 'E 检查 居住舱');
      else this.ui.setPrompt(`E 检查 ${BUILDINGS[build.type]?.name || build.type}`);
      return;
    }
    this.ui.setPrompt('');
  }

  updateNeeds(dt, sun) {
    const S = this.state;
    // 极端温度伤害
    if (sun.elev < -.05) {
      if (S.hp.pw <= 0 || !this.heater) S.hp.dmg = Math.max(0, S.hp.dmg - dt * .35);
    }
    if (S.hp.o2 <= 0) this.rescue('氧气耗尽');
    if (S.hp.dmg <= 0) this.rescue('宇航服失效');
    if (S.hp.o2 < 18 && !this._o2warn) { this._o2warn = true; this.audio.alarm(); this.ui.toast('氧气不足 18%', 'bad'); }
    if (S.hp.o2 > 25) this._o2warn = false;
    // 温度显示
    S.hp.temp = sun.elev > 0 ? 21 + sun.elev * 92 : 21 + sun.elev * 130;
    // 月夜生存
    const isNight = sun.elev < -.02;
    if (isNight && !S.flags.nightIn) { S.flags.nightIn = true; this.ui.toast('进入月夜，注意保温与电量', 'info'); }
    if (!isNight && S.flags.nightIn && !S.flags.nightDone && S.hp.dmg > 20) {
      S.flags.nightDone = true; S.flags.nightIn = false;
      this.ui.toast('熬过月夜，太阳重新升起', 'good'); this.audio.good();
    }
    // 基地制氧
    const W = this.world;
    const nearO2 = W.buildings.some(b => b.type === 'o2plant' && Math.hypot(b.x - W.playerPos.x, b.z - W.playerPos.z) < 10);
    if (nearO2 && S.base.power > 2) { S.hp.o2 = Math.min(100, S.hp.o2 + dt * .9); S.flags.o2refill = true; }
    // 掉落/恢复
    if (S.hp.dmg < 100 && S.hp.pw > 50) S.hp.dmg = Math.min(100, S.hp.dmg + dt * .02);
  }

  rescue(reason) {
    if (this._rescuing) return;
    this._rescuing = true;
    const S = this.state;
    setTimeout(() => {
      this.showModal('紧急救援', `${reason}。基地遥控启动了救援程序，你被送回着陆器，部分随身物资在转移中丢失。`, [
        { label: '继续', cb: () => {
          const W = this.world;
          W.playerPos.set(W.lander.position.x + 5, W.heightAt(W.lander.position.x + 5, W.lander.position.z + 3), W.lander.position.z + 3);
          this.vy = 0; S.hp = { o2: 80, pw: 60, temp: 20, dmg: 70, jet: 40 };
          const lost = {}; let total = 0;
          for (const k in S.inv) total += S.inv[k];
          const lose = Math.ceil(total * .3);
          let acc = 0;
          for (const k in S.inv) { const t = Math.min(S.inv[k], lose - acc); if (t > 0) { S.inv[k] -= t; acc += t; lost[k] = t; } if (acc >= lose) break; }
          this.ui.toast('损失物资：' + (Object.entries(lost).map(([k, v]) => ITEMS[k].name + '×' + v).join('、') || '无'), 'bad');
          this._rescuing = false;
        } }
      ]);
    }, 400);
  }

  slopeAt(x, z) {
    const W = this.world, h = W.heightAt(x, z);
    const dx = (W.heightAt(x + 3, z) - W.heightAt(x - 3, z)) / 6;
    const dz = (W.heightAt(x, z + 3) - W.heightAt(x, z - 3)) / 6;
    return Math.hypot(dx, dz);
  }

  // ================= 交互 =================
  nearestNode(maxD = 3.6) {
    const W = this.world, p = W.playerPos;
    let best = null, bd = maxD;
    for (const n of W.nodes) {
      if (n.picked) continue;
      const d = Math.hypot(n.x - p.x, n.z - p.z);
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  interact() {
    const S = this.state, W = this.world;
    if (this.placing || this._sleeping) return;
    if (S.inRover) {
      // 下车：停在车身右侧
      const v = W.rover;
      S.inRover = false; v.speed = 0;
      const sx = v.x + Math.cos(v.rot) * 2.4, sz = v.z - Math.sin(v.rot) * 2.4;
      W.playerPos.set(sx, W.heightAt(sx, sz), sz);
      this.ui.toast('已离开月球车', 'info');
      return;
    }
    if (W.rover && Math.hypot(W.rover.x - W.playerPos.x, W.rover.z - W.playerPos.z) < 3.6) {
      S.inRover = true; W.rover.speed = 0; W.camYaw = W.rover.rot;
      this.ui.toast('进入月球车：W/S 前进后退 · A/D 转向 · E 下车', 'info'); return;
    }
    const node = this.nearestNode();
    if (node) { this.harvest(node); return; }
    const nearLander = Math.hypot(W.lander.position.x - W.playerPos.x, W.lander.position.z - W.playerPos.z) < 7;
    if (nearLander) {
      if ((W.sunElev ?? 1) < -.02) {
        this.showModal('着陆器', '现在是月夜。可以进入制造舱整备，或在座椅上休眠到下一次月出（消耗 12% 电量）。', [
          { label: '进入制造舱', primary: true, cb: () => this.openCraft() },
          { label: '休眠至月出', cb: () => this.sleep() },
          { label: '取消', cb: () => { } }
        ]);
      } else this.openCraft();
      return;
    }
    const build = W.buildings.find(b => Math.hypot(b.x - W.playerPos.x, b.z - W.playerPos.z) < 7);
    if (build) {
      if (build.type === 'habitat') {
        if ((W.sunElev ?? 1) < -.02) this.sleep();
        else this.ui.toast('居住舱已就绪：月夜时在这里按 E 可休眠至月出', 'info');
      } else this.ui.toast(`${BUILDINGS[build.type]?.name || build.type} 运行正常`, 'info');
      return;
    }
    this.ui.toast('附近没有可交互目标', 'info');
  }

  // 休眠跳过月夜：推进模拟时钟到下一次月出
  sleep() {
    const S = this.state, W = this.world;
    if (this._sleeping) return;
    if ((W.sunElev ?? 1) > -.02) { this.ui.toast('现在是月昼，无需休眠', 'info'); return; }
    if (S.hp.pw < 8) { this.ui.toast('电量低于 8%，无法维持休眠舱加热', 'bad'); return; }
    const ms = W.timeToSunrise();
    if (!ms) { this.ui.toast('未能计算到下一次月出', 'info'); return; }
    this._sleeping = true;
    this.ui.setPrompt('');
    const el = document.getElementById('fade'); if (el) el.classList.add('on');
    setTimeout(() => {
      this.simOffset = (this.simOffset || 0) + ms;
      S.simOffset = this.simOffset; W.simOffsetMs = this.simOffset;
      S.hp.pw = Math.max(0, S.hp.pw - 12);
      S.hp.o2 = Math.max(S.hp.o2, 35); S.hp.dmg = Math.max(S.hp.dmg, 82);
      W.refreshOrbit();
      setTimeout(() => { if (el) el.classList.remove('on'); }, 300);
      this._sleeping = false; this._slept = true;
      this.ui.toast(`已休眠 ${(ms / 86400000).toFixed(1)} 天，太阳重新升起`, 'good');
      this.audio.good(); this.save();
    }, 480);
  }

  harvest(node) {
    const S = this.state;
    if (this._harvesting) return;
    this._harvesting = true;
    const W = this.world;
    const boost = 1 + (this.equipped('drill') ? 1.2 : 0) + (this.equipped('corebit') ? .6 : 0);
    const extra = this.equipped('corebit') ? 1 : 0;
    this.ui.toast(`正在采集 ${node.obj.userData.label}…`, 'info');
    this.audio.drill();
    setTimeout(() => {
      const amount = node.amount + extra;
      const type = node.type;
      this.addItem(type, amount);
      S.stats[type] = (S.stats[type] || 0) + amount;
      if (type === 'regolith') S.stats.regolith += 0;
      node.picked = true; node.obj.visible = false;
      W.puff(node.x, W.heightAt(node.x, node.z) + .4, node.z, 8);
      this.ui.toast(`获得 ${node.obj.userData.label} ×${amount}`, 'good');
      this.audio.beep();
      this._harvesting = false;
      this.save();
    }, Math.round(1400 / boost));
  }

  scan() {
    const W = this.world, S = this.state;
    W.scanPulse(W.playerPos.x, W.playerPos.z);
    this.audio.beep();
    let n = 0;
    for (const node of W.nodes) {
      if (node.picked) continue;
      if (Math.hypot(node.x - W.playerPos.x, node.z - W.playerPos.z) < 160) {
        node.scanned = true; node.obj.userData.ring.material.opacity = .30; n++;
      }
    }
    S.stats.scanned = Math.max(S.stats.scanned, W.nodes.filter(x => x.scanned && !x.picked).length);
    this.ui.toast(`扫描完成：标记 ${n} 个资源点（120 m）`, 'info');
    this.ui.renderObjectives(S);
  }

  addItem(k, n = 1) { this.state.inv[k] = (this.state.inv[k] || 0) + n; this.ui.updateBag(); }

  equipped(k) { return !!(this.state.equip && this.state.equip[k]); }

  useItem(k) {
    const S = this.state;
    if (!S.inv[k]) return;
    const it = ITEMS[k];
    if (it?.equip) {
      S.equip = S.equip || {};
      S.equip[k] = !S.equip[k];
      this.ui.toast(`${it.name}已${S.equip[k] ? '装备' : '卸下'}`, 'info');
      this.audio.click(); this.ui.renderInventory(); this.ui.updateBag(); this.save(); return;
    }
    if (k === 'o2can') { S.hp.o2 = Math.min(100, S.hp.o2 + 35); this.ui.toast('补充氧气 +35%', 'good'); }
    else if (k === 'batpack') { S.hp.pw = Math.min(100, S.hp.pw + 40); this.ui.toast('补充电量 +40%', 'good'); }
    else if (k === 'repairkit') { S.hp.dmg = Math.min(100, S.hp.dmg + 30); this.ui.toast('修补宇航服 +30%', 'good'); }
    else if (k === 'medkit') { S.hp.dmg = Math.min(100, S.hp.dmg + 35); S.hp.temp += 35; this.ui.toast('急救包：服损 +35%，体温 +35%', 'good'); }
    else if (k === 'thermo') { S.hp.temp += 45; S.hp.pw = Math.max(0, S.hp.pw - 8); this.ui.toast('保温毯已展开：体温 +45%', 'good'); }
    else if (k === 'flare') { this.lightFlare(); this.ui.toast('信号弹已点亮', 'info'); }
    else if (k === 'lamp') { this.placeLamp(); this.ui.toast('照明灯已放置', 'good'); }
    else if (k === 'flag') { this.plantFlag(); return; }
    else if (k === 'roverkit') { const W = this.world; if (W.rover) { this.ui.toast('已有月球车','bad'); return; } const dir=W.camYaw; const x=W.playerPos.x+Math.sin(dir)*11, z=W.playerPos.z+Math.cos(dir)*11; const r=W.addRover(x,z,dir+Math.PI); S.rover={x:r.x,z:r.z,rot:r.rot}; S.buildings=S.buildings||[]; S.buildings.push({type:'rover',x,z,rot:dir+Math.PI}); this.ui.toast('月球车已部署：靠近按 E 驾驶','good'); }
    else return;
    S.inv[k]--; if (!S.inv[k]) delete S.inv[k];
    this.audio.good(); this.ui.renderInventory(); this.ui.updateBag(); this.save();
  }

  lightFlare() {
    const W = this.world;
    const l = new THREE.PointLight(0xff6b4d, 2.4, 34, 1.6);
    l.position.set(W.playerPos.x, W.heightAt(W.playerPos.x, W.playerPos.z) + 1.2, W.playerPos.z);
    W.scene.add(l);
    setTimeout(() => { W.scene.remove(l); }, 18000);
  }

  placeLamp() {
    const W = this.world, S = this.state;
    const x = W.playerPos.x + Math.sin(W.camYaw) * 1.2, z = W.playerPos.z + Math.cos(W.camYaw) * 1.2;
    const y = W.heightAt(x, z);
    const l = new THREE.PointLight(0xfff2d0, 1.9, 40, 1.5); l.position.set(x, y + .9, z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.03, .04, 1.1, 8), new THREE.MeshStandardMaterial({ color: 0xcfd6dd, metalness: .8, roughness: .4 }));
    pole.position.set(x, y + .55, z);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff4cf }));
    head.position.set(x, y + 1.12, z);
    W.scene.add(l, pole, head);
    S.lamps = S.lamps || []; S.lamps.push({ x, z });
    this.audio.good();
  }

  plantFlag() {
    const W = this.world;
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, 2.2, 6), new THREE.MeshStandardMaterial({ color: 0xcfd6dd, metalness: .8, roughness: .4 })));
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(.95, .6), new THREE.MeshStandardMaterial({ color: 0xffb545, roughness: .8, side: THREE.DoubleSide }));
    cloth.position.set(.5, .85, 0); g.add(cloth);
    g.position.set(W.playerPos.x, W.heightAt(W.playerPos.x, W.playerPos.z), W.playerPos.z);
    g.children.forEach(c => c.castShadow = true);
    W.scene.add(g);
    this.ui.toast('旗帜已插在月面上', 'good');
  }

  // ================= 合成 / 建造 =================
  canCraft(r) {
    const inv = this.state.inv;
    return Object.entries(r.cost).every(([k, v]) => (inv[k] || 0) >= v);
  }
  craft(id) {
    const r = RECIPES.find(x => x.id === id); if (!r || !this.canCraft(r)) return;
    for (const [k, v] of Object.entries(r.cost)) { this.state.inv[k] -= v; if (!this.state.inv[k]) delete this.state.inv[k]; }
    this.addItem(r.out, r.n);
    this.ui.toast(`合成完成：${ITEMS[r.out].name} ×${r.n}`, 'good');
    this.audio.good(); this.ui.renderCraft(); this.ui.updateBag(); this.save();
  }

  build(type, at = null) {
    const S = this.state, W = this.world;
    const b = BUILDINGS[type];
    if (!b) return false;
    if (type !== 'rover' && !Object.entries(b.cost).every(([k, v]) => (S.inv[k] || 0) >= v)) { this.ui.toast('资源不足', 'bad'); return false; }
    if (type === 'rover' && W.rover) { this.ui.toast('已有月球车', 'bad'); return false; }
    const dir = this.world.camYaw;
    const dist = type === 'rover' ? 9 : 6.5;
    let x, z, rot;
    if (at) { x = at.x; z = at.z; rot = at.rot; }
    else {
      x = W.playerPos.x + Math.sin(dir) * dist; z = W.playerPos.z + Math.cos(dir) * dist;
      x = Math.max(-9400, Math.min(9400, x)); z = Math.max(-9400, Math.min(9400, z));
      rot = Math.atan2(Math.sin(dir), Math.cos(dir)) + Math.PI;
    }
    const slope = this.slopeAt(x, z);
    if (slope > .45) { this.ui.toast('地面坡度过大，无法建造', 'bad'); return false; }
    for (const o of W.buildings) if (Math.hypot(o.x - x, o.z - z) < 5) { this.ui.toast('与既有设施重叠', 'bad'); return false; }
    if (W.lander && Math.hypot(W.lander.position.x - x, W.lander.position.z - z) < 4.5) { this.ui.toast('与着陆器重叠', 'bad'); return false; }
    if (W.rover && Math.hypot(W.rover.x - x, W.rover.z - z) < 3.5) { this.ui.toast('与月球车重叠', 'bad'); return false; }
    for (const [k, v] of Object.entries(b.cost)) { S.inv[k] -= v; if (!S.inv[k]) delete S.inv[k]; }
    if (type === 'rover') {
      const r = W.addRover(x, z, rot); S.rover = { x, z, rot };
    } else {
      W.addBuilding(type, x, z, rot);
      S.buildings = S.buildings || []; S.buildings.push({ type, x, z, rot });
    }
    S.stats.built++;
    this.ui.toast(`${type === 'rover' ? '已部署' : '建造完成'}：${b.name}`, 'good'); this.audio.good();
    this.ui.renderObjectives(S); this.ui.renderBuild(); this.ui.updateBag(); this.save();
    return true;
  }

  // ================= 建造预览 =================
  startPlacement(type) {
    const S = this.state, W = this.world, b = BUILDINGS[type];
    if (!b) return false;
    if (type === 'rover' && W.rover) { this.ui.toast('已有月球车', 'bad'); return false; }
    if (type !== 'rover' && !Object.entries(b.cost).every(([k, v]) => (S.inv[k] || 0) >= v)) { this.ui.toast('资源不足', 'bad'); return false; }
    if (this.placing) this.cancelPlacement();
    if (this.ui.panelOpen) this.closePanel();
    this.paused = false;
    this.placing = { type, rot: W.camYaw + Math.PI, rotOffset: 0, dist: type === 'rover' ? 9 : 6.5 };
    W.createGhost(type);
    document.getElementById('placeBar')?.classList.remove('hidden');
    this.ui.setPrompt('');
    this.updatePlacement(0, true);
    this.ui.toast('移动/转向选择位置 · R 旋转 · 回车确认 · Esc 取消', 'info');
    this.audio.click();
    return true;
  }
  rotatePlacement(step = Math.PI / 4) {
    if (!this.placing) return;
    this.placing.rotOffset = (this.placing.rotOffset || 0) + step;
    this.updatePlacement(0, true);
  }
  placementSpot() {
    const W = this.world, pl = this.placing; if (!pl) return null;
    const dir = W.camYaw;
    let x = W.playerPos.x + Math.sin(dir) * pl.dist, z = W.playerPos.z + Math.cos(dir) * pl.dist;
    x = Math.max(-9400, Math.min(9400, x)); z = Math.max(-9400, Math.min(9400, z));
    const rot = dir + Math.PI + (pl.rotOffset || 0);
    let ok = true, why = '';
    const b = BUILDINGS[pl.type], S = this.state;
    if (pl.type !== 'rover' && !Object.entries(b.cost).every(([k, v]) => (S.inv[k] || 0) >= v)) { ok = false; why = '资源不足'; }
    if (ok && pl.type === 'rover' && W.rover) { ok = false; why = '已有月球车'; }
    if (ok && this.slopeAt(x, z) > .45) { ok = false; why = '地面坡度过大'; }
    if (ok) for (const o of W.buildings) if (Math.hypot(o.x - x, o.z - z) < 5) { ok = false; why = '与既有设施重叠'; break; }
    if (ok && W.lander && Math.hypot(W.lander.position.x - x, W.lander.position.z - z) < 4.5) { ok = false; why = '与着陆器重叠'; }
    if (ok && W.rover && Math.hypot(W.rover.x - x, W.rover.z - z) < 3.5) { ok = false; why = '与月球车重叠'; }
    return { x, z, rot, ok, why };
  }
  updatePlacement(dt, snap = false) {
    const W = this.world, pl = this.placing; if (!pl || !W.ghost) return;
    const s = this.placementSpot(); if (!s) return;
    W.ghost.position.set(s.x, W.heightAt(s.x, s.z) + .02, s.z);
    W.ghost.rotation.y = s.rot;
    W.ghostMat.color.setHex(s.ok ? 0x6effa8 : 0xff6b5e);
    W.ghostMat.opacity = s.ok ? .5 : .42;
    this._placeOk = s.ok;
    this.ui.setPrompt(s.ok ? (pl.type === 'rover' ? '回车 确认部署 · R 旋转 45° · Esc 取消' : '回车 确认建造 · R 旋转 45° · Esc 取消') : `无法放置：${s.why}`);
  }
  confirmPlacement() {
    const pl = this.placing; if (!pl) return false;
    const s = this.placementSpot();
    if (!s || !s.ok) { this.ui.toast('无法放置：' + (s ? s.why : '未知'), 'bad'); this.audio.bad(); return false; }
    const type = pl.type, at = { x: s.x, z: s.z, rot: s.rot };
    this.cancelPlacement(true);
    return this.build(type, at);
  }
  cancelPlacement(silent = false) {
    if (this.placing) { try { this.world.removeGhost(); } catch (e) { } }
    this.placing = null;
    document.getElementById('placeBar')?.classList.add('hidden');
    if (!silent) { this.ui.setPrompt(''); this.audio.click(); }
  }

  // ================= 任务 =================
  updateMissions() {
    const S = this.state, W = this.world;
    const done = id => S.missions.find(m => m.id === id)?.done;
    const mark = (id, prog) => {
      const m = S.missions.find(x => x.id === id); if (!m || m.done) return;
      m.prog = Math.max(m.prog || 0, prog);
      if (m.prog >= m.target) { m.done = true; this.ui.toast(`目标完成：${m.title}`, 'good'); this.audio.good(); this.ui.renderObjectives(S); this.save(); }
    };
    mark('m1', S.stats.scanned);
    mark('m2', this.count('regolith'));
    if (W.buildings.some(b => b.type === 'solar')) mark('m3', 1);
    if (W.buildings.some(b => b.type === 'o2plant') && S.flags.o2refill) mark('m4', 1);
    const res = S.site.resource;
    mark('m5', this.count(res));
    // 地标距离
    const tx = S.site.target.x, tz = S.site.target.z;
    const distT = Math.hypot(tx - W.playerPos.x, tz - W.playerPos.z);
    if (distT < 12 && !S.flags.target) {
      S.flags.target = true;
      if (S.inv.camera) { S.flags.photo = true; this.ui.toast('已拍摄地标全景', 'good'); this.cameraFlash(); }
      else this.ui.toast('已抵达地标，需要相机记录（可在着陆器合成）', 'info');
    }
    mark('m6', (S.flags.target && S.flags.photo) ? 1 : 0);
    mark('m7', S.flags.nightDone ? 1 : 0);
    const beacon = W.buildings.some(b => b.type === 'beacon');
    const comms = W.buildings.some(b => b.type === 'comms');
    mark('m8', (beacon ? 1 : 0) + (comms ? 1 : 0));
    // 返回
    const nearLander = Math.hypot(W.lander.position.x - W.playerPos.x, W.lander.position.z - W.playerPos.z) < 8;
    if (nearLander && this.count('sample') >= 2 && S.missions.filter(m => m.id !== 'm9').every(m => m.done)) {
      if (!S.flags.returned) { S.flags.returned = true; this.completeMission(); }
    }
  }

  count(k) {
    const S = this.state;
    if (k === 'regolith') return S.stats.regolith || 0;
    if (k === 'sample') return S.stats.sample || 0;
    return S.stats[k] || 0;
  }

  cameraFlash() {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;inset:0;background:#fff;opacity:.9;z-index:60;pointer-events:none;transition:opacity .25s';
    document.body.appendChild(el); requestAnimationFrame(() => el.style.opacity = '0');
    setTimeout(() => el.remove(), 300);
    this.audio.tone(1200, .06, 'square', .04);
  }

  completeMission() {
    const S = this.state;
    S.flags.complete = true;
    this.paused = true;
    const m = S.missions;
    this.showModal('任务完成', `前哨站已建立，样本已归档。\n站点：${S.site.name}\n用时：${Math.floor(S.met / 60)} 分 ${Math.floor(S.met % 60)} 秒\n采集资源：${Object.values(S.inv).reduce((a, b) => a + b, 0)} 件`, [
      { label: '继续探索', cb: () => { this.paused = false; } },
      { label: '返回选点', cb: () => { this.save(); location.reload(); } },
    ]);
    this.audio.good();
  }

  // ================= 存档 =================
  save() {
    try {
      const S = this.state;
      const data = {
        siteId: S.siteId, met: S.met, phase: S.phase, timeScale: S.timeScale, tsVer: 2, simOffset: this.simOffset || 0, inv: S.inv, stats: S.stats, flags: S.flags,
        hp: S.hp, base: S.base, missions: S.missions, buildings: S.buildings, equip: S.equip,
        picked: this.world.nodes.filter(n => n.picked).map(n => `${Math.round(n.x)}:${Math.round(n.z)}`),
        scannedNodes: this.world.nodes.filter(n => n.scanned).map(n => `${Math.round(n.x)}:${Math.round(n.z)}`),
        playerPos: [this.world.playerPos.x, this.world.playerPos.y, this.world.playerPos.z],
        ts: Date.now()
      };
      localStorage.setItem('lunar_save', JSON.stringify(data));
      S.savedAt = data.ts;
    } catch (e) { }
  }
  loadSave() {
    for (const key of ['lunar_save', 'lunar_save_prev']) {
      try { const s = JSON.parse(localStorage.getItem(key)); if (s && s.siteId) return s; } catch (e) { }
    }
    return null;
  }

  // ================= 当前目标 / 方向指引 =================
  objectiveTarget() {
    const S = this.state, W = this.world;
    if (!S || !S.missions || !W || !W.playerPos || !S.site) return null;
    if (this.mode !== 'surface' || this.placing || this.panel || this.ui.panelOpen) return null;
    const cur = S.missions.find(m => !m.done); if (!cur) return null;
    const p = W.playerPos;
    const nearest = (type) => {
      let best = null, bd = 1e9;
      for (const n of W.nodes) {
        if (n.picked) continue; if (type && n.type !== type) continue;
        const d = Math.hypot(n.x - p.x, n.z - p.z); if (d < bd) { bd = d; best = n; }
      }
      return best;
    };
    const lander = { x: W.lander.position.x, z: W.lander.position.z };
    const night = (W.sunElev ?? 1) < -.02;
    switch (cur.id) {
      case 'm1': { const n = nearest(null); return n ? { x: n.x, z: n.z, label: '资源点 · ' + n.obj.userData.label } : { ...lander, label: '着陆器' }; }
      case 'm2': { const n = nearest('regolith'); return n ? { x: n.x, z: n.z, label: '月壤' } : { ...lander, label: '着陆器' }; }
      case 'm3': case 'm4': case 'm8': return { ...lander, label: '着陆器 · 建造/合成' };
      case 'm5': { const n = nearest(S.site.resource); return n ? { x: n.x, z: n.z, label: '目标资源 · ' + n.obj.userData.label } : null; }
      case 'm6': {
        if (S.flags.target && !S.flags.photo) return S.inv.camera ? { x: S.site.target.x, z: S.site.target.z, label: '地标 · 已抵达' } : { ...lander, label: '返回合成相机' };
        return { x: S.site.target.x, z: S.site.target.z, label: S.site.target.name || '任务地标' };
      }
      case 'm7': {
        if (!night) return null;
        const hab = W.buildings.find(b => b.type === 'habitat');
        return hab ? { x: hab.x, z: hab.z, label: '居住舱 · 休眠' } : { ...lander, label: '着陆器 · 休眠至月出' };
      }
      case 'm9': default: return { ...lander, label: '返回着陆器' };
    }
  }

  // ================= 面板 =================
  openBag() {
    if (this.placing) this.cancelPlacement();
    this.panel = 'bag';
    this.ui.renderInventory();
    this.ui.openPanel('背包', `${Object.values(this.state.inv).reduce((a, b) => a + b, 0)} / ${60 + this.capacity()}`);
  }
  capacity() {
    return this.world.buildings.filter(b => b.type === 'storage').length * 25 + (this.equipped('samplebox') ? 12 : 0);
  }
  openCraft() {
    if (this.placing) this.cancelPlacement();
    this.panel = 'craft'; this.ui.renderCraft();
    this.ui.openPanel('合成台', '着陆器制造舱 · 就地资源利用');
  }
  openBuild() {
    if (this.placing) this.cancelPlacement();
    this.panel = 'build'; this.ui.renderBuild();
    this.ui.openPanel('建造', '选择设施后在月面上预览位置，确认再放置');
  }
  openLocalMap() {
    if (this.placing) this.cancelPlacement();
    this.panel = 'map'; this.ui.renderLocalMap(); this.ui.openPanel('区域地图', '拖动平移 · 双指/滚轮缩放 · 100 m 等高线');
  }
  openPause() {
    if (this.placing) this.cancelPlacement();
    this.paused = true; this.panel = 'pause'; this.ui.renderPause();
  }
  openSettings() {
    if (this.placing) this.cancelPlacement();
    if (this.mode === 'surface') { this.paused = true; this.panel = 'settings'; }
    this.ui.renderSettings();
  }
  closePanel() { this.panel = null; this.paused = false; this.ui.closePanel(); }
  openCredits() { this.panel = 'credits'; this.ui.renderCredits(); this.ui.openPanel('数据与致谢', '全部离线内嵌'); }
  openHelp() { this.panel = 'help'; this.ui.renderHelp(); this.ui.openPanel('操作说明', ''); }

  showModal(title, body, actions) {
    this.ui.modal(title, body, actions);
  }

  // ================= 输入 =================
  bindInput() {
    const W = this.world;
    const setJoy = (x, y) => {
      this.joy.x = x; this.joy.y = y;
      this.ui.setStick(x, y);
    };
    // 摇杆
    const stick = document.getElementById('stick');
    let sid = null;
    const srect = () => stick.getBoundingClientRect();
    const moveStick = (e) => {
      const r = srect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
      const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; }
      setJoy(dx, -dy);
    };
    stick.addEventListener('pointerdown', e => { sid = e.pointerId; stick.setPointerCapture(sid); moveStick(e); e.preventDefault(); });
    stick.addEventListener('pointermove', e => { if (sid === e.pointerId) moveStick(e); });
    const endStick = e => { if (sid === e.pointerId) { sid = null; setJoy(0, 0); } };
    stick.addEventListener('pointerup', endStick); stick.addEventListener('pointercancel', endStick);

    // 视角拖动（画布右半部）
    const cv = this.renderer.domElement;
    cv.addEventListener('pointerdown', e => {
      if (this.ui.panelOpen) return;
      if (e.clientX > innerWidth * .32 || this.mode === 'menu') {
        this.look.dragging = true; this.look.id = e.pointerId; this.look.x = e.clientX; this.look.y = e.clientY;
        cv.setPointerCapture(e.pointerId);
      }
    });
    cv.addEventListener('pointermove', e => {
      if (!this.look.dragging || e.pointerId !== this.look.id) return;
      const dx = e.clientX - this.look.x, dy = e.clientY - this.look.y;
      this.look.x = e.clientX; this.look.y = e.clientY;
      if (this.mode === 'menu' && this.world.moonPivot) {
        this.world.moonPivot.rotation.y += dx * .008;
        this.world.moonPivot.rotation.x = Math.max(-.6, Math.min(.6, this.world.moonPivot.rotation.x + dy * .004));
      } else if (this.mode === 'surface') {
        const st = this.settings || {};
        const k = Math.max(.4, Math.min(2.2, Number.isFinite(st.sens) ? st.sens : 1));
        const inv = st.invertY ? -1 : 1;
        this.world.camYaw -= dx * .0055 * k;
        this.world.camPitch = Math.max(-.95, Math.min(this.skyView ? 1.28 : .55, this.world.camPitch - dy * .004 * k * inv));
      }
    });
    const endLook = e => { if (e.pointerId === this.look.id) { this.look.dragging = false; this.look.id = null; } };
    cv.addEventListener('pointerup', endLook); cv.addEventListener('pointercancel', endLook);

    // 键盘
    addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      this.keys[k] = true;
      if (this.mode !== 'surface') return;
      // 建造预览模式的按键优先
      if (this.placing) {
        if (k === 'r') this.rotatePlacement();
        else if (k === 'enter') { e.preventDefault(); this.confirmPlacement(); }
        else if (k === 'escape') this.cancelPlacement();
        return;
      }
      if (e.repeat) return;
      if (k === 'e') this.interact();
      if (k === 'q') this.scan();
      if (k === 'b') this.openBuild();
      if (k === 'i') this.openBag();
      if (k === 'm') this.openLocalMap();
      if (k === 'tab') { e.preventDefault(); this.openLocalMap(); }
      if (k === 'escape') { if (this.ui.panelOpen) this.closePanel(); else this.openPause(); }
      if (k === 'f') { this.jetting = true; }
      if (k === ' ') { this.jump(); e.preventDefault(); }
      if (k === 'l') this.toggleLight();
      if (k === 'v') this.toggleView();
      if (k === 'p') this.openSettings();
    });
    addEventListener('keyup', e => { const k = e.key.toLowerCase(); this.keys[k] = false; if (k === 'f') this.jetting = false; });
    addEventListener('blur', () => { this.keys = {}; this.jetting = false; });

    // 按钮
    const click = (id, fn) => document.getElementById(id).addEventListener('click', e => { e.stopPropagation(); this.audio.init(); this.audio.click(); fn(); });
    click('btnJump', () => this.jump());
    click('btnJet', () => this.toggleJet());
    click('btnScan', () => this.scan());
    click('btnGrab', () => this.interact());
    click('btnBuild', () => this.openBuild());
    click('btnBag', () => this.openBag());
    click('btnCraft', () => this.openCraft());
    click('btnMap', () => this.openLocalMap());
    click('btnLight', () => this.toggleLight());
    click('btnView', () => this.toggleView());
    click('btnPause', () => this.openPause());
    click('btnLog', () => this.ui.renderLog());
      click('placeRot', () => this.rotatePlacement());
    click('placeOk', () => this.confirmPlacement());
    click('placeCancel', () => this.cancelPlacement());
    const objToggle = document.getElementById('btnObjToggle');
    if (objToggle) objToggle.addEventListener('click', e => { e.stopPropagation(); this.audio.click(); this.ui.toggleObjectives(); });
    click('btnSprint', () => { this.ui.sprint = !this.ui.sprint; document.getElementById('btnSprint').classList.toggle('on', this.ui.sprint); });
    // 面板关闭
    document.getElementById('panelClose').addEventListener('click', () => this.closePanel());
    document.getElementById('panel').addEventListener('click', e => { if (e.target.id === 'panel') this.closePanel(); });
    document.getElementById('modal').addEventListener('click', e => { if (e.target.id === 'modal') this.ui.closeModal(); });

    // 窗口尺寸
    addEventListener('resize', () => {
      if (!this.world.camera) return;
      this.world.camera.aspect = innerWidth / innerHeight; this.world.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(this._curPR || this._basePR || 1);
      this.renderer.setSize(innerWidth, innerHeight);
    });
  }

  jump() {
    if (this.state.inRover) return;
    if (!this.onGround) return;
    this.vy = 3.4; this.onGround = false; this.audio.tone(300, .08, 'sine', .02);
    const W = this.world;
    W.puff(W.playerPos.x, W.playerPos.y, W.playerPos.z, 4);
  }
  toggleJet() {
    this.jetting = !this.jetting;
    document.getElementById('btnJet').classList.toggle('on', this.jetting);
  }
  toggleSkyView(on) {
    const W = this.world;
    if (typeof on !== 'boolean') on = !this.skyView;
    this.skyView = on;
    const hud = document.getElementById('hud');
    if (on) {
      this._skyPrev = { mode: W.camMode, pitch: W.camPitch, dist: W.camDist, yaw: W.camYaw };
      W.camMode = 1;
      const eb = (W.skyBodies || []).find(x => x.id === 'earth');
      if (eb && eb.elDeg > 5) { W.camYaw = eb.az; W.camPitch = Math.min(1.25, eb.elDeg * Math.PI / 180); }
      else W.camPitch = .40;
      if (W.astronaut) W.astronaut.visible = false;
      W.camera.fov = 12; W.camera.updateProjectionMatrix();
      hud.classList.add('sky');
      document.getElementById('skyBar').classList.remove('hidden');
      this.buildSkyNav();
      document.getElementById('skyNav').classList.remove('hidden');
      const cap0 = document.querySelector('#skyBar span');
      const stamp = () => { const cap = document.querySelector('#skyBar span'); if (cap && cap.textContent.indexOf('真实天象') === 0) cap.textContent = '真实天象 · ' + new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date()); };
      if (cap0) cap0.textContent = '真实天象 · ' + new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date());
      stamp(); clearInterval(this._skyClock); this._skyClock = setInterval(stamp, 30000);
      this.bindSkyZoom();
      this.ui.toast('抬头仰望 · 滚轮缩放 · 拖动环视天空', 'info');
    } else {
      const p = this._skyPrev || {};
      W.camMode = p.mode || 2; W.camPitch = p.pitch ?? -.05; W.camDist = p.dist || 10.5;
      if (W.astronaut) W.astronaut.visible = W.camMode !== 1;
      hud.classList.remove('sky');
      document.getElementById('skyBar').classList.add('hidden');
      document.getElementById('skyNav').classList.add('hidden');
      W.camera.fov = 62; W.camera.updateProjectionMatrix();
      (W.skyBodies || []).forEach(x => { if (x.label) x.label.visible = true; if (x.group) x.group.visible = true; });
      if (W.sunModel) W.sunModel.visible = true;
      clearInterval(this._skyClock);
      const cap = document.querySelector('#skyBar span'); if (cap) cap.textContent = '抬头仰望 · 拖动环视 · 八大行星';
      if (W.stars) W.stars.visible = true;
      W.updateCamera(0, true);
    }
  }

  bindSkyZoom() {
    if (this._skyWheel) return;
    this._skyWheel = true;
    addEventListener('wheel', e => {
      if (!this.skyView) return;
      e.preventDefault();
      const W = this.world;
      W.camera.fov = Math.max(2.5, Math.min(62, W.camera.fov + e.deltaY * .02));
      W.camera.updateProjectionMatrix();
    }, { passive: false });
  }

  buildSkyNav() {
    const nav = document.getElementById('skyNav');
    if (!nav || !this.world) return;
    const list = this.world.skyBodies || [];
    const sun = { id: 'sun', name: '太阳' };
    nav.innerHTML = `<button class="sky-chip" data-act="orbit">公转演示</button>` + list.map(b => `<button class="sky-chip" data-pid="${b.id}">${b.name}</button>`).join('');
    const ob = nav.querySelector('[data-act="orbit"]');
    if (ob) ob.onclick = () => {
      const W = this.world; W.orbitDemo = !W.orbitDemo;
      ob.textContent = W.orbitDemo ? '停止公转' : '公转演示';
      this.ui.toast(W.orbitDemo ? '月球开始绕地球公转（约 59 秒一圈，时间加速）' : '公转演示已停止', 'info');
    };
    nav.querySelectorAll('[data-pid]').forEach(el => {
      el.onclick = () => {
        const b = list.find(x => x.id === el.dataset.pid);
        if (!b) return;
        if (b.elDeg != null && b.elDeg < 0) { this.ui.toast(b.name + ' 此时在地平线以下', 'warn'); return; }
        this.world.camYaw = b.az;
        this.world.camPitch = Math.max(.02, Math.min(1.28, b.elDeg * Math.PI / 180));
        const targetPx = Math.min(860, Math.max(420, innerHeight * .78)), ringK = b.id === 'saturn' ? 2.3 : 1;
        this.world.camera.fov = Math.min(15, Math.max(3, (b.ang || 3) * innerHeight / targetPx * ringK));
        this.world.camera.updateProjectionMatrix();
        list.forEach(x => { if (x.label) x.label.visible = false; if (x.group) x.group.visible = (x.id === b.id); });
        if (this.world.sunModel) this.world.sunModel.visible = false;
        const cap = document.querySelector('#skyBar span');
        if (cap) cap.textContent = b.name + ' · 高清模型加载中';
        const self = this;
        this.world.loadPlanetHD(b.id).then(() => {
          if (cap && cap.textContent.indexOf(b.name) === 0) cap.textContent = b.name + ' · 拖动环视';
        });
        this.ui.toast(b.name + ' · 方位已对准', 'info');
      };
    });
  }

  toggleView() {
    const W = this.world;
    W.camMode = W.camMode === 1 ? 2 : 1;
    if (W.astronaut) W.astronaut.visible = W.camMode !== 1;
    if (W.camMode === 1) { W.camPitch = Math.max(-.15, Math.min(.15, W.camPitch)); W.camDist = 10.5; }
    else W.camPitch = -.16;
    document.getElementById('btnView')?.classList.toggle('on', W.camMode === 1);
    this.ui.toast(W.camMode === 1 ? '第一人称视角' : '第三人称视角', 'info');
    this.audio.click();
  }

  toggleLight() {
    this.headlight = !this.headlight;
    document.getElementById('btnLight').classList.toggle('on', this.headlight);
    this.audio.click();
  }

  // ================= 快捷状态 =================
  snapshot() {
    const S = this.state, W = this.world;
    return {
      screen: this.mode, site: S.site?.name, o2: S.hp.o2, pw: S.hp.pw, dmg: S.hp.dmg,
      pos: [W.playerPos?.x, W.playerPos?.y, W.playerPos?.z], inv: S.inv, missions: S.missions,
      buildings: W.buildings.map(b => b.type), nodes: W.nodes.length, fps: this.fps
    };
  }
}
