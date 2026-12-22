# 月面前哨 · Lunar Outpost

一款跑在真实月球数据上的 3D 月面探索生存游戏。选择人类真实着陆过的月面地点，在 NASA LRO / LOLA 实测高程上建立前哨站，采集资源、合成材料、熬过月夜，并在月面天空里按**设备当前真实日期与时间**看到太阳、地球和八大行星。

- **Web 版**：纯静态文件，打开 `web/index.html` 即可（也可用任意静态服务器）
- **Android 版**：单 Activity WebView 壳，全部资源离线内嵌，无需联网

![实时天象](docs/screenshots/01-sky-earth.png)
![月面与矿点](docs/screenshots/04-surface-ore.png)

---

## 特性

### 真实月面

| 项目 | 数据来源 | 精度 / 规格 |
| --- | --- | --- |
| 月面地形 | NASA LRO LOLA / SELENE Kaguya TC 合并高程 SLDEM2015（USGS Astrogeology 分发） | 512×512 网格覆盖 30 km，约 59 m/格；16 位有符号相对高程 |
| 月面底图 | NASA LRO LROC WAC 彩色月面图（NASA SVS CGI Moon Kit） | 2048×1024 等距圆柱投影 |
| 全球模型 | NASA SVS《Moon 3D Models for Web, AR, and Animation》`moon_small.glb` | 主菜单可拖动查看的 3D 月球 |
| 细节层 | 程序化月壤颗粒贴图 + 由 DEM 计算的法线 / 坡度遮蔽 / LROC 反照率 | 补充而非替代真实高程几何 |

地形不是随机生成：每个站点的 `.dem` 文件就是该区域截取的真实 SLDEM2015 高程数据。渲染时叠加了月球曲率与坡度遮蔽。

### 真实的月面天空

- `src/planets.js` 用 J2000 轨道根数解开普勒方程，再叠加月球地心黄经、黄纬、距离，得到各天体在月心天球上的位置。
- 由着陆点经纬度和地方恒星时换算为地平高度与方位角；地平线以下自动隐藏。
- 默认读取设备当前时间，按着陆点经度换算地方太阳时；日期每天推进，无需手动设置。
- 行星受光面由单独的平行光按太阳方向照亮，太阳落到地平线下时行星相位依然正确。
- 行星自转按真实自转周期压缩到游戏内时间（地球 23.93 h、火星 24.62 h、木星 9.92 h、金星逆行 243 d、水星 58.6 d）。
- “公转演示”可让月球绕地球公转并改变日期，正常模式下不加速。

![地球特写](docs/screenshots/02-earth-closeup.png)

### 实机截图（v3.0）

| 月面与氦-3 矿点（新宇航员 / 着陆器 / 任务指引） | 建造预览（绿色幽灵模型） |
| --- | --- |
| ![月面](docs/screenshots/04-surface-ore.png) | ![建造预览](docs/screenshots/08-placement.png) |
| **月球车（第三人称跟随镜头）** | **月夜车灯自动开启** |
| ![月球车](docs/screenshots/06-rover.png) | ![月夜车灯](docs/screenshots/07-rover-night.png) |
| **仰望地球（点星星空）** | **设置面板** |
| ![仰望地球](docs/screenshots/01-sky-earth.png) | ![设置](docs/screenshots/09-settings.png) |

### 行星材质

- 球体网格 256×128 段
- 4K/8K 源图降采样：地球（Blue Marble + 云层 + 夜灯 + 法线 + 大气）、木星（Hubble 全球图）、火星（Viking）、水星（MESSENGER）、金星（Magellan 雷达）、土星（Cassini + 环）、太阳
- 天王星 / 海王星使用 Voyager 2 公开 2K 图（公开数据上限）
- 大图按需加载，切换行星时释放上一颗 4K 贴图控制显存

### 着陆区

- 30 个真实软着陆 / 采样任务着陆点：Apollo 11–17、Luna 9/13/16/17/20/21/24、Surveyor 1–7、嫦娥三号/四号/五号/六号、SLIM 等
- 全屏 2:1 等距圆柱投影月面地图，支持 1–8× 滚轮/双指缩放与拖动
- 每个站点常驻中文名，附 23 个真实月面地形名（静海、澄海、雨海、第谷坑、哥白尼坑等）
- 点击站点查看坐标、高程、地形范围、特征资源与任务介绍

![着陆区](docs/screenshots/03-landing-map.png)

### 玩法

