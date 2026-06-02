<script setup lang="ts">
defineProps<{ value: string; unit?: string; label: string }>()
</script>

<template>
  <div class="stat">
    <div class="stat__value num">
      {{ value }}<span v-if="unit" class="stat__unit">{{ unit }}</span>
    </div>
    <div class="stat__label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat { padding: var(--space-3) 0 !important; border-top: 1px solid var(--ink) !important; }
.stat__value {
  font-size: var(--step-3) !important;
  line-height: 1 !important;
  color: var(--ink) !important;
  font-weight: 500 !important;
  letter-spacing: -0.02em !important;
}
.stat__unit {
  font-size: 0.42em !important;
  color: var(--ink-faint) !important;
  margin-left: 0.4rem !important;
  letter-spacing: 0.04em !important;
}
.stat__label {
  margin-top: var(--space-2) !important;
  font-size: var(--step--1) !important;
  color: var(--ink-soft) !important;
  letter-spacing: 0.02em !important;
  line-height: 1.4 !important;
}
</style>
