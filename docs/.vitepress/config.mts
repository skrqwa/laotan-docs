import { defineConfig } from 'vitepress'

const base = process.env.VITEPRESS_BASE ?? '/laotan-docs/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '老坛Lab · 公开资料库',
  description: '「老坛Lab」视频配套手册、AI 一键配置 SOP、提示词模板与开源工具资料总入口。免登录即看，一键复制发给 AI。',
  cleanUrls: true,
  srcExclude: ['public/**'],
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#1E56A0' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: '老坛Lab · 公开资料库' }],
    ['meta', { property: 'og:description', content: '视频配套手册、AI 一键配置 SOP 与提示词模板，免登录直读与 PDF 下载。' }],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: '老坛Lab · 资料库',
    nav: [
      { text: '资料总览', link: '/' },
      { text: '最新手册', link: '/guides/antigravity-google-one' },
      { text: '老坛藏图录', link: 'https://skrqwa.github.io/laotan-atlas/' },
      { text: 'Video Style Kit', link: 'https://skrqwa.github.io/video-style-kit-community/' },
    ],
    sidebar: [
      {
        text: '反重力 Antigravity 专题',
        collapsed: false,
        items: [
          { text: '一键调用谷歌会员全家桶（最新）', link: '/guides/antigravity-google-one' },
          { text: '提速省额度 + Gemini 远程协作', link: '/guides/antigravity-speed-mcp' },
          { text: '谷歌反重力进阶 5 个实用习惯', link: '/guides/antigravity-5-habits' },
          { text: '谷歌反重力从 0 到 1 上手指南', link: '/guides/antigravity-0-to-1' },
        ],
      },
      {
        text: '多 AI 协作与组织',
        collapsed: false,
        items: [
          { text: '多 AI 串联「个人智能组织」', link: '/guides/multi-ai-org' },
        ],
      },
      {
        text: 'AI 视频与动效工作流',
        collapsed: false,
        items: [
          { text: 'Muse 连续生成 30 秒实拍短片', link: '/guides/muse-30s-cinematic' },
          { text: 'Gemini 4 Neon 制作 Codex 教程', link: '/guides/codex-8-tips-video' },
          { text: 'Video Style Kit 社区开源版 v5.0', link: '/guides/video-style-kit-v5' },
        ],
      },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索手册与提示词',
            buttonAriaLabel: '搜索资料库',
          },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没找到匹配的内容，换个关键词试试',
            footer: {
              selectText: '打开',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇手册',
      next: '下一篇手册',
    },
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换浅色纸面',
    darkModeSwitchTitle: '切换澄夜深色',
    sidebarMenuLabel: '全部手册',
    returnToTopLabel: '回到顶部',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/skrqwa/laotan-docs' },
    ],
    footer: {
      message: '所有资料免登录开放阅读与复制 · 持续随新视频同步更新',
      copyright: '老坛Lab · 公开资料库',
    },
  },
})
