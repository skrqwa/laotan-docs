<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  name: string
  href: string
  size: string
  type: string
}>()

const resolvedHref = computed(() => {
  const parts = props.href.split('/').map((seg, i) => (i === 0 ? seg : encodeURIComponent(seg)))
  return withBase(parts.join('/'))
})
</script>

<template>
  <a :href="resolvedHref" :download="name" class="dl-card">
    <div class="dl-icon" aria-hidden="true">
      <svg v-if="type.includes('ZIP')" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8" />
        <path d="M1 3h22v5H1z" />
        <path d="M10 12h4" />
      </svg>
      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    </div>
    <div class="dl-body">
      <div class="dl-name">{{ name }}</div>
      <div class="dl-meta">
        <span class="dl-pill">{{ type }}</span>
        <span>{{ size }}</span>
        <span>· 点击直接下载</span>
      </div>
    </div>
    <div class="dl-arrow" aria-hidden="true">↓</div>
  </a>
</template>

<style scoped>
.dl-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  margin: 12px 0;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  border-radius: 12px;
  text-decoration: none !important;
  box-shadow: var(--lt-card-shadow);
  transition: border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
}

.dl-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
  box-shadow: var(--lt-card-shadow-hover);
}

.dl-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.dl-icon svg {
  width: 20px;
  height: 20px;
}

.dl-body {
  min-width: 0;
  flex: 1;
}

.dl-name {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  word-break: break-all;
}

.dl-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  font-size: 12.5px;
  color: var(--vp-c-text-3);
}

.dl-pill {
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-weight: 600;
}

.dl-arrow {
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  padding: 0 4px;
}
</style>
