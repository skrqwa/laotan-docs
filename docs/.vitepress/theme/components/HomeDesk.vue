<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { CATEGORIES, GUIDES, type CategoryId, type GuideItem } from '../data/guides'

const activeCategory = ref<CategoryId>('all')
const copiedSlug = ref<string | null>(null)
const copyingSlug = ref<string | null>(null)

const latestGuide = computed(() => GUIDES.find((g) => g.isLatest) ?? GUIDES[0])

const filteredGuides = computed(() => {
  if (activeCategory.value === 'all') return GUIDES
  return GUIDES.filter((g) => g.category === activeCategory.value)
})

function countByCategory(id: CategoryId): number {
  if (id === 'all') return GUIDES.length
  return GUIDES.filter((g) => g.category === id).length
}

function guideHref(guide: GuideItem): string {
  return withBase(guide.link)
}

function pdfHref(guide: GuideItem): string {
  return withBase(`/pdfs/${encodeURIComponent(guide.pdfFile)}`)
}

function openLocalSearch() {
  const btn = document.querySelector<HTMLButtonElement>('#local-search button, .VPNavBarSearch button')
  if (btn) {
    btn.click()
  }
}

async function fallbackCopy(text: string): Promise<boolean> {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.focus()
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } finally {
    document.body.removeChild(textarea)
  }
  return ok
}

async function copyGuideForAi(slug: string) {
  if (copyingSlug.value === slug) return
  copyingSlug.value = slug
  try {
    const res = await fetch(withBase(`/raw/${slug}.md`))
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
    } else {
      const ok = await fallbackCopy(text)
      if (!ok) throw new Error('fallback copy failed')
    }
    copiedSlug.value = slug
    setTimeout(() => {
      if (copiedSlug.value === slug) copiedSlug.value = null
    }, 2600)
  } finally {
    copyingSlug.value = null
  }
}
</script>

