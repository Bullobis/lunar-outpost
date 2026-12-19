# 第三方数据与贴图

MIT 许可仅覆盖本仓库的源代码。`web/assets/` 下的数据与贴图来自以下公开来源，版权归原作者，使用时请遵守各自条款。下表为项目内实际使用的素材与来源说明；如原始发布页另有许可声明，以原始页面为准。

## 月面数据

| 文件 | 来源 | 说明 |
| --- | --- | --- |
| `web/assets/sites/*.dem` | NASA LRO LOLA / JAXA SELENE Kaguya TC 合并高程 **SLDEM2015**，USGS Astrogeology 分发 | 截取着陆区周边约 30 km，重采样为 512×512 有符号 16 位相对高程。NASA / JAXA 数据通常属公有领域，使用请署名。 |
| `web/assets/moon_map.jpg`、`moon_map_small.jpg` | NASA LRO **LROC WAC** 彩色月面图（NASA SVS CGI Moon Kit） | 降采样至 2048×1024 / 1024×512。 |
| `web/assets/moon.glb` | NASA SVS《Moon 3D Models for Web, AR, and Animation》 | 官方发布的月球模型。NASA 素材一般不受版权保护，但不得暗示 NASA 对本作背书。 |

## 行星与星空

| 文件 | 来源 | 说明 |
| --- | --- | --- |
| `web/assets/planets_hd/*`（地球、木星、火星、水星、金星、土星、天王星、海王星、太阳） | 主要来自 Solar System Scope（CC BY 4.0，https://www.solarsystemscope.com/textures/）；地球 Blue Marble 为 NASA Visible Earth；木星为 NASA / ESA Hubble 全球图；火星为 NASA Viking；水星为 NASA MESSENGER；金星为 NASA Magellan 雷达图；土星为 NASA Cassini 及环数据；天王星、海王星为 NASA Voyager 2 | 部分经过降采样、压缩与裁切以适配 4K/2K 贴图。Solar System Scope 素材需保留署名（Solar System Scope，CC BY 4.0）。 |
| `web/assets/planets/*` | 同上 | 1K 低清启动贴图。 |
| `web/assets/starmap.jpg` | ESO《The Milky Way Greets Messier 22》全景（ESO / S. Brunier，eso0932a），CC BY 4.0 | 6000×3000 降采样至 4096×2048，并做了亮度调整。 |
| `web/assets/earth_raw.jpg`、`earth.png` | NASA Apollo 17「Blue Marble」AS17-148-22727 | 辅助与界面用图。 |

## 字体与代码

- 界面字体使用系统字体，未内嵌第三方字体文件。
- [Three.js](https://threejs.org/) 0.160，MIT License。
- [esbuild](https://esbuild.github.io/) 0.20，MIT License。
- 3D 模型（着陆器、宇航员、月球车、建筑、矿石）均为 Three.js 基础几何体程序化生成，未使用第三方模型。

## 署名建议

如果你对外分发包含 `web/assets` 的构建，请至少保留：

> Lunar terrain: NASA LRO LOLA / SELENE SLDEM2015. Lunar imagery: NASA LRO LROC WAC.
> Planetary textures: Solar System Scope (CC BY 4.0), NASA Blue Marble / Hubble / Viking / MESSENGER / Magellan / Cassini / Voyager 2.
> Star map: ESO / S. Brunier (CC BY 4.0).