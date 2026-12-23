<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { getGuideBySlug } from '../data/guides'

const props = defineProps<{
  slug: string
}>()

const guide = computed(() => getGuideBySlug(props.slug))
const copyState = ref<'idle' | 'loading' | 'copied' | 'error'>('idle')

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

async function copyFullGuide() {
  if (copyState.value === 'loading') return
  copyState.value = 'loading'
  try {
    const res = await fetch(withBase(`/raw/${props.slug}.md`))
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
    } else {
      const ok = await fallbackCopy(text)
      if (!ok) throw new Error('fallback copy failed')
    }
    copyState.value = 'copied'
    setTimeout(() => {
      copyState.value = 'idle'
    }, 2800)
  } catch {
    copyState.value = 'error'
    setTimeout(() => {
      copyState.value = 'idle'
    }, 3000)
  }
}

const pdfHref = computed(() =>
  guide.value ? withBase(`/pdfs/${encodeURIComponent(guide.value.pdfFile)}`) : '#',
)
const rawHref = computed(() => withBase(`/raw/${props.slug}.md`))
</script>

<template>
  <div v-if="guide" class="doc-action-bar" role="region" aria-label="手册快捷操作">
    <div class="doc-meta-row">
      <span class="meta-badge">{{ guide.categoryLabel }}</span>
      <span v-if="guide.hasAiSop" class="meta-badge meta-badge--sop">支持整篇发给 AI 自动配置</span>
      <span class="meta-date">更新于 {{ guide.date }}</span>
    </div>

    <div class="doc-actions">
      <button
        type="button"
        class="action-btn action-btn--primary"
        :class="{ 'is-copied': copyState === 'copied' }"
        @click="copyFullGuide"
      >
        <svg v-if="copyState !== 'copied'" class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <svg v-else class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M20 6L9 17l-5-5" />
        </svg>
        <span v-if="copyState === 'idle'">一键复制整篇发给 AI</span>
        <span v-else-if="copyState === 'loading'">正在读取全文…</span>
        <span v-else-if="copyState === 'copied'">已复制全文 · 可直接粘贴给 AI</span>
        <span v-else>复制失败，请点右侧下载 .md</span>
      </button>

      <a :href="pdfHref" :download="guide.pdfFile" class="action-btn action-btn--secondary">
        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <polyline points="9 15 12 18 15 15" />
        </svg>
        <span>下载 PDF（{{ guide.pdfSize }}）</span>
      </a>

      <a :href="rawHref" :download="`${guide.slug}.md`" class="action-btn action-btn--ghost" title="下载 Markdown 源文件">
        <span>.md</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.doc-action-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 16px;
  margin: 14px 0 26px;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  border-radius: 12px;
  box-shadow: var(--lt-card-shadow);
}

.doc-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
}

.meta-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.meta-badge--sop {
  color: var(--lt-accent-warm);
  background: var(--lt-accent-warm-soft);
}

.meta-date {
  color: var(--vp-c-text-3);
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.doc-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 38px;
  padding: 0 15px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
  transition: transform 140ms ease, background-color 160ms ease, border-color 160ms ease, color 160ms ease;
}

.action-btn:active {
  transform: translateY(1px);
}

.action-btn--primary {
  background: var(--vp-c-brand-1);
  color: #FFFFFF !important;
  border: 1px solid transparent;
}

.action-btn--primary:hover {
  background: var(--vp-c-brand-2);
}

.action-btn--primary.is-copied {
  background: #1B7A4B;
}

.action-btn--secondary {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-border);
}

.action-btn--secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.action-btn--ghost {
  padding: 0 11px;
  background: transparent;
  color: var(--vp-c-text-2) !important;
  border: 1px solid var(--vp-c-border);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
}

.action-btn--ghost:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.btn-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

@media (max-width: 640px) {
  .meta-date {
    margin-left: 0;
  }

  .action-btn--primary {
    flex: 1 1 100%;
  }

  .action-btn--secondary {
    flex: 1 1 auto;
  }
}
</style>
