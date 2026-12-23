<script setup lang="ts">
defineProps<{
  name: 'codex-pipeline' | 'dual-ai-loop'
}>()
</script>

<template>
  <div class="flow-wrap">
    <template v-if="name === 'codex-pipeline'">
      <div class="flow-caption">6 步端到端代码化视频流水线</div>
      <div class="flow-grid flow-grid--6">
        <div class="flow-node">
          <div class="flow-step">01</div>
          <div class="flow-title">选题与口播</div>
          <div class="flow-sub">三拍分镜表</div>
        </div>
        <div class="flow-node">
          <div class="flow-step">02</div>
          <div class="flow-title">声音克隆</div>
          <div class="flow-sub">Qwen3-TTS</div>
        </div>
        <div class="flow-node">
          <div class="flow-step">03</div>
          <div class="flow-title">真录屏素材</div>
          <div class="flow-sub">毫秒时间轴</div>
        </div>
        <div class="flow-node flow-node--accent">
          <div class="flow-step">04</div>
          <div class="flow-title">紫白动效</div>
          <div class="flow-sub">HTML + FFmpeg</div>
        </div>
        <div class="flow-node flow-node--accent">
          <div class="flow-step">05</div>
          <div class="flow-title">轻乐微音效</div>
          <div class="flow-sub">自动闪避混音</div>
        </div>
        <div class="flow-node flow-node--final">
          <div class="flow-step">06</div>
          <div class="flow-title">抽帧质检</div>
          <div class="flow-sub">封面与交付</div>
        </div>
      </div>
    </template>

    <template v-else-if="name === 'dual-ai-loop'">
      <div class="flow-caption">Antigravity × Codex CLI × 私人飞书单向协作闭环</div>
      <div class="flow-grid flow-grid--4">
        <div class="flow-node">
          <div class="flow-step">入口</div>
          <div class="flow-title">手机私人飞书</div>
          <div class="flow-sub">发素材与任务指令</div>
        </div>
        <div class="flow-node flow-node--accent">
          <div class="flow-step">总控大脑</div>
          <div class="flow-title">Antigravity · Neon</div>
          <div class="flow-sub">拆素材 / 定分镜 / 锁视觉</div>
        </div>
        <div class="flow-node flow-node--accent">
          <div class="flow-step">单向派发 · 禁递归</div>
          <div class="flow-title">Codex CLI</div>
          <div class="flow-sub">配音 / 渲染 / 混音质检</div>
        </div>
        <div class="flow-node flow-node--final">
          <div class="flow-step">闭环验收</div>
          <div class="flow-title">自动推回手机飞书</div>
          <div class="flow-sub">随时审片迭代</div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.flow-wrap {
  margin: 22px 0;
  padding: 18px;
  border-radius: 12px;
  background: var(--lt-card-bg);
  border: 1px solid var(--lt-card-border);
  box-shadow: var(--lt-card-shadow);
}

.flow-caption {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--vp-c-text-3);
  letter-spacing: 0.03em;
  margin-bottom: 14px;
}

.flow-grid {
  display: grid;
  gap: 12px;
}

.flow-grid--6 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.flow-grid--4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.flow-node {
  position: relative;
  padding: 13px 14px;
  border-radius: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
}

.flow-node--accent {
  background: var(--vp-c-brand-soft);
  border-color: rgba(30, 86, 160, 0.28);
}

.flow-node--final {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #FFFFFF;
}

.flow-step {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  margin-bottom: 5px;
}

.flow-node--final .flow-step {
  color: rgba(255, 255, 255, 0.8);
}

.flow-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.flow-node--final .flow-title {
  color: #FFFFFF;
}

.flow-sub {
  margin-top: 4px;
  font-size: 12.5px;
  color: var(--vp-c-text-2);
  line-height: 1.45;
}

.flow-node--final .flow-sub {
  color: rgba(255, 255, 255, 0.88);
}

@media (max-width: 780px) {
  .flow-grid--6,
  .flow-grid--4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .flow-grid--6,
  .flow-grid--4 {
    grid-template-columns: 1fr;
  }
}
</style>
