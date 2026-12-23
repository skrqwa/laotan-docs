---
title: "反重力一键调用谷歌会员全家桶"
description: "ego-browser 持久化安装与 Skill 接入 + Flow 生图/配乐、Drive 5TB/20TB、Colab 云显卡与 API 赠金一键配置 SOP。"
---
# 谷歌反重力（Antigravity）一键调用谷歌会员全家桶｜AI 浏览器安装与 6 大权益配置手册

<DocActionBar slug="antigravity-google-one" />

::: tip 💡 重点提示
**给新手的一句话用法**：不用自己背命令。把整篇文档连同下方「发给 AI 一键执行的提示词」一起复制发给你的反重力（Antigravity），它会先检查本机环境，再一步步帮你配齐；遇到账号登录、二次验证或扣月度积分，会自动暂停交给你本人确认。
:::

**核心结论**：给 Google Antigravity（反重力）接入支持持久化登录态的 AI 专属浏览器 **ego-browser（ego lite）**，再配合官方 Google Drive 插件、Google Colab 云端显卡与月度 API 赠金，平时写文案配图、做自媒体生视频/找配乐、大文件云同步腾空间和跑显卡重活，全程留在反重力对话框说一句话即可后台跑完并自动存回本地项目目录。

| **会员工具模块** | **Pro 档** | **Ultra 档** | **接入反重力后的自动化用法** |
|-|-|-|-|
| **Google Flow**  <br/>生图 / 生视频 | 0 点无限生图  <br/>1,000 点/月生视频 | 0 点无限生图  <br/>10,000–25,000 点/月 | 后台经 `ego-browser` 传参考图、选 2K 与比例，出图直存当前项目文件夹；扣点生视频前先报点确认 |
| **Flow Music**  <br/>纯乐器原声 | 10,000 积分/月  <br/>（约 2,000 首） | 30,000 积分/月  <br/>（约 6,000 首） | 后台自动勾选 `Instrumental` 纯乐器开关生成无版权 BGM，导出 48kHz WAV 落入素材夹 |
| **Google Drive**  <br/>会员云盘 | **5 TB** | **20 TB – 30 TB** | 安装反重力官方 Google Drive 插件，自动云同步重要资料、归档大视频并释放本地硬盘空间 |
| **Google Colab**  <br/>云端显卡 | 200 计算单元/月  <br/>L4 / A100 显卡 | 1,000–2,000 单元/月  <br/>高优后台运行 | 通过原生 CLI/MCP 或云盘同步现成 GPU 笔记本，轻薄本也能跑 4K 超分、降噪转字幕与开源 AI |
| **AI Studio**  <br/>API 赠金 | **$10 / 月** | **$40 – $100 / 月** | 激活 Google Developer Program 后领取 API Key，写入系统环境变量供本地项目直调 |
| **YouTube 会员**  <br/>易漏领权益 | Premium Lite  <br/>个人去大部分广告 | Premium 家庭组  <br/>含 Music 最多 6 人 | 在 Google One 会员权益页一键激活生效，避免白白吃灰 |

## 发给反重力一键执行的提示词

直接把本手册整篇内容连同下方指令发给你的反重力（或具备终端与浏览器能力的 AI 助手），即可自动开始环境预检与配置：

```text
请先通读我发给你的《反重力一键调用谷歌会员全家桶配置手册》。

执行目标：按手册顺序帮我检查并完成【模块一：ego-browser 安装与接入】、【模块二：独立 Profile 登录 Google 会员】、【模块三：Google Drive 插件 + Colab 笔记本准备 + API 赠金/YouTube 权益核对】。

严格要求：
1. 遵守手册中的“全局安全与执行底线”，严禁把密码、Cookie、API Key 写入代码文件、日志或打印到对话输出。
2. 凡涉及安装确认、首次 Google 账号登录、二次验证（2FA/Passkey）、人机校验或消耗月度积分，必须立即暂停交由我本人操作，完成后再继续。
3. 严格避开手册列出的 6 大实测坑，每完成一步做一次可验证结果汇报。
```

## 全局安全与执行底线（Agent 必读）

