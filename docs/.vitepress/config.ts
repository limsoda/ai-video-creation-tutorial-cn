import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const siteBase = '/ai-video-creation-tutorial-cn/'
const siteUrl = `https://limsoda.github.io${siteBase}`

export default withMermaid(
  defineConfig({
    base: siteBase,
    title: 'AI 视频创作实验室',
    description: '从 AI 脚本、代码动画到短视频发布的中文实战教程',
    lang: 'zh-CN',
    sitemap: {
      hostname: siteUrl
    },
    transformPageData(pageData) {
      const path = pageData.relativePath
        .replace(/index\.md$/, '')
        .replace(/\.md$/, '.html')
      const canonicalUrl = new URL(path, siteUrl).href
      const head = pageData.frontmatter.head ??= []

      head.push(
        ['link', { rel: 'canonical', href: canonicalUrl }],
        ['meta', { property: 'og:type', content: pageData.frontmatter.layout === 'home' ? 'website' : 'article' }],
        ['meta', { property: 'og:title', content: pageData.title }],
        ['meta', { property: 'og:description', content: pageData.description }],
        ['meta', { property: 'og:url', content: canonicalUrl }],
        ['meta', { property: 'og:site_name', content: 'AI 视频创作实验室' }],
        ['meta', { name: 'twitter:card', content: 'summary' }]
      )
    },
    mermaid: {
      theme: 'default'
    },
    themeConfig: {
      search: {
        provider: 'local',
        options: {
          translations: {
            button: {
              buttonText: '搜索',
              buttonAriaLabel: '搜索文档'
            },
            modal: {
              noResultsText: '没有找到相关内容',
              resetButtonTitle: '清除搜索条件',
              footer: {
                selectText: '选择',
                navigateText: '切换',
                closeText: '关闭'
              }
            }
          }
        }
      },
      nav: [
        { text: '首页', link: '/' },
        { text: '开工路线', link: '/guide/start-here' },
        { text: '代码动画', link: '/guide/code-animation' },
        { text: '作品实战', link: '/guide/knowledge-short' },
        { text: '案例与工具', link: '/reference/cases' },
        { text: '灵感收藏夹', link: '/reference/inspiration' },
        { text: '同行项目', link: '/reference/related-projects' }
      ],
      sidebar: [
        {
          text: '开始学习',
          items: [
            { text: '开工路线：先选作品，再选工具', link: '/guide/start-here' },
            { text: '代码动画入门：HTML 到 Three.js', link: '/guide/code-animation' }
          ]
        },
        {
          text: '做出三类作品',
          items: [
            { text: 'Vibe 知识短片', link: '/guide/knowledge-short' },
            { text: 'AI 音乐像素 MV', link: '/guide/music-mv' },
            { text: 'AI 短篇故事', link: '/guide/story-short' },
            { text: '发布、版权与复盘', link: '/guide/publish' }
          ]
        },
        {
          text: '灵感与资料',
          items: [
            { text: '视频灵感收藏夹', link: '/reference/inspiration' },
            { text: '案例与行业观察', link: '/reference/cases' },
            { text: '工具、术语与来源', link: '/reference/tools' },
            { text: '同行项目与友情链接', link: '/reference/related-projects' }
          ]
        }
      ],
      socialLinks: [
        { icon: 'github', link: 'https://github.com/limsoda/ai-video-creation-tutorial-cn' }
      ],
      footer: {
        message: '保持好奇，也要核验事实、尊重版权。',
        copyright: 'AI 视频创作实验室 · 开源教程'
      }
    }
  })
)
