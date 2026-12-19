import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { skyView, altAz, daysSinceJ2000 } from './planets.js';

const R_MOON = 1737400;
let SKY_CACHE = null, SKY_LOADING = null;

// ---------- 工具 ----------
function hash2(x, y, s = 0) {
  let h = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453123;
  return h - Math.floor(h);
}
function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}
function fbm(x, y, oct = 4, s = 0) {
  let f = 0, amp = .5, fr = 1;
  for (let i = 0; i < oct; i++) { f += amp * (vnoise(x * fr, y * fr, s + i) - .5); amp *= .5; fr *= 2.03; }
  return f;
}

function noiseTexture(size = 128, seed = 3) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d'), img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4;
    const h = 128 + (vnoise(x * .22, y * .22, seed) - .5) * 90 + (vnoise(x * .9, y * .9, seed + 1) - .5) * 40;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = h;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function normalFromHeight(canvasTex, strength = 1) {
  // 由灰度高程图生成法线贴图
  const src = canvasTex.image; const w = src.width, h = src.height;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); const out = ctx.createImageData(w, h);
  const data = src.getContext('2d').getImageData(0, 0, w, h).data;
  const px = (x, y) => data[((y + h) % h * w + (x + w) % w) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (px(x + 1, y) - px(x - 1, y)) * strength;
    const dy = (px(x, y + 1) - px(x, y - 1)) * strength;
    const i = (y * w + x) * 4;
    out.data[i] = (-dx * 0.5 + 0.5) * 255;
    out.data[i + 1] = (dy * 0.5 + 0.5) * 255;
    out.data[i + 2] = 255; out.data[i + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

const MAT = {
  suit: new THREE.MeshStandardMaterial({ color: 0xe7e9ec, roughness: .82, metalness: .04 }),
  suitShade: new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: .9 }),
  visor: new THREE.MeshStandardMaterial({ color: 0x2b1d08, roughness: .18, metalness: .9, emissive: 0x6b4a10, emissiveIntensity: .28 }),
  pack: new THREE.MeshStandardMaterial({ color: 0xd7dade, roughness: .78 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2a2f36, roughness: .7, metalness: .4 }),
  metal: new THREE.MeshStandardMaterial({ color: 0xb8c0c9, roughness: .38, metalness: .82 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd8a641, roughness: .3, metalness: .9 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: .6 }),
  black: new THREE.MeshStandardMaterial({ color: 0x14171b, roughness: .5 }),
  orange: new THREE.MeshStandardMaterial({ color: 0xd8732c, roughness: .65 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x8fd0e8, roughness: .15, metalness: .2, transparent: true, opacity: .35 }),
  solar: new THREE.MeshStandardMaterial({ color: 0x1a2b45, roughness: .35, metalness: .55, emissive: 0x0b1a33, emissiveIntensity: .2 }),
  ice: new THREE.MeshStandardMaterial({ color: 0x9fe4ff, roughness: .2, metalness: .1, emissive: 0x1d6c86, emissiveIntensity: .35, transparent: true, opacity: .88 }),
  h3: new THREE.MeshStandardMaterial({ color: 0xe8c977, roughness: .8, emissive: 0x5a4210, emissiveIntensity: .3 }),
  rock: new THREE.MeshStandardMaterial({ color: 0x8d877d, roughness: .95 }),
  darkrock: new THREE.MeshStandardMaterial({ color: 0x565049, roughness: .95 }),
  rare: new THREE.MeshStandardMaterial({ color: 0xb28dff, roughness: .4, emissive: 0x3a1d6b, emissiveIntensity: .4 }),
  glow: new THREE.MeshBasicMaterial({ color: 0xffd27a }),
};

function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; return mesh;
}
function cyl(rt, rb, h, m, seg = 14, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; return mesh;
}
function sph(r, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m);
  mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; return mesh;
}

