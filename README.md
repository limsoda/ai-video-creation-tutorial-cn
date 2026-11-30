# AI 视频创作实验室

一个面向零基础创作者的中文教程站：从 AI 辅助研究和脚本，到 HTML / Canvas / Three.js 动效、AI 音乐 MV、AI 短故事和竖屏发布。

**在线阅读：** https://limsoda.github.io/ai-video-creation-tutorial-cn/

## 本站教什么

- 不是 Seedance 使用指南：核心路线是让 AI 协助文字和分镜、代码做可控画面、生成式视频只补少量必要镜头。
- 按需从 HTML/SVG 学到 Canvas 和 Three.js，不要求新手一开始学 3D。
- 有一个不依赖在线模型的 [Canvas 像素 MV Demo](./examples/pixel-mv/)，可用自己的本地音频录制 WebM。
- 收录 Vibe 知识、AI 故事短片和音乐可视化案例，并标出来源和案例边界。
- 有一个[视频灵感收藏夹](./docs/reference/inspiration.md)，可逐步添加你在抖音、小红书、视频号看到的公开作品链接和个人观察。

教程正文在 `docs/` 中，代码示例在 `examples/` 中。外部案例和工具资料以链接引用为主，不把第三方视频或文章复制进仓库。

## 本地预览教程站

需要 Node.js LTS：

```sh
npm ci
npm run docs:dev
```

构建静态网站：

```sh
npm run docs:build
```

构建会在站点根目录生成 `sitemap.xml`。新增教程页时，请在 Markdown frontmatter 中填写准确的 `title` 和 `description`；站点配置会为每页生成 canonical URL 和分享元数据。它们能帮助搜索引擎理解页面，但不保证收录或排名。

## 运行像素 MV 示例

无需安装依赖。进入 `examples/pixel-mv/` 后用现代浏览器打开 `index.html`。如需本地服务器：

```sh
cd examples/pixel-mv
python3 -m http.server 4173
```

打开 `http://localhost:4173`，选择本地音频并点击“录制 WebM”。示例在浏览器本地处理音频，输出 WebM；转成 MP4 后请检查画面、声音和同步。

## 发布和内容边界

案例、工具价格、模型能力和平台政策可能变化。请在使用前回到原始来源核实。生成式模型输出、开源权重和网上可下载素材不自动意味着拥有发布或商业使用权；发布前确认授权、隐私和平台标识要求。

## 贡献

欢迎提交错别字修正、可复现的教程步骤和一手来源。请不要提交密钥、私人素材、未经授权的作品副本或无法核验的流量/费用承诺。

## 致谢

网站结构基于 [vitepress-tutorial-template-cn](https://github.com/limsoda/vitepress-tutorial-template-cn) 改写，使用 VitePress 构建。
