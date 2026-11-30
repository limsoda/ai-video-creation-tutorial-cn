---
title: "代码动画短视频教程：HTML、SVG、Canvas 到 Three.js"
description: "零基础学习用 HTML、SVG、Canvas 和 Three.js 制作可控短视频画面，包含可运行的 Three.js 入门场景与音频响应原理。"
---

# 代码动画入门：HTML 到 Three.js

**Three.js 是做 3D 的 JavaScript 库，不是视频生成 AI**。它让浏览器能画出三维物体、灯光、材质和相机；你写规则，浏览器按规则绘制每一帧。它适合可控的几何、空间、粒子和镜头，不会自动替你写故事或生成真人表演。

如果你完全没写过代码，按下面的顺序学。你可以跳过不需要的层级。

## 五种画面方式怎么选

| 技术 | 把它想成 | 擅长 | 不适合 / 注意 |
| --- | --- | --- | --- |
| HTML + CSS | 排版和移动网页元素 | 标题卡、歌词、按钮、字幕、简单转场 | 复杂形变、成千上万个粒子 |
| SVG | 可以缩放的矢量图纸 | 图表、线条、图标、路径动画 | 复杂实时 3D 场景 |
| Canvas 2D | 一块你每帧都能重画的画布 | 波形、像素风、粒子、几何动画 | 可访问性和逐个编辑不如 HTML |
| Three.js | 浏览器里的 3D 小舞台 | 3D 物体、相机、光照、空间粒子 | 需要学场景/相机/材质；低性能设备需降负载 |
| Remotion | 用 React 写时间线和画面 | 字幕、数据视频、可重复逐帧渲染 | 学习成本更高；使用前核对许可和商业条款 |

**推荐默认**：先用 HTML/SVG；画面确实要随音乐实时绘制时用 Canvas；只有确实需要空间感时上 Three.js。一个好作品不等于代码越复杂越好。

## 浏览器如何把画面变成视频

把动画想成一本会动的画册：每一页是一个画格（frame），每秒快速翻过 24 或 30 页，人眼看到连续运动。

- **播放预览**：浏览器不断调用绘制函数，显示当前画格。
- **Canvas 录制**：浏览器可以把 Canvas 捕捉为实时视频流，再用 `MediaRecorder` 录成 WebM。本站示例采用这个办法。
- **剪辑软件导出**：将 WebM 导入剪辑软件，检查声音和画质，再按平台要求导出 MP4。
- **逐帧渲染**：使用帧编号直接计算画面，适合需要精确时间线的流程；Remotion 就是这类工具之一。

浏览器录屏是实时录制：电脑卡顿、后台切换、音频播放速度都会影响结果。若要严格逐帧、固定帧率输出，选能明确控制帧数的渲染方案，而不是把实时录屏当成电影级渲染器。

## 从 Vite 创建一个最小 Three.js 页面

有 Node.js 的情况下，在终端逐条运行：

```bash
npm create vite@latest my-three-scene -- --template vanilla
cd my-three-scene
npm install
npm install three
npm run dev
```

打开终端打印的本地地址。然后用 VS Code 打开 `my-three-scene` 文件夹，把根目录的 `index.html` **整个替换**为下面的内容（保留入口脚本）：

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>我的第一个 Three.js 场景</title>
    <style>
      html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; }
      canvas { display: block; }
    </style>
  </head>
  <body>
    <canvas id="scene"></canvas>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

再打开 `src/main.js`，把文件内容整个替换为下面的最小 3D 场景并保存。回到浏览器，Vite 通常会自动刷新；如果开发服务器已经停止，再回终端运行 `npm run dev`：

```js
import * as THREE from 'three'

const canvas = document.querySelector('#scene')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setSize(window.innerWidth, window.innerHeight)

const scene = new THREE.Scene()
scene.background = new THREE.Color('#101225')

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
)
camera.position.z = 5

const geometry = new THREE.IcosahedronGeometry(1.25, 1)
const material = new THREE.MeshStandardMaterial({
  color: '#8b7bff',
  roughness: 0.35,
  metalness: 0.15,
  wireframe: true
})
const orb = new THREE.Mesh(geometry, material)
scene.add(orb)
scene.add(new THREE.AmbientLight('#ffffff', 2))

const resize = () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}
window.addEventListener('resize', resize)

const animate = (time) => {
  orb.rotation.x = time * 0.00025
  orb.rotation.y = time * 0.0004
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
```

