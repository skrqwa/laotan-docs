---
title: "反重力提速省额度 + Gemini 远程协作"
description: "agy-fast 零侵入降低耗时与 Token 消耗，打通网页/手机端 Gemini 接 GitHub 官方远程 MCP，附 5 大避坑清单。"
---
# 谷歌反重力（Antigravity）提速省额度｜agy-fast 本地批量插件 + Gemini 接 GitHub 远程协作一键配置手册

<DocActionBar slug="antigravity-speed-mcp" />

> **给新手的一句话用法**：不用自己一行行敲命令。把**整篇文档**（或直接复制全文）连同下方「发给 AI 一键执行的提示词」一起发给你的 AI 助手（Antigravity、Codex 或带终端/浏览器能力的助手），它就会按步骤自动帮你配好；凡是遇到账号登录、2FA 或安全校验，它会自动停下来等你本人确认。

**核心结论**：本手册整合两项零侵入提效配置——**模块一（`agy-fast`）**将 Antigravity 的多文件检索、符号大纲、批量编辑与命令检查收敛为本地批量 MCP 调用，在不改动客户端源码的前提下降低耗时与 Token 消耗；**模块二（GitHub 官方远程 MCP）**让网页版与手机端 Gemini 直接实时读写个人 GitHub 仓库，并与 Antigravity 形成跨端代码/文档接力（顺手还能用上 Gemini 独立额度的原生生图和生视频能力）。

| 模块 | 目标环境 | Agent 自动执行范围 | 必须人工介入点 |
|-|-|-|-|
| **模块一：`agy-fast`** | Antigravity（CLI / Desktop / IDE） | 检查 Node 版本、执行安装与校验、配置更新策略、跑通体检验收 | 仅在缺 Node.js ≥ 20 时由用户安装运行环境 |
| **模块二：GitHub 远程 MCP** | Gemini 网页端（`gemini.google.com`）与手机 App | 打开页面、读取专属回调地址、创建 OAuth App 填表、内存传递密钥、聚焦授权与保存 | 账号登录、GitHub 二次验证（密码/2FA/Passkey）、人工确认授权边界 |

---

## 一、发给 AI 一键执行的提示词

直接把下面这段提示词，连同整篇文档的内容一起发给你的 AI Agent 即可：

```text
请严格按照下面附带的《agy-fast 与 GitHub 远程 MCP 标准操作手册（SOP）》为我完成配置。

执行范围：请帮我执行【模块一 + 模块二】（如只需其中一项，请改成“仅模块一”或“仅模块二”）。

执行要求：
1. 严格遵守手册中的“全局安全与执行底线”，绝不把密码、Client Secret、Token 打印到输出或写入本地文件。
2. 凡是遇到 Google / GitHub 登录、密码确认、2FA、Passkey 或人机校验，立即停下来提示我手动接管，完成后由你继续。
3. 严格执行手册中的“实测避坑清单”，所有步骤完成后跑完验收并向我汇报结果。
```

---

## 二、全局安全与执行底线（Agent 必读）

> **注意**：以下四条为不可突破的硬约束，执行过程中如发生冲突，一律立即暂停并交由人工处理。

- **凭据零落盘、零回显**：GitHub OAuth 的 `Client Secret`、登录密码与个人 Token 仅允许在脚本内存中短暂传递，严禁写入临时文件、日志、代码注释或对话输出中。
- **严禁绕过人工验证**：遇到登录态失效、GitHub `Confirm access`（密码 / 2FA / Passkey）、CAPTCHA 或反机器人校验时，必须暂停并交由用户本人操作，严禁尝试自动化绕过。
- **严格隔离个人与公司代码库**：GitHub 官方远程 MCP 仅限用于个人公开或私有仓库，严禁将企业内部或保密代码上传至该路径；若仅需让 Gemini 读代码，优先使用只读端点。
- **保护用户既有配置**：安装本地插件时不得覆盖或破坏用户已有的 `GEMINI.md`、`AGENTS.md` 或自定义 `hooks.json`。

