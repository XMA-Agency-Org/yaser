<script setup lang="ts">
defineProps<{ index: string; kicker?: string }>()
</script>

<template>
  <div class="marker">
    <span class="marker__index num">{{ index }}</span>
    <div class="marker__line" />
    <span v-if="kicker" class="marker__kicker">{{ kicker }}</span>
  </div>
</template>

<style scoped>
.marker { display: flex !important; align-items: center !important; gap: var(--space-3) !important; margin-bottom: var(--space-3) !important; }
.marker__index {
  font-size: var(--step-1) !important;
  color: var(--clay-deep) !important;
  letter-spacing: 0 !important;
}
.marker__line { width: 3rem !important; height: 1px !important; background: var(--clay) !important; }
.marker__kicker {
  font-family: var(--font-mono) !important;
  font-size: var(--step--1) !important;
  text-transform: uppercase !important;
  letter-spacing: var(--track-wide) !important;
  color: var(--ink-soft) !important;
}
</style>