<template>
  <main class="desk-page">
    <!-- 顶部书眉与核心定位 -->
    <header class="desk-hero">
      <div class="hero-eyebrow">
        <span class="eyebrow-dot" aria-hidden="true" />
        <span>免登录开放阅读 · 随新视频同步更新</span>
      </div>
      <h1 class="hero-title">老坛Lab · 公开资料库</h1>
      <p class="hero-lead">
        这里集中存放往期与最新视频的全部配套手册、AI 一键配置 SOP 与提示词模板。不需要自己一行行敲命令，点击「复制发给 AI」直接整篇发给你的反重力或 Codex 即可开始配置。
      </p>

      <div class="hero-toolbar">
        <button type="button" class="search-trigger" @click="openLocalSearch">
          <svg class="tool-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span class="search-placeholder">搜索手册、插件名、提示词或报错关键词…</span>
          <kbd class="search-kbd">Ctrl K</kbd>
        </button>

        <div class="hero-stats">
          <span>已收录 <strong>{{ GUIDES.length }}</strong> 篇实操手册</span>
          <span class="stat-sep">·</span>
          <span>全站支持 PDF 离线下载</span>
        </div>
      </div>
    </header>

    <!-- 最新置顶手册 -->
    <section v-if="latestGuide" class="featured-section" aria-label="最新一期手册">
      <div class="featured-card">
        <div class="featured-main">
          <div class="card-top-row">
            <span class="badge badge--warm">最新一期</span>
            <span class="badge badge--brand">{{ latestGuide.categoryLabel }}</span>
            <span class="card-date">{{ latestGuide.date }}</span>
          </div>
          <h2 class="featured-title">
            <a :href="guideHref(latestGuide)">{{ latestGuide.shortTitle }}</a>
          </h2>
          <p class="featured-sub">{{ latestGuide.subtitle }}</p>
          <p class="featured-summary">{{ latestGuide.summary }}</p>
          <div class="deliverable-row">
            <span v-for="item in latestGuide.deliverables" :key="item" class="deliverable-chip">
              {{ item }}
            </span>
          </div>
        </div>

        <div class="featured-actions">
          <a :href="guideHref(latestGuide)" class="btn btn--primary">
            <span>打开完整手册</span>
            <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            class="btn btn--secondary"
            :class="{ 'is-copied': copiedSlug === latestGuide.slug }"
            @click="copyGuideForAi(latestGuide.slug)"
          >
            <span v-if="copiedSlug === latestGuide.slug">✓ 已复制全文（可粘贴给 AI）</span>
            <span v-else-if="copyingSlug === latestGuide.slug">正在读取全文…</span>
            <span v-else>一键复制整篇发给 AI</span>
          </button>
          <a :href="pdfHref(latestGuide)" :download="latestGuide.pdfFile" class="btn btn--ghost">
            下载高清 PDF（{{ latestGuide.pdfSize }}）
          </a>
        </div>
      </div>
    </section>

    <!-- 分类筛选与历期目录 -->
    <section class="catalog-section" aria-label="全部手册目录">
      <div class="catalog-header">
        <h2 class="section-heading">历期配套手册</h2>
        <div class="filter-bar" role="tablist" aria-label="按专题筛选">
          <button
            v-for="cat in CATEGORIES"
            :key="cat.id"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat.id"
            class="filter-pill"
            :class="{ 'is-active': activeCategory === cat.id }"
            @click="activeCategory = cat.id"
          >
            <span>{{ cat.label }}</span>
            <span class="pill-count">{{ countByCategory(cat.id) }}</span>
          </button>
        </div>
      </div>

      <div class="guide-grid">
        <article v-for="guide in filteredGuides" :key="guide.slug" class="guide-card">
          <div class="card-top-row">
            <span v-if="guide.isLatest" class="badge badge--warm">最新</span>
            <span class="badge badge--brand">{{ guide.categoryLabel }}</span>
            <span v-if="guide.hasAiSop" class="badge badge--soft">AI 一键 SOP</span>
            <span class="card-date">{{ guide.date }}</span>
          </div>

          <h3 class="guide-title">
            <a :href="guideHref(guide)">{{ guide.shortTitle }}</a>
          </h3>
          <p class="guide-summary">{{ guide.summary }}</p>

          <div class="deliverable-row">
            <span v-for="item in guide.deliverables" :key="item" class="deliverable-chip">
              {{ item }}
            </span>
          </div>

          <div class="guide-footer">
            <a :href="guideHref(guide)" class="card-link-main">
              <span>阅读手册</span>
              <span aria-hidden="true">→</span>
            </a>

            <div class="card-quick-ops">
              <button
                type="button"
                class="mini-btn"
                :class="{ 'is-copied': copiedSlug === guide.slug }"
                @click="copyGuideForAi(guide.slug)"
              >
                <span v-if="copiedSlug === guide.slug">✓ 已复制</span>
                <span v-else-if="copyingSlug === guide.slug">复制中…</span>
                <span v-else>复制给 AI</span>
              </button>
              <a :href="pdfHref(guide)" :download="guide.pdfFile" class="mini-btn">
                PDF
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- 延伸工具与开放项目 -->
    <section class="ecosystem-section" aria-label="延伸开源站点">
      <h2 class="section-heading">配套公开项目</h2>
      <div class="eco-grid">
        <a
          href="https://skrqwa.github.io/laotan-atlas/"
          target="_blank"
          rel="noopener noreferrer"
          class="eco-card"
        >
          <div class="eco-tag">审美与动效图录</div>
          <div class="eco-title">老坛藏图录 · Aesthetics & Motion Atlas</div>
          <div class="eco-desc">
            49 份东方留白与当代视觉交互参考、十五策工具路由矩阵与三卷动效藏书阁。
          </div>
        </a>

        <a
          href="https://skrqwa.github.io/video-style-kit-community/"
          target="_blank"
          rel="noopener noreferrer"
          class="eco-card"
        >
          <div class="eco-tag">在线可视化演示台</div>
          <div class="eco-title">Video Style Kit 社区开源版 v5.0</div>
          <div class="eco-desc">
            免安装直接在浏览器里切换 4 套招牌视频画风、修改标题数字并预览电影级动效。
          </div>
        </a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.desk-page {
  max-width: 1120px;
  margin: 0 auto;
  padding: 40px 24px 72px;
}

.desk-hero {
  padding-bottom: 30px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #239B56;
  box-shadow: 0 0 0 3px rgba(35, 155, 86, 0.16);
}

.hero-title {
  margin: 16px 0 12px;
  font-family: var(--lt-font-serif);
  font-size: clamp(2rem, 4vw, 2.85rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.hero-lead {
  margin: 0;
  max-width: 740px;
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.hero-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 24px;
}

.search-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  width: min(460px, 100%);
  height: 44px;
  padding: 0 14px;
  border-radius: 10px;
  background: var(--lt-card-bg);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-3);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  box-shadow: var(--lt-card-shadow);
  transition: border-color 160ms ease, color 160ms ease;
}

.search-trigger:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-2);
}

