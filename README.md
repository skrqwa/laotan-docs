# 老坛Lab · 公开资料库

「老坛Lab」视频配套手册、AI 一键配置 SOP 与提示词模板公开知识站。

- **在线访问（GitHub Pages）**：https://skrqwa.github.io/laotan-docs/
- **核心特性**：免登录即看、本地全文检索、每篇手册支持「一键复制整篇发给 AI」与「下载高清 PDF 离线版」、深浅双色主题、移动端自适应。

## 本地开发与构建

```bash
npm install
npm run docs:dev      # 本地预览 http://localhost:4173/laotan-docs/
npm run docs:build    # 构建静态产物至 docs/.vitepress/dist
```

## 后续无缝切换自定义域名或国内托管

站点默认以 `base: '/laotan-docs/'` 部署至 GitHub Pages。后续若迁移至自定义域名、腾讯云 EdgeOne Pages、阿里云 ESA Pages 或 Cloudflare Pages，无需修改任何代码，只需在构建命令中指定环境变量即可：

```bash
VITEPRESS_BASE=/ npm run docs:build
```

## 新增一期视频资料流程

1. 将新文档放入 `docs/guides/<slug>.md`（头部附 `<DocActionBar slug="<slug>" />`）
2. 同步放一份纯 Markdown 原文至 `docs/public/raw/<slug>.md`（供「一键复制整篇发给 AI」读取）
3. 将对应 PDF 放至 `docs/public/pdfs/`
4. 在 `docs/.vitepress/theme/data/guides.ts` 与 `docs/.vitepress/config.mts` 侧边栏登记一条元数据
5. `git push` 推送至 `main`，GitHub Actions 自动构建发布。
