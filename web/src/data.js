// ---------- 游戏数据：物品 / 配方 / 建筑 / 任务 ----------
export const SITE_RESOURCE_NAME = {
  ice: '水冰', helium3: '氦-3', titanium: '钛铁矿', sample: '岩样'
};

export const ITEMS = {
  regolith:   { name: '月壤',   icon: '壤', color: '#9c9a92', kind: 'res', desc: '细粒风化层，含氧、硅、铝，是月面工业的基础原料。' },
  ilmenite:   { name: '钛铁矿', icon: '钛', color: '#6d6a63', kind: 'res', desc: '富含铁与钛的矿物，可还原制氧、冶炼合金。' },
  ice:        { name: '水冰',   icon: '冰', color: '#7fd4ff', kind: 'res', desc: '来自永久阴影区的水冰，可制氧、制氢和补给生命维持。' },
  helium3:    { name: '氦-3',   icon: '氦', color: '#ffd36b', kind: 'res', desc: '太阳风注入月壤的稀有同位素，聚变燃料的潜在来源。' },
  sample:     { name: '岩样',   icon: '岩', color: '#c8b79a', kind: 'res', desc: '具有地质信息的岩石样本，任务交付物。' },
  rareEarth:  { name: '稀土',   icon: '稀', color: '#c79bff', kind: 'res', desc: '用于制造高密度电子元件。' },
  basalt:     { name: '玄武岩', icon: '玄', color: '#5c5f63', kind: 'res', desc: '月海熔岩冷却形成的细粒火山岩，可拉制玄武岩纤维。' },
  anorthosite:{ name: '斜长岩', icon: '斜', color: '#bfc3c9', kind: 'res', desc: '明亮的高地原始月壳岩石，记录月球早期岩浆洋历史。' },
  aluminum:   { name: '铝',     icon: '铝', color: '#cfd6dd', kind: 'mat', desc: '由月壤冶炼得到的结构金属。' },
  silicon:    { name: '硅',     icon: '硅', color: '#8fa3b8', kind: 'mat', desc: '光伏电池与芯片的原料。' },
  alloy:      { name: '合金',   icon: '合', color: '#b9c2cc', kind: 'mat', desc: '铝钛合金，用于承力结构与钻具。' },
  circuit:    { name: '电路',   icon: '路', color: '#7cf0c0', kind: 'mat', desc: '月面级控制电路板。' },
  glass:      { name: '月壤玻璃', icon: '玻', color: '#9fd7d2', kind: 'mat', desc: '微波烧结月壤得到的玻璃陶瓷，可做窗片与绝缘件。' },
  ceramic:    { name: '陶瓷',   icon: '陶', color: '#d8cfc0', kind: 'mat', desc: '烧结成型的耐高温陶瓷，用于钻头与隔热层。' },
  battery:    { name: '电池',   icon: '电', color: '#ffb545', kind: 'mat', desc: '高能量密度储能单元。' },
  o2can:      { name: '氧气罐', icon: '氧', color: '#8fe7ff', kind: 'use', desc: '便携氧气补充，恢复 35% 生命维持。' },
  batpack:    { name: '电池包', icon: '充', color: '#ffd166', kind: 'use', desc: '便携电源，恢复 40% 电量。' },
  repairkit:  { name: '维修包', icon: '修', color: '#ff9a7a', kind: 'use', desc: '修补宇航服，恢复 30% 完整度。' },
  flare:      { name: '信号弹', icon: '焰', color: '#ff6b6b', kind: 'use', desc: '照亮周围 30 米，持续 90 秒。' },
  flag:       { name: '旗帜',   icon: '旗', color: '#ffffff', kind: 'use', desc: '在月面留下人类存在的标记。' },
  camera:     { name: '相机',   icon: '摄', color: '#9ad0ff', kind: 'tool', desc: '拍摄月面与地球合影，完成任务记录。' },
  scanner:    { name: '扫描仪', icon: '扫', color: '#6fd6ff', kind: 'tool', desc: '脉冲扫描周围资源点，标记 120 米内的目标。' },
  drill:      { name: '钻机',   icon: '钻', color: '#ffb545', kind: 'tool', desc: '钻取岩芯与深层资源，采集速度 +120%。' },
  corebit:    { name: '金刚石钻头', icon: '芯', color: '#e8e2c9', kind: 'tool', equip: true, desc: '装备后采集速度 +60%，每次多采 1 份。' },
  oxypack:    { name: '便携制氧器', icon: '制', color: '#8fe7ff', kind: 'tool', equip: true, desc: '装备后氧气消耗 -25%，可与制氧站叠加。' },
  solarpack:  { name: '折叠太阳能板', icon: '光', color: '#ffd166', kind: 'tool', equip: true, desc: '装备后月昼自动充电 +0.5%/秒。' },
  samplebox:  { name: '样品箱',  icon: '箱', color: '#b98b5e', kind: 'tool', equip: true, desc: '装备后携带上限 +12 单位。' },
  lamp:       { name: '照明灯',  icon: '灯', color: '#ffe7b2', kind: 'use', place: true, desc: '放置在月面，提供 40 米范围照明，持续到下次月夜。' },
  medkit:     { name: '急救包',  icon: '医', color: '#ff9a9a', kind: 'use', desc: '恢复体温与宇航服完整度，各 +35%。' },
  thermo:     { name: '保温毯',  icon: '暖', color: '#ffb27a', kind: 'use', desc: '短时提升保温，体温 +45%，消耗 8% 电量。' },
  pick:       { name: '采样锤', icon: '锤', color: '#c9a36b', kind: 'tool', desc: '敲取岩石样本的基础工具。' },
  roverkit:   { name: '月球车', icon: '车', color: '#8fe3ff', kind: 'use', desc: '六轮加压月球车，可在月面驾驶，携带物资与氧气。' },
};

