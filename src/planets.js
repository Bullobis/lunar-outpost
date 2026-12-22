// 行星轨道根数（J2000）与从月球/地球看到的方位计算
const D2R = Math.PI / 180, TAU = Math.PI * 2;

export const ORBITS = [
  { id: 'mercury', name: '水星', en: 'Mercury', model: 'mercury_4878.glb', color: '#b9b2a8',
    a: .387, e: .2056, i: 7.00, om: 48.3, w: 29.1, L0: 252.25, period: .2408, R: 2440, tilt: .03, ang: 2.0 },
  { id: 'venus', name: '金星', en: 'Venus', model: 'venus_12103.glb', color: '#e8cf9a',
    a: .723, e: .0068, i: 3.39, om: 76.7, w: 54.9, L0: 181.98, period: .6152, R: 6052, tilt: 177.4, ang: 3.0 },
  { id: 'earth', name: '地球', en: 'Earth', model: 'earth_12756.glb', color: '#7fb6ff',
    a: 1.0, e: .0167, i: 0, om: 0, w: 102.9, L0: 100.46, period: 1, R: 6371, tilt: 23.44, ang: 4.2 },
  { id: 'mars', name: '火星', en: 'Mars', model: 'mars.jpg', color: '#e08a5a', tex: true,
    a: 1.524, e: .0934, i: 1.85, om: 49.6, w: 286.5, L0: 355.45, period: 1.8808, R: 3390, tilt: 25.19, ang: 2.6 },
  { id: 'jupiter', name: '木星', en: 'Jupiter', model: 'jupiter_142984.glb', color: '#d9b08c',
    a: 5.203, e: .0489, i: 1.30, om: 100.5, w: 273.9, L0: 34.40, period: 11.862, R: 69911, tilt: 3.13, ang: 3.6 },
  { id: 'saturn', name: '土星', en: 'Saturn', model: 'saturn_120536.glb', color: '#e6d3a8',
    a: 9.537, e: .0565, i: 2.49, om: 113.7, w: 339.4, L0: 50.08, period: 29.457, R: 58232, tilt: 26.73, ang: 4.4 },
  { id: 'uranus', name: '天王星', en: 'Uranus', model: 'uranus_51118.glb', color: '#9fe6e8',
    a: 19.19, e: .0463, i: .77, om: 74.0, w: 96.9, L0: 314.04, period: 84.011, R: 25362, tilt: 97.77, ang: 2.2 },
  { id: 'neptune', name: '海王星', en: 'Neptune', model: 'neptune_49528.glb', color: '#6f9dff',
    a: 30.07, e: .0086, i: 1.77, om: 131.8, w: 273.2, L0: 304.88, period: 164.79, R: 24622, tilt: 28.32, ang: 2.2 }
];


export function daysSinceJ2000(date = new Date()) {
  return date.getTime() / 86400000 + 2440587.5 - 2451545.0;
}

// 由平近点角解开普勒方程，返回黄道坐标 [x, y, z]（AU）
export function orbitPoint(p, days) {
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
  return [
    r * (co * cu - so * su * ci),
    r * (co * su * ci + so * cu),
    r * su * si
  ];
}

function normPi(a) {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
}

// 从地球（月球近似）看：相对太阳的黄经差（距角）与黄纬
export function skyElongations(days) {
  const earth = orbitPoint(ORBITS[2], days);
  const sunLon = Math.atan2(earth[1], earth[0]) + Math.PI;
  return ORBITS.map(p => {
    if (p.id === 'earth') return { ...p, elong: Math.PI, lat: 0 };
    const o = orbitPoint(p, days);
    const dx = o[0] - earth[0], dy = o[1] - earth[1], dz = o[2] - earth[2];
    const r = Math.hypot(dx, dy, dz) || 1;
    const lon = Math.atan2(dy, dx);
    const lat = Math.asin(Math.max(-1, Math.min(1, dz / r)));
    return { ...p, elong: normPi(lon - sunLon), lat };
  });
}

// ===== 真实月心天球坐标：行星/太阳的赤经赤纬与角距 =====
const AU = 149597870.7;
const OBL = 23.4392911 * D2R;