---

## 三、模块一：安装并启用 `agy-fast`（Antigravity 本地 MCP 加速插件）

**前置环境要求**：本地需已安装 **Node.js ≥ 20**（零第三方运行时依赖）；`git` 与 `agy` CLI 为可选项，`ripgrep`（`rg`）缺失时插件会自动回退至纯 Node 实现。

### 1. 环境预检

Agent 在终端检查运行时与已有配置状态：

```bash
node -v
git --version
agy --version
```

若 `node -v` 低于 v20 或命令不存在，暂停并引导用户升级/安装 Node.js 20+ 后再继续。

### 2. 安装与启用插件

**方式 A（推荐，全平台通用）**：通过 `npx` 一键安装到 `~/.gemini/config/plugins/agy-fast`：

```bash
npx -y agy-fast install
```

**方式 B（无 `npx` 或受限网络环境备选）**：克隆到临时目录安装后清理临时目录（Windows PowerShell 注意用分号 `;` 分隔命令）：

```bash
git clone https://github.com/INK-Q/agy-fast.git /tmp/agy-fast-setup
cd /tmp/agy-fast-setup
node scripts/install.mjs install
```

安装完成后删除临时目录 `/tmp/agy-fast-setup`。若系统已安装 `agy` CLI，确认校验与启用状态：

```bash
agy plugin validate ~/.gemini/config/plugins/agy-fast --strict
agy plugin enable agy-fast
```

### 3. 更新策略配置（按需）

`agy-fast` 默认更新策略为 `notify`（后台检测新版本并仅提示，不静默覆盖本地文件）。如需彻底关闭后台更新检查，执行以下命令（配置会写入 `~/.gemini/cache/agy-fast/config.json`）：

```bash
node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs config --auto-update off
```

### 4. 验收与生效

依次运行体检与状态检查命令，确认退出码均为 `0`：

```bash
node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs doctor
node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs status
```

**验收核对清单**：

- **MCP 工具就绪**：确认 5 个工具（`batch_search`、`apply_edits`、`read_slices`、`quick_outline`、`run_checks`）与 `SessionStart` hook 状态正常。
- **现有配置无损**：确认用户原有的 `~/.gemini/GEMINI.md` 与 `~/.gemini/config/hooks.json` 未被意外改写。
- **新会话生效**：提示用户在 Antigravity（Desktop / IDE / CLI）中**新建一个会话**以加载最新 MCP 工具与 `SessionStart` 快照。

### 5. 回滚与卸载

如需移除插件，执行：

```bash
node ~/.gemini/config/plugins/agy-fast/scripts/install.mjs uninstall
```

---

## 四、模块二：为 Gemini 网页 / App 接入 GitHub 官方远程 MCP

**方案原理**：Gemini 自带的 GitHub 扩展只能导入一次静态代码快照，无法写回或检索提交记录；而通过「自定义应用」接入 GitHub 官方远程 MCP 后，网页版与手机端 Gemini 可共用约 46 个实时工具（读写文件、建分支、提 PR），与本地 Antigravity 指向同一个个人 GitHub 仓库即可实现跨端接力。

| 配置项 | 地址 / 说明 |
|-|-|
| **读写版 MCP 地址** | `https://api.githubcopilot.com/mcp/` |
| **只读版 MCP 地址** | `https://api.githubcopilot.com/mcp/readonly`（仅需读取仓库时推荐） |
| **Gemini 配置入口** | `https://gemini.google.com/customize/connectors`（务必从纯净地址进入） |
| **GitHub 新建应用入口** | `https://github.com/settings/applications/new` |

> **原理说明**：GitHub 官方远程 MCP 不支持 OAuth 动态客户端注册（DCR），必须先在自己的 GitHub 账号下创建一个个人 OAuth App，再将 Client ID 与 Client Secret 回填给 Gemini 完成绑定。

### 1. 分步执行流程

