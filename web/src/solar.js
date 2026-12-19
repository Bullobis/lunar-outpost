import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const D2R = Math.PI / 180;
const TAU = Math.PI * 2;

// J2000 轨道根数：a(AU) e i Ω ω L0(°) 周期(年) 半径(km) 自转(h) 倾角(°)
export const PLANETS = [
  { id: 'mercury', name: '水星', en: 'Mercury', model: 'mercury_4878.glb', color: '#b9b2a8',
    a: 0.387, e: 0.2056, i: 7.00, om: 48.3, w: 29.1, L0: 252.25, period: 0.2408,
    R: 2440, rot: 1407.6, tilt: 0.03, moons: 0, temp: '−173 ~ 427 °C', atm: '几乎无大气',
    note: '太阳系最小的行星，昼夜温差最极端。' },
  { id: 'venus', name: '金星', en: 'Venus', model: 'venus_12103.glb', color: '#e8cf9a',
    a: 0.723, e: 0.0068, i: 3.39, om: 76.7, w: 54.9, L0: 181.98, period: 0.6152,
    R: 6052, rot: -5832.5, tilt: 177.4, moons: 0, temp: '表面约 464 °C', atm: '96% CO₂，硫酸云',
    note: '被厚重硫酸云包裹，温室效应使它比水星更热。' },
  { id: 'earth', name: '地球', en: 'Earth', model: 'earth_12756.glb', color: '#7fb6ff',
    a: 1.000, e: 0.0167, i: 0.00, om: 0.0, w: 102.9, L0: 100.46, period: 1.0,
    R: 6371, rot: 23.93, tilt: 23.44, moons: 1, temp: '平均 15 °C', atm: '78% N₂ / 21% O₂',
    note: '目前已知唯一存在液态水海洋与生命的行星。' },
  { id: 'mars', name: '火星', en: 'Mars', model: 'mars.jpg', color: '#e08a5a', tex: true,
    a: 1.524, e: 0.0934, i: 1.85, om: 49.6, w: 286.5, L0: 355.45, period: 1.8808,
    R: 3390, rot: 24.62, tilt: 25.19, moons: 2, temp: '平均 −63 °C', atm: '95% CO₂，气压极低',
    note: '水手谷、奥林帕斯山与极冠构成锈红色的荒原。' },
  { id: 'jupiter', name: '木星', en: 'Jupiter', model: 'jupiter_142984.glb', color: '#d9b08c',
    a: 5.203, e: 0.0489, i: 1.30, om: 100.5, w: 273.9, L0: 34.40, period: 11.862,
    R: 69911, rot: 9.93, tilt: 3.13, moons: 95, temp: '云顶约 −145 °C', atm: '氢、氦为主',
    note: '大红斑与四颗伽利略卫星，是太阳系最大的行星。' },
  { id: 'saturn', name: '土星', en: 'Saturn', model: 'saturn_120536.glb', color: '#e6d3a8',
    a: 9.537, e: 0.0565, i: 2.49, om: 113.7, w: 339.4, L0: 50.08, period: 29.457,
    R: 58232, rot: 10.66, tilt: 26.73, moons: 146, temp: '云顶约 −178 °C', atm: '氢、氦为主',
    note: 'B 环最亮，卡西尼缝把 A 环与 B 环分开。' },
  { id: 'uranus', name: '天王星', en: 'Uranus', model: 'uranus_51118.glb', color: '#9fe6e8',
    a: 19.19, e: 0.0463, i: 0.77, om: 74.0, w: 96.9, L0: 314.04, period: 84.011,
    R: 25362, rot: -17.24, tilt: 97.77, moons: 28, temp: '云顶约 −197 °C', atm: '氢、氦、甲烷',
    note: '几乎躺着公转，甲烷让它呈现青蓝色。' },
  { id: 'neptune', name: '海王星', en: 'Neptune', model: 'neptune_49528.glb', color: '#6f9dff',
    a: 30.07, e: 0.0086, i: 1.77, om: 131.8, w: 273.2, L0: 304.88, period: 164.79,
    R: 24622, rot: 16.11, tilt: 28.32, moons: 16, temp: '云顶约 −201 °C', atm: '氢、氦、甲烷',
    note: '太阳系最远的行星，风速可超过 2,000 km/h。' },
];