::: tip 💡 重点提示
**硬约束声明**：以下四条为不可突破的底线，执行过程中如发生冲突，Agent 必须立刻暂停并交由本人接管。
:::

- **凭据零落盘、零回显**：账号密码、Cookie 与 `GEMINI_API_KEY` 严禁写入代码仓库、脚本、临时文件或对话日志，API Key 只允许写入本机系统环境变量。
- **人工确认红线**：0 积分生图与本地归档可在后台自动执行；首次登录、2FA、人机校验（CAPTCHA/滑块）及任何消耗月度视频/音乐积分的操作，必须提前汇报点数明细并经用户本人确认。
- **独立 Profile 防串号**：始终在 `ego-browser` 的独立 Profile 中托管登录态，不篡改用户日常主力 Chrome 配置，不操作未授权账号。
- **用完即释放资源**：浏览器任务结束后必须关闭临时标签页（`task.finish({ keep: [] })`）防占内存；所有 Colab 显卡笔记本末尾必须带自动释放运行时代码防空挂烧点。

## 为什么必须换 AI 专属浏览器（ego-browser）

反重力自带的内置浏览器与日常普通 Chrome，在自动化调用谷歌会员网页时容易卡死在两个痛点：**每次重开会话都要反复重新验证登录**，且**单浏览器进程占死后没法让多个 AI 助手共同复用**。

**ego-browser（ego lite）**通过独立 Profile 持久化架构同时解决这两个问题：一次手动登录后长期复用登录态，不同账号可按 Profile 物理隔离不串号，且原生支持 `handOff()` 在登录或二次验证时平滑交还给人工点击。

## 分步配置流程（由反重力逐步执行）

### 安装 ego-browser（ego lite）并接入 Skill

**第一步：环境预检**。Agent 先在终端检查本机是否已安装 `ego-browser`（若已装旧版但缺少 `skill` 子命令，提示用户确认后运行 `ego-browser upgrade`）：

```bash
# Windows PowerShell
Get-Command ego-browser

# macOS / Git Bash
command -v ego-browser
```