1. **打开 Gemini 连接器页（Agent / 人工）**：在已登录目标 Google 账号的浏览器中打开纯净地址 `https://gemini.google.com/customize/connectors`；若未登录，暂停交由用户完成登录。
2. **获取账号专属回调地址（Agent）**：点击「创建自定义应用 / Create custom app」，填入服务器地址 `https://api.githubcopilot.com/mcp/`（或只读版）并触发连接；此时会提示不支持自动注册并展开 OAuth 表单，读取并复制其中显示的专属回调地址（形如 `https://oauth-redirect.googleusercontent.com/r/user_bound_custom-mcp-<专属ID>`）。
3. **注册个人 GitHub OAuth App（Agent / 人工）**：新标签页打开 `https://github.com/settings/applications/new`（未登录个人 GitHub 则交由用户登录），填写以下三项后提交注册：

   - **Application name**：`Gemini Web MCP`（可自定义）
   - **Homepage URL**：`https://gemini.google.com`
   - **Authorization callback URL**：粘贴第 2 步拿到的专属回调地址
4. **生成密钥并回填（Agent + 人工二次确认）**：进入新建应用的详情页，读取 `Client ID` 并点击 `Generate a new client secret`；若触发 GitHub `Confirm access`（密码 / 2FA / Passkey 验证），**必须交由用户本人手动确认**。随后将 `Client ID` 与页面一次性展示的 `Client Secret` 直接回填到 Gemini 弹窗并提交。
5. **完成双向 OAuth 授权（Agent）**：页面跳转至 Google Account Linking 确认并转到 GitHub OAuth 授权页后，点击 `Authorize <你的GitHub用户名>`。
6. **保存最终自定义应用（Agent，极易漏掉）**：授权跳回 Gemini `/customize/connectors` 后，等待页面弹出最终「保存自定义应用」确认框（展示 `GitHub MCP Server` 及同步出的约 46 个工具），点击**「关联 / Connect」**，等待加载进度条消失且弹窗自动关闭。

### 2. 自动化实测 5 大避坑清单（Agent 必读）

1. **禁访带 `?mcp_url=...` 参数的链接**：直接打开或刷新带有查询参数的连接器 URL 会导致 Gemini 页面白屏，必须访问纯净的 `https://gemini.google.com/customize/connectors` 并手动点按钮弹窗。
2. **GitHub 新建表单回调输入框选择器变更**：旧版 ID `#oauth_application_callback_url` 已失效，自动化脚本应定位 `input[name="oauth_application[application_callback_urls_attributes][0][url]"]`。
3. **严禁刷新 `/client_secret` 确认页**：点击 `Generate a new client secret` 后触发的 `Confirm access` 处于 POST 请求上下文中，直接刷新该 URL 会变成 404（`Page not found`）；如误刷新，应退回 OAuth App 详情页重新点击生成按钮。
4. **`Authorize` 按钮失焦永久禁用问题**：GitHub 授权页的 `button.js-oauth-authorize-btn` 带有防点击劫持倒计时保护，页面失焦时 `disabled` 不会解除；浏览器自动化需先执行页面置顶聚焦（如 CDP `Page.bringToFront` + 点击页面空白处或悬停按钮），等待约 3~4 秒待按钮变为可用后再点击。
5. **授权后切勿提前收尾**：从 GitHub 跳回 Gemini 并不等于绑定生效，必须点完最后的「保存自定义应用 → 关联」并等待弹窗关闭才算配置完成。

### 3. 验收与日常用法

- **配置页验收**：刷新 `https://gemini.google.com/customize/connectors`，确认「自定义应用」栏目下已出现并启用 `GitHub MCP Server`。
- **对话实测**：前往 `https://gemini.google.com/` 新建对话，输入以下指令测试：

```text
@GitHub MCP Server 列出我最近的 3 个个人仓库，不要修改任何内容。
```

- **手机端与跨端接力**：同一 Google 账号登录手机端 Gemini App 后可直接使用该连接器（若未自动触发，在输入框键入 `@` 选中 `GitHub MCP Server` 即可）；日常与 Antigravity 共用同一个个人 GitHub 仓库即可实现实时同步。