这段代码只做了一个线框球：`Scene` 是舞台，`Camera` 是观众视角，`Geometry` 是形状，`Material` 是外观，`Renderer` 把舞台画到 Canvas 上。把颜色、旋转速度和形状替换成自己的设计，再加标题与字幕，就已经可以成为一个镜头。

## 让画面响应音乐

Web Audio API 可以分析当前播放声音的频率。将低频能量映射到球体大小，将中高频映射到粒子亮度或颜色。不要让所有东西都一起抖：挑 1–2 个视觉变量，节奏才会清楚。下面是代码片段，不是独立可运行的完整页面；它假设页面里已有名为 `audioElement` 的 `<audio>` 元素。真实项目中应在用户点击后创建 `AudioContext`，这里省略了按钮和音频加载代码。

```js
const audioContext = new AudioContext()
const source = audioContext.createMediaElementSource(audioElement)
const analyser = audioContext.createAnalyser()
analyser.fftSize = 256
source.connect(analyser)
analyser.connect(audioContext.destination)

const bins = new Uint8Array(analyser.frequencyBinCount)
function readBass() {
  analyser.getByteFrequencyData(bins)
  const bass = bins.slice(0, 8).reduce((sum, value) => sum + value, 0) / (8 * 255)
  orb.scale.setScalar(1 + bass * 0.25)
}
```

把 `readBass()` 放到上一节已有的动画循环中，放在 `renderer.render(scene, camera)` 前面：

```js
const animate = (time) => {
  orb.rotation.x = time * 0.00025
  orb.rotation.y = time * 0.0004
  readBass()
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
```

`AudioContext` 必须在用户点击后启动，音频需要实际播放才会有频率数据。完整的音频选择、播放和录制流程见[音乐像素 MV](/guide/music-mv)；刚入门时建议先跑通那个 Demo，不必马上把这段音频分析代码加进 Three.js。

## 给 AI 的代码任务要小、可验收

不要只说“帮我做一个很酷的视频”。可以这样给代码助手：

> 请在现有 `src/main.js` 里，只修改三个东西：背景保持深蓝；中心线框球在低频增强时最多放大 15%；画面右侧留出约 25% 空白给字幕。不要添加依赖、不要联网、不要改录制逻辑。完成后说明改了哪些参数，并告诉我怎样在浏览器检查效果。

当代码助手给出修改后：

1. 看它改了哪些文件，尤其不要直接运行不认识的安装命令。
2. 启动本地页面，调整窗口尺寸并试听。
3. 改一个参数观察差异；如果不了解某段代码，要求逐段解释，不要一次让它重写整个项目。

## 什么时候选 Remotion

当你要按时间点管理多段字幕、镜头和音频，或者要同一模板批量渲染不同文案，Remotion 值得研究。它以 React 组件组织画面，以帧数和时间控制动画，也能进行程序化渲染。

不过，Remotion 有自己的许可和适用条件。个人学习和公开仓库使用前仍应阅读当前许可；商业团队/服务的许可判断不能只看“开源”两个字。本站的首次 Demo 不依赖它。

## 画面要适合竖屏

- 先按 9:16 设计，而不是横屏画好后硬裁。
- 重要字幕放在中间安全区域；平台按钮、标题和评论区可能遮住边缘。
- 一镜一个主要动势；缓慢移动比每个图层都快速闪烁更容易看。
- 用高对比度，并在实际手机尺寸预览。电脑上看清，不代表小屏也清楚。
- 用音乐驱动画面之前，先确定可用音乐和使用授权。

下一步：用附带的[像素 MV Demo](/guide/music-mv)跑通录制流程；想讲知识则继续看[知识短片](/guide/knowledge-short)。