**第二步：下载安装并完成首次引导**。若尚未安装，前往官方页面 [ego lite 官网（https://lite.ego.app/）](https://lite.ego.app/) 下载对应系统安装包（Windows 遇 SmartScreen 拦截选「更多信息 → 仍要运行」；macOS 装入 Applications 后首次允许启动），打开应用完成首次 Onboarding 引导以自动注册 `ego-browser` 到系统 PATH。

**第三步：新开终端验收与拉取 Skill**。完成引导后**务必新开终端或新开反重力会话**，依次运行以下两条命令确认环境就绪：

```bash
ego-browser nodejs -e "console.log('ego-browser ready')"
ego-browser skill
```

当终端打印 `ego-browser ready` 且正常输出完整使用指南时，让反重力按指南将 `ego-browser` Skill 接入全局技能目录即可生效。

### 建独立 Profile 并手动登录一次 Google 会员账号

1. **启动专属登录窗口**：让反重力调用 `ego-browser` 在独立 Profile（默认 `Profile 1`）中依次打开 [Google Flow（https://flow.google.com/）](https://flow.google.com/) 与 [Flow Music（https://www.flowmusic.app/）](https://www.flowmusic.app/)。
2. **本人完成首次登录**：Agent 调用 `handOff()` 交出控制权，由你本人手动完成 Google 账号登录与二次验证，确认页面正常显示你的 Pro / Ultra 会员点数后再交回。
3. **多账号隔离（可选）**：如果同时有主副两个会员账号，让反重力新建第二个 Profile（如 `Profile 2`）分别登录，长期免登互不串号。

### 接入 Google Drive 云盘、Colab 显卡与漏领权益

- **5TB / 20TB 云盘接入**：打开反重力 **Plugins Manager → Google Drive**，登录同一个 Google 会员账号并完成授权，即可在对话框用自然语言自动同步资料与归档大视频。
- **Colab 云端显卡接入**：进入 [Google Colab（https://colab.research.google.com/）](https://colab.research.google.com/)，既可直接启用官方 Colab CLI / MCP 接入反重力，也可让反重力把现成 GPU 笔记本通过 Google Drive 推入你的 `Colab Notebooks` 目录，在网页端选用 L4 / A100 运行时一键执行。
- **激活 API 赠金与 YouTube 会员**：打开 [Google Developer Program（https://developers.google.com/program）](https://developers.google.com/program) 核对每月 $10 / 最高 $100 赠金是否激活，在 [AI Studio（https://aistudio.google.com/apikey）](https://aistudio.google.com/apikey) 生成 Key 并让反重力引导你写入系统环境变量 `GEMINI_API_KEY`；同时前往 [Google One 权益页（https://one.google.com/benefits）](https://one.google.com/benefits) 一键激活自带的 YouTube Premium Lite / 家庭组。

## 5 句日常直接发给反重力的实战指令模板

配置完成后，不用再记复杂参数，平时干活直接把下面这类大白话发给反重力即可：

1. **写完文案直接 0 点出 2K 设计图**：`用 ego-browser 在我的 Google 会员 Profile 里打开 Flow，选图片模式 + 2K + 16:9，上传当前目录下的 ref.png 作为参考图，按我刚才写好的文案主题生成 1 张高清图，完成后下载原图保存到 ./assets/cover_2k.jpg。`
2. **用月度积分生成动态镜头（先报点再生成）**：`用 ego-browser 打开 Flow 视频模式，挂入 ./assets/cover_2k.jpg 作为首帧，先帮我看清楚当前剩余点数和本次要扣多少点，汇报给我确认后再点生成。`
3. **生成无版权纯乐器炸裂开头 BGM**：`用 ego-browser 打开 Flow Music，先确认勾选 Instrumental 纯乐器开关（禁止混入人声），按“124 BPM 现代科技轻电音、开头立刻起鼓点、预留人声中频空间”生成两版，让我试听选定后下载 48kHz WAV 到 ./audio/bgm.wav。`
4. **大视频自动云同步备份并腾出本地硬盘**：`把当前项目 ./delivery 里的定版成片和封面上传到我 Google Drive 的归档目录，核对字节一致后在本地生成云盘快捷方式，再把超过 50MB 的原视频安全移入回收站腾出空间。`
5. **轻薄本把重活丢给 Colab 云端显卡**：`帮我写一个带末尾 runtime.unassign() 自动释放显卡的 Colab 笔记本（比如视频 4K 超分 / 音频去杂音转字幕 / 开源模型推理），上传到我的 Google Drive Colab Notebooks 目录，发我直达链接在 L4 显卡跑完自动把结果存回云盘。`

## 自动化实测 6 大避坑清单（Agent 必读）

| **高频踩坑点** | **常见现象** | **标准解法** |
|-|-|-|
| **刚装完找不到命令** | 执行 `ego-browser` 提示命令不存在 | Onboarding 写入的 PATH 仅对新进程生效，重开终端或新开反重力会话即可 |
| **PowerShell 中文乱码** | 单行 `-e` 或管道传入中文脚本报语法错 | 先写 UTF-8 `.mjs` 文件，再用 `ego-browser nodejs -e "await import('file:///...')"` 执行 |
| **Flow Music 混入人声** | 生成的配乐带人声碎拍，盖住口播 | 生成前强制检查并勾选 `Instrumental` 纯乐器开关 |
| **Colab 跑完忘关烧点** | 任务结束后显卡空挂耗光计算单元 | 笔记本最后一个 Cell 固定加上 `from google.colab import runtime; runtime.unassign()` |
| **浏览器标签越积越卡** | 多轮自动化后后台常驻大量闲置网页 | 每次任务收口统一执行 `task.finish({ keep: [] })` 清理临时页释放内存 |
| **大文件误删无回退** | 未确认上传完整就清理本地原片 | 必须先校验云端文件大小与可访问链接，再将本地原文件移入系统回收站而非永久删除 |

---

**延伸阅读**：如果你刚接触反重力，可以先看资料库里的入门与提速两篇配套手册——[谷歌反重力从 0 到 1 保姆级上手指南](/guides/antigravity-0-to-1) 与 [反重力提速省额度 + Gemini 远程协作一键配置手册](/guides/antigravity-speed-mcp)。