export const RECIPES = [
  { id: 'aluminum', out: 'aluminum', n: 1, cost: { regolith: 3 }, time: 6, name: '冶炼铝' },
  { id: 'silicon', out: 'silicon', n: 1, cost: { regolith: 3 }, time: 6, name: '提纯硅' },
  { id: 'alloy', out: 'alloy', n: 1, cost: { aluminum: 2, ilmenite: 1 }, time: 8, name: '冶炼铝钛合金' },
  { id: 'circuit', out: 'circuit', n: 1, cost: { silicon: 1, rareEarth: 1 }, time: 8, name: '印制电路板' },
  { id: 'battery', out: 'battery', n: 1, cost: { alloy: 1, rareEarth: 1, ice: 1 }, time: 9, name: '组装电池' },
  { id: 'o2can', out: 'o2can', n: 1, cost: { ice: 1, aluminum: 1 }, time: 5, name: '电解制氧罐' },
  { id: 'batpack', out: 'batpack', n: 1, cost: { battery: 1, aluminum: 1 }, time: 5, name: '便携电池包' },
  { id: 'repairkit', out: 'repairkit', n: 1, cost: { alloy: 1, circuit: 1 }, time: 6, name: '宇航服维修包' },
  { id: 'flare', out: 'flare', n: 2, cost: { aluminum: 1, ice: 1 }, time: 3, name: '信号照明弹' },
  { id: 'flag', out: 'flag', n: 1, cost: { aluminum: 2, regolith: 1 }, time: 4, name: '月面旗帜' },
  { id: 'camera', out: 'camera', n: 1, cost: { circuit: 1, aluminum: 1 }, time: 6, name: '月面相机' },
  { id: 'pick', out: 'pick', n: 1, cost: { alloy: 1, regolith: 2 }, time: 4, name: '采样锤' },
  { id: 'roverkit', out: 'roverkit', n: 1, cost: { regolith: 8, aluminum: 5, battery: 1 }, time: 10, name: '月球车' },
  { id: 'drill', out: 'drill', n: 1, cost: { alloy: 2, circuit: 1, aluminum: 2 }, time: 8, name: '手持钻机' },
  { id: 'glass', out: 'glass', n: 1, cost: { regolith: 2 }, time: 4, name: '烧结月壤玻璃' },
  { id: 'ceramic', out: 'ceramic', n: 1, cost: { regolith: 2, aluminum: 1 }, time: 5, name: '烧结陶瓷' },
  { id: 'corebit', out: 'corebit', n: 1, cost: { alloy: 1, ceramic: 2 }, time: 8, name: '金刚石钻头' },
  { id: 'oxypack', out: 'oxypack', n: 1, cost: { ice: 1, aluminum: 1, circuit: 1 }, time: 6, name: '便携制氧器' },
  { id: 'solarpack', out: 'solarpack', n: 1, cost: { silicon: 2, aluminum: 1, circuit: 1 }, time: 8, name: '折叠太阳能板' },
  { id: 'samplebox', out: 'samplebox', n: 1, cost: { aluminum: 2, ceramic: 1 }, time: 5, name: '样品箱' },
  { id: 'lamp', out: 'lamp', n: 1, cost: { aluminum: 1, battery: 1, circuit: 1 }, time: 5, name: '月面照明灯' },
  { id: 'medkit', out: 'medkit', n: 1, cost: { ice: 1, aluminum: 1, circuit: 1 }, time: 6, name: '急救包' },
  { id: 'thermo', out: 'thermo', n: 1, cost: { aluminum: 1, glass: 1 }, time: 4, name: '保温毯' },
];

