---
title: "AI 视频制作工具指南：代码动画、音乐、素材与术语"
description: "按作品需求选择 AI 视频制作工具，了解 HTML、Canvas、Three.js、音乐与素材来源，并核对成本、许可和隐私边界。"
---

# 工具、术语与来源

工具选择以**作品需要、学习门槛、运行成本、许可条件和隐私风险**为准，不存在一款工具适合所有人。价格和服务能力会变，使用前查看原厂最新页面。

## 先从不需要视频模型的工具开始

| 需求 | 可以先试 | 备注 |
| --- | --- | --- |
| 写结构、提纲、镜头说明 | 任一你已在使用的文本模型，或人工写作 | 不要求模型生成媒体；事实仍需查证 |
| 网页文字动画 | HTML / CSS | 浏览器原生能力，不需要 3D |
| 图表、线条和图标 | SVG | 文字清楚，静态和简单动画都适合 |
| 粒子、像素画、音频响应 | Canvas 2D + Web Audio API | 本仓库 Demo 使用这个路线 |
| 浏览器 3D 场景 | Three.js | 开源 JavaScript 3D 库；需自己搭场景 |
| 程序化时间线渲染 | Remotion | React 视频框架；详读商业许可 |
| 拼接、字幕、调音、转格式 | 你熟悉的视频剪辑软件 | 发布前仍需人工校验 |

## 视频模型：只补代码不擅长的镜头

视频生成适合需要真实运动、演员表演、复杂环境氛围的少数镜头；字幕、图表、时间线、UI 和精确文字通常留给代码或剪辑软件。

如果想试开源视频模型，可从 [Wan Video 官方 GitHub](https://github.com/Wan-Video/Wan2.2)了解项目本身。开源权重不代表本机运行不花钱：模型规模、显存、显卡、推理时间、存储和优化方式都影响体验；先读官方安装说明和 License，再做低分辨率小样。

如果选托管服务，先比较并记录：每次生成价格/点数、最长时长、输出尺寸、商用条款、输入素材保留政策、可用地区，以及是否能导出无水印素材。价格页变化快，本站不复制未经核对的价格。

本教程**不以 Seedance 为主流程**。具体案例文章里若提到别的商业服务，只用于说明案例背景；不代表本站背书或保证工具可用。

## 术语小词典

- **Canvas**：浏览器的一块位图画布，JavaScript 可以不断重画它。
- **SVG**：可缩放矢量图，适合路径、图标、文字和图表。
- **Three.js**：用 JavaScript 创建浏览器 3D 场景的库；不是生成式视频模型。
- **Web Audio API**：浏览器音频接口，可读取音频特征并驱动画面。
- **帧（frame）**：视频中的一张画面；24 fps 表示每秒 24 帧。
- **关键帧**：动画的起点/终点状态，中间变化由程序或软件补出。
- **图生视频（I2V）**：用图片和文字提示生成短视频片段。
- **生成额度**：视频/图片服务按积分、次数、秒数或订阅配额计算的服务成本；与 LLM 文本 token 不一定同一个计费单位。
- **WebM / MP4**：视频容器格式；编码器、音频轨和平台支持也会影响能否播放。
- **Remotion**：用 React 组织视频内容和渲染的工具；使用前核对许可。

## 一手文档和案例来源

### 本站相关技术

- [Three.js 官方文档](https://threejs.org/docs/)与[官方手册](https://threejs.org/manual/)
- [Three.js 官方 GitHub](https://github.com/mrdoob/three.js)
- [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [MDN MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)
- [MDN Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Remotion 官方仓库与许可入口](https://github.com/remotion-dev/remotion)
- [VitePress 文档](https://vitepress.dev/)
- [Wan Video 官方仓库](https://github.com/Wan-Video/Wan2.2)

### 本站案例

- [抖音 Vibe 知识大赏活动介绍](https://www.douyin.com/video/7699477425143975423)（平台视频页面）
- [抖音知识活动回顾](https://www.douyin.com/video/7701282040913661211)（平台视频页面）
- [21 世纪经济报道：《纸手机》幕后故事](https://m.21jingji.com/article/20260404/herald/1ad3f3ef9c609cfee8103619c1bbc029.html)
- [36 氪：2026 年上半年 AI 视频观察](https://m.36kr.com/p/3893827784194564)
- [Codrops：Three.js 音乐可视化实践](https://tympanus.net/codrops/2025/06/18/coding-a-3d-audio-visualizer-with-three-js-gsap-web-audio-api/)
- [arXiv：AutoMV 论文和版本记录](https://arxiv.org/abs/2512.12196)

## 每次启用一个新工具前

1. 从官方文档确认功能、地区和系统要求。
2. 阅读数据保留、训练使用、内容授权和商用许可条款。
3. 核对它的收费单位，分清文本 token、图像次数、视频秒数、GPU 时长与订阅额度。
4. 用非敏感的小素材做测试，保存素材来源和生成记录。
5. 确认退出/删除路径、输出文件位置和是否会自动公开。

遇到工具更新时，欢迎提交补充来源和日期；请优先提交官方文档、论文或可靠媒体的原始链接，而不是只贴搜索摘要。