// ---------- 宇航员 ----------
function makeAstronaut() {
  const g = new THREE.Group();
  // 靴子
  for (const sx of [-1, 1]) {
    const boot = box(.24, .13, .38, MAT.dark, sx * .16, .065, .05); g.add(boot);
    const sole = box(.25, .04, .39, MAT.black, sx * .16, .02, .05); g.add(sole);
  }
  // 小腿 / 大腿
  const legL = new THREE.Group(); legL.position.set(-.17, .86, 0);
  const legR = new THREE.Group(); legR.position.set(.17, .86, 0);
  const thigh = (grp) => { const m = cyl(.145, .13, .40, MAT.suit, 12, 0, -.20, 0); grp.add(m); };
  const shinL = new THREE.Group(); shinL.position.set(0, -.40, 0);
  const shinR = new THREE.Group(); shinR.position.set(0, -.40, 0);
  thigh(legL); thigh(legR);
  const shinMesh = (grp) => { const m = cyl(.13, .115, .38, MAT.suitShade, 12, 0, -.19, 0); grp.add(m);
    const knee = sph(.14, MAT.suit, 0, 0, .02); grp.add(knee); };
  shinMesh(shinL); shinMesh(shinR);
  legL.add(shinL); legR.add(shinR); g.add(legL, legR);
  // 躯干
  const hips = box(.50, .24, .32, MAT.suitShade, 0, .96, 0); g.add(hips);
  const torso = cyl(.275, .315, .56, MAT.suit, 16, 0, 1.30, 0); torso.scale.z = .82; g.add(torso);
  const chest = box(.48, .30, .24, MAT.suitShade, 0, 1.46, .09); g.add(chest);
  const rc = box(.26, .16, .05, MAT.dark, 0, 1.46, .23); g.add(rc);       // 胸前控制盒
  for (let i = 0; i < 3; i++) g.add(box(.04, .04, .02, MAT.glow, -.08 + i * .08, 1.50, .26));
  // 生命保障背包
  const plss = box(.50, .66, .26, MAT.pack, 0, 1.36, -.29); g.add(plss);
  g.add(box(.54, .10, .30, MAT.dark, 0, 1.70, -.29));
  g.add(box(.08, .34, .08, MAT.metal, .17, 1.10, -.44));
  g.add(box(.05, .18, .05, MAT.orange, -.18, 1.24, -.44));
  // 头盔
  const helmet = sph(.275, MAT.white, 0, 1.86, .015); g.add(helmet);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(.252, 24, 16, -1.15, 2.3, .55, 1.15), MAT.visor);
  visor.position.set(0, 1.86, .03); visor.rotation.x = .08; g.add(visor);
  g.add(box(.10, .08, .07, MAT.metal, .25, 1.94, .08));   // 头盔灯
  const beam = sph(.032, MAT.glow, .25, 1.94, .12); g.add(beam);
  // 手臂
  const arm = (sx) => {
    const up = new THREE.Group(); up.position.set(sx * .35, 1.60, 0);
    const seg = cyl(.105, .095, .34, MAT.suit, 12, 0, -.17, 0); up.add(seg);
    up.add(sph(.115, MAT.suit, 0, 0, 0));
    const fore = new THREE.Group(); fore.position.set(0, -.32, 0);
    fore.add(cyl(.095, .085, .30, MAT.suitShade, 12, 0, -.15, 0));
    fore.add(sph(.10, MAT.orange, 0, -.32, .01));
    up.add(fore);
    return { up, fore };
  };
  const aL = arm(-1), aR = arm(1);
  g.add(aL.up, aR.up);
  g.userData = { armL: aL.up, armR: aR.up, legL, legR, foreL: aL.fore, foreR: aR.fore, shinL, shinR };
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// ---------- 月球车 ----------
function makeRover() {
  const g = new THREE.Group();
  // 底盘
  g.add(box(3.2, .16, 2.0, MAT.dark, 0, .62, 0));
  g.add(box(2.9, .10, 1.85, MAT.gold, 0, .72, 0));
  // 车体
  const body = box(2.35, .50, 1.55, MAT.white, 0, .98, .02); g.add(body);
  g.add(box(2.0, .12, .9, MAT.suitShade, 0, 1.24, -.18));
  // 座椅（带靠背）
  for (const sx of [-.55, .55]) {
    g.add(box(.52, .10, .45, MAT.dark, sx, 1.30, .18));
    g.add(box(.52, .46, .08, MAT.dark, sx, 1.54, .40));
  }
  // 仪表台
  g.add(box(.9, .30, .18, MAT.metal, 0, 1.32, -.52));
  g.add(box(.34, .16, .03, MAT.glow, 0, 1.36, -.61));
  // 前灯
  g.add(box(.20, .16, .10, MAT.glow, -.72, .98, -.78));
  g.add(box(.20, .16, .10, MAT.glow, .72, .98, -.78));
  // 桅杆与相机
  const mast = cyl(.035, .035, 1.5, MAT.metal, 8, .95, 1.85, -.55); g.add(mast);
  g.add(box(.30, .22, .26, MAT.dark, .95, 2.62, -.55));
  g.add(box(.12, .12, .12, MAT.visor, .95, 2.62, -.70));
  g.add(cyl(.015, .015, .8, MAT.metal, 5, .95, 2.55, -.95));
  // 太阳能板（可转动）
  const panel = box(2.15, .05, 1.0, MAT.solar, 0, 1.62, .55); panel.rotation.x = -.18; g.add(panel);
  g.add(box(.10, .18, .10, MAT.metal, 0, 1.48, .55));
  // 后货架与样本箱
  g.add(box(1.9, .12, .95, MAT.metal, 0, .88, .92));
  g.add(box(.55, .38, .45, MAT.orange, -.62, 1.10, .92));
  g.add(box(.55, .38, .45, MAT.suitShade, .62, 1.10, .92));
  // 六轮（带轮毂）
  const wheels = [];
  const wr = .47;
  [[-1.02, .86], [0, .92], [1.02, .86]].forEach(([x, z]) => {
    [-1, 1].forEach(sg => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(wr, wr, .30, 18), MAT.dark);
      w.rotation.z = Math.PI / 2; w.position.set(x, wr, z * sg);
      w.userData.spin = true; wheels.push(w); g.add(w);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .32, 12), MAT.metal);
      hub.rotation.z = Math.PI / 2; hub.position.copy(w.position); g.add(hub);
      g.add(box(.72, .10, .42, MAT.suitShade, x, wr + .34, z * sg));
    });
  });
  g.userData = { wheels, panel };
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// ---------- 着陆器 ----------
function makeLander() {
  const g = new THREE.Group();
  const base = cyl(1.9, 2.1, .5, MAT.gold, 8, 0, .55, 0); g.add(base);
  const body = cyl(1.55, 1.8, 1.35, MAT.metal, 8, 0, 1.45, 0); g.add(body);
  const top = cyl(1.2, 1.45, .55, MAT.gold, 8, 0, 2.35, 0); g.add(top);
  // 上升级
  const cab = box(1.5, 1.15, 1.5, MAT.white, 0, 3.0, 0); g.add(cab);
  const windowM = box(1.1, .5, .06, MAT.visor, 0, 3.18, .75); g.add(windowM);
  g.add(box(.9, .18, .9, MAT.metal, 0, 3.7, 0));
  // 腿
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * Math.PI / 2;
    const leg = cyl(.07, .07, 2.2, MAT.metal, 6, Math.cos(a) * 1.7, 1.0, Math.sin(a) * 1.7);
    leg.rotation.z = Math.cos(a) * .35; leg.rotation.x = -Math.sin(a) * .35; g.add(leg);
    g.add(cyl(.30, .34, .12, MAT.gold, 10, Math.cos(a) * 2.35, .06, Math.sin(a) * 2.35));
  }
  // 梯子
  for (let i = 0; i < 5; i++) g.add(box(.5, .05, .05, MAT.metal, .6, .35 + i * .28, 1.55));
  g.add(box(.06, 1.4, .06, MAT.metal, .35, 1.0, 1.55));
  g.add(box(.06, 1.4, .06, MAT.metal, .85, 1.0, 1.55));
  // 天线
  const dish = new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.white);
  dish.rotation.x = -1.1; dish.position.set(-1.1, 3.4, -.8); g.add(dish);
  const flag = new THREE.Group();
  flag.add(cyl(.03, .03, 1.7, MAT.metal, 5, 0, .85, 0));
  flag.add(box(.76, .46, .02, MAT.white, .4, 1.42, 0));
  flag.position.set(2.5, 0, 1.5); g.add(flag);
  g.userData = { dish, flag };
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// ---------- 建筑 ----------
export function makeBuilding(type) {
  const g = new THREE.Group();
  if (type === 'solar') {
    g.add(box(3.8, .12, 2.3, MAT.metal, 0, .18, 0));
    const p = box(3.5, .06, 2.0, MAT.solar, 0, 1.0, 0); p.rotation.x = -.42; g.add(p);
    for (let i = 0; i < 3; i++) g.add(box(.06, .85, .06, MAT.metal, -1.5 + i * 1.5, .55, -.3));
    g.add(cyl(.10, .10, .9, MAT.metal, 6, 0, .6, .9));
  } else if (type === 'batterybank') {
    g.add(box(2.0, 1.0, 1.9, MAT.dark, 0, .6, 0));
    for (let i = 0; i < 4; i++) g.add(box(.4, .55, .06, MAT.glow, -.7 + i * .45, .9, .98));
    for (let i = 0; i < 4; i++) g.add(box(.4, .55, .06, MAT.glow, -.7 + i * .45, .9, -.98));
    g.add(box(2.1, .08, 2.0, MAT.metal, 0, 1.15, 0));
  } else if (type === 'o2plant') {
    g.add(cyl(1.0, 1.1, 1.4, MAT.white, 12, 0, .75, 0));
    g.add(cyl(.45, .45, 2.1, MAT.metal, 10, -.6, 1.9, 0));
    g.add(cyl(.45, .45, 1.7, MAT.metal, 10, .6, 1.7, 0));
    g.add(box(1.4, .5, .3, MAT.dark, 0, 1.9, .95));
    g.add(box(.24, .24, .05, MAT.glow, .35, 2.0, 1.12));
    g.add(box(.24, .24, .05, MAT.glow, -.35, 2.0, 1.12));
  } else if (type === 'habitat') {
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 4.2, 18, 1, false, 0, Math.PI), MAT.white);
    dome.rotation.z = Math.PI / 2; dome.position.set(0, .35, 0); dome.scale.set(1, 1, .8); g.add(dome);
    g.add(box(4.3, .25, 3.1, MAT.metal, 0, .14, 0));
    g.add(cyl(.55, .55, .22, MAT.glass, 12, 1.4, 1.3, 1.5));
    g.add(box(.9, .9, .12, MAT.dark, -1.6, 1.3, 1.6));
    g.add(cyl(.12, .12, .9, MAT.metal, 6, 0, 2.4, .4));
    g.add(box(.7, .08, .5, MAT.solar, 0, 2.86, .4));
  } else if (type === 'storage') {
    g.add(box(2.3, 1.5, 1.7, MAT.white, 0, .85, 0));
    g.add(box(2.35, .10, 1.75, MAT.metal, 0, 1.65, 0));
    g.add(box(.06, .55, 1.2, MAT.dark, .9, .9, 0));
    g.add(box(.5, .3, .02, MAT.glow, -.6, 1.0, .87));
  } else if (type === 'drillrig') {
    g.add(box(2.2, .3, 2.2, MAT.dark, 0, .2, 0));
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      g.add(cyl(.06, .06, 3.6, MAT.metal, 6, Math.cos(a) * .85, 1.9, Math.sin(a) * .85));
    }
    g.add(box(2.0, .18, 2.0, MAT.metal, 0, 3.7, 0));
    const bit = cyl(.13, .10, 2.6, MAT.gold, 8, 0, 2.4, 0); g.add(bit);
    g.add(cyl(.35, .35, .5, MAT.orange, 10, 0, 3.9, 0));
    g.userData.spin = bit;
  } else if (type === 'comms') {
    g.add(cyl(.4, .55, .6, MAT.dark, 10, 0, .35, 0));
    g.add(cyl(.10, .10, 3.4, MAT.metal, 8, 0, 2.0, 0));
    const dish = new THREE.Mesh(new THREE.SphereGeometry(1.35, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.2), MAT.white);
    dish.rotation.x = -1.15; dish.rotation.z = .0; dish.position.set(0, 3.6, .2); g.add(dish);
    g.add(cyl(.05, .05, 1.1, MAT.metal, 6, 0, 3.7, 1.0));
    g.add(box(.15, .15, .15, MAT.glow, 0, 4.2, 1.35));
  } else if (type === 'greenhouse') {
    g.add(cyl(1.35, 1.35, 2.0, MAT.glass, 14, 0, 1.15, 0));
    g.add(cyl(1.45, 1.45, .16, MAT.metal, 14, 0, .15, 0));
    g.add(cyl(1.45, 1.45, .16, MAT.metal, 14, 0, 2.15, 0));
    for (let i = 0; i < 6; i++) {
      const p = box(.06, .7, .06, new THREE.MeshStandardMaterial({ color: 0x4f8a4a, roughness: .9 }), Math.cos(i) * .7, .75, Math.sin(i) * .7);
      p.rotation.z = .12; g.add(p);
    }
    g.add(box(.8, .08, .5, MAT.solar, 1.3, 2.4, 0));
  } else if (type === 'beacon') {
    g.add(cyl(.24, .30, .22, MAT.dark, 8, 0, .12, 0));
    g.add(cyl(.045, .06, 2.9, MAT.metal, 6, 0, 1.6, 0));
    const l = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), MAT.glow); l.position.set(0, 3.05, 0); g.add(l);
    g.userData.light = l;
  } else if (type === 'rover') {
    return makeRover();
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// ---------- 资源点 ----------
const NODE_DATA = {
  regolith: { color: 0x9c9a92, r: 1.1, label: '月壤' },
  ilmenite: { color: 0x6d6a63, r: 1.2, label: '钛铁矿' },
  ice: { color: 0x8fe6ff, r: 1.0, label: '水冰' },
  helium3: { color: 0xffd36b, r: 1.1, label: '氦-3' },
  sample: { color: 0xc8b79a, r: 1.3, label: '岩样' },
  rareEarth: { color: 0xc79bff, r: 1.0, label: '稀土' },
  basalt: { color: 0x6b6f75, r: 1.2, label: '玄武岩' },
  anorthosite: { color: 0xd7dbe2, r: 1.25, label: '斜长岩' },
};

function makeNode(type, seed = 1) {
  const g = new THREE.Group();
  const cfg = NODE_DATA[type] || NODE_DATA.regolith;
  const rnd = (i) => hash2(seed, i, 7);
  if (type === 'ice') {
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(.28 + rnd(i) * .2, .7 + rnd(i + 3) * .8, 5), MAT.ice);
      m.position.set((rnd(i + 5) - .5) * 1.7, .3 + rnd(i + 6) * .3, (rnd(i + 7) - .5) * 1.7);
      m.rotation.set(rnd(i + 8) * .5, rnd(i + 9) * 3, rnd(i + 10) * .5); m.castShadow = true; g.add(m);
    }
    const light = new THREE.PointLight(0x6fd6ff, .35, 8); light.position.y = 1.0; g.add(light);
  } else if (type === 'helium3') {
    const mound = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.h3);
    mound.scale.y = .45; mound.castShadow = true; g.add(mound);
    for (let i = 0; i < 4; i++) {
      const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.16, 0), MAT.glow);
      c.position.set((rnd(i) - .5) * 1.4, .45 + rnd(i + 2) * .25, (rnd(i + 3) - .5) * 1.4); g.add(c);
    }
  } else if (type === 'ilmenite') {
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.34 + rnd(i) * .36, 0), MAT.darkrock);
      m.position.set((rnd(i + 1) - .5) * 1.8, .18 + rnd(i + 4) * .3, (rnd(i + 5) - .5) * 1.8);
      m.rotation.set(rnd(i) * 3, rnd(i + 2) * 3, 0); m.castShadow = true; g.add(m);
    }
  } else if (type === 'sample') {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 0), MAT.rock);
    rock.scale.set(1.2, .65, 1); rock.position.y = .4; rock.castShadow = true; g.add(rock);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1.4, 8), MAT.metal);
    core.rotation.z = .5; core.position.set(.4, .75, .2); g.add(core);
  } else if (type === 'basalt') {
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.3 + rnd(i) * .3, 0), MAT.darkrock);
      m.position.set((rnd(i + 1) - .5) * 1.9, .16 + rnd(i + 2) * .22, (rnd(i + 4) - .5) * 1.9);
      m.rotation.set(rnd(i) * 2, rnd(i + 3) * 3, 0); m.castShadow = true; g.add(m);
    }
  } else if (type === 'anorthosite') {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.85, 0), MAT.rock);
    rock.scale.set(1.1, .7, 1); rock.position.y = .34; rock.castShadow = true; g.add(rock);
    for (let i = 0; i < 4; i++) {
      const s2 = new THREE.Mesh(new THREE.TetrahedronGeometry(.22, 0), MAT.rock);
      s2.position.set((rnd(i) - .5) * 2.0, .2 + rnd(i + 2) * .2, (rnd(i + 3) - .5) * 2.0); g.add(s2);
    }
  } else if (type === 'rareEarth') {
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(.22 + rnd(i) * .2, 0), MAT.rare);
      m.position.set((rnd(i + 1) - .5) * 1.5, .3 + rnd(i + 2) * .5, (rnd(i + 3) - .5) * 1.5);
      m.rotation.set(rnd(i) * 2, rnd(i + 4) * 3, 0); m.castShadow = true; g.add(m);
    }
  } else {
    const mound = new THREE.Mesh(new THREE.SphereGeometry(1.05, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), MAT.rock);
    mound.scale.y = .32; mound.castShadow = true; g.add(mound);
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.12, 0), MAT.darkrock);
      s.position.set((rnd(i) - .5) * 1.2, .3, (rnd(i + 1) - .5) * 1.2); g.add(s);
    }
  }
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.55, 28), new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: .0, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = .05; g.add(ring);
  g.userData = { type, cfg, ring, label: cfg.label };
  return g;
}