function moonGeo(days) {
  const T = days / 36525;
  const Lp = (218.3164477 + 481267.88123421 * T - .0015786 * T * T) * D2R;
  const D = (297.8501921 + 445267.1114034 * T - .0018819 * T * T) * D2R;
  const M = (357.5291092 + 35999.0502909 * T - .0001536 * T * T) * D2R;
  const Mp = (134.9633964 + 477198.8675055 * T + .0087414 * T * T) * D2R;
  const F = (93.2720950 + 483202.0175233 * T - .0036539 * T * T) * D2R;
  const dl = 6.289 * Math.sin(Mp) + 1.274 * Math.sin(2 * D - Mp) + .658 * Math.sin(2 * D)
    + .214 * Math.sin(2 * Mp) - .186 * Math.sin(M) - .114 * Math.sin(2 * F)
    + .059 * Math.sin(2 * D - 2 * Mp) + .057 * Math.sin(2 * D - M - Mp)
    + .053 * Math.sin(2 * D + Mp) + .046 * Math.sin(2 * D - M)
    - .041 * Math.sin(M - Mp) - .035 * Math.sin(D) - .031 * Math.sin(M + Mp)
    - .015 * Math.sin(2 * D - 2 * F) + .011 * Math.sin(Mp - 2 * F);
  const db = 5.128 * Math.sin(F) + .281 * Math.sin(Mp + F) + .278 * Math.sin(Mp - F)
    + .173 * Math.sin(2 * D - F) + .055 * Math.sin(2 * D - Mp + F)
    + .046 * Math.sin(2 * D - Mp - F) + .033 * Math.sin(2 * D + F)
    + .017 * Math.sin(2 * Mp + F);
  const rkm = 385000.56 - 20905 * Math.cos(Mp) - 3699 * Math.cos(2 * D - Mp)
    - 2956 * Math.cos(2 * D) - 570 * Math.cos(2 * Mp) + 246 * Math.cos(2 * Mp - 2 * D)
    - 205 * Math.cos(M - 2 * D) - 171 * Math.cos(Mp + 2 * D)
    - 152 * Math.cos(Mp + M - 2 * D);
  const lon = Lp + dl * D2R, lat = db * D2R, r = rkm / AU;
  return [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat)];
}

function eclToEq(v) {
  return [v[0], v[1] * Math.cos(OBL) - v[2] * Math.sin(OBL), v[1] * Math.sin(OBL) + v[2] * Math.cos(OBL)];
}

// 从月球中心看某方向：赤经、赤纬、距离(AU)
function dirInfo(v) {
  const eq = eclToEq(v);
  const r = Math.hypot(eq[0], eq[1], eq[2]);
  return { ra: Math.atan2(eq[1], eq[0]), dec: Math.asin(eq[2] / r), dist: r };
}

export function skyView(days) {
  const earth = orbitPoint(ORBITS[2], days);
  const mg = moonGeo(days);
  const moon = [earth[0] + mg[0], earth[1] + mg[1], earth[2] + mg[2]];
  const bodies = [];
  for (const p of ORBITS) {
    const o = orbitPoint(p, days);
    const v = [o[0] - moon[0], o[1] - moon[1], o[2] - moon[2]];
    const info = dirInfo(v);
    bodies.push({ ...p, ...info, angReal: 2 * Math.atan(p.R / (info.dist * AU)) / D2R });
  }
  const sun = dirInfo([-moon[0], -moon[1], -moon[2]]);
  return { bodies, sun, moon };
}

// 赤经赤纬 -> 地平高度/方位（方位从北向东）
export function altAz(ra, dec, latDeg, hourAngle) {
  const phi = latDeg * D2R, H = hourAngle;
  const sinAlt = Math.sin(dec) * Math.sin(phi) + Math.cos(dec) * Math.cos(phi) * Math.cos(H);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
  const east = -Math.cos(dec) * Math.sin(H);
  const north = Math.sin(dec) * Math.cos(phi) - Math.cos(dec) * Math.cos(H) * Math.sin(phi);
  let az = Math.atan2(east, north); if (az < 0) az += TAU;
  return { alt, az };
}