- 第一人称 / 第三人称切换，月面低重力移动、喷气推进
- 8 类资源节点：月壤、钛铁矿、水冰、氦-3、岩样、稀土、玄武岩、斜长岩；着陆器附近固定 4 个引导矿点
- 采集 → 合成 → 建造：太阳能阵列、储能电站、制氧站、居住舱、物资仓、钻探平台、通讯天线、生态舱、导航信标、月球车
- 氧气、电量、体温、宇航服完整度四项生存指标；月夜温度低、太阳能停止发电
- 任务链：出舱评估、月壤采样、建立电力、生命维持、科学样本、地质勘探、月夜生存、建立通讯、返回着陆器
- 月球车：开局可部署，靠近按 E 驾驶；W/S 加速、刹车与倒车（带惯性），A/D 转向，六轮独立贴地与滚动，车头双聚光灯在月夜自动开启，行驶消耗电量；合成台也可制造
- 建造预览：选好建筑后出现可旋转的半透明幽灵模型，绿色可放 / 红色不可放并给出原因，R 旋转 45°，回车确认，Esc 取消
- 月夜休眠：月夜在着陆器或居住舱按 E 可休眠至月出（需要电量 ≥ 8），黑场过渡后直接到月昼
- 月面天空：4200→7000 颗按星等与色温着色的真实点星星空（含银河带），窄视场（望远镜视角）下依然保留；银河底图仅在广角显示
- 视界提示：接近 ±9.4 km 地形边界时会弹出提醒
- 设置面板（主菜单与暂停菜单，或游戏中按 P）：画质档位（高/中/低）、音量、视角灵敏度、反转纵向视角、界面按钮不透明度；帧率过低时自动逐级降低渲染分辨率
- 自动存档（localStorage）；开始新任务前会弹确认，不会静默覆盖进度；存档损坏时回退到上一份备份

### 彩蛋：作弊器

首页隐藏入口，需要手动解锁：

1. 在首页连续点击标题“月面前哨” 5 下（每下间隔不超过 1.4 秒）
2. 在输入框输入：`这个游戏是最棒的`
3. 首页出现“作弊器”按钮

可修改氧气、电量、体温、宇航服、喷气燃料、时间倍速（0.25×–240×，1× 即真实时间），以及无限氧气、无限电量、无敌模式、全资源 +50、补满生命维持。解锁状态与数值保存在 localStorage。

### v3.0 更新摘要

- 修复时间倍速只改显示不改天象时钟的问题；倍速跨存档保存，旧存档里被误存的 30× 自动迁移回 1×
- 修复开始新任务直接覆盖唯一存档的问题（先确认并备份旧档）
- 修复月球车模型车头朝后（车灯照向车尾）的问题
- 任务面板默认收起，可展开查看全部 9 步并高亮当前目标；屏幕中央出现指向当前目标的方向箭头与距离
- 设置面板、建造预览、月夜休眠、月球车物理与车灯、矿石/宇航员/着陆器模型重做、真实点星星空（见上）
- 新增 38 项端到端冒烟测试（`npm test`）

![作弊器](docs/screenshots/05-cheat-panel.png)

---

## 运行

### 直接玩 Web 版

```bash
# 方式一：直接打开（file:// 协议，已处理图片加载限制）
open web/index.html

# 方式二：本地静态服务器
python3 -m http.server 8080 --directory web
# 浏览器访问 http://localhost:8080
```

### 操作

| 操作 | 按键 |
| --- | --- |
| 移动 | WASD / 左摇杆 |
| 转向 | 拖动屏幕 |
| 跳跃 | 空格 |
| 喷气推进 | F |
| 采集 / 驾驶 / 补氧 | E |
| 扫描资源点 | Q |
| 建造 | B |
| 背包 | I |
| 地图（可缩放） | M |
| 切换第一 / 第三人称 | V |
| 仰望天空 | 右侧“仰望”按钮，滚轮缩放视场 2.5°–62° |
| 设置 | P（或主菜单 / 暂停菜单中的“设置”） |
| 驾驶月球车 | W 加速 / S 刹车·倒车 / A·D 转向 / E 下车 |
| 建造预览 | R 旋转 45° / 回车确认 / Esc 取消 |

### 安装 Android 版

仓库不提交构建产物。自行构建后安装 `dist/lunar-outpost.apk`：

```bash
npm install
export ANDROID_HOME=/path/to/android-sdk   # 需要 build-tools 34+ 与 platform android-35
export PATH=/path/to/jdk-17/bin:$PATH
npm run build:apk
adb install dist/lunar-outpost.apk
```