// ---------- 世界 ----------
export class World {
  constructor(renderer) {
    this.renderer = renderer;
    this.clock = new THREE.Clock();
    this.menu = null;
    this.surface = null;
    this.t = 0;
    this.stars = null;
    this.tmp = new THREE.Vector3();
    this._texCache = {};
  }

  // ===== 菜单：NASA 月球模型 =====
  async showMenu(onProgress) {
    this.disposeSurface();
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, .1, 200);
    this.camera.position.set(1.15, .5, 5.4);
    this.scene.add(new THREE.AmbientLight(0x99aabb, .55));
    const sun = new THREE.DirectionalLight(0xfff3e0, 4.4); sun.position.set(-5, 2.5, 4); this.scene.add(sun);
    const rim = new THREE.DirectionalLight(0x6fd6ff, 1.1); rim.position.set(5, -2, -4); this.scene.add(rim);

    const stars = this.makeStarSky(2600); this.scene.add(stars); this.stars = stars;

    // 用 XHR 读取 GLB：Android WebView 的 file:// 页面禁止 fetch()
    const gltf = await new Promise((res, rej) => {
      const x = new XMLHttpRequest();
      x.open('GET', 'assets/moon.glb', true);
      x.responseType = 'arraybuffer';
      x.onprogress = e => { if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total * .8); };
      x.onload = () => {
        if (x.status !== 200 && x.status !== 0) return rej(new Error('moon.glb HTTP ' + x.status));
        try { new GLTFLoader().parse(x.response, '', g => res(g), e => rej(e)); }
        catch (e) { rej(e); }
      };
      x.onerror = () => rej(new Error('moon.glb 读取失败'));
      x.send();
    });
    const root = gltf.scene;
    root.traverse(o => {
      if (o.isMesh) {
        o.material.metalness = 0; o.material.roughness = .92;
        if (o.material.map) { o.material.map.anisotropy = 4; o.material.map.colorSpace = THREE.SRGBColorSpace; }
      }
    });
    const box = new THREE.Box3().setFromObject(root);
    const r = box.getSize(new THREE.Vector3()).length() / 2;
    root.scale.setScalar(1.28 / r);
    root.rotation.y = -1.9; root.rotation.z = .12;
    this.moonModel = root;
    this.moonPivot = new THREE.Group(); this.moonPivot.add(root); this.moonPivot.position.x = 1.15;
    this.scene.add(this.moonPivot);
    onProgress && onProgress(1);
    this.menuScene = this.scene;
    return this.scene;
  }


  // ===== 真实星空 / 天体 =====
  makeStarSky(radius = 2500) {
    const tex = new THREE.TextureLoader().load('assets/starmap.jpg');
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, depthTest: false, toneMapped: false, fog: false });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 32), mat);
    mesh.rotation.set(Math.PI / 2, 1.2, 0);
    mat.color.setHex(0xffffff);
    mesh.renderOrder = -1000;
    mesh.frustumCulled = false;
    return mesh;
  }

  async ensureSkyAssets() {
    if (SKY_CACHE) return SKY_CACHE;
    if (SKY_LOADING) return SKY_LOADING;
    const tex = (url, srgb = true) => new Promise(res => {
      const img = new Image();
      img.onload = () => {
        const t = new THREE.CanvasTexture(img);
        t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        t.anisotropy = 8;
        t.wrapS = THREE.RepeatWrapping;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        res(t);
      };
      img.onerror = () => res(null);
      img.src = url;
    });
    const sphere = (id, map, opts = {}) => {
      const g = new THREE.Group();
      const geo = new THREE.SphereGeometry(1, 256, 128);
      const mat = new THREE.MeshStandardMaterial({
        map, color: opts.color || 0xffffff, roughness: opts.roughness ?? .94,
        metalness: 0, bumpMap: opts.bump ? map : null, bumpScale: opts.bump || 0,
        emissive: opts.emissive || 0x000000, emissiveMap: opts.emissiveMap || null,
        emissiveIntensity: opts.emissiveIntensity || 0
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false; mesh.layers.set(1);
      if (opts.order) mesh.renderOrder = opts.order;
      g.add(mesh);
      g.userData = { mat, mesh, id };
      return g;
    };
    const ringGeo = (inner, outer, segs = 512) => {
      const pos = [], uv = [], idx = [];
      for (let i = 0; i <= segs; i++) {
        const a = i / segs * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        pos.push(ca * inner, 0, sa * inner, ca * outer, 0, sa * outer);
        uv.push(0, i / segs, 1, i / segs);
      }
      for (let i = 0; i < segs; i++) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx); g.computeVertexNormals();
      return g;
    };
    const base = 'assets/planets_hd/';
    const lowIds = ['earth', 'mercury', 'venus', 'jupiter', 'saturn', 'uranus', 'neptune', 'mars', 'sun'];
    const low = await Promise.all(lowIds.map(id => tex(base + 'low_' + id + '.jpg')));
    const [earthCloudsLow, earthNightLow] = await Promise.all([
      tex(base + 'low_earth_clouds.png'), tex(base + 'low_earth_night.jpg')
    ]);
    const ringTex = await tex(base + 'saturn_ring.png');
    const lowMap = {}; lowIds.forEach((id, i) => lowMap[id] = low[i]);

    const earth = new THREE.Group();
    {
      const surf = sphere('earth', lowMap.earth, { roughness: .82, emissive: 0xffd9a0, emissiveMap: earthNightLow, emissiveIntensity: .22 });
      earth.add(surf);
      const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.006, 192, 96), new THREE.MeshStandardMaterial({
        color: 0xffffff, alphaMap: earthCloudsLow, transparent: true, opacity: .94,
        roughness: 1, metalness: 0, depthWrite: false
      }));
      clouds.name = 'earth-clouds'; clouds.layers.set(1); clouds.frustumCulled = false; clouds.renderOrder = 2;
      earth.add(clouds);
      const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.035, 128, 64), new THREE.MeshBasicMaterial({
        color: 0x669dff, transparent: true, opacity: .22, side: THREE.BackSide,
        depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false
      }));
      atmo.layers.set(1); atmo.frustumCulled = false; atmo.renderOrder = 1;
      earth.add(atmo);
      earth.userData = { surfMat: surf.userData.mat, cloudMat: clouds.material, clouds };
    }
    const units = {
      earth,
      mercury: sphere('mercury', lowMap.mercury, { bump: .018 }),
      venus: sphere('venus', lowMap.venus, { color: 0xffe2b8, bump: .006 }),
      jupiter: sphere('jupiter', lowMap.jupiter, { roughness: .98 }),
      mars: sphere('mars', lowMap.mars, { bump: .02 }),
      uranus: sphere('uranus', lowMap.uranus, { color: 0xc8f0ff, roughness: .9 }),
      neptune: sphere('neptune', lowMap.neptune, { color: 0xb9d4ff, roughness: .9 })
    };
    {
      const saturn = sphere('saturn', lowMap.saturn, { color: 0xfff1cf, roughness: .95 });
      const ring = new THREE.Mesh(ringGeo(1.24, 2.27), new THREE.MeshStandardMaterial({
        map: ringTex, transparent: true, opacity: .95, side: THREE.DoubleSide,
        roughness: 1, metalness: 0, depthWrite: false, alphaTest: .02
      }));
      ring.layers.set(1); ring.frustumCulled = false; ring.renderOrder = 1;
      saturn.add(ring);
      units.saturn = saturn;
    }
    const sun = new THREE.Group();
    {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 192, 96), new THREE.MeshBasicMaterial({
        map: lowMap.sun, toneMapped: false
      }));
      mesh.layers.set(1); mesh.frustumCulled = false;
      sun.add(mesh); sun.userData = { mat: mesh.material, mesh };
    }
    const glowTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.28, 'rgba(255,244,214,.55)');
      g.addColorStop(.62, 'rgba(255,214,150,.16)'); g.addColorStop(1, 'rgba(255,190,110,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();

    const hd = {
      earth: async () => {
        const [day, clouds, normal, night] = await Promise.all([
          tex(base + 'earth_day.jpg'), tex(base + 'earth_clouds.png'), tex(base + 'earth_normal.jpg'), tex(base + 'earth_night.jpg')
        ]);
        const M = units.earth.userData;
        if (day) M.surfMat.map = day;
        if (night) { M.surfMat.emissiveMap = night; }
        if (normal) { M.surfMat.normalMap = normal; M.surfMat.normalScale.set(.9, .9); }
        if (clouds) M.cloudMat.alphaMap = clouds;
        M.surfMat.needsUpdate = true; M.cloudMat.needsUpdate = true;
        return [day, clouds, normal, night].filter(Boolean);
      },
      sun: async () => { const t = await tex(base + 'sun.jpg'); if (t) units.sun.userData.mat.map = t; units.sun.userData.mat.needsUpdate = true; return [t].filter(Boolean); }
    };
    ['mercury', 'venus', 'jupiter', 'mars', 'saturn', 'uranus', 'neptune'].forEach(id => {
      hd[id] = async () => {
        const t = await tex(base + id + '.jpg');
        if (!t) return;
        const m = units[id].userData.mat;
        m.map = t;
        if (m.bumpMap) m.bumpMap = t;
        m.needsUpdate = true;
        return [t];
      };
    });
    const reset = {
      earth: () => { const M = units.earth.userData; M.surfMat.map = lowMap.earth; M.surfMat.normalMap = null; M.surfMat.emissiveMap = earthNightLow; M.cloudMat.alphaMap = earthCloudsLow; M.surfMat.needsUpdate = M.cloudMat.needsUpdate = true; },
      sun: () => { const m = units.sun.userData.mat; m.map = lowMap.sun; m.needsUpdate = true; }
    };
    ['mercury', 'venus', 'jupiter', 'mars', 'saturn', 'uranus', 'neptune'].forEach(id => {
      reset[id] = () => { const m = units[id].userData.mat; m.map = lowMap[id]; if (m.bumpMap) m.bumpMap = lowMap[id]; m.needsUpdate = true; };
    });
    SKY_CACHE = {
      sun, earth, mercury: units.mercury, venus: units.venus, jupiter: units.jupiter,
      saturn: units.saturn, uranus: units.uranus, neptune: units.neptune, mars: units.mars,
      glowTex, hd, reset
    };
    return SKY_LOADING;
  }

  buildSky(scene) {
    const C = SKY_CACHE;
    if (!C || !this.skyGroup) return;
    const D = 9000;
    this.skyDist = D;
    this.skyBodies = [];
    this.realSky = true;
    this.epochDays = daysSinceJ2000(new Date());
    this.orbitDays = this.orbitDays || 0;
    this.skyBase = skyView(this.epochDays + this.orbitDays);
    const list = this.skyBase.bodies;
    for (const p of list) {
      const unit = p.id === 'mars' ? C.mars.clone(true) : C[p.id].clone(true);
      const group = new THREE.Group();
      const tilt = new THREE.Group(), spin = new THREE.Group();
      tilt.rotation.z = -(p.tilt || 0) * Math.PI / 180;
      tilt.add(spin); spin.add(unit); group.add(tilt);
      const radius = D * Math.tan((p.ang || .5) * Math.PI / 360);
      group.scale.setScalar(radius);
      if (p.id === 'venus') {
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xffe0a0, transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending, map: C.glowTex }));
        halo.scale.set(2.4, 2.4, 1); group.add(halo);
      }
      {
        const c = document.createElement('canvas'); c.width = 192; c.height = 64;
        const x = c.getContext('2d');
        x.font = '600 50px "PingFang SC","Noto Sans SC",sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillStyle = 'rgba(225,236,247,.9)';
        x.fillText(p.name, 96, 33);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        const lb = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: .88 }));
        lb.layers.set(1);
        lb.position.set(0, -2.7, 0); lb.scale.set(2.6, .85, 1);
        group.add(lb);
        var lbRef = lb;
      }
      this.skyGroup.add(group);
      this.skyBodies.push({ ...p, group, spin, label: lbRef, D, radius, phase: 1.4 + p.ang * 2, idx: this.skyBodies.length });
    }
    // 太阳：3D 模型
    const sunGroup = new THREE.Group();
    sunGroup.add(C.sun.clone(true));
    const glow1 = new THREE.Sprite(new THREE.SpriteMaterial({ map: C.glowTex, color: 0xfff1cf, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow1.scale.set(5.2, 5.2, 1);
    const glow2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: C.glowTex, color: 0xffb463, transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow2.scale.set(13, 13, 1);
    sunGroup.add(glow1, glow2);
    sunGroup.scale.setScalar(7000 * Math.tan(.62 * Math.PI / 360));
    this.sunModel = sunGroup;
    this.skyGroup.add(sunGroup);
  }

  refreshOrbit() {
    if (!this.epochDays) return;
    const days = this.realSky ? daysSinceJ2000(new Date()) : this.epochDays + (this.orbitDays || 0);
    const v = skyView(days);
    this.skyBase = v;
    (this.skyBodies || []).forEach(b => {
      const nb = v.bodies.find(x => x.id === b.id);
      if (nb) { b.ra = nb.ra; b.dec = nb.dec; b.dist = nb.dist; }
    });
    this._orbitStamp = performance.now();
  }

  stepOrbit(dt) {
    if (this.orbitDemo) {
      this.orbitDays = (this.orbitDays || 0) + dt / 2.0; // 演示：约 59 秒一圈
      if (!this._orbitStamp || performance.now() - this._orbitStamp > 350) this.refreshOrbit();
    }
  }

  async loadPlanetHD(id) {
    if (!SKY_CACHE || !SKY_CACHE.hd || !SKY_CACHE.hd[id]) return;
    this._hdP = this._hdP || {}; this._hdTex = this._hdTex || {};
    for (const k in this._hdTex) {
      if (k !== id && this._hdTex[k]) {
        this._hdTex[k].forEach(t => { try { t.dispose(); } catch (e) {} });
        if (SKY_CACHE.reset[k]) SKY_CACHE.reset[k]();
        delete this._hdTex[k]; delete this._hdP[k];
      }
    }
    if (!this._hdP[id]) {
      this._hdP[id] = SKY_CACHE.hd[id]().then(ts => { this._hdTex[id] = ts || []; return ts; }).catch(() => {});
    }
    return this._hdP[id];
  }

  updateSky(dt) {
    if (!this.skyGroup || !this.playerPos) return;
    this.stepOrbit(dt);
    if (this.stars && !this.skyViewTarget) this.stars.visible = (this.camera.fov || 62) > 28;
    this.skyGroup.position.copy(this.playerPos);
    const az0 = this.sunAz || 0;
    if (this.skyYaw == null) this.skyYaw = (this.camYaw || 0) + .45 - (az0 + Math.PI);
    for (const b of this.skyBodies || []) {
      const phase = Number.isFinite(this.timePhase) ? this.timePhase : .36;
      const Hs = (phase * 24 - 12) * 15 * Math.PI / 180;
      const A = altAz(b.ra, b.dec, this.site.lat, Hs + this.skyBase.sun.ra - b.ra);
      const az = A.az, el = A.alt;
      const ce = Math.cos(el);
      b.group.visible = el > -0.02;
      b.group.position.set(Math.sin(az) * ce * b.D, Math.sin(el) * b.D, Math.cos(az) * ce * b.D);
      b.az = az; b.elDeg = el * 180 / Math.PI;
      if (b.label) { const k = Math.max(.18, (this.camera.fov || 62) / 62); b.label.scale.set(2.6 * k, .85 * k, 1); }
      const ROT_H = { mercury: 1407.6, venus: -5832.5, earth: 23.93, mars: 24.62, jupiter: 9.92, saturn: 10.66, uranus: -17.24, neptune: 16.11 };
      const rotRate = 2 * Math.PI * 24 / ((ROT_H[b.id] || 24) * 960);
      b.spin.rotation.y += dt * rotRate * 1.5;
      if (b.id === 'earth') {
        const uu = b.spin.children[0]; const cl = uu && uu.getObjectByName && uu.getObjectByName('earth-clouds');
        if (cl) cl.rotation.y += dt * .012;
      }
      b.az = az; b.elDeg = el * 180 / Math.PI;
      if (b.label) { const k = Math.max(.18, (this.camera.fov || 62) / 62); b.label.scale.set(2.6 * k, .85 * k, 1); }
    }
    if (this.skyFill) {
      this.skyFill.position.copy(this.camera.position);
      const d = new THREE.Vector3(); this.camera.getWorldDirection(d);
      this.skyFill.target.position.copy(this.camera.position).addScaledVector(d, 100);
      this.skyFill.target.updateMatrixWorld();
    }
    if (this.sunModel && this.sunDir) {
      this.sunModel.position.copy(this.sunDir).multiplyScalar(7000);
    }
  }

  makeStars(n, radius) {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), sz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      const r = radius * (0.75 + Math.random() * .25);
      pos[i * 3] = Math.sin(ph) * Math.cos(th) * r;
      pos[i * 3 + 1] = Math.cos(ph) * r;
      pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * r;
      const w = .72 + Math.random() * .28, b = .8 + Math.random() * .2;
      col[i * 3] = b; col[i * 3 + 1] = b * (.95 + Math.random() * .05); col[i * 3 + 2] = b * (.92 + Math.random() * .08);
      sz[i] = Math.random() < .06 ? 2.4 : (Math.random() < .2 ? 1.6 : 1.0);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(sz, 1));
    const m = new THREE.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .9, depthWrite: false });
    const p = new THREE.Points(g, m); p.frustumCulled = false;
    this.stars = p; return p;
  }

  // ===== 地表 =====
  async enterSite(site, dem, opts = {}) {
    this.disposeMenu();
    const scene = new THREE.Scene(); this.scene = scene;
    scene.fog = new THREE.FogExp2(0x070a10, 0.00007);
    const cam = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, .08, 42000);
    this.camera = cam;
    cam.layers.enable(1);

    this.dem = dem;
    this.size = 30000;
    this.site = site;
    this.nodes = []; this.buildings = []; this.footprints = []; this.dust = [];

    // 光照
    this.sun = new THREE.DirectionalLight(0xfff4e2, 3.4);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera;
    sc.near = 1; sc.far = 900; sc.left = -160; sc.right = 160; sc.top = 160; sc.bottom = -160;
    this.sun.shadow.bias = -0.0006;
    this.sun.layers.enable(1);
    scene.add(this.sun, this.sun.target);
    this.skyFill = new THREE.DirectionalLight(0xcfe0ff, 1.6); this.skyFill.layers.set(1); scene.add(this.skyFill, this.skyFill.target);
    this.planetAmbient = new THREE.AmbientLight(0xbfd4ee, .26); this.planetAmbient.layers.set(1); scene.add(this.planetAmbient);
    this.planetSun = new THREE.DirectionalLight(0xfff6e8, 2.9); this.planetSun.layers.set(1); scene.add(this.planetSun, this.planetSun.target);
    this.earthLight = new THREE.DirectionalLight(0x6f9fd0, .30); this.earthLight.position.set(1, .25, -0.3); scene.add(this.earthLight);
    scene.add(new THREE.AmbientLight(0x46586c, .38));
    this.playerLight = new THREE.PointLight(0xbcd4ea, 0, 12, 2); scene.add(this.playerLight);
    this.headlamp = new THREE.SpotLight(0xfff2d6, 0, 60, .55, .45, 1.2);
    this.headlamp.castShadow = false; scene.add(this.headlamp, this.headlamp.target);

    // 星空与天体（真实星空贴图 + NASA 行星模型）
    this.skyGroup = new THREE.Group(); scene.add(this.skyGroup);
    this.stars = this.makeStarSky(14000); this.skyGroup.add(this.stars);
    this.earth = null;
    this.sunDisc = null;
    await this.ensureSkyAssets();
    this.buildSky(scene);

    // 地形
    this.buildTerrain();
    this.mapBase = null;
    this.buildPois(site);
    // 着陆器与宇航员
    this.lander = makeLander();
    const sx = -site.spawn.x, sz = -site.spawn.z;
    const y = this.heightAt(sx, sz);
    this.lander.position.set(sx, y - .15, sz);
    this.lander.rotation.y = site.spawn.rot || 0;
    scene.add(this.lander);

    this.astronaut = makeAstronaut();
    const ang = (site.spawn.rot || 0) + Math.PI * .5;
    this.playerPos = new THREE.Vector3(sx + Math.sin(ang) * 20, 0, sz + Math.cos(ang) * 20);
    this.playerPos.y = this.heightAt(this.playerPos.x, this.playerPos.z);
    this.astronaut.position.copy(this.playerPos);
    scene.add(this.astronaut);

    this.rover = null;
    this.scatterRocks();
    // 资源节点
    this.genNodes(site);
    // 尘埃粒子
    this.initDust();

    // 相机初始
    this.camYaw = Math.atan2(sx - this.playerPos.x, sz - this.playerPos.z);
    this.camPitch = -.05;
    this.camDist = 10.5;
    this.camMode = 2;
    this.updateCamera(0, true);
    return this;
  }

  disposeMenu() {
    if (this.menuScene === this.scene) { /* noop */ }
    if (this.moonModel) {
      this.moonModel.traverse(o => { if (o.isMesh) { o.geometry?.dispose?.(); } });
    }
    this.scene = null;
  }
  disposeSurface() {
    if (!this.surfaceScene) return;
    this.surfaceScene.traverse(o => {
      if (o.isMesh) { o.geometry?.dispose?.(); if (o.material && !Array.isArray(o.material)) { o.material.map?.dispose?.(); } }
    });
    this.surfaceScene = null;
  }

  makeEarth() {
    const tex = new THREE.TextureLoader().load('assets/earth.png');
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: .96 });
    const s = new THREE.Sprite(m);
    s.scale.set(84, 84, 1);
    return s;
  }
  makeSunDisc() {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const ctx = c.getContext('2d'); const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,244,214,.95)');
    g.addColorStop(.55, 'rgba(255,220,150,.25)'); g.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    s.scale.set(58, 58, 1); return s;
  }

  heightRaw(x, z) {
    const d = this.dem;
    const col = d.cx + x / d.res, row = d.cy - z / d.res;
    const c = Math.max(0, Math.min(d.n - 1, col)), r = Math.max(0, Math.min(d.n - 1, row));
    const x0 = Math.floor(c), y0 = Math.floor(r), x1 = Math.min(d.n - 1, x0 + 1), y1 = Math.min(d.n - 1, y0 + 1);
    const fx = c - x0, fy = r - y0;
    const v = (i, j) => (d.data[j * d.n + i] * .5 - d.centerH);
    return (v(x0, y0) * (1 - fx) + v(x1, y0) * fx) * (1 - fy) + (v(x0, y1) * (1 - fx) + v(x1, y1) * fx) * fy;
  }

  heightAt(x, z) {
    const d = this.dem;
    const col = d.cx + x / d.res, row = d.cy - z / d.res;
    const c = Math.max(0, Math.min(d.n - 1, col)), r = Math.max(0, Math.min(d.n - 1, row));
    const x0 = Math.floor(c), y0 = Math.floor(r), x1 = Math.min(d.n - 1, x0 + 1), y1 = Math.min(d.n - 1, y0 + 1);
    const fx = c - x0, fy = r - y0;
    const v = (i, j) => (d.data[j * d.n + i] * .5 - d.centerH);
    const h = (v(x0, y0) * (1 - fx) + v(x1, y0) * fx) * (1 - fy) + (v(x0, y1) * (1 - fx) + v(x1, y1) * fx) * fy;
    // 细节层：月壤起伏与小型撞击坑（程序化微地形）
    const det = fbm(x * .0022, z * .0022, 4, 11) * 4.2 + fbm(x * .011, z * .011, 3, 23) * .85 + fbm(x * .05, z * .05, 2, 31) * .18;
    return h + det;
  }

  addLandmark(t) {
    if (!t) return;
    const g = new THREE.Group();
    const x = t.x, z = t.z, y = this.heightAt(x, z);
    g.position.set(x, y, z);
    const pole = cyl(.035, .035, 2.6, MAT.metal, 8, 0, 1.3, 0); g.add(pole);
    const flag = box(.9, .55, .02, MAT.orange, .45, 2.35, 0); g.add(flag);
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.6, 4.1, 40), new THREE.MeshBasicMaterial({ color: 0xffb545, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = .05; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 26, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb545, transparent: true, opacity: .10, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.y = 13; g.add(beam);
    this.scene.add(g); this.landmarkObj = g;
  }

  addFootprint(x, z, yaw) {
    if (!this.footprints) this.footprints = [];
    const g = new THREE.CircleGeometry(.16, 10);
    const m = new THREE.MeshBasicMaterial({ color: 0x2f2f2c, transparent: true, opacity: .42, depthWrite: false });
    const mesh = new THREE.Mesh(g, m);
    mesh.rotation.x = -Math.PI / 2; mesh.rotation.z = yaw;
    mesh.scale.set(1, 1.55, 1);
    mesh.position.set(x, this.heightAt(x, z) + .03, z);
    this.scene.add(mesh);
    this.footprints.push(mesh);
    if (this.footprints.length > 140) {
      const old = this.footprints.shift(); this.scene.remove(old);
      old.geometry.dispose(); old.material.dispose();
    }
  }

  scatterRocks() {
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0x8b8b88, roughness: .95, metalness: .02, flatShading: true });
    const N = 170;
    const im = new THREE.InstancedMesh(geo, mat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    const p = this.playerPos;
    let k = 0;
    for (let i = 0; i < N * 3 && k < N; i++) {
      const r = 12 + Math.pow(hash2(i, 3, 41), .6) * 320;
      const a = hash2(i, 7, 43) * Math.PI * 2;
      const x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r;
      if (Math.hypot(x - p.x, z - p.z) < 10) continue;
      const s0 = .22 + Math.pow(hash2(i, 11, 47), 2.2) * 1.5;
      v.set(x, this.heightAt(x, z) + s0 * .35, z);
      q.setFromEuler(new THREE.Euler(hash2(i, 13, 51) * 3.14, hash2(i, 17, 53) * 3.14, hash2(i, 19, 59) * 3.14));
      sc.set(s0 * (0.8 + hash2(i, 23, 61) * .6), s0 * (0.55 + hash2(i, 29, 67) * .6), s0 * (0.8 + hash2(i, 31, 71) * .6));
      m4.compose(v, q, sc); im.setMatrixAt(k++, m4);
    }
    im.count = k; im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
    this.scene.add(im); this.rocks = im;
  }

  demNormalTexture() {
    const d = this.dem, N = d.n;
    const cv = document.createElement('canvas'); cv.width = N; cv.height = N;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(N, N);
    const res = d.res, k = 1.35;
    const h = (i, j) => (d.data[j * N + i] * .5 - d.centerH);
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const i0 = Math.max(0, c - 1), i1 = Math.min(N - 1, c + 1);
        const r0 = Math.max(0, r - 1), r1 = Math.min(N - 1, r + 1);
        const gx = (h(i1, r) - h(i0, r)) / ((i1 - i0) * res);      // 沿 +x
        const gv = (h(c, r0) - h(c, r1)) / ((r1 - r0) * res);      // 沿 +v（北）
        let nx = -gx * k, ny = -gv * k, nz = 1;
        const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len;
        const o = (r * N + c) * 4;
        img.data[o] = (nx * .5 + .5) * 255;
        img.data[o + 1] = (ny * .5 + .5) * 255;
        img.data[o + 2] = (nz / len * .5 + .5) * 255;
        img.data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(cv);
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  regolithTexture() {
    const N = 512, cv = document.createElement('canvas'); cv.width = cv.height = N;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let v = fbm(x * .05, y * .05, 5, 71) * .55 + fbm(x * .22, y * .22, 3, 97) * .3;
      const r = hash2(x * .5, y * .5, 13);
      v = .72 + v * .22 + r * .06;
      const o = (y * N + x) * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = Math.max(0, Math.min(255, v * 255));
      img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(54, 54); t.anisotropy = 4;
    return t;
  }

  buildTerrain() {
    const SEG = 512, SIZE = this.size;
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const alb = this.albedo();
    const d = this.dem;
    const cosLat = Math.cos(this.site.lat * Math.PI / 180);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = this.heightAt(x, z);
      pos.setY(i, h - (x * x + z * z) / (2 * R_MOON));
      // 真实反照率采样
      const lat = this.site.lat - (z / 111320) * (1 / cosLat || 1);
      const lon = this.site.lon + (x / (111320 * cosLat || 1));
      const u = ((lon + 180) / 360) % 1, v = (90 - lat) / 180;
      const col = alb(u, v);
      const n = hash2(x * .01, z * .01, 5);
      // 坡度环境遮蔽：陡坡压暗，平缓月海保持反照率
      const st = SIZE / SEG;
      const hL = this.heightAt(x - st, z), hR = this.heightAt(x + st, z);
      const hD = this.heightAt(x, z - st), hU = this.heightAt(x, z + st);
      const slope = Math.hypot(hR - hL, hU - hD) / (2 * st);
      const shade = .28 + .72 / (1 + slope * 4.2);
      const f = (.86 + n * .28) * shade;
      colors[i * 3] = Math.min(1, col[0] * f);
      colors[i * 3 + 1] = Math.min(1, col[1] * f);
      colors[i * 3 + 2] = Math.min(1, col[2] * f);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    // 真实 DEM 法线（59 m/px）+ 月壤微颗粒
    const nm = this.demNormalTexture();
    const base = noiseTexture(128, 7);
    this.grainNormal = normalFromHeight(base, 1.0);
    this.grainNormal.repeat.set(900, 900);
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, map: this.regolithTexture(), roughness: .96, metalness: 0,
      normalMap: nm, normalScale: new THREE.Vector2(1.1, 1.1),
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = 0; mesh.receiveShadow = true; mesh.castShadow = false;
    mesh.frustumCulled = false;
    this.terrain = mesh; this.scene.add(mesh);
  }

  albedo() {
    if (this._alb) return this._alb;
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    const ctx = c.getContext('2d');
    const img = this.mapImage;
    if (!img) { return () => [.55, .54, .52]; }
    ctx.drawImage(img, 0, 0, 1024, 512);
    const data = ctx.getImageData(0, 0, 1024, 512).data;
    this._alb = (u, v) => {
      const x = Math.max(0, Math.min(1023, Math.floor(((u % 1) + 1) % 1 * 1024)));
      const y = Math.max(0, Math.min(511, Math.floor(Math.max(0, Math.min(1, v)) * 512)));
      const i = (y * 1024 + x) * 4;
      // 去饱和为真实月壤灰，保留玄武岩/高地明暗差
      const lum = (data[i] * .30 + data[i + 1] * .59 + data[i + 2] * .11) / 255;
      const g = Math.min(1, lum * .62);
      return [g * 1.02, g * 1.0, g * .975];
    };
    return this._alb;
  }

  genNodes(site) {
    const ssx = -site.spawn.x, ssz = -site.spawn.z;
    const rnd = (i) => hash2(i, site.seed || 1, 13);
    const types = [];
    const special = site.resource;
    for (let i = 0; i < 4; i++) types.push(special);
    for (let i = 0; i < 12; i++) types.push('regolith');
    for (let i = 0; i < 6; i++) types.push('ilmenite');
    for (let i = 0; i < 4; i++) types.push('sample');
    for (let i = 0; i < 3; i++) types.push('rareEarth');
    for (let i = 0; i < 3; i++) types.push('basalt');
    for (let i = 0; i < 3; i++) types.push('anorthosite');
    if (site.resource === 'ice') for (let i = 0; i < 6; i++) types.push('ice');
    // 靠近着陆器的引导节点
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7 + .4, d = 9 + i * 4;
      const x = ssx + Math.cos(a) * d, z = ssz + Math.sin(a) * d;
      const y = this.heightAt(x, z);
      const node = makeNode(i === 0 ? special : (i === 1 ? 'ilmenite' : 'regolith'), 100 + i);
      node.position.set(x, y, z); node.scale.setScalar(1.45 + rnd(i) * .35);
      const beacon = new THREE.PointLight(i === 0 ? 0x7fe3ff : 0xffc46b, .45, 20, 1.5);
      beacon.position.set(0, 2.2, 0); node.add(beacon);
      this.nodes.push({ obj: node, type: node.userData.type, amount: 3 + Math.floor(rnd(i + 9) * 3), x, z });
      this.scene.add(node);
    }
    // 外围节点
    let tries = 0;
    const placed = 4;
    while (types.length && tries < 600) {
      tries++;
      const a = rnd(tries) * Math.PI * 2, r = 40 + Math.sqrt(rnd(tries + 100)) * 7400;
      const x = ssx + Math.cos(a) * r, z = ssz + Math.sin(a) * r;
      if (Math.abs(x) > 9800 || Math.abs(z) > 9800) continue;
      const y = this.heightAt(x, z);
      // 坡度检查
      const dx = this.heightAt(x + 6, z) - this.heightAt(x - 6, z);
      const dz = this.heightAt(x, z + 6) - this.heightAt(x, z - 6);
      if (Math.hypot(dx, dz) / 12 > .55) continue;
      for (const b of this.buildings) if (Math.hypot(b.position.x - x, b.position.z - z) < 12) continue;
      const t = types.pop();
      if (t === 'ice' && r > 3000 && site.lat > -80) continue;
      const node = makeNode(t, tries);
      node.position.set(x, y, z); node.rotation.y = rnd(tries + 3) * 6.28;
      node.scale.setScalar(1.6 + rnd(tries + 4) * .8);
      this.nodes.push({ obj: node, type: t, amount: 2 + Math.floor(rnd(tries + 5) * 3), x, z });
      this.scene.add(node);
    }
    this.scene.userData.nodeCount = this.nodes.length;
  }

  initDust() {
    const N = 90, g = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3), life = new Float32Array(N);
    for (let i = 0; i < N; i++) { pos[i * 3 + 1] = -999; life[i] = 0; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('life', new THREE.BufferAttribute(life, 1));
    const m = new THREE.PointsMaterial({ color: 0xcfd2cf, size: .09, transparent: true, opacity: .5, depthWrite: false, sizeAttenuation: true });
    this.dustPoints = new THREE.Points(g, m); this.dustPoints.frustumCulled = false; this.scene.add(this.dustPoints);
    this.dustI = 0;
  }

  puff(x, y, z, n = 3) {
    const g = this.dustPoints.geometry, pos = g.attributes.position.array;
    for (let k = 0; k < n; k++) {
      const i = this.dustI++ % 90;
      pos[i * 3] = x + (Math.random() - .5) * .8;
      pos[i * 3 + 1] = y + .08;
      pos[i * 3 + 2] = z + (Math.random() - .5) * .8;
    }
    g.attributes.position.needsUpdate = true;
    this.dustLife = this.dustLife || [];
  }

  addFootprint(x, y, z, yaw) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(.16, 12), new THREE.MeshBasicMaterial({ color: 0x22252a, transparent: true, opacity: .55, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y + .02, z);
    this.scene.add(m); this.footprints.push(m);
    if (this.footprints.length > 160) { const old = this.footprints.shift(); this.scene.remove(old); old.geometry.dispose(); old.material.dispose(); }
  }

  addBuilding(type, x, z, rot = 0) {
    const obj = makeBuilding(type);
    const y = this.heightAt(x, z);
    obj.position.set(x, y - .02, z); obj.rotation.y = rot;
    this.scene.add(obj);
    const item = { type, obj, x, z, rot, power: 0, o2: 0, cap: 0 };
    this.buildings.push(item);
    return item;
  }

  addRover(x, z, rot = 0) {
    if (this.rover) return this.rover;
    const obj = makeRover();
    const y = this.heightAt(x, z);
    obj.position.set(x, y, z); obj.rotation.y = rot;
    this.scene.add(obj);
    this.rover = { obj, x, z, rot, entered: false };
    return this.rover;
  }

  scanPulse(x, z) {
    this.scene.children.filter(o => o.name === 'scanRing').forEach(o => { this.scene.remove(o); o.geometry.dispose(); o.material.dispose(); });
    if (this.scanRing) this.scanRing = null;
    const geo = new THREE.RingGeometry(.93, 1.0, 72);
    const m = new THREE.MeshBasicMaterial({ color: 0x8fd9ff, transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false });
    const ring = new THREE.Mesh(geo, m); ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, this.heightAt(x, z) + .3, z);
    ring.name = 'scanRing'; this.scene.add(ring); this.scanRing = ring; this.scanT = 0;
    setTimeout(() => { if (ring.parent) { ring.parent.remove(ring); ring.geometry.dispose(); ring.material.dispose(); } if (this.scanRing === ring) this.scanRing = null; }, 1300);
    this.scanCenter = [x, z];
  }

  updateCamera(dt, snap = false) {
    const cam = this.camera, p = this.playerPos;
    if (!p) return;
    if (this.camMode === 1) {
      cam.position.set(p.x, p.y + 1.72, p.z);
      const dir = new THREE.Vector3(Math.sin(this.camYaw) * Math.cos(this.camPitch), Math.sin(this.camPitch), Math.cos(this.camYaw) * Math.cos(this.camPitch));
      cam.lookAt(p.x + dir.x, p.y + 1.72 + dir.y, p.z + dir.z);
    } else {
      const dist = this.vehicle ? 9.5 : this.camDist;
      const target = new THREE.Vector3(p.x, p.y + 1.55, p.z);
      const dir = new THREE.Vector3(Math.sin(this.camYaw) * Math.cos(this.camPitch), Math.sin(this.camPitch), Math.cos(this.camYaw) * Math.cos(this.camPitch));
      const desired = target.clone().sub(dir.multiplyScalar(dist));
      desired.y = Math.max(desired.y, this.heightAt(desired.x, desired.z) + .6);
      if (snap) cam.position.copy(desired); else cam.position.lerp(desired, Math.min(1, dt * 9));
      cam.lookAt(target);
    }
  }

  setTimePhase(phase) {
    // phase 0..1；0.25 = 正午
    if (this.realSky && this.site) {
      const now = new Date();
      const utcH = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
      const localH = utcH + (this.site.lon || 0) / 15;
      phase = (((localH + 12) % 24 + 24) % 24) / 24;
      this.timePhase = phase;
      const dayNo = Math.floor(daysSinceJ2000(now));
      if (this._skyDayNo !== dayNo) { this._skyDayNo = dayNo; this.refreshOrbit(); }
    } else {
      this.timePhase = phase;
      if (this._lastPhase != null && phase < this._lastPhase - .3) {
        this.orbitDays = (this.orbitDays || 0) + 1;
        this.refreshOrbit();
      }
      this._lastPhase = phase;
    }
    let elev, az;
    if (this.skyBase) {
      const H = (phase * 24 - 12) * 15 * Math.PI / 180;
      const A = altAz(this.skyBase.sun.ra, this.skyBase.sun.dec, this.site.lat, H);
      elev = Math.sin(A.alt); az = A.az;
    } else {
      const ang = (phase - .25) * Math.PI * 2;
      elev = Math.sin(ang); az = ang + .9;
    }
    const ce = Math.sqrt(Math.max(0, 1 - elev * elev));
    const dir = new THREE.Vector3(Math.sin(az) * ce, elev, Math.cos(az) * ce);
    this.sunAz = az; this.sunElev = elev; this.sunDir = dir;
    if (this.planetSun) {
      this.planetSun.position.copy(this.playerPos).addScaledVector(dir, 500);
      this.planetSun.target.position.copy(this.playerPos);
      this.planetSun.target.updateMatrixWorld();
    }
    this.sun.position.copy(this.playerPos).addScaledVector(dir, 300);
    this.sun.target.position.copy(this.playerPos);
    this.sun.target.updateMatrixWorld();
    this.sun.intensity = elev > 0 ? 2.7 * Math.min(1, elev * 2.4) : 0;
    this.earthLight.intensity = elev > 0 ? .22 : .45;
    if (this.sunModel) {
      this.sunModel.visible = elev > -.02;
      this.sunModel.position.copy(dir).multiplyScalar(7000);
      this.skyGroup.position.copy(this.playerPos);
    }
    return { elev, az };
  }

  update(dt) {
    this.t += dt;
    if (this.scene === this.menuScene && this.moonPivot) {
      this.moonPivot.rotation.y += dt * .03;
      if (this.moonModel) this.moonModel.rotation.y += dt * .012;
      this.camera.position.x = 1.15 + Math.sin(this.t * .05) * .12;
      this.camera.lookAt(1.15, 0.02, 0);
    }
    // 天空天体
    this.updateSky(dt);
    // 头灯跟随
    if (this.astronaut && this.headlamp) {
      const p = this.playerPos;
      this.headlamp.position.set(p.x, p.y + 1.95, p.z);
      if (this.playerLight) { this.playerLight.position.set(p.x, p.y + 1.6, p.z); }
      const dir = this.camMode === 1 ? this.camYaw : this.camYaw;
      this.headlamp.target.position.set(p.x + Math.sin(dir) * 10, p.y - 1, p.z + Math.cos(dir) * 10);
      this.headlamp.target.updateMatrixWorld();
    }
    // 尘埃寿命
    if (this.dustPoints) {
      const pos = this.dustPoints.geometry.attributes.position.array;
      for (let i = 0; i < 90; i++) { if (pos[i * 3 + 1] > -900) { pos[i * 3 + 1] -= dt * .12; if (pos[i * 3 + 1] < -200) pos[i * 3 + 1] = -999; } }
      this.dustPoints.geometry.attributes.position.needsUpdate = true;
    }
    if (this.scanRing) {
      this.scanT += dt; const s = 1 + this.scanT * 26;
      this.scanRing.scale.setScalar(s); this.scanRing.material.opacity = Math.max(0, .7 - this.scanT * .7);
      if (this.scanT > 1.1) { this.scene.remove(this.scanRing); this.scanRing.geometry.dispose(); this.scanRing.material.dispose(); this.scanRing = null; }
    }
    if (this.moonMaterial && this.moonModel) this.moonModel.rotation.y += 0;
  }

  buildPois(site) {
    const R = 10000, step = 400;
    let hi = null, lo = null, steep = null;
    for (let x = -R; x <= R; x += step) {
      for (let z = -R; z <= R; z += step) {
        const h = this.heightAt(x, z);
        if (!hi || h > hi.h) hi = { x, z, h };
        if (!lo || h < lo.h) lo = { x, z, h };
        const gx = (this.heightAt(x + 40, z) - this.heightAt(x - 40, z)) / 80;
        const gz = (this.heightAt(x, z + 40) - this.heightAt(x, z - 40)) / 80;
        const sl = Math.hypot(gx, gz);
        if (Math.hypot(x, z) < 8000 && (!steep || sl > steep.sl)) steep = { x, z, sl };
      }
    }
    this.pois = [
      { name: '最高点', type: 'peak', x: hi.x, z: hi.z, note: `+${Math.round(hi.h)} m` },
      { name: '最低点', type: 'pit', x: lo.x, z: lo.z, note: `${Math.round(lo.h)} m` },
      { name: '陡坡', type: 'slope', x: steep.x, z: steep.z, note: `${Math.round(Math.atan(steep.sl) * 57.3)}°` },
      { name: site.target.name, type: 'target', x: site.target.x, z: site.target.z, note: '任务地标' },
    ];
  }

  getMapBase() {
    if (this.mapBase) return this.mapBase;
    const N = 1024, R = 10000, span = R * 2;
    const cv = document.createElement('canvas'); cv.width = cv.height = N;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(N, N);
    const hs = new Float32Array(N * N);
    const lx = -.62, lz = -.78;
    let hmin = 1e9, hmax = -1e9;
    // 第一遍：采样真实高程
    for (let py = 0; py < N; py++) {
      const z = (py / N - .5) * span;
      for (let px = 0; px < N; px++) {
        const x = (px / N - .5) * span;
        const h = this.heightRaw(x, z);
        hs[py * N + px] = h;
        if (h < hmin) hmin = h; if (h > hmax) hmax = h;
      }
    }
    // 第二遍：山体阴影 + 高程分层设色 + 等高线
    const grad = 40;
    for (let py = 0; py < N; py++) {
      const z = (py / N - .5) * span;
      for (let px = 0; px < N; px++) {
        const i = py * N + px;
        const h = hs[i];
        const hx = px + 2 < N ? hs[i + 2] : h, hz = py + 2 < N ? hs[i + 2 * N] : h;
        const dhx = (h - hx) / (span / N * 2), dhz = (h - hz) / (span / N * 2);
        let sh = .82 + (dhx * lx + dhz * lz) * 3.4;
        sh = Math.max(.32, Math.min(1.15, sh));
        const rel = (h - hmin) / Math.max(1, hmax - hmin);
        // 低处冷灰蓝、高处暖浅灰
        const baseR = 62 + rel * 126, baseG = 68 + rel * 120, baseB = 78 + rel * 104;
        const o = i * 4;
        img.data[o] = Math.min(255, baseR * sh + 6);
        img.data[o + 1] = Math.min(255, baseG * sh + 7);
        img.data[o + 2] = Math.min(255, baseB * sh + 9);
        img.data[o + 3] = 255;
        // 每 250 m 等高线
        const c0 = Math.round(h / 100);
        if (px + 1 < N && py + 1 < N &&
            (Math.round(hx / 100) !== c0 || Math.round(hz / 100) !== c0)) {
          img.data[o] = 88; img.data[o + 1] = 108; img.data[o + 2] = 130;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    this.mapH = [hmin, hmax];
    this.mapBase = cv;
    return cv;
  }

  drawMinimap(canvas, state, view) {
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const R = 10000;
    const zoom = Math.max(1, Math.min(8, view.zoom || 1));
    const cx = Math.max(-R, Math.min(R, view.cx || 0)), cz = Math.max(-R, Math.min(R, view.cz || 0));
    const span = R * 2 / zoom, s = W / span;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#070a0e'; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.setTransform(s, 0, 0, -s, W / 2 - cx * s, H / 2 + cz * s);
    ctx.drawImage(this.getMapBase(), -R, -R, R * 2, R * 2);
    // 1 km 网格
    ctx.lineWidth = 1 / s; ctx.strokeStyle = 'rgba(150,180,210,.14)';
    const kmStep = zoom > 4 ? 500 : 1000;
    const x0 = Math.floor((cx - span / 2) / kmStep) * kmStep, x1 = cx + span / 2;
    const z0 = Math.floor((cz - span / 2) / kmStep) * kmStep, z1 = cz + span / 2;
    for (let x = x0; x <= x1; x += kmStep) { ctx.beginPath(); ctx.moveTo(x, cz - span / 2); ctx.lineTo(x, cz + span / 2); ctx.stroke(); }
    for (let z = z0; z <= z1; z += kmStep) { ctx.beginPath(); ctx.moveTo(cx - span / 2, z); ctx.lineTo(cx + span / 2, z); ctx.stroke(); }
    // POIs
    const px = 5 / s;
    for (const p of (this.pois || [])) {
      const c = p.type === 'target' ? '#ffb545' : p.type === 'peak' ? '#ffd8a0' : p.type === 'pit' ? '#8fd9ff' : '#d2a6ff';
      ctx.fillStyle = c; ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = 1.5 / s;
      ctx.beginPath(); ctx.arc(p.x, p.z, px, 0, 7); ctx.fill(); ctx.stroke();
      if (zoom >= 2.5) {
        ctx.font = `${11 / s}px ui-monospace,monospace`; ctx.fillStyle = 'rgba(232,240,248,.9)';
        ctx.fillText(p.name, p.x + 7 / s, p.z + 3 / s);
      }
    }
    // buildings
    for (const b of this.buildings) {
      ctx.fillStyle = b.type === 'solar' ? '#ffb545' : '#6fd6ff';
      ctx.fillRect(b.x - 2.2 / s, b.z - 2.2 / s, 4.4 / s, 4.4 / s);
    }
    // scanned nodes
    for (const n of this.nodes) {
      if (!n.scanned || n.picked) continue;
      const c = NODE_DATA[n.type]?.color || 0xffffff;
      ctx.fillStyle = '#' + c.toString(16).padStart(6, '0');
      ctx.beginPath(); ctx.arc(n.x, n.z, 2 / s, 0, 7); ctx.fill();
    }
    // lander
    if (this.lander) {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(this.lander.position.x, this.lander.position.z, 3 / s, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1 / s; ctx.beginPath(); ctx.arc(this.lander.position.x, this.lander.position.z, 7 / s, 0, 7); ctx.stroke();
    }
    // player
    const p = this.playerPos; if (p) {
      ctx.fillStyle = '#7cf0c0'; ctx.beginPath(); ctx.arc(p.x, p.z, 3.2 / s, 0, 7); ctx.fill();
      ctx.strokeStyle = '#7cf0c0'; ctx.lineWidth = 1.4 / s;
      ctx.beginPath(); ctx.moveTo(p.x, p.z); ctx.lineTo(p.x + Math.sin(this.camYaw) * 9 / s, p.z + Math.cos(this.camYaw) * 9 / s); ctx.stroke();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // 比例尺
    const targetPx = W * .26;
    const cands = [50, 100, 200, 300, 500, 1000, 2000, 3000, 5000];
    let barM = cands[0], bestD = 1e9;
    for (const m of cands) { const d = Math.abs(m * s - targetPx); if (d < bestD) { bestD = d; barM = m; } }
    const barPx = barM * s;
    ctx.fillStyle = 'rgba(210,225,240,.82)'; ctx.strokeStyle = 'rgba(210,225,240,.82)'; ctx.lineWidth = 1.2;
    const bx = 14, by = H - 44;
    ctx.beginPath(); ctx.rect(bx, by - 3, barPx, 3); ctx.stroke();
    ctx.fillRect(bx, by - 3, barPx / 2, 3);
    ctx.font = '10px ui-monospace,monospace'; ctx.fillText(barM >= 1000 ? (barM / 1000) + ' km' : barM + ' m', bx + barPx + 6, by + 2);
  }

  drawMinimapLegacy(canvas, state) {
    const ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height, R = 10000;
    const img = ctx.createImageData(W, H);
    const span = R * 2, lx = -.62, lz = -.78;
    for (let py = 0; py < H; py++) {
      const z = (py / H - .5) * span;
      for (let px = 0; px < W; px++) {
        const x = (px / W - .5) * span;
        const h = this.heightRaw(x, z);
        const dhx = (h - this.heightRaw(x + 36, z)) / 36;
        const dhz = (h - this.heightRaw(x, z + 36)) / 36;
        let sh = .62 + (dhx * lx + dhz * lz) * 2.6;
        sh = Math.max(.12, Math.min(.98, sh));
        const o = (py * W + px) * 4;
        img.data[o] = 46 * sh + 10;
        img.data[o + 1] = 48 * sh + 11;
        img.data[o + 2] = 52 * sh + 13;
        img.data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    ctx.save(); ctx.translate(W / 2, H / 2);
    const s = W / span;
    // 2km / 5km / 10km 圈
    for (const km of [2, 5, 10]) {
      ctx.strokeStyle = 'rgba(140,170,200,.18)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(0, 0, km * 1000 * s, 0, 7); ctx.stroke();
      ctx.fillStyle = 'rgba(150,175,200,.45)'; ctx.font = '9px ui-monospace,monospace';
      ctx.fillText(km + 'km', 4, -km * 1000 * s + 11);
    }
    // 建筑
    for (const b of this.buildings) {
      ctx.fillStyle = b.type === 'solar' ? '#ffb545' : '#6fd6ff';
      ctx.fillRect(b.x * s - 2.5, -b.z * s - 2.5, 5, 5);
    }
    // 资源点
    for (const n of this.nodes) {
      if (!n.scanned && !n.picked) continue;
      const c = NODE_DATA[n.type]?.color || 0xffffff;
      ctx.fillStyle = '#' + c.toString(16).padStart(6, '0');
      ctx.beginPath(); ctx.arc(n.x * s, -n.z * s, 2.4, 0, 7); ctx.fill();
    }
    // 着陆器
    if (this.lander) {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(this.lander.position.x * s, -this.lander.position.z * s, 3.4, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(this.lander.position.x * s, -this.lander.position.z * s, 7, 0, 7); ctx.stroke();
    }
    // 玩家
    const p = this.playerPos;
    ctx.fillStyle = '#7cf0c0'; ctx.beginPath(); ctx.arc(p.x * s, -p.z * s, 3, 0, 7); ctx.fill();
    ctx.strokeStyle = '#7cf0c0'; ctx.beginPath(); ctx.moveTo(p.x * s, -p.z * s);
    ctx.lineTo(p.x * s + Math.sin(this.camYaw) * 12, -p.z * s - Math.cos(this.camYaw) * 12); ctx.stroke();
    ctx.restore();
    // 指北针
    ctx.fillStyle = 'rgba(210,225,240,.75)'; ctx.font = 'bold 12px ui-monospace,monospace';
    ctx.fillText('N', 12, 22);
    ctx.beginPath(); ctx.moveTo(12, 30); ctx.lineTo(16, 42); ctx.lineTo(20, 30); ctx.strokeStyle = 'rgba(210,225,240,.55)'; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.strokeRect(.5, .5, W - 1, H - 1);
  }

}
