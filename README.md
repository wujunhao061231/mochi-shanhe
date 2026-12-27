# 墨驰山河

一款用 Three.js 制作的国风水墨 3D 街机赛车游戏。开着青花游龙穿过汴京灯市，在剑门蜀道紧贴隔墙漂移，或慢下来沿岷江收集画印。

**[下载墨驰山河 · 十二卷](https://github.com/wujunhao061231/mochi-shanhe/releases/latest/download/mochi-shanhe.html)**　·　**[下载回锋试车场](https://github.com/wujunhao061231/mochi-shanhe/releases/latest/download/huifeng.html)**　·　[版本记录](https://github.com/wujunhao061231/mochi-shanhe/releases)

下载任一 HTML 后，用支持 WebGL 2 的桌面浏览器打开即可离线游玩。推荐启用硬件加速的 Chrome 或 Edge。公开版包含引擎、漂移、碰撞、环境和技能音效，配乐可自行添加。

![青花游龙与五位对手从千里江山起跑](docs/race.jpg)

## 第一场比赛

从「开始游戏」进入选图页，选好模式和画卷，再到车库从 96 辆车中选一辆出发。竞速赛与五位电脑车手同场，计时赛可以追逐自己的最快车影，漫游模式可以不限时收集画印。

| 画卷 | 赛道 |
| --- | --- |
| 一至三 | 千里江山 · 汴京灯市 · 鸣沙飞天 |
| 四至六 | 长城霁雪 · 富春烟雨 · 黄山丹枫 |
| 七至九 | 剑门蜀道 · 天门云梯 · 刺桐帆影 |
| 十至十二 | 龙脊梯田 · 瓷都窑火 · 岷江分水 |

![大厅中的青花游龙](docs/home.jpg)

### 驾驶

发车后自动给油。键盘和手柄都能用，键位详见大厅的「驾驶指南」。

| 操作 | 键盘 |
| --- | --- |
| 左右转向 | A / D 或 ← / → |
| 漂移 | 空格 + 方向键 |
| 刹车、停稳后倒车 | S 或 ↓ |
| 收油滑行 | X |
| 氮气 | 给油时点按 Shift，消耗当前整槽。小满从 50% 起持续 2 秒，大满 100% 持续 4 秒 |
| 车辆技能 / 副技能 / 拾取的道具 | E / Z / V |
| 切换视角 / 回看 / 暂停 | C / 按住 Q / Esc |

### 在回锋练习隔墙折返

试车场全长 4.26 公里，共 18 个弯。点选地图上的弯号，按 Enter 发车，R 重试。第 1、7、13 弯都是 180° 右发卡。接近红标时同时按住 S、空格和 D，到青标附近松开三键。入弯早了可以先松刹车，放宽半径。出弯时按 Shift 提速。

![回锋赛道与选弯地图](docs/demo.jpg)

## 从源码运行

使用 Node.js 和 npm，项目已在 Node.js 24 上测试。

```sh
git clone https://github.com/wujunhao061231/mochi-shanhe.git
cd mochi-shanhe
npm ci
npm test
npm run build
npm start
```

打开 [墨驰山河](http://127.0.0.1:60687/game/) 或 [回锋试车场](http://127.0.0.1:60687/huifeng/)。设置环境变量 `PORT` 可修改端口。改动源码后重新运行 `npm run build`，刷新网页即可。也可直接打开 `dist/mochi-shanhe.html` 和 `dist/huifeng.html`。

### 调校与回归测试

| 文件 | 用途 |
| --- | --- |
| [handling.js](src/handling.js) · [freeDrive.js](src/freeDrive.js) | 调整极速、侧滑角、深刹折返、回抓与跟车镜头 |
| [liveControls.js](src/liveControls.js) · [physics.js](src/physics.js) | 键盘、手柄输入和比赛物理步进 |
| [track.js](src/track.js) · [journeys](src/journeys/) | 赛道采样、地形与画卷内容 |
| [white](src/white/) | 回锋试车场入口、选弯和驾驶画面 |
| [build.mjs](scripts/build.mjs) | 校验素材与车库数据，打包两个独立网页 |
| [laps.test.mjs](test/laps.test.mjs) | 用固定按键记录逐卷重放，检查能否沿主路无碰撞完赛 |

`npm test` 以 120 Hz 步进，使用第一辆车无辅助跑十二卷。调整操控参数后，如果某条旧路线不再可行，可以先在试车场定位变化，再重新验证该弯的入弯速度和按键时机。

### 自备配乐

将有权使用的 MP3 放到本地的 `local-music/`。大厅用 `lobby.mp3`，十二条赛道按上表顺序用 `theme0.mp3` 至 `theme11.mp3`。运行 `npm run build -- --music` 后直接打开 `dist/mochi-shanhe-local.html`。这个目录和构建产物都已加入 Git 忽略清单。默认构建不读取自备配乐。

## 许可

项目代码沿用 [ISC 许可证](LICENSE)。Three.js、字体和音效采样的来源及许可见[第三方说明](THIRD_PARTY_NOTICES.md)。