export const BUILDINGS = {
  solar:    { name: '太阳能阵列', icon: '阳', cost: { regolith: 6, silicon: 2, aluminum: 2 }, time: 10, desc: '月昼发电 1.2 kW，夜间停止输出。', power: 1.2, size: [4.2, 0.4, 2.6] },
  batterybank: { name: '储能电站', icon: '储', cost: { battery: 2, aluminum: 3 }, time: 10, desc: '储能上限 +60%，夜间为基地供电。', storage: 60, size: [2.4, 1.2, 2.4] },
  o2plant:  { name: '制氧站', icon: '氧', cost: { ilmenite: 4, aluminum: 3, circuit: 1 }, time: 12, desc: '还原钛铁矿制氧，为基地补给氧气。', o2: 0.9, size: [2.2, 3.4, 2.2] },
  habitat:  { name: '居住舱', icon: '舱', cost: { regolith: 10, aluminum: 6, alloy: 2 }, time: 16, desc: '增压舱体，靠近可补氧、保温并恢复体力。', size: [5.2, 2.6, 4.2] },
  storage:  { name: '物资仓', icon: '仓', cost: { regolith: 4, aluminum: 2 }, time: 8, desc: '携带上限 +25 单位。', cap: 25, size: [2.6, 1.8, 2.0] },
  drillrig: { name: '钻探平台', icon: '钻', cost: { alloy: 3, circuit: 2, aluminum: 3 }, time: 14, desc: '自动钻取月壤与钛铁矿，每 40 秒产出一次。', size: [2.2, 4.2, 2.2] },
  comms:    { name: '通讯天线', icon: '讯', cost: { circuit: 3, aluminum: 4, alloy: 2 }, time: 15, desc: '建立与地球的通讯链路，完成任务必需。', size: [3.0, 4.6, 3.0] },
  greenhouse:{ name: '生态舱', icon: '生', cost: { regolith: 6, ice: 4, circuit: 1 }, time: 14, desc: '利用水冰与光照培养植物，缓慢补充氧气。', o2: 0.4, size: [3.6, 2.2, 3.6] },
  beacon:   { name: '导航信标', icon: '标', cost: { circuit: 1, aluminum: 2 }, time: 6, desc: '在月面标记航线，可在任意位置放置。', size: [0.6, 3.0, 0.6] },
  rover:    { name: '月球车', icon: '车', cost: { alloy: 6, circuit: 3, battery: 2 }, time: 18, desc: '六轮驱动，可驾驶并携带物资。', size: [3.6, 2.0, 2.4] },
};

export const MISSION_TEMPLATES = (site) => {
  const resName = SITE_RESOURCE_NAME[site.resource] || '岩样';
  return [
    { id: 'm1', title: '出舱评估', desc: '使用扫描仪，标记 3 个资源点', target: 3 },
    { id: 'm2', title: '月壤采样', desc: '采集 8 份月壤', target: 8 },
    { id: 'm3', title: '建立电力', desc: '建造一座太阳能阵列', target: 1 },
    { id: 'm4', title: '生命维持', desc: '建造制氧站并补充氧气', target: 1 },
    { id: 'm5', title: `科学样本：${resName}`, desc: `采集 3 份${resName}`, target: 3 },
    { id: 'm6', title: '地质勘探', desc: `抵达「${site.target.name}」并完成拍照`, target: 1 },
    { id: 'm7', title: '月夜生存', desc: '在月夜中存活，保持宇航服完整', target: 1 },
    { id: 'm8', title: '建立通讯', desc: '建造通讯天线并放置导航信标', target: 2 },
    { id: 'm9', title: '返回着陆器', desc: '携带样本返回着陆器，提交任务', target: 1 },
  ];
};

export const TIPS = [
  '月球重力仅为地球的 1/6，跳跃会更慢、更远。',
  '月昼约 14 个地球日，月夜同样漫长，太阳能会停止输出。',
  '靠近着陆器或居住舱可以补充氧气与电量。',
  '在永久阴影坑中才可能找到水冰。',
  '氦-3 富集于月海玄武岩月壤中。',
  '钛铁矿可以用氢气或碳还原制氧。',
];

export const CREDITS = [
  ['月球全球模型', 'NASA SVS《Moon 3D Models for Web, AR, and Animation》(2026)，moon_small.glb'],
  ['月面地形', 'NASA LRO LOLA / SELENE Kaguya TC 合并高程 SLDEM2015，约 59 m/像素（USGS Astrogeology 分发）'],
  ['月面影像', 'NASA LRO LROC WAC 彩色月面图 4K（NASA SVS CGI Moon Kit）'],
  ['地球影像', 'NASA Apollo 17「Blue Marble」AS17-148-22727（1972）'],
];
