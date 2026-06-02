<script setup lang="ts">
import type { Brand } from '../data/brands'
withDefaults(defineProps<{ brands: Brand[]; cols?: number }>(), { cols: 3 })
</script>

<template>
  <div class="ref-grid" :style="{ '--cols': cols }">
    <BrandCard
      v-for="(brand, i) in brands"
      :key="brand.name"
      :brand="brand"
      :index="i"
      :style="{ '--i': i }"
    />
  </div>
</template>

<style scoped>
.ref-grid {
  display: grid !important;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr)) !important;
  column-gap: var(--space-5) !important;
  row-gap: 0 !important;
  margin-top: var(--space-4) !important;
}
.ref-grid > * {
  animation: rise var(--dur) var(--ease) both !important;
  animation-delay: calc(var(--i) * 45ms) !important;
}
@keyframes rise {
  from { opacity: 0 !important; transform: translateY(10px) !important; }
  to { opacity: 1 !important; transform: translateY(0) !important; }
}
@media (max-width: 900px) {
  .ref-grid { grid-template-columns: 1fr !important; }
}
</style>
