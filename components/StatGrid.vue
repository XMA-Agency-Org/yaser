<script setup lang="ts">
withDefaults(defineProps<{ cols?: number }>(), { cols: 4 })
</script>

<template>
  <div class="stat-grid" :style="{ '--cols': cols }">
    <slot />
  </div>
</template>

<style scoped>
.stat-grid {
  display: grid !important;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr)) !important;
  gap: var(--space-5) !important;
}
@media (max-width: 760px) {
  .stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
}
</style>
