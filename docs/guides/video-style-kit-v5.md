---
title: "Video Style Kit（社区开源版 v5.0）"
description: "先像点菜一样挑画风改文字，再一键复制参数让 AI 渲染 1080p 成片：含开源程序包下载、速查手册与 3 条黄金提示词。"
---
# Video Style Kit（社区开源版 v5.0）｜保姆级上手指南 + 程序包下载 + AI 选型 Skill

<DocActionBar slug="video-style-kit-v5" />

::: tip 💡 重点提示
**核心玩法**：告别一句话让 AI 盲猜视频画风做出廉价 PPT。先在可视化工作台像点菜一样挑画风、改文字看动效，再一键复制参数交给 AI 按统一审美直接合成 1080p 成片。
:::

## 一、免安装体验与程序包下载

**不想装环境先体验**：直接打开下方在线演示台，手机或电脑浏览器都能实时切换 4 套招牌画风、修改标题数字并预览电影级动效。

[Video Style Kit 社区版在线演示台（免安装直接玩）](https://skrqwa.github.io/video-style-kit-community/)

[GitHub 开源仓库（MIT 永久免费商用）](https://github.com/skrqwa/video-style-kit-community)

**不会 Git 的同学直接点下方附件下载**：完整程序源码包（不含冗余依赖、零隐私，解压即可本地运行）与可保存的 A4 暖纸速查手册都已直接放好在这里。

<DownloadCard name="Video-Style-Kit-社区版-v5.0.zip" href="/downloads/Video-Style-Kit-社区版-v5.0.zip" size="7.2 MB" type="ZIP 程序包" />

<DownloadCard name="Video-Style-Kit-社区版-保姆级上手手册.pdf" href="/downloads/Video-Style-Kit-社区版-保姆级上手手册.pdf" size="426 KB" type="PDF 手册" />

![社区版开场招牌镜头预览：冰川雾蓝 × 五轨视差作品墙（支持实时换肤与改字）](/assets/RkpwbwOVOoSV9OxxUkRcatVFnLb.png)

## 二、3 分钟本地跑起来（支持导出真实 MP4）

**前置环境只需一项**：提前安装 **Node.js 20 或以上 LTS 版本**（官网下载安装包一路下一步），打开终端输入 `node -v` 确认版本不低于 v20。

**启动可视化工作台**：解压上方 `Video-Style-Kit-社区版-v5.0.zip`（或克隆 GitHub 仓库），进入文件夹打开终端依次执行下方两行命令，浏览器打开提示的本地地址即可离线切换画风与改字预览。

```bash
npm install
npm run dev
```

**命令行直出静帧或整片**：选中画风和镜头后，也可以在终端直接调用 Remotion 导出单帧预览图或完整 19 秒教程样板 MP4。

```bash
# 导出第 42 帧 16:9 高清预览图（五轨视差作品墙）
npx remotion still src/remotion/index.ts parallax-wall-hero-landscape out/preview.png --frame=42

# 渲染完整 19 秒软件实操教程样板 MP4（竖屏把 landscape 换为 portrait）
npx remotion render src/remotion/index.ts software-tutorial-landscape out/demo.mp4
```

## 三、接入配套 AI 选型 Skill 与 3 条黄金提示词

**一键装入三端 AI 工具**：社区版已内置 `video-style-kit` 技能，在项目根目录运行下方命令即可自动安装到 **Antigravity / Codex / Claude Code**（使用 Cursor 时将 `skills/video-style-kit/` 复制到项目技能目录即可）。

```bash
# 一键安装到本机 Agent 技能目录
npm run install:skill

# 校验注册表检索是否就绪
node skills/video-style-kit/scripts/query-registry.mjs --style-id nordic-mist-blue --component-ids parallax-wall-hero --format 16:9
```

**直接复制给 AI 的 3 条黄金提示词**：装完技能后，按你的使用阶段任选一条发给 AI 即可精准出片。

```text
请先使用 video-style-kit 技能查询注册表，结合下面这段口播稿，为我推荐 1 套最合适的画风和逐段动态镜头组件，并说明推荐理由；等我确认后再开始写代码和渲染。
口播稿：【在这里粘贴你的文案】
```

```text
请使用 video-style-kit 技能按我刚从工作台复制的指令出片：
【直接粘贴工作台「复制 AI 复用指令」的内容】
画幅要求：16:9 横屏（或 9:16 竖屏），标题与要点替换为：【你的内容】。
```

```text
请用 Remotion 先渲染上述镜头的第 48 帧预览图让我核对排版无遮挡，我确认后再渲染最终 1080p MP4。
```

## 四、社区开源版（免费）与 Pro 完整资产库对照

**开源底座永久免费商用**：本社区版已覆盖从挑画风、改字预览到出完整教程视频的核心闭环；老坛自用的 **Pro 完整资产与全自动出片体系** 会随每期新视频持续沉淀扩充，后续在粉丝群同步更新。

| **模块** | **Community 开源免费版（本附件 · MIT）** | **Pro 完整资产与工作流版（持续加更）** |
|-|-|-|
| **成套画风** | **4 套招牌画风**：冰川雾蓝、老坛暖纸电影、清锐紫白、暗夜发布会 | **11+ 套全系画风**：独享杂志社论、天青瓷白、抹茶宣纸、晨曦杏桃、瑞士雪花石、霓虹熔岩墙、连续空间图解 |
| **整片样板** | **1 套全流程样板**：软件实操教程（19s） | **6 套整片样板**：科技发布、SaaS 演示、工具横评 PK、数据复盘、高完播观点金句短片 |
| **动态组件** | **8 个高频组件**（含开场同款五轨视差作品墙、扫光数字钩子、目录高亮、零遮挡推镜录屏、架构爆炸图、三步清单、分屏对决、结尾 CTA） | **18+ 个旗舰组件**（独享手机遥控 4K 激光显影、扇形作品榜单、连续空间任务接力、双透视对焦、社论跨页章卡等） |
| **特效与素材** | 2 组电影特效 + **8 份精选演示素材** | 全量特效 + **20+ 份 4K 电影摄影素材库**（每期新片持续反哺） |
| **自动化体系** | 基础 AI 选型 Skill | 完整导演反 PPT 规范 Skill + 本地声音克隆对轴 + 编码后音画与 OCR 自动质检门禁 |

## 五、新手 1 分钟高频排障

| **常见问题** | **快速解决方法** |
|-|-|
| **npm install 下载慢或超时** | 先执行 `npm config set registry https://registry.npmmirror.com` 切换国内镜像，再重新运行 `npm install`。 |
| **提示 Node 版本过低** | 前往 nodejs.org 安装 **Node.js 20+ LTS**，关闭并重开终端，运行 `node -v` 确认后重试。 |
| **首次渲染 MP4 卡在下载** | Remotion 首次渲染会自动拉取无头浏览器内核（约 150 MB），耐心等待 1～2 分钟完成一次，后续出片即秒开。 |
| **运行或改字遇到其他报错** | 把终端完整报错截图发到粉丝群并备注系统（Windows / Mac），看到后会统一排查或补充进文档。 |