.tool-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.search-placeholder {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-kbd {
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-family: var(--vp-font-family-mono);
  font-size: 11.5px;
  color: var(--vp-c-text-2);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.hero-stats strong {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.stat-sep {
  color: var(--vp-c-text-3);
}

/* 置顶最新手册 */
.featured-section {
  margin-top: 28px;
}

.featured-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 256px;
  gap: 28px;
  align-items: center;
  padding: 26px 28px;
  border-radius: 16px;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  border-left: 4px solid var(--lt-accent-warm);
  box-shadow: var(--lt-card-shadow);
}

.featured-title {
  margin: 12px 0 6px;
  font-size: clamp(1.3rem, 2.2vw, 1.6rem);
  font-weight: 700;
  line-height: 1.32;
  color: var(--vp-c-text-1);
}

.featured-title a {
  color: inherit;
  text-decoration: none;
}

.featured-title a:hover {
  color: var(--vp-c-brand-1);
}

.featured-sub {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.featured-summary {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.featured-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* 通用徽章与按钮 */
.card-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
}

.badge--warm {
  color: var(--lt-accent-warm);
  background: var(--lt-accent-warm-soft);
}

.badge--brand {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.badge--soft {
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
}

.card-date {
  margin-left: auto;
  font-size: 12px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.deliverable-row {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 14px;
}

.deliverable-chip {
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 41px;
  padding: 0 16px;
  border-radius: 9px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, transform 120ms ease;
}

.btn:active {
  transform: translateY(1px);
}

.btn--primary {
  background: var(--vp-c-brand-1);
  color: #FFFFFF;
  border: 1px solid transparent;
}

.btn--primary:hover {
  background: var(--vp-c-brand-2);
}

.btn--secondary {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-border);
}

.btn--secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.btn--secondary.is-copied {
  background: #1B7A4B;
  border-color: #1B7A4B;
  color: #FFFFFF;
}

.btn--ghost {
  background: transparent;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-border);
}

.btn--ghost:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

/* 历期手册目录 */
.catalog-section {
  margin-top: 44px;
}

.catalog-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 20px;
}

.section-heading {
  margin: 0;
  font-size: 1.22rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 13px;
  border-radius: 999px;
  background: var(--lt-card-bg);
  border: 1px solid var(--vp-c-border);
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 150ms ease;
}

.filter-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.filter-pill.is-active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #FFFFFF;
}

.pill-count {
  font-size: 11.5px;
  opacity: 0.78;
}

.guide-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.guide-card {
  display: flex;
  flex-direction: column;
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  box-shadow: var(--lt-card-shadow);
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.guide-card:hover {
  transform: translateY(-2px);
  border-color: rgba(30, 86, 160, 0.36);
  box-shadow: var(--lt-card-shadow-hover);
}

.guide-title {
  margin: 12px 0 8px;
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.38;
  color: var(--vp-c-text-1);
}

.guide-title a {
  color: inherit;
  text-decoration: none;
}

.guide-title a:hover {
  color: var(--vp-c-brand-1);
}

.guide-summary {
  margin: 0;
  font-size: 14px;
  line-height: 1.66;
  color: var(--vp-c-text-2);
  flex: 1;
}

.guide-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}

.card-link-main {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.card-link-main:hover {
  text-decoration: underline;
}

.card-quick-ops {
  display: flex;
  align-items: center;
  gap: 7px;
}

.mini-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  padding: 0 10px;
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-decoration: none;
  cursor: pointer;
  transition: all 140ms ease;
}

.mini-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.mini-btn.is-copied {
  background: #1B7A4B;
  border-color: #1B7A4B;
  color: #FFFFFF;
}

/* 底部配套公开项目 */
.ecosystem-section {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--vp-c-divider);
}

.eco-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.eco-card {
  display: block;
  padding: 18px 20px;
  border-radius: 13px;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  text-decoration: none;
  transition: border-color 160ms ease, transform 160ms ease;
}

.eco-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.eco-tag {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.eco-title {
  margin-top: 6px;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.eco-desc {
  margin-top: 6px;
  font-size: 13.5px;
  line-height: 1.62;
  color: var(--vp-c-text-2);
}

@media (max-width: 860px) {
  .featured-card {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .featured-actions {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .featured-actions .btn {
    flex: 1 1 180px;
  }

  .guide-grid,
  .eco-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .desk-page {
    padding: 24px 16px 56px;
  }

  .featured-card {
    padding: 20px 18px;
  }

  .search-kbd {
    display: none;
  }
}
</style>