const INFO = {
  sun: { name: '太阳', en: 'Sun', R: 696000, temp: '表面 5,772 K', atm: '等离子体', moons: '—',
    note: 'G2V 主序星，占太阳系总质量的 99.86%。', extra: '自转约 25.4 天 · 年龄约 46 亿年' }
};

export const VIS = {
  dist: au => 20 + 70 * Math.pow(au, 0.62),
  radius: km => 6.5 * Math.pow(km / 6371, 0.45),
  sun: 20
};

function jdNow() {
  const jd = Date.now() / 86400000 + 2440587.5;
  return jd - 2451545.0; // 距 J2000 的天数
}
function daysToDate(days) {
  const ms = (days + 2451545.0 - 2440587.5) * 86400000;
  return new Date(ms);
}
function dateStr(d) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

// 由平近点角解开普勒方程，返回黄道坐标 [x, y, z]（AU）
export function orbitPoint(p, days, out = []) {
  const n = 360 / (p.period * 365.25);
  const M = (p.L0 + n * days - (p.om + p.w)) * D2R;
  let E = M;
  for (let k = 0; k < 8; k++) E -= (E - p.e * Math.sin(E) - M) / (1 - p.e * Math.cos(E));
  const xv = Math.cos(E) - p.e;
  const yv = Math.sqrt(1 - p.e * p.e) * Math.sin(E);
  const v = Math.atan2(yv, xv);
  const r = p.a * (1 - p.e * Math.cos(E));
  const u = v + p.w * D2R;
  const cu = Math.cos(u), su = Math.sin(u);
  const co = Math.cos(p.om * D2R), so = Math.sin(p.om * D2R);
  const ci = Math.cos(p.i * D2R), si = Math.sin(p.i * D2R);
  out[0] = r * (co * cu - so * su * ci);
  out[1] = r * su * si;
  out[2] = r * (so * cu + co * su * ci);
  return out;
}

