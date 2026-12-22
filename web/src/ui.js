import { ITEMS, RECIPES, BUILDINGS, TIPS, CREDITS, SITE_RESOURCE_NAME } from './data.js';
import { SITES } from './sites.js';

const $ = id => document.getElementById(id);
const ink = c => {
  const h = c.replace('#', ''); const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return (r * .6 + g * .3 + b * .1) > 168 ? '#161c22' : '#fff';
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = n => String(n).padStart(2, '0');

export class UI {
  constructor() {
    this.panelOpen = false;
    this.sprint = false;
    this._toasts = [];
    this.selectedSite = null;
    try { this.objExpanded = localStorage.getItem('lunar_obj_expanded') === '1'; } catch (e) { this.objExpanded = false; }
    const ob = $('objectives'); if (ob && this.objExpanded) ob.classList.add('open');
    this.buildPins();
    this.bindMapZoom();
    $('panelClose').onclick = null;
  }

  show(which) {
    $('boot').classList.add('hidden');
    for (const s of ['menu', 'map', 'hud']) $(s).classList.toggle('hidden', s !== which);
    if (which === 'map' && !this.selectedSite) this.renderSiteList();
    if (which === 'map') { requestAnimationFrame(() => this.fitMap()); setTimeout(() => this.fitMap(), 260); }
  }

  renderSiteList() {
    this.selectedSite = null;
    const card = $('siteCard');
    card.classList.add('list');
    card.innerHTML = `<div class="sc-empty">选择着陆点，或直接点月面光点</div>
      <div class="site-chips">${SITES.map(s => `<button class="site-chip" data-site="${s.id}" style="color:${s.color || '#cfd8e2'}">${s.name}<i>${s.year}</i></button>`).join('')}</div>`;
    card.querySelectorAll('[data-site]').forEach(el => {
      el.onclick = () => this.selectSite(SITES.find(s => s.id === el.dataset.site), null);
    });
  }
  setLoading(txt, pct) {
    $('boot').classList.remove('hidden');
    if (txt) $('bootLog').textContent = txt;
    if (pct != null) $('bootBar').style.width = Math.round(pct * 100) + '%';
  }

  // ---------- 选点 ----------
  buildPins() {
    const pins = $('pins'); pins.innerHTML = '';
    const FEATURES = [
      ['静海', 8.5, 31.4], ['澄海', 17.0, 59.1], ['危海', 17.0, 59.0], ['丰富海', -8.0, 51.0],
      ['雨海', 33.0, -15.0], ['风暴洋', 18.0, -57.0], ['云海', -10.0, -23.0], ['湿海', -24.0, -39.0],
      ['酒海', -30.0, -38.0], ['第谷坑', -43.3, -11.2], ['哥白尼坑', 9.6, -20.1], ['开普勒坑', 8.1, -38.0],
      ['柏拉图坑', 51.6, -9.3], ['阿里斯塔克斯', 23.7, -47.4], ['伽利略坑', 10.5, -23.0],
      ['虹湾', 44.0, -31.0], ['吕姆克山', 42.0, -58.0], ['哈德利月溪', 26.0, 3.0],
      ['笛卡尔高地', 16.0, 16.0], ['弗拉·毛罗', -6.0, -17.0], ['南极-艾特肯', -53.0, -169.0],
      ['沙克尔顿坑', -89.0, 0.0], ['冯·卡门坑', -45.0, 176.0]
    ];
    for (const [name, lat, lon] of FEATURES) {
      const f = document.createElement('span');
      f.className = 'map-feature';
      f.style.left = ((lon + 180) / 360 * 100) + '%';
      f.style.top = ((90 - lat) / 180 * 100) + '%';
      f.textContent = name;
      pins.appendChild(f);
    }
    for (const s of SITES) {
      const el = document.createElement('button');
      const idx = SITES.indexOf(s);
      el.className = 'pin ' + (s.agency === 'CNSA' ? 'cnsa' : s.agency === 'NASA' ? 'nasa' : 'geo') + (idx % 2 ? ' up' : '');
      el.style.left = ((s.lon + 180) / 360 * 100) + '%';
      el.style.top = ((90 - s.lat) / 180 * 100) + '%';
      el.style.color = s.agency === 'CNSA' ? '#ffb545' : s.agency === 'NASA' ? '#6fd6ff' : '#d5dde6';
      el.innerHTML = `<span class="lbl">${esc(s.name)}</span>`;
      el.classList.add(idx % 2 ? 'lbl-left' : 'lbl-right');
      el.onclick = () => { this.selectSite(s, el); };
      pins.appendChild(el);
    }
  }
  selectSite(s, el) {
    document.querySelectorAll('.pin').forEach(p => p.classList.remove('on'));
    if (el) el.classList.add('on');
    this.selectedSite = s;
    const card = $('siteCard');
    card.classList.remove('list');
    card.classList.add('fade');
    card.innerHTML = `
      <div class="sc-main">
        <div class="sc-name">${esc(s.name)}</div>
        <div class="sc-en">${esc(s.en)} · ${esc(s.year)}</div>
        <div class="sc-desc">${esc(s.desc)}</div>
        <div class="sc-stat">
          <span>纬度 <b>${Math.abs(s.lat).toFixed(2)}°${s.lat >= 0 ? 'N' : 'S'}</b></span>
          <span>经度 <b>${Math.abs(s.lon).toFixed(2)}°${s.lon >= 0 ? 'E' : 'W'}</b></span>
          <span>高程 <b>${Math.round(s.elevation)} m</b></span>
          <span>地形 <b>${s.patchKm} km / ${s.demRes < 100 ? Math.round(s.demRes) + ' m' : (s.demRes / 1000).toFixed(1) + ' km'}</b></span>
          <span>特征资源 <b>${esc(SITE_RESOURCE_NAME[s.resource] || '岩样')}</b></span>
        </div>
      </div>
      <div class="sc-go"><button class="btn ghost" id="btnReselect">重选</button><button class="btn primary" id="btnLand">着陆</button></div>`;
    $('btnReselect').onclick = () => this.renderSiteList();
    $('btnLand').onclick = () => this.onLand && this.onLand(s.id);
    setTimeout(() => card.classList.remove('fade'), 320);
  }

  // ---------- HUD ----------
  setSite(s) {
    $('siteTag').textContent = `${s.name} · ${Math.abs(s.lat).toFixed(2)}°${s.lat >= 0 ? 'N' : 'S'} ${Math.abs(s.lon).toFixed(2)}°${s.lon >= 0 ? 'E' : 'W'}`;
  }

  // ---------- 着陆地图缩放 ----------
  fitMap() {
    const frame = document.querySelector('.map-frame');
    if (!frame) return;
    const stage = frame.parentElement;
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const fw = Math.min(w, h * 2);
    frame.style.width = fw + 'px';
    frame.style.height = (fw / 2) + 'px';
  }

  bindMapZoom() {
    const frame = document.querySelector('.map-frame'), stage = $('mapZoom');
    if (!frame || !stage || frame._zoomBound) return;
    frame._zoomBound = true;
    const MIN = 1, MAX = 8;
    let s = 1, tx = 0, ty = 0, initZoom = false;
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0, moved = 0;
    let pinch = null;
    const label = $('mapZreset');
    const clamp = () => {
      const w = frame.clientWidth, h = frame.clientHeight;
      tx = Math.min(0, Math.max(-(s - 1) * w, tx));
      ty = Math.min(0, Math.max(-(s - 1) * h, ty));
    };
    const apply = () => { clamp(); stage.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; if (label) label.textContent = s.toFixed(1).replace('.0', '') + '×'; };
    const zoomAt = (ns, cx, cy) => {
      const r = frame.getBoundingClientRect();
      const px = (cx - r.left - tx) / s, py = (cy - r.top - ty) / s;
      s = Math.min(MAX, Math.max(MIN, ns));
      tx = (cx - r.left) - px * s; ty = (cy - r.top) - py * s;
      apply();
    };
    frame.addEventListener('wheel', e => {
      e.preventDefault();
      zoomAt(s * Math.pow(1.0016, -e.deltaY), e.clientX, e.clientY);
    }, { passive: false });
    frame.addEventListener('pointerdown', e => {
      if (e.target.closest('.zoom-ctl')) return;
      frame.setPointerCapture?.(e.pointerId);
      if (e.pointerType === 'touch' && pinch) return;
      dragging = true; moved = 0; sx = e.clientX; sy = e.clientY; ox = tx; oy = ty;
    });
    frame.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') {
        const touches = e.pointerType === 'touch' ? [...(frame._pts || [])] : [];
        if (touches.length === 2) return;
      }
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      moved = Math.max(moved, Math.hypot(dx, dy));
      tx = ox + dx; ty = oy + dy; apply();
    });
    const end = () => { dragging = false; };
    frame.addEventListener('pointerup', end);
    frame.addEventListener('pointercancel', end);
    frame.addEventListener('click', e => {
      if (moved > 7) { e.stopPropagation(); e.preventDefault(); moved = 0; }
    }, true);
    // 双指
    const points = new Map();
    frame.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') points.set(e.pointerId, { x: e.clientX, y: e.clientY }); });
    frame.addEventListener('pointermove', e => {
      if (!points.has(e.pointerId)) return;
      points.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (points.size === 2) {
        const [a, b] = [...points.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) {
          zoomAt(pinch.s * d / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2);
          pinch.d = d; pinch.s = s;
          dragging = false;
        } else pinch = { d, s };
      }
    });
    const lift = e => { points.delete(e.pointerId); if (points.size < 2) pinch = null; };
    frame.addEventListener('pointerup', lift); frame.addEventListener('pointercancel', lift); frame.addEventListener('pointerleave', lift);
    $('mapZin')?.addEventListener('click', e => { e.stopPropagation(); const r = frame.getBoundingClientRect(); zoomAt(s * 1.5, r.left + r.width / 2, r.top + r.height / 2); });
    $('mapZout')?.addEventListener('click', e => { e.stopPropagation(); const r = frame.getBoundingClientRect(); zoomAt(s / 1.5, r.left + r.width / 2, r.top + r.height / 2); });
    $('mapZreset')?.addEventListener('click', e => { e.stopPropagation(); s = 1; tx = 0; ty = 0; apply(); });
    apply();
  }

  updateVitals(S) {
    const h = S.hp;
    const set = (id, v, txt, warn) => {
      const el = $(id); el.style.width = Math.max(0, Math.min(100, v)) + '%';
      el.style.background = warn ? '#ff5f4d' : '';
      const lab = $(id.replace('bar', 'val'));
      if (lab) lab.textContent = txt;
    };
    set('barO2', h.o2, Math.round(h.o2) + '%', h.o2 < 25);
    set('barPw', h.pw, Math.round(h.pw) + '%', h.pw < 20);
    set('barTp', (h.temp + 180) / 300 * 100, (h.temp >= 0 ? '+' : '') + Math.round(h.temp) + '°C', h.temp < -60);
    set('barDg', h.dmg, Math.round(h.dmg) + '%', h.dmg < 40);
    $('bagCount').textContent = Object.values(S.inv).reduce((a, b) => a + b, 0);
  }
  updateClock(S, sun) {
    const sec = Math.floor(S.met);
    const d = Math.floor(sec / 86400), hh = Math.floor(sec % 86400 / 3600), mm = Math.floor(sec % 3600 / 60), ss = Math.floor(sec % 60);
    $('clockMain').textContent = `T+ ${pad(d)}:${pad(hh)}:${pad(mm)}:${pad(ss)}`;
    const day = sun.elev > 0;
    const ts = Number(S.timeScale) || 1;
    $('phaseTag').className = 'tag ' + (day ? 'day' : 'night');
    $('phaseTag').textContent = (day ? '月昼' : '月夜') + (Math.abs(ts - 1) > .01 ? ` ×${ts}` : '');
    $('sunElev').textContent = `太阳高度 ${sun.elev >= 0 ? '+' : ''}${Math.round(sun.elev * 90)}°`;
  }
  updateBag() { if (this.game) $('bagCount').textContent = Object.values(this.game.state.inv).reduce((a, b) => a + b, 0); }
  setPrompt(txt) {
    const el = $('prompt');
    if (!txt) { el.classList.remove('on'); return; }
    el.textContent = txt; el.classList.add('on');
  }
  setStick(x, y) {
    const k = $('stickKnob');
    k.style.transform = `translate(${x * 34}px,${-y * 34}px)`;
  }

  toast(msg, kind = 'info') {
    const el = document.createElement('div');
    el.className = 'toast ' + kind;
    el.textContent = msg;
    $('toastWrap').appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2600);
    while ($('toastWrap').children.length > 4) $('toastWrap').firstChild.remove();
  }

  renderObjectives(S) {
    const ol = $('objList'); if (!ol) return;
    ol.innerHTML = '';
    let cur = null;
    for (const m of S.missions) {
      const li = document.createElement('li');
      const isCur = !m.done && !cur;
      if (isCur) cur = m;
      li.className = m.done ? 'done' : (isCur ? 'cur' : (m.prog > 0 ? 'on' : ''));
      li.textContent = m.done ? m.title : `${m.title}${m.target > 1 ? ` (${Math.min(m.prog || 0, m.target)}/${m.target})` : ''}`;
      ol.appendChild(li);
    }
    const done = S.missions.filter(m => m.done).length, total = S.missions.length;
    const box = $('objCur');
    if (box) {
      if (cur) {
        const prog = cur.target > 1 ? `${Math.min(cur.prog || 0, cur.target)}/${cur.target} · ` : '';
        box.innerHTML = `<b>${esc(cur.title)}</b><span>${prog}完成 ${done}/${total}</span>`;
      } else box.innerHTML = `<b>全部目标已完成</b><span>${total}/${total} · 自由探索</span>`;
    }
    const tg = $('btnObjToggle');
    if (tg) tg.textContent = this.objExpanded ? '收起' : '展开';
  }

  toggleObjectives() {
    this.objExpanded = !this.objExpanded;
    const box = $('objectives');
    if (box) box.classList.toggle('open', this.objExpanded);
    const tg = $('btnObjToggle'); if (tg) tg.textContent = this.objExpanded ? '收起' : '展开';
    try { localStorage.setItem('lunar_obj_expanded', this.objExpanded ? '1' : '0'); } catch (e) { }
  }

  // 屏幕环形方向指引：当前任务目标相对镜头的方位与距离
  updateWaypoint(info, game) {
    const el = $('waypoint'); if (!el) return;
    if (!info || !game || !game.world || !game.world.playerPos || game.skyView) { el.classList.add('hidden'); return; }
    const W = game.world, p = W.playerPos;
    const dx = info.x - p.x, dz = info.z - p.z, dist = Math.hypot(dx, dz);
    if (dist < 5) { el.classList.add('hidden'); return; }
    const rel = Math.atan2(dx, dz) - (W.camYaw || 0);
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const rx = Math.min(innerWidth * .40, innerHeight * .70), ry = Math.min(innerHeight * .34, innerWidth * .46);
    const x = cx + Math.sin(rel) * rx, y = cy - Math.cos(rel) * ry;
    el.classList.remove('hidden');
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    const arrow = el.querySelector('i'); if (arrow) arrow.style.transform = `rotate(${rel.toFixed(3)}rad)`;
    const lab = $('waypointLabel');
    if (lab) lab.textContent = `${info.label || '目标'} · ${dist >= 1000 ? (dist / 1000).toFixed(2) + ' km' : Math.round(dist) + ' m'}`;
  }

  renderLog() {
    this.openPanel('任务日志', '实时记录');
    const S = this.game.state;
    const body = $('panelBody');
    body.innerHTML = `<div class="help-list">${S.missions.map(m => `
      <div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06);display:flex;gap:10px">
        <b style="color:${m.done ? '#7cf0c0' : '#ffb545'};font-weight:500;min-width:18px">${m.done ? '✓' : '·'}</b>
        <div><b style="color:#e6edf4;font-weight:500">${esc(m.title)}</b><div style="color:#8b98a4;font-size:11.5px;margin-top:2px">${esc(m.desc)}</div></div>
      </div>`).join('')}
      <div style="margin-top:16px;color:#6f7c89">提示：${esc(TIPS[Math.floor(S.met / 20) % TIPS.length])}</div></div>`;
  }

  // ---------- 面板 ----------
  openPanel(title, meta = '') {
    this.panelOpen = true;
    $('panelTitle').textContent = title;
    $('panelMeta').textContent = meta;
    $('panel').classList.remove('hidden');
  }
  closePanel() {
    this.panelOpen = false;
    clearInterval(this._mapTimer); this._mapTimer = null;
    $('panel').classList.add('hidden');
    if (this.game) this.game.paused = false;
  }

  renderInventory(tab) {
    const S = this.game.state, body = $('panelBody');
    this.bagTab = tab || this.bagTab || 'all';
    const total = Object.values(S.inv).reduce((a, b) => a + b, 0);
    const cap = 60 + this.game.capacity();
    const cats = [['all', '全部'], ['res', '资源'], ['mat', '材料'], ['tool', '工具'], ['use', '消耗品']];
    let html = `<div class="bag-head"><div class="bag-cap"><span>携带 ${total} / ${cap} 单位</span>
      <i><b style="width:${Math.min(100, total / cap * 100)}%"></b></i></div>
      <div class="bag-tabs">${cats.map(([k, n]) => `<button class="bag-tab ${this.bagTab === k ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div></div>`;
    const list = Object.entries(S.inv).filter(([k, n]) => n > 0 && ITEMS[k]);
    const shown = list.filter(([k]) => this.bagTab === 'all' || ITEMS[k].kind === this.bagTab);
    if (!shown.length) html += `<div class="inv-empty">这一页是空的。到月面上采集资源，或在合成台制造道具。</div>`;
    else {
      html += `<div class="inv-grid bag-grid">`;
      for (const [k, n] of shown) {
        const it = ITEMS[k], eq = this.game.equipped(k);
        html += `<div class="inv-item ${it.equip ? 'equipable' : ''} ${eq ? 'equipped' : ''}" data-item="${k}">
          <div class="ic" style="background:${it.color};color:${ink(it.color)}">${it.icon}</div>
          <div class="nm">${it.name}${eq ? ' <em>已装备</em>' : ''}</div><div class="ct">×${n}</div>
          <div class="ds">${esc(it.desc || '')}</div></div>`;
      }
      html += `</div>`;
    }
    html += `<div class="inv-sec">宇航服状态</div><div class="help-list">
      <div>完整度 <b>${Math.round(S.hp.dmg)}%</b> · 氧气 <b>${Math.round(S.hp.o2)}%</b> · 电量 <b>${Math.round(S.hp.pw)}%</b> · 体温 <b>${Math.round(S.hp.temp)}°C</b></div>
      <div style="color:#6f7c89;margin-top:6px">装备效果：${['drill', 'corebit', 'oxypack', 'solarpack', 'samplebox'].filter(k => this.game.equipped(k)).map(k => ITEMS[k].name).join('、') || '未装备工具'}</div></div>`;
    body.innerHTML = html;
    body.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => this.renderInventory(b.dataset.tab));
    body.querySelectorAll('[data-item]').forEach(el => el.onclick = () => this.renderItemDetail(el.dataset.item));
    this.openPanel('背包', `${total} 件 · ${cap} 容量`);
  }

  renderItemDetail(k) {
    const S = this.game.state, it = ITEMS[k], n = S.inv[k] || 0;
    const body = $('panelBody');
    if (!n) { this.renderInventory(); return; }
    const eq = this.game.equipped(k);
    let action = '';
    if (it.equip) action = `<button class="btn primary" data-act="use">${eq ? '卸下装备' : '装备'}</button>`;
    else if (it.kind === 'use') action = `<button class="btn primary" data-act="use">${it.place ? '放置' : '使用'}</button>`;
    body.innerHTML = `<div class="item-detail">
      <div class="ic big" style="background:${it.color};color:${ink(it.color)}">${it.icon}</div>
      <h3>${it.name} <small>×${n}</small></h3>
      <p>${esc(it.desc || '')}</p>
      <div class="tags"><span>${({res:'资源',mat:'材料',tool:'工具',use:'消耗品'})[it.kind] || '道具'}</span>${it.equip ? '<span class="eq">可装备</span>' : ''}${eq ? '<span class="on">已装备</span>' : ''}</div>
      <div class="ops"><button class="btn ghost" data-act="back">返回</button>${action}
      <button class="btn ghost danger" data-act="drop">丢弃 1</button></div></div>`;
    body.querySelector('[data-act="back"]').onclick = () => this.renderInventory();
    const u = body.querySelector('[data-act="use"]');
    if (u) u.onclick = () => { this.game.useItem(k); this.renderInventory(); };
    body.querySelector('[data-act="drop"]').onclick = () => {
      S.inv[k]--; if (!S.inv[k]) { delete S.inv[k]; this.renderInventory(); }
      else this.renderItemDetail(k);
      this.game.ui.updateBag(); this.game.save();
    };
  }

  renderCraft() {
    const S = this.game.state, body = $('panelBody');
    body.innerHTML = `<div class="recipes">` + RECIPES.map(r => {
      const it = ITEMS[r.out];
      const ok = this.game.canCraft(r);
      const cost = Object.entries(r.cost).map(([k, v]) => {
        const have = S.inv[k] || 0;
        return `<span class="${have >= v ? 'ok' : 'no'}">${ITEMS[k].name} ${have}/${v}</span>`;
      }).join('');
      return `<div class="recipe"><div class="ic" style="background:${it.color};color:${ink(it.color)}">${it.icon}</div>
        <div class="info"><b>${esc(r.name)}</b><div class="cost">${cost} · ${r.time}s</div></div>
        <button class="act-btn" data-craft="${r.id}" ${ok ? '' : 'disabled'}>制造 ×${r.n}</button></div>`;
    }).join('') + `</div>`;
    body.querySelectorAll('[data-craft]').forEach(b => b.onclick = () => this.game.craft(b.dataset.craft));
  }

  renderBuild() {
    const S = this.game.state, body = $('panelBody');
    body.innerHTML = `<div class="builds">` + Object.entries(BUILDINGS).map(([k, b]) => {
      const it = ITEMS[b.icon] ? ITEMS[b.icon] : null;
      const ok = Object.entries(b.cost).every(([c, v]) => (S.inv[c] || 0) >= v);
      const cost = Object.entries(b.cost).map(([c, v]) => {
        const have = S.inv[c] || 0;
        return `<span class="${have >= v ? '' : 'no'}" style="${have >= v ? 'color:#9fe6c5' : ''}">${ITEMS[c].name} ${have}/${v}</span>`;
      }).join('');
      return `<div class="build-card">
        <h4>${esc(b.name)}</h4><p>${esc(b.desc)}</p>
        <div class="cost">${cost}</div>
        <button class="btn" data-build="${k}" ${ok ? '' : 'disabled'}>${k === 'rover' ? '部署' : '建造'}</button></div>`;
    }).join('') + `</div>`;
    body.querySelectorAll('[data-build]').forEach(btn => btn.onclick = () => {
      this.game.startPlacement(btn.dataset.build);
    });
  }

  renderSettings() {
    const st = this.game.settings || {};
    this.openPanel('设置', '更改即时生效并自动保存');
    const body = $('panelBody');
    const q = st.quality || 'high', vol = Number.isFinite(st.volume) ? st.volume : 80, sens = Number.isFinite(st.sens) ? st.sens : 1, op = Number.isFinite(st.uiOpacity) ? st.uiOpacity : 1;
    body.innerHTML = `<div class="settings">
      <div class="setting-row"><span>画质档位<small id="setQualityHint"></small></span>
        <select id="setQuality" class="set-inp">
          <option value="high" ${q === 'high' ? 'selected' : ''}>高（完整分辨率 + 阴影）</option>
          <option value="medium" ${q === 'medium' ? 'selected' : ''}>中（0.8× 分辨率 + 阴影）</option>
          <option value="low" ${q === 'low' ? 'selected' : ''}>低（0.62× 分辨率 · 关阴影）</option>
        </select></div>
      <div class="setting-row"><span>音量 <b id="setVolVal">${vol}%</b></span><input id="setVol" class="set-range" type="range" min="0" max="100" step="1" value="${vol}"></div>
      <div class="setting-row"><span>转向 / 视角灵敏度 <b id="setSensVal">${sens.toFixed(2)}×</b></span><input id="setSens" class="set-range" type="range" min="40" max="220" step="5" value="${Math.round(sens * 100)}"></div>
      <div class="setting-row"><span>反转纵向视角</span><button id="setInvert" class="switch ${st.invertY ? 'on' : ''}"><i></i></button></div>
      <div class="setting-row"><span>界面按钮不透明度 <b id="setOpVal">${Math.round(op * 100)}%</b></span><input id="setOp" class="set-range" type="range" min="30" max="100" step="1" value="${Math.round(op * 100)}"></div>
      <div class="help-list" style="margin-top:12px;color:#6f7c89">帧率持续低于 24 fps 时会自动逐级降低渲染分辨率；可在画质档位里固定基线。桌面端按 P 可随时打开本面板。</div>
    </div>`;
    const save = () => this.game.saveSettings();
    $('setQuality').onchange = e => { st.quality = e.target.value; save(); };
    $('setVol').oninput = e => { st.volume = Number(e.target.value); $('setVolVal').textContent = st.volume + '%'; save(); };
    $('setSens').oninput = e => { st.sens = Number(e.target.value) / 100; $('setSensVal').textContent = st.sens.toFixed(2) + '×'; save(); };
    $('setInvert').onclick = () => { st.invertY = !st.invertY; $('setInvert').classList.toggle('on', st.invertY); save(); };
    $('setOp').oninput = e => { st.uiOpacity = Number(e.target.value) / 100; $('setOpVal').textContent = Math.round(st.uiOpacity * 100) + '%'; save(); };
    $('panelFoot').innerHTML = `<button class="btn primary" id="fResume">完成</button>`;
    $('fResume').onclick = () => this.game.closePanel();
  }

  renderLocalMap() {
    this.openPanel('区域地图', '拖动平移 · 滚轮/双指缩放');
    const game = this.game, W = game.world, p = W.playerPos;
    const body = $('panelBody');
    body.innerHTML = `<div class="mapx-wrap"><div class="mapx">
      <canvas id="lmCanvas" width="900" height="900"></canvas>
      <div class="mapx-top"><span id="lmCoord">—</span><span>N ↑ · <b id="lmZoom">2.0×</b></span></div>
      <div class="mapx-btns">
        <button data-z="in">＋</button><button data-z="out">－</button>
        <button data-z="home">回中</button><button data-z="me">定位</button>
      </div>
      <div class="mapx-legend"><span><i style="background:#7cf0c0"></i>你</span><span><i style="background:#fff"></i>着陆器</span>
        <span><i style="background:#ffb545"></i>地标</span><span><i style="background:#8fd9ff"></i>资源</span><span><i style="background:#d2a6ff"></i>地形</span></div>
    </div>
    <div class="mapx-list">${(W.pois || []).map((q, i) => `<button class="poi-row" data-poi="${i}"><b>${esc(q.name)}</b><span>${q.note}</span><i>${(Math.hypot(q.x - p.x, q.z - p.z) / 1000).toFixed(2)} km</i></button>`).join('')}
      <button class="poi-row" data-poi="base"><b>着陆器</b><span>基地</span><i>${(Math.hypot(W.lander.position.x - p.x, W.lander.position.z - p.z) / 1000).toFixed(2)} km</i></button></div></div>`;
    const cv = $('lmCanvas'), ctx = cv.getContext('2d');
    const view = this.mapView = this.mapView || { cx: p.x, cz: p.z, zoom: 2 };
    const draw = () => {
      const state = game.state;
      W.drawMinimap(cv, state, view);
      $('lmCoord').textContent = `E ${(view.cx / 1000).toFixed(2)} km · N ${(view.cz / 1000).toFixed(2)} km`;
      $('lmZoom').textContent = view.zoom.toFixed(1) + '×';
    };
    draw();
    const zoomAt = (f, mx, my) => {
      const r = cv.getBoundingClientRect();
      const wx = view.cx + ((mx - r.left) / r.width - .5) * (20000 / view.zoom);
      const wz = view.cz - ((my - r.top) / r.height - .5) * (20000 / view.zoom);
      this.setMapZoom(view.zoom * f, wx, wz);
      draw();
    };
    this.setMapZoom = (z, ax, az) => {
      const nz = Math.max(1, Math.min(8, z));
      const k = view.zoom / nz;
      view.cx = ax + (view.cx - ax) * k;
      view.cz = az + (view.cz - az) * k;
      view.zoom = nz;
      draw();
    };
    let pts = new Map(), pinch = 0, drag = null;
    cv.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY); }, { passive: false });
    cv.addEventListener('pointerdown', e => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { cv.setPointerCapture(e.pointerId); } catch (_) { }
      if (pts.size === 1) drag = { x: e.clientX, y: e.clientY };
      if (pts.size === 2) { const a = [...pts.values()]; pinch = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); drag = null; }
    });
    cv.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      const prev = pts.get(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) {
        const a = [...pts.values()], d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
        if (pinch) zoomAt(d / pinch, (a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2);
        pinch = d;
      } else if (drag) {
        const r = cv.getBoundingClientRect();
        view.cx -= (e.clientX - drag.x) / r.width * (20000 / view.zoom);
        view.cz += (e.clientY - drag.y) / r.height * (20000 / view.zoom);
        drag = { x: e.clientX, y: e.clientY };
        this.clampMap(view); draw();
      }
    });
    const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = 0; if (!pts.size) drag = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    body.querySelectorAll('[data-poi]').forEach(b => b.onclick = () => {
      const i = b.dataset.poi;
      const q = i === 'base' ? { x: W.lander.position.x, z: W.lander.position.z } : W.pois[+i];
      view.cx = q.x; view.cz = q.z; view.zoom = Math.max(view.zoom, 3); draw();
    });
    body.querySelectorAll('[data-z]').forEach(b => b.onclick = () => {
      const k = b.dataset.z;
      if (k === 'in') this.setMapZoom(view.zoom * 1.5, view.cx, view.cz);
      else if (k === 'out') this.setMapZoom(view.zoom / 1.5, view.cx, view.cz);
      else if (k === 'home') { view.cx = 0; view.cz = 0; view.zoom = 1; draw(); }
      else { view.cx = W.playerPos.x; view.cz = W.playerPos.z; view.zoom = Math.max(view.zoom, 2); draw(); }
    });
    clearInterval(this._mapTimer);
    this._mapTimer = setInterval(() => { if (this.panel === 'map' && this.game.panel === 'map') draw(); }, 500);
    this.drawLocalMap = draw;
  }

  clampMap(view) {
    const R = 9500 * (1 - 0.0);
    view.cx = Math.max(-R, Math.min(R, view.cx));
    view.cz = Math.max(-R, Math.min(R, view.cz));
  }

  renderPause() {
    this.openPanel('暂停', '进度已自动保存');
    const S = this.game.state;
    $('panelBody').innerHTML = `<div class="stat-grid">
      <div class="stat"><b>${Math.floor(S.met / 60)}:${pad(Math.floor(S.met % 60))}</b><span>任务用时</span></div>
      <div class="stat"><b>${S.stats.built}</b><span>建造设施</span></div>
      <div class="stat"><b>${Object.values(S.inv).reduce((a, b) => a + b, 0)}</b><span>随身物资</span></div></div>
      <div class="help-list"><b style="color:#e6edf4">操作</b>
      <div>桌面：WASD 移动 · 拖动鼠标转向 · 空格跳跃 · F 推进 · E 交互 · Q 扫描 · B 建造 · I 背包 · M 地图</div>
      <div>触屏：左摇杆移动 · 右半屏拖动转向 · 右下按钮行动</div>
      <div style="margin-top:8px;color:#6f7c89">STRESS：氧气、电量、体温、宇航服完整度中任意一项归零会触发紧急救援（损失 30% 随身物资）。</div></div>`;
    $('panelFoot').innerHTML = `<button class="btn primary" id="fResume">继续</button><button class="btn" id="fSettings">设置</button><button class="btn" id="fHelp">操作</button><button class="btn" id="fCredits">数据</button><button class="btn" id="fMenu">返回选点</button>`;
    $('fResume').onclick = () => this.game.closePanel();
    $('fSettings').onclick = () => this.game.openSettings();
    $('fHelp').onclick = () => this.renderHelp();
    $('fCredits').onclick = () => this.renderCredits();
    $('fMenu').onclick = () => { this.game.save(); location.reload(); };
  }

  renderHelp() {
    this.openPanel('操作说明', '');
    $('panelBody').innerHTML = `<div class="help-list">
      <b style="color:#e6edf4">目标</b>
      <div>在真实月面建立前哨站：采集资源 → 合成材料 → 建造电力/制氧/居住设施 → 熬过月夜 → 抵达真实地标 → 建立通讯 → 带回样本。</div>
      <b style="color:#e6edf4">资源</b>
      <div>月壤：处处都有，冶炼铝、硅。钛铁矿：月海区域，制氧与合金。水冰：永久阴影坑。氦-3：月海月壤。岩样：高地岩石。</div>
      <b style="color:#e6edf4">生存</b>
      <div>氧气耗尽会触发救援。月夜温度低至 -130°C，保温会持续消耗电量。太阳能只在月昼发电。</div>
      <b style="color:#e6edf4">操作</b>
      <div>WASD/左摇杆移动 · 拖动转向 · 空格跳跃 · F 推进器 · E 采集/驾驶/补氧/休眠 · Q 扫描 · B 建造 · I 背包 · M 地图（可缩放） · V 第一人称 · P 设置</div>
      <b style="color:#e6edf4">月球车</b>
      <div>W/S 加速与刹车（停稳后倒车）· A/D 转向 · 松开油门靠惯性滑行 · 上坡减速下坡加速 · 六轮独立贴地 · 月夜自动开车灯 · 驾驶消耗电量，回到基地附近可充电。</div>
      <b style="color:#e6edf4">建造与休眠</b>
      <div>在「建造」面板选择设施后进入预览：绿色可放置、红色不可放置；按 R 旋转 45°，回车（或「确认」）放置，Esc 取消。月夜时在居住舱或着陆器旁按 E 可休眠，一觉睡到下一次月出。</div>
      <b style="color:#e6edf4">设置</b>
      <div>主菜单、暂停面板或按 P 打开设置：画质档位、音量、转向灵敏度、反转纵向视角、界面按钮不透明度；帧率过低时自动降低渲染分辨率。</div>
      <b style="color:#e6edf4">数据</b>
      <div>地形来自 NASA LRO LOLA 与 SELENE Kaguya 合并的 SLDEM2015（约 59 m/像素）；月面影像来自 LROC WAC；全球模型来自 NASA SVS 发布的 moon_small.glb（4K 贴图、46,464 顶点），共 30 个真实着陆区，全部离线内嵌。</div>
    </div>`;
    $('panelFoot').innerHTML = '';
  }

  renderCredits() {
    this.openPanel('数据与致谢', 'NASA 公开数据');
    $('panelBody').innerHTML = `<div class="credits">` + CREDITS.map(([k, v]) => `<b>${k}</b>${v}`).join('') +
      `<b>使用说明</b>本作仅用于科普与娱乐，地形与影像经过重采样以适配移动端渲染；月面细节层为程序化补充。模型中包含 NASA 官方发布的月球 3D 模型，版权归 NASA 所有。
       <b>技术</b>Three.js WebGL · 离线单文件资源 · Android WebView` + `</div>`;
    $('panelFoot').innerHTML = '';
  }

  // ---------- 模态 ----------
  modal(title, body, actions) {
    $('modalTitle').textContent = title;
    $('modalBody').textContent = body;
    $('modalActions').innerHTML = '';
    for (const a of actions) {
      const b = document.createElement('button');
      b.className = 'btn ' + (a.primary ? 'primary' : '');
      b.textContent = a.label; b.onclick = () => { this.closeModal(); a.cb && a.cb(); };
      $('modalActions').appendChild(b);
    }
    $('modal').classList.remove('hidden');
  }
  closeModal() { $('modal').classList.add('hidden'); }
}