首次构建会在 `android/moon.keystore` 生成自签名密钥（默认口令 `moon123`，可用环境变量 `KEYSTORE / KS_PASS / KEY_PASS / KEY_ALIAS` 覆盖）。

---

## 开发

```bash
npm install          # 安装 three / esbuild / puppeteer-core
npm run build        # 打包 web/src/main.js -> web/bundle.js（IIFE）
npm run serve
```

修改 `web/src` 或 `web/styles.css` 后需要重新 `npm run build` 才会写入 `bundle.js`。

### 测试

```bash
npm test             # 38 项端到端冒烟测试（无头 Chromium + SwiftShader，约 3–4 分钟）
npm run shots        # 重新生成实机截图（输出到 OUT_DIR，默认 /tmp）
```

测试脚本在 `tests/e2e.js`，通过 `window.__LUNAR.tick(秒)` 以固定步长推进模拟时钟，不依赖真实帧率；需要本机有 Chromium（可用 `CHROME=/path/to/chromium` 指定）。

### 目录结构

```
.
├── web/                     # 网页版（也是 APK 内嵌的全部内容）
│   ├── index.html           # 单页结构：启动 / 主菜单 / 着陆图 / HUD / 面板
│   ├── styles.css           # 全部样式
│   ├── bundle.js            # esbuild 产物（由 src 打包）
│   ├── src/
│   │   ├── main.js          # 入口：启动流程、菜单按钮、作弊器
│   │   ├── game.js          # 游戏主循环、状态机、采集/合成/建造、存档
│   │   ├── world.js         # 渲染场景、真实地形、资源节点、天空与行星、月球车
│   │   ├── planets.js       # 轨道根数、开普勒方程、月心天球、地平坐标换算
│   │   ├── data.js          # 物品、配方、建筑、任务、文本
│   │   ├── sites.js         # 30 个着陆点坐标与说明
│   │   ├── ui.js            # 地图、HUD、背包、面板
│   │   └── solar.js         # 太阳系/行星辅助
│   └── assets/              # 离线内嵌的全部数据与贴图
│       ├── moon.glb         # NASA SVS 月球 3D 模型
│       ├── moon_map.jpg     # LROC 月面底图
│       ├── starmap.jpg      # ESO 银河全景星图
│       ├── sites/*.dem      # 30 个站点的 SLDEM2015 相对高程（512×512 int16）
│       ├── planets/         # 行星低清启动贴图
│       └── planets_hd/      # 行星 4K/2K 贴图与土星环
├── android/                 # Android WebView 壳源码（不含 assets，由脚本同步）
│   ├── AndroidManifest.xml
│   ├── res/
│   └── src/com/lunar/outpost/MainActivity.java
├── scripts/
│   ├── build-web.sh
│   └── build-apk.sh
├── tests/
│   ├── e2e.js               # 38 项端到端冒烟测试（npm test）
│   └── screenshots.js       # 实机截图脚本（npm run shots）
├── docs/screenshots/
├── LICENSE
├── ASSETS.md
└── package.json
```

### 技术栈

- Three.js 0.160（WebGL）
- esbuild 0.20（打包为单文件 IIFE，兼容 `file://`）
- Android WebView + aapt2 / d8 / zipalign / apksigner
- 无后端、无网络请求，全部资源随包分发

---

## 数据真实性说明与已知限制

- 站点地形是**真实** SLDEM2015 高程，但公开版本约 59 m/格，30 km 范围；更细的 1–2 m 地形需要按站点抓取 LROC NAC 立体像对，本项目未包含。
- 月面全局底图为 LROC WAC 降采样至 2048×1024，在 1× 全图下清晰，放大到 4× 以上会变软。
- 地球真实视直径约 1.9°；游戏内默认仰望视场 12°，接近阿波罗地出照片的长焦构图，同时保留 2.5°–62° 缩放。
- 行星贴图并非全部原生 8K：土星环、天王星、海王星等受公开数据上限限制为 2K 或更低。
- 资源节点的位置是按站点随机种子在真实地形上分布的**游戏内容**，不是实际探明矿藏坐标。
- 点星星空按星等/色温分布在银道坐标带上（含银河带聚集），属于基于真实统计规律的近似，不是逐颗星表（如 Hipparcos/Tycho）的精确复刻。
- 该游戏用于科普与娱乐，不构成任何工程或科研依据。

---

## 许可

- 代码：MIT，见 [LICENSE](LICENSE)
- 第三方数据与贴图：见 [ASSETS.md](ASSETS.md)