function glbLoad(url, onProgress) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest();
    x.open('GET', url, true);
    x.responseType = 'arraybuffer';
    x.onprogress = e => { if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total); };
    x.onload = () => {
      if (x.status !== 200 && x.status !== 0) return rej(new Error(url + ' HTTP ' + x.status));
      try { new GLTFLoader().parse(x.response, '', g => res(g), e => rej(e)); }
      catch (e) { rej(e); }
    };
    x.onerror = () => rej(new Error(url + ' 读取失败'));
    x.send();
  });
}
function loadImage(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im); im.onerror = () => rej(new Error(url + ' 图片读取失败'));
    im.src = url;
  });
}
async function imageTexture(url) {
  const im = await loadImage(url);
  const t = new THREE.Texture(im);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

export class SolarSystem {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .5, 12000);
    this.days = jdNow();
    this.speed = .5;         // 天 / 秒
    this.speeds = [.1, .25, .5, 1, 2, 5, 10, 30, 100, 300];
    this.speedIdx = 2;
    this.playing = true;
    this.focus = null;       // 当前关注对象
    this.focusTarget = new THREE.Vector3();
    this.dist = 620; this.targetDist = 620;
    this.yaw = 0.7; this.pitch = .55;
    this.targetYaw = 0.7; this.targetPitch = .55;
    this.pointers = new Map();
    this.lastPinch = 0;
    this.dragging = false;
    this.dragT = 0;
    this.orbitLines = true;
    this.objects = [];       // 可点选
    this.pivots = [];
    this.hasEntered = false;
  }

  async init(onProgress) {
    this.scene.background = new THREE.Color(0x010208);
    this.scene.add(new THREE.AmbientLight(0x30445c, 0.55));
    this.fill = new THREE.DirectionalLight(0xbcd2ff, 0.75);
    this.fill.position.set(1, .6, 1);
    this.scene.add(this.fill); this.scene.add(this.fill.target);
    this.light = new THREE.PointLight(0xfff3dd, 3.4, 0, 0);
    this.scene.add(this.light);
    this.buildStars();

    const loaderCount = PLANETS.length + 3; // sun + moon + glow
    let done = 0;
    const tick = () => { done++; if (onProgress) onProgress(Math.min(1, done / loaderCount)); };

    // 太阳
    const sunGltf = await glbLoad('assets/planets/sun_1391000.glb', p => onProgress && onProgress(p * .25)); tick();
    const sunObj = sunGltf.scene;
    this.normalize(sunObj, 1);
    sunObj.traverse(o => {
      if (o.isMesh) {
        o.material = new THREE.MeshBasicMaterial({ map: o.material.emissiveMap || o.material.map, toneMapped: false });
        if (o.material.map) o.material.map.colorSpace = THREE.SRGBColorSpace;
      }
    });
    const sunRoot = new THREE.Group();
    const sunMesh = new THREE.Group(); sunMesh.add(sunObj);
    sunMesh.scale.setScalar(VIS.sun);
    sunRoot.add(sunMesh);
    this.sunRoot = sunRoot; this.sun = sunRoot; this.sunSpin = sunMesh;
    this.scene.add(sunRoot);
    this.objects.push({ id: 'sun', obj: sunRoot, radius: VIS.sun });

    // 太阳辉光
    const glowTex = await imageTexture('assets/planets/glow.png'); this._glowTex = glowTex; tick();
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .85 }));
    glow.scale.setScalar(VIS.sun * 4.2);
    sunRoot.add(glow);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff9a3c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .32 }));
    halo.scale.setScalar(VIS.sun * 7.5);
    halo.material.opacity = .22;
    sunRoot.add(halo);

    const ringTex = await imageTexture('assets/planets/saturn_ring.png'); ringTex.wrapS = THREE.RepeatWrapping; tick();
    const cloudTex = await imageTexture('assets/planets/clouds.png'); cloudTex.wrapS = THREE.RepeatWrapping; tick();
    const uranusTex = await imageTexture('assets/planets/uranus.jpg'); uranusTex.wrapS = THREE.RepeatWrapping; tick();

    // 行星
    for (const p of PLANETS) {
      let model;
      if (p.tex) {
        const tex = await imageTexture('assets/planets/' + p.model); tick();
        const geo = new THREE.SphereGeometry(1, 96, 64);
        model = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 1, metalness: 0 }));
        model.rotation.y = -Math.PI / 2; // 让 0° 经线朝向 +X
      } else {
        const g = await glbLoad('assets/planets/' + p.model, q => onProgress && onProgress(q * .1)); tick();
        model = g.scene;
        this.normalize(model, 1);
        model.traverse(o => {
          if (!o.isMesh) return;
          o.material.metalness = 0; o.material.roughness = .92;
          if (o.material.map) { o.material.map.colorSpace = THREE.SRGBColorSpace; o.material.map.anisotropy = 4; }
          if (p.id === 'uranus') { o.material.map = uranusTex; o.material.color.set(0xffffff); }
          if (o.material.name === 'SaturnRings') {
            o.material.map = ringTex; o.material.color.set(0xffffff);
            o.material.transparent = true; o.material.depthWrite = false; o.material.side = THREE.DoubleSide;
            o.material.opacity = .95; o.material.alphaTest = .14;
          }
        });
      }
      const pivot = new THREE.Group();           // 位置
      const tiltG = new THREE.Group();           // 轴倾角
      tiltG.rotation.z = -p.tilt * D2R;
      const spin = new THREE.Group();            // 自转
      spin.add(model);
      tiltG.add(spin); pivot.add(tiltG);
      pivot.scale.setScalar(VIS.radius(p.R));
      this.scene.add(pivot);

      const radius = VIS.radius(p.R);
      // 大气辉光
      if (['earth', 'venus', 'uranus', 'neptune'].includes(p.id)) {
        const color = { earth: '#6fa8ff', venus: '#f2d79a', uranus: '#8fe8f0', neptune: '#5f86ff' }[p.id];
        const atm = new THREE.Mesh(
          new THREE.SphereGeometry(1.055, 64, 48),
          new THREE.ShaderMaterial({
            uniforms: { uColor: { value: new THREE.Color(color) }, uPow: { value: p.id === 'venus' ? 3.0 : 3.6 }, uOp: { value: p.id === 'venus' ? .42 : (p.id === 'earth' ? .62 : .55) } },
            vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
            fragmentShader: 'uniform vec3 uColor; uniform float uPow; uniform float uOp; varying vec3 vN; void main(){ float i = pow(max(0.0, 0.72 - dot(vN, vec3(0.0,0.0,1.0))), uPow); gl_FragColor = vec4(uColor, i * uOp); }',
            side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
          })
        );
        tiltG.add(atm);
      }
      const rec = { ...p, pivot, tiltG, spin, radius, pos: new THREE.Vector3() };
      if (p.id === 'earth') {
        const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.008, 64, 48),
          new THREE.MeshStandardMaterial({ map: cloudTex, transparent: true, opacity: .72, depthWrite: false, roughness: 1, metalness: 0 }));
        tiltG.add(clouds); rec.clouds = clouds;
      }
      if (p.id !== 'earth') {
        const pg = new THREE.Sprite(new THREE.SpriteMaterial({ map: this._glowTex, color: new THREE.Color(p.color), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .22 }));
        pg.scale.setScalar(2.4);
        tiltG.add(pg);
      }
      this.objects.push({ id: p.id, obj: pivot, radius, rec });
      this.pivots.push(rec);

      // 地球的月球
      if (p.id === 'earth') {
        const moonGltf = await glbLoad('assets/planets/moon_low.glb', q => onProgress && onProgress(q * .2)); tick();
        const moon = moonGltf.scene;
        this.normalize(moon, 1);
        moon.traverse(o => {
          if (o.isMesh) { o.material.metalness = 0; o.material.roughness = .95; if (o.material.map) o.material.map.colorSpace = THREE.SRGBColorSpace; }
        });
        const moonPivot = new THREE.Group();
        const moonSpin = new THREE.Group(); moonSpin.add(moon);
        moonPivot.add(moonSpin);
        moonPivot.scale.setScalar(.32);
        tiltG.add(moonPivot);
        rec.moonPivot = moonPivot; rec.moonSpin = moonSpin;
      }

      // 木星伽利略卫星
      if (p.id === 'jupiter') {
        const moons = [
          { n: 'Io', r: .12, d: 2.4, T: 1.769, c: 0xf2df8a },
          { n: 'Europa', r: .10, d: 3.2, T: 3.551, c: 0xe8e3d5 },
          { n: 'Ganymede', r: .16, d: 4.2, T: 7.155, c: 0xc7b79c },
          { n: 'Callisto', r: .15, d: 5.4, T: 16.689, c: 0x8d7f70 }
        ];
        rec.galilean = [];
        for (const m of moons) {
          const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), new THREE.MeshStandardMaterial({ color: m.c, roughness: 1 }));
          const mp = new THREE.Group(); mp.add(mesh); mp.scale.setScalar(m.r);
          tiltG.add(mp); rec.galilean.push({ ...m, pivot: mp, mesh, angle: Math.random() * TAU });
        }
      }
      // 土卫六
      if (p.id === 'saturn') {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: 0xd9a05a, roughness: 1 }));
        const mp = new THREE.Group(); mp.add(mesh); mp.scale.setScalar(.14); tiltG.add(mp);
        rec.titan = { pivot: mp, mesh, angle: Math.random() * TAU };
      }
    }

    // 轨道线
    this.orbitGroup = new THREE.Group(); this.scene.add(this.orbitGroup);
    for (const rec of this.pivots) {
      const pts = [];
      const seg = 360;
      for (let k = 0; k <= seg; k++) {
        const E = k / seg * TAU;
        const xx = rec.a * (Math.cos(E) - rec.e);
        const yy = rec.a * Math.sqrt(1 - rec.e * rec.e) * Math.sin(E);
        const u = Math.atan2(yy, xx) + rec.w * D2R;
        const r = Math.hypot(xx, yy);
        const cu = Math.cos(u), su = Math.sin(u);
        const co = Math.cos(rec.om * D2R), so = Math.sin(rec.om * D2R);
        const ci = Math.cos(rec.i * D2R), si = Math.sin(rec.i * D2R);
        const ex = r * (co * cu - so * su * ci);
        const ez = r * (so * cu + co * su * ci);
        pts.push(new THREE.Vector3(ex * (VIS.dist(r) / r), 0, ez * (VIS.dist(r) / r)));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: new THREE.Color(rec.color), transparent: true, opacity: .40 }));
      this.orbitGroup.add(line);
    }

    this.bindUI();
    this.buildLabels();
    this.select('overview');
    this.bindInput();
    this.resize();
  }

  normalize(obj, targetRadius = 1) {
    const box = new THREE.Box3();
    obj.updateMatrixWorld(true);
    obj.traverse(o => { if (o.isMesh && !(o.material && o.material.name === 'SaturnRings')) box.expandByObject(o); });
    if (box.isEmpty()) box.setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    const center = box.getCenter(new THREE.Vector3());
    const s = targetRadius / (maxDim / 2);
    obj.position.sub(center);
    obj.scale.setScalar(s);
  }

  buildStars() {
    const g = new THREE.BufferGeometry();
    const N = 7000;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * TAU;
      const rad = 2600 + Math.random() * 1800;
      const sq = Math.sqrt(1 - u * u);
      pos[i * 3] = rad * sq * Math.cos(th);
      pos[i * 3 + 1] = rad * u;
      pos[i * 3 + 2] = rad * sq * Math.sin(th);
      const t = Math.random();
      c.setHSL(t < .2 ? .08 : .58, .35, .72 + Math.random() * .25);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .95, depthWrite: false })));

    // 银河带
    const g2 = new THREE.BufferGeometry();
    const M = 4200;
    const p2 = new Float32Array(M * 3), c2 = new Float32Array(M * 3);
    for (let i = 0; i < M; i++) {
      const th = Math.random() * TAU;
      const rad = 2700 + Math.random() * 1600;
      const lat = (Math.random() - .5) * .16 + Math.sin(th * 2) * .06;
      const x = rad * Math.cos(th), z = rad * Math.sin(th), y = rad * lat;
      p2[i * 3] = x; p2[i * 3 + 1] = y; p2[i * 3 + 2] = z;
      c2[i * 3] = .72; c2[i * 3 + 1] = .78; c2[i * 3 + 2] = .95;
    }
    g2.setAttribute('position', new THREE.BufferAttribute(p2, 3));
    g2.setAttribute('color', new THREE.BufferAttribute(c2, 3));
    this.scene.add(new THREE.Points(g2, new THREE.PointsMaterial({ size: 1.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .35, depthWrite: false })));
  }

  bindUI() {
    const $ = id => document.getElementById(id);
    this.ui = {
      chips: $('solarChips'), info: $('solarInfo'), date: $('solarDate'),
      play: $('solarPlay'), speed: $('solarSpeed'), hint: $('solarHint'), orbits: $('solarOrbits')
    };
    const list = [{ id: 'overview', name: '全景' }, { id: 'sun', name: '太阳' }, ...PLANETS.map(p => ({ id: p.id, name: p.name }))];
    this.ui.chips.innerHTML = list.map(x => `<button class="solar-chip" data-id="${x.id}">${x.name}</button>`).join('');
    this.ui.chips.querySelectorAll('[data-id]').forEach(el => el.onclick = () => this.select(el.dataset.id));
    $('solarBack').onclick = () => this.exit();
    this.ui.play.onclick = () => { this.playing = !this.playing; this.syncUI(); };
    $('solarSpeedDown').onclick = () => { this.speedIdx = Math.max(0, this.speedIdx - 1); this.speed = this.speeds[this.speedIdx]; this.syncUI(); };
    $('solarSpeedUp').onclick = () => { this.speedIdx = Math.min(this.speeds.length - 1, this.speedIdx + 1); this.speed = this.speeds[this.speedIdx]; this.syncUI(); };
    this.ui.orbits.onclick = () => { this.orbitLines = !this.orbitLines; this.orbitGroup.visible = this.orbitLines; this.syncUI(); };
    this.syncUI();
  }

  buildLabels() {
    const box = document.createElement('div'); box.id = 'solarLabels'; box.className = 'solar-labels';
    document.getElementById('solar').appendChild(box);
    this.labels = [];
    const add = (id, text, color) => {
      const el = document.createElement('span'); el.className = 'solar-label'; el.textContent = text;
      el.style.color = color; box.appendChild(el); this.labels.push({ id, el });
    };
    add('sun', '太阳', '#ffcf7a');
    for (const p of PLANETS) add(p.id, p.name, p.color);
    this.labelBox = box;
  }
  updateLabels() {
    if (!this.labels) return;
    const w = innerWidth, h = innerHeight;
    for (const L of this.labels) {
      let pos, radius;
      if (L.id === 'sun') { pos = new THREE.Vector3(0, 0, 0); radius = VIS.sun; }
      else { const rec = this.pivots.find(p => p.id === L.id); if (!rec) continue; pos = rec.pos; radius = rec.radius; }
      const close = this.dist < 220 && this.focusId && this.focusId !== 'overview';
      if (close && L.id !== this.focusId && L.id !== 'sun') { L.el.style.opacity = 0; continue; }
      const boost = Math.max(1, Math.min(1.8, this.dist / 345));
      const p = pos.clone(); p.y += radius * boost * 1.3;
      p.project(this.camera);
      if (p.z > 1 || p.x < -1.2 || p.x > 1.2 || p.y < -1.1 || p.y > 1.1) { L.el.style.opacity = 0; continue; }
      const sx = (p.x * .5 + .5) * w, sy = (-p.y * .5 + .5) * h;
      const dist = this.camera.position.distanceTo(pos);
      const op = dist > 500 ? .55 : .95;
      L.el.style.opacity = op;
      L.el.style.transform = `translate(-50%,-50%) translate(${sx}px,${sy}px)`;
    }
  }

  syncUI() {
    if (!this.ui) return;
    this.ui.play.textContent = this.playing ? '暂停' : '播放';
    this.ui.speed.textContent = this.playing ? `${this.speed} 天 / 秒` : '已暂停';
    this.ui.date.textContent = dateStr(daysToDate(this.days));
    this.ui.orbits.textContent = this.orbitLines ? '轨道线 开' : '轨道线 关';
  }

  select(id) {
    this.focusId = id;
    let target = null, dist = 560;
    if (id === 'overview') {
      target = new THREE.Vector3(0, 0, 0); dist = 620; this.pitch = .55; this.targetPitch = .55;
      this.yaw = .7; this.targetYaw = .7;
    } else if (id === 'sun') {
      target = new THREE.Vector3(0, 0, 0); dist = 105;
      this.targetPitch = 0.18;
    } else {
      const rec = this.pivots.find(p => p.id === id);
      if (!rec) return;
      target = rec.pos.clone(); dist = Math.max(6, rec.radius * 5.2);
      const r = rec.pos.length() || 1;
      this.targetYaw = Math.atan2(-rec.pos.x / r, -rec.pos.z / r) + 0.58;
      this.targetPitch = rec.id === 'saturn' ? 0.40 : 0.26;
    }
    this.focus = id === 'overview' ? null : (id === 'sun' ? this.sunRoot : this.pivots.find(p => p.id === id).pivot);
    this.focusOffset = id === 'sun' ? new THREE.Vector3() : null;
    this.targetDist = dist;
    this.focusTarget.copy(target);
    if (id !== 'overview') { this.dist = dist; this.yaw = this.targetYaw; this.pitch = this.targetPitch; }
    this.userRotated = false;
    if (this.focus && id !== 'sun') this.camAnchor = this.pivots.find(p => p.id === id).pivot;
    if (this.ui) {
      this.ui.chips.querySelectorAll('[data-id]').forEach(el => el.classList.toggle('on', el.dataset.id === id));
      this.renderInfo(id);
    }
    this.syncUI();
  }

  renderInfo(id) {
    const el = this.ui && this.ui.info; if (!el) return;
    el.classList.toggle('hidden', id === 'overview');
    if (id === 'overview') {
      el.innerHTML = `<div class="si-kicker">SOLAR SYSTEM · J2000</div><div class="si-name">太阳系全景</div>
        <div class="si-note">八大行星按真实开普勒轨道运行。为便于观看，距离做了压缩、半径做了放大；周期与相位保持真实比例。</div>
        <div class="si-grid"><span>恒星</span><b>太阳 · G2V</b><span>行星</span><b>8 颗</b><span>时间</span><b id="siSpeed">${this.speed} 天/秒</b></div>`;
      return;
    }
    if (id === 'sun') {
      const s = INFO.sun;
      el.innerHTML = `<div class="si-kicker">恒星 · G2V</div><div class="si-name">太阳</div>
        <div class="si-note">${s.note}</div>
        <div class="si-grid"><span>半径</span><b>696,000 km</b><span>表面温度</span><b>${s.temp}</b><span>自转</span><b>约 25.4 天</b><span>质量占比</span><b>99.86%</b></div>`;
      return;
    }
    const p = PLANETS.find(x => x.id === id); if (!p) return;
    const distTxt = (p.a).toFixed(3) + ' AU · ' + (p.a * 1.496).toFixed(2) + ' 亿 km';
    const rotTxt = Math.abs(p.rot) > 100 ? (p.rot < 0 ? '逆行 ' : '') + (Math.abs(p.rot) / 24).toFixed(1) + ' 天' : Math.abs(p.rot).toFixed(2) + ' 小时';
    const periodTxt = p.period < 1 ? (p.period * 365.25).toFixed(0) + ' 天' : p.period.toFixed(2) + ' 年';
    el.innerHTML = `<div class="si-kicker">${p.en.toUpperCase()} · 行星</div><div class="si-name">${p.name}</div>
      <div class="si-note">${p.note}</div>
      <div class="si-grid">
        <span>半径</span><b>${p.R.toLocaleString()} km</b>
        <span>距日</span><b>${distTxt}</b>
        <span>公转</span><b>${periodTxt}</b>
        <span>自转</span><b>${rotTxt}</b>
        <span>轴倾角</span><b>${p.tilt}°</b>
        <span>卫星</span><b>${p.moons} 颗</b>
        <span>温度</span><b>${p.temp}</b>
        <span>大气</span><b>${p.atm}</b>
      </div>`;
  }

  bindInput() {
    const el = this.renderer.domElement;
    this._onDown = e => {
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 1) { this.dragging = true; this.dragT = performance.now(); this.moved = 0; }
      if (this.pointers.size === 2) { const [a, b] = [...this.pointers.values()]; this.lastPinch = Math.hypot(a.x - b.x, a.y - b.y); }
    };
    this._onMove = e => {
      if (!this.pointers.has(e.pointerId)) return;
      const prev = this.pointers.get(e.pointerId);
      const ds = { x: e.clientX - prev.x, y: e.clientY - prev.y };
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.pointers.size === 1 && this.dragging) {
        this.targetYaw -= ds.x * .0045;
        this.targetPitch = Math.max(-1.35, Math.min(1.35, this.targetPitch + ds.y * .004));
        this.userRotated = true;
        this.moved += Math.abs(ds.x) + Math.abs(ds.y);
      } else if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this.lastPinch) {
          const minD = this.focusId && this.focusId !== 'overview' && this.focusId !== 'sun' ? Math.max(4, (this.pivots.find(p=>p.id===this.focusId)?.radius || 4) * 2.3) : 4;
          this.targetDist = Math.max(minD, Math.min(1800, this.targetDist * this.lastPinch / d));
        }
        this.lastPinch = d; this.moved = 999;
      }
    };
    this._onUp = e => {
      const t = performance.now();
      if (this.pointers.size === 1 && this.moved < 12 && t - this.dragT < 400) this.pick(e.clientX, e.clientY);
      this.pointers.delete(e.pointerId);
      if (this.pointers.size === 0) { this.dragging = false; this.lastPinch = 0; }
    };
    el.addEventListener('pointerdown', this._onDown);
    el.addEventListener('pointermove', this._onMove);
    el.addEventListener('pointerup', this._onUp);
    el.addEventListener('pointercancel', this._onUp);
    this._onWheel = e => { if (this.active) { e.preventDefault(); const minD = this.focusId && this.focusId !== 'overview' && this.focusId !== 'sun' ? Math.max(4, (this.pivots.find(p=>p.id===this.focusId)?.radius || 4) * 2.3) : 4;
      this.targetDist = Math.max(minD, Math.min(1800, this.targetDist * (1 + Math.sign(e.deltaY) * .12))); } };
    el.addEventListener('wheel', this._onWheel, { passive: false });
  }

  pick(cx, cy) {
    const ndc = new THREE.Vector2(cx / innerWidth * 2 - 1, -(cy / innerHeight) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, this.camera);
    const hits = ray.intersectObjects(this.objects.map(o => o.obj), true);
    if (!hits.length) return;
    let obj = hits[0].object; while (obj && !this.objects.some(o => o.obj === obj)) obj = obj.parent;
    const hit = this.objects.find(o => o.obj === obj);
    if (hit) this.select(hit.id);
  }

  enter() {
    this.active = true; this.resize();
    this.scene.visible = true;
    if (!this.hasEntered) { this.hasEntered = true; }
  }
  exit() {
    this.active = false;
    if (this.onExit) this.onExit();
  }
  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  update(dt) {
    if (!this.active) return;
    if (this.playing) this.days += dt * this.speed;
    const days = this.days;

    // 行星位置
    const boost = Math.max(1, Math.min(1.8, this.dist / 345));
    for (const rec of this.pivots) {
      rec.pivot.scale.setScalar(rec.radius * boost);
      const o = orbitPoint(rec, days, []);
      const r = Math.hypot(o[0], o[1], o[2]);
      if (r > 0) {
        const k = VIS.dist(r) / r;
        rec.pos.set(o[0] * k, o[1] * k, o[2] * k);
        rec.pivot.position.copy(rec.pos);
      }
      rec.spin.rotation.y = days / (Math.abs(rec.rot) / 24) * TAU * Math.sign(rec.rot || 1);
      if (rec.clouds) rec.clouds.rotation.y = days / (Math.abs(rec.rot) / 24) * TAU * .92;
      if (rec.moonPivot) {
        const ang = days / 27.322 * TAU;
        rec.moonPivot.position.set(Math.cos(ang) * 6.2, 0, Math.sin(ang) * 6.2);
        rec.moonSpin.rotation.y = -ang + Math.PI;
      }
      if (rec.galilean) for (const m of rec.galilean) {
        const a = m.angle + days / m.T * TAU;
        m.pivot.position.set(Math.cos(a) * m.d, 0, Math.sin(a) * m.d);
      }
      if (rec.titan) {
        const a = rec.titan.angle + days / 15.945 * TAU;
        rec.titan.pivot.position.set(Math.cos(a) * 4.4, 0, Math.sin(a) * 4.4);
      }
    }
    this.sunSpin.rotation.y = days / 25.4 * TAU;

    // 相机
    let anchor = new THREE.Vector3(0, 0, 0);
    if (this.focusId === 'sun') anchor.set(0, 0, 0);
    else if (this.focusId && this.focusId !== 'overview') {
      const rec = this.pivots.find(p => p.id === this.focusId);
      if (rec) anchor.copy(rec.pos);
    }
    this.focusTarget.lerp(anchor, Math.min(1, dt * 6));
    this.dist += (this.targetDist - this.dist) * Math.min(1, dt * 5);
    this.yaw += (this.targetYaw - this.yaw) * Math.min(1, dt * 7);
    this.pitch += (this.targetPitch - this.pitch) * Math.min(1, dt * 7);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    this.camera.position.set(
      this.focusTarget.x + this.dist * cp * Math.sin(this.yaw),
      this.focusTarget.y + this.dist * sp,
      this.focusTarget.z + this.dist * cp * Math.cos(this.yaw)
    );
    const look = this.focusTarget.clone();
    if (this.focusId === 'overview') look.y -= 60;
    this.camera.lookAt(look);
    this.light.position.set(0, 0, 0);
    this.light.intensity = 3.4;
    this.fill.position.copy(this.camera.position);
    this.fill.target.position.copy(this.focusTarget);

    if (this.focusId && this.focusId !== 'overview' && this.focusId !== 'sun' && !this.userRotated) {
      const rec = this.pivots.find(p => p.id === this.focusId);
      if (rec) {
        const r = rec.pos.length() || 1;
        this.targetYaw = Math.atan2(-rec.pos.x / r, -rec.pos.z / r) + .52;
      }
    }
    this.updateLabels();
    this.syncUI();
    this.renderer.render(this.scene, this.camera);
  }
}
