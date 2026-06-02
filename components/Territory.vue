<script setup lang="ts">
defineProps<{
  index: string
  title: string
  scent: string
  design: string
  bestFor: string
}>()
</script>

<template>
  <div class="territory">
    <span class="territory__index num">{{ index }}</span>
    <h3 class="territory__title">{{ title }}</h3>
    <dl class="territory__body">
      <div>
        <dt>Scent world</dt>
        <dd>{{ scent }}</dd>
      </div>
      <div>
        <dt>Design logic</dt>
        <dd>{{ design }}</dd>
      </div>
    </dl>
    <span class="territory__tag">{{ bestFor }}</span>
  </div>
</template>

<style scoped>
.territory {
  display: flex !important;
  flex-direction: column !important;
  gap: var(--space-2) !important;
  padding-top: var(--space-3) !important;
  border-top: 2px solid var(--ink) !important;
  height: 100% !important;
}
.territory__index {
  font-size: var(--step--1) !important;
  color: var(--clay-deep) !important;
  letter-spacing: 0.04em !important;
}
.territory__title {
  font-family: var(--font-serif) !important;
  font-size: var(--step-2) !important;
  font-weight: 400 !important;
  letter-spacing: var(--track-tight) !important;
  margin: 0 0 var(--space-1) !important;
  line-height: 1.05 !important;
}
.territory__body { margin: 0 !important; display: flex !important; flex-direction: column !important; gap: var(--space-2) !important; flex: 1 !important; }
.territory__body dt {
  font-family: var(--font-mono) !important;
  font-size: 0.66rem !important;
  text-transform: uppercase !important;
  letter-spacing: var(--track-wide) !important;
  color: var(--ink-faint) !important;
  margin-bottom: 0.2rem !important;
}
.territory__body dd {
  margin: 0 !important;
  font-size: var(--step--1) !important;
  line-height: 1.5 !important;
  color: var(--ink-soft) !important;
}
.territory__tag {
  margin-top: var(--space-2) !important;
  align-self: flex-start !important;
  font-family: var(--font-mono) !important;
  font-size: var(--step--1) !important;
  letter-spacing: 0.02em !important;
  color: var(--clay-deep) !important;
  border: 1px solid var(--clay-line) !important;
  border-radius: 999px !important;
  padding: 0.2rem 0.7rem !important;
}
</style>
