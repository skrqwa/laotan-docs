export type CategoryId = 'all' | 'antigravity' | 'multi-ai' | 'video'

export interface GuideItem {
  slug: string
  link: string
  shortTitle: string
  subtitle: string
  category: Exclude<CategoryId, 'all'>
  categoryLabel: string
  date: string
  isLatest?: boolean
  hasAiSop?: boolean
  pdfFile: string
  pdfSize: string
  summary: string
  deliverables: string[]
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: '全部手册' },
  { id: 'antigravity', label: '反重力 Antigravity' },
  { id: 'multi-ai', label: '多 AI 协作' },
  { id: 'video', label: 'AI 视频与动效' },
]

export const GUIDES: GuideItem[] = [
  {
    slug: 'antigravity-google-one',
    link: '/guides/antigravity-google-one',
    shortTitle: '反重力一键调用谷歌会员全家桶',
    subtitle: 'AI 浏览器安装与 6 大权益配置手册',
    category: 'antigravity',
    categoryLabel: '反重力 Antigravity',
    date: '2026-12-21',
    isLatest: true,
    hasAiSop: true,
    pdfFile: '01-谷歌反重力一键调用谷歌会员全家桶-6大权益配置手册.pdf',
    pdfSize: '669 KB',
    summary:
      '接入持久化 AI 专属浏览器 ego-browser，在对话框一句话调用 Flow 生图/配乐、Drive 5TB/20TB、Colab 云显卡与 API 赠金。',
    deliverables: ['一键配置 SOP', '5 句实战指令', '6 大避坑清单'],
  },
  {
    slug: 'antigravity-speed-mcp',
    link: '/guides/antigravity-speed-mcp',
    shortTitle: '反重力提速省额度 + Gemini 远程协作',
    subtitle: 'agy-fast 本地批量插件 + GitHub 官方远程 MCP',
    category: 'antigravity',
    categoryLabel: '反重力 Antigravity',
    date: '2026-12-15',
    hasAiSop: true,
    pdfFile: '02-谷歌反重力提速省额度-agy-fast与Gemini远程协作配置手册.pdf',
    pdfSize: '660 KB',
    summary:
      '零侵入安装 agy-fast 降低耗时与额度消耗，同时打通网页与手机端 Gemini 接 GitHub 官方远程 MCP 实时读写仓库。',
    deliverables: ['agy-fast 安装 SOP', 'GitHub MCP 配置', '5 大避坑清单'],
  },
  {
    slug: 'antigravity-5-habits',
    link: '/guides/antigravity-5-habits',
    shortTitle: '谷歌反重力进阶 5 个实用习惯',
    subtitle: '开源 80% 软手刹插件 + 全局 GEMINI.md + Skill 封装',
    category: 'antigravity',
    categoryLabel: '反重力 Antigravity',
    date: '2026-12-08',
    hasAiSop: true,
    pdfFile: '03-谷歌反重力进阶5个习惯-软手刹与GEMINI模板实战.pdf',
    pdfSize: '952 KB',
    summary:
      '根治长对话变傻、反复纠错和额度失控：装上开源 80% 上下文软手刹插件，配齐全局 GEMINI.md 模板与可复用 Skill。',
    deliverables: ['开源软手刹插件', 'GEMINI.md 模板', 'Skill 封装实战'],
  },
  {
    slug: 'muse-30s-cinematic',
    link: '/guides/muse-30s-cinematic',
    shortTitle: 'Muse 连续生成 30 秒实拍质感短片',
    subtitle: '角色四视图 + 尾帧接力完整流程与提示词包',
    category: 'video',
    categoryLabel: 'AI 视频与动效',
    date: '2026-12-05',
    pdfFile: '04-Muse连续生成30秒实拍短片-角色四视图与尾帧接力提示词包.pdf',
    pdfSize: '9.4 MB',
    summary:
      '攻克 AI 视频换镜头就换脸的顽疾：白底四视图角色母表锁身份 + 三镜尾帧接力实测图解、完整提示词与音频封面思路。',
    deliverables: ['四视图角色母表法', '3 镜接力提示词', '音频与封面思路'],
  },
  {
    slug: 'multi-ai-org',
    link: '/guides/multi-ai-org',
    shortTitle: '多 AI 内部串联「个人智能组织」',
    subtitle: 'Gemini + Codex + DeepSeek + 豆包协同排班与提示词包',
    category: 'multi-ai',
    categoryLabel: '多 AI 协作',
    date: '2026-11-30',
    hasAiSop: true,
    pdfFile: '05-老坛Lab-EP01-多AI内部串联个人智能组织指南与提示词包.pdf',
    pdfSize: '1.0 MB',
    summary:
      '各家只开基础档会员，让 Gemini 当总控在后台串联 Codex、DeepSeek 与豆包：附岗位排班表、防递归架构图与 4 套提示词。',
    deliverables: ['四主力排班表', '防递归架构图', '4 套一键提示词'],
  },
  {
    slug: 'video-style-kit-v5',
    link: '/guides/video-style-kit-v5',
    shortTitle: 'Video Style Kit（社区开源版 v5.0）',
    subtitle: '可视化视频风格工作台 + 程序包下载 + AI 选型 Skill',
    category: 'video',
    categoryLabel: 'AI 视频与动效',
    date: '2026-11-29',
    pdfFile: '08-Video-Style-Kit社区开源版v5.0-保姆级上手指南.pdf',
    pdfSize: '4.0 MB',
    summary:
      '告别让 AI 盲猜视频画风：在工作台先挑画风改字看动效，一键复制指令出 1080p 成片。含开源源码 ZIP、A4 手册与 Skill。',
    deliverables: ['社区版源码 ZIP', 'A4 速查手册 PDF', '3 条出片提示词'],
  },
  {
    slug: 'antigravity-0-to-1',
    link: '/guides/antigravity-0-to-1',
    shortTitle: '谷歌反重力从 0 到 1 保姆级上手指南',
    subtitle: '免短信扫码验证 + 支付宝开票 + 汉化设置 + 双 AI 规则',
    category: 'antigravity',
    categoryLabel: '反重力 Antigravity',
    date: '2026-11-26',
    pdfFile: '07-谷歌反重力从0到1保姆级上手指南-避坑与双AI规则.pdf',
    pdfSize: '1.6 MB',
    summary:
      '新手一次装通：手机扫码免短信验证、谷歌 4 步官方切区、支付宝买美区卡开发票、一句话开源汉化、选模心法与双 AI 规则。',
    deliverables: ['登录 4 坑图解', '支付宝开票指南', '双 AI 协作规则'],
  },
  {
    slug: 'codex-8-tips-video',
    link: '/guides/codex-8-tips-video',
    shortTitle: 'Gemini 4 Neon 制作 Codex 教程全流程',
    subtitle: '6 步代码视频流水线 + 提示词模板 + Codex 8 招速查卡',
    category: 'video',
    categoryLabel: 'AI 视频与动效',
    date: '2026-11-25',
    pdfFile: '06-Gemini4-Neon从0到1制作Codex教程视频-完整流程与8招速查卡.pdf',
    pdfSize: '2.2 MB',
    summary:
      '拆解全自动代码化视频制作：口播分镜、Qwen3-TTS 声音克隆、HTML 动效与自动混音质检，文末附 Codex 8 招速查卡。',
    deliverables: ['6 步出片流水线', '4 套提示词模板', 'Codex 8 招速查卡'],
  },
]

export function getGuideBySlug(slug: string): GuideItem | undefined {
  return GUIDES.find((item) => item.slug === slug)
}
