<script setup lang="ts">
import type { Brand } from '../data/brands'
defineProps<{ brand: Brand; index?: number }>()
const prettyUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
const igUrl = (handle: string) => `https://www.instagram.com/${handle.replace(/^@/, '')}/`
</script>

<template>
  <div class="brand-card">
    <div class="brand-card__head">
      <span class="brand-card__name">{{ brand.name }}</span>
      <span class="brand-card__origin">{{ brand.origin }}</span>
    </div>
    <p class="brand-card__note">{{ brand.note }}</p>
    <div v-if="brand.ig || brand.web" class="brand-card__meta num">
      <a v-if="brand.ig" :href="igUrl(brand.ig)" target="_blank" rel="noopener" class="brand-card__ig">{{ brand.ig }}</a>
      <a v-if="brand.web" :href="brand.web" target="_blank" rel="noopener" class="brand-card__web">{{ prettyUrl(brand.web) }}</a>
    </div>
  </div>
</template>

<style scoped>
.brand-card {
  border-top: 1px solid var(--clay-line) !important;
  padding: var(--space-3) 0 var(--space-2) !important;
  display: flex !important;
  flex-direction: column !important;
  gap: var(--space-1) !important;
  transition: transform var(--dur) var(--ease), border-color var(--dur) var(--ease) !important;
}
.brand-card:hover {
  transform: translateY(-2px) !important;
  border-color: var(--clay) !important;
}
.brand-card__head {
  display: flex !important;
  align-items: baseline !important;
  justify-content: space-between !important;
  gap: var(--space-3) !important;
}
.brand-card__name {
  font-family: var(--font-serif) !important;
  font-size: var(--step-1) !important;
  font-weight: 420 !important;
  letter-spacing: var(--track-tight) !important;
  color: var(--ink) !important;
  line-height: 1.05 !important;
}
.brand-card__origin {
  font-family: var(--font-mono) !important;
  font-size: var(--step--1) !important;
  letter-spacing: 0.04em !important;
  color: var(--ink-faint) !important;
  white-space: nowrap !important;
}
.brand-card__note {
  font-size: var(--step--1) !important;
  line-height: 1.5 !important;
  color: var(--ink-soft) !important;
  margin: 0 !important;
  max-width: none !important;
}
.brand-card__meta {
  display: flex !important;
  align-items: baseline !important;
  justify-content: space-between !important;
  gap: var(--space-3) !important;
  margin-top: var(--space-1) !important;
}
.brand-card__ig {
  font-size: var(--step--1) !important;
  color: var(--clay-deep) !important;
  letter-spacing: 0.01em !important;
  text-decoration: none !important;
  border-bottom: 1px solid transparent !important;
  white-space: nowrap !important;
  transition: border-color var(--dur) var(--ease) !important;
}
.brand-card__ig:hover {
  border-bottom-color: var(--clay-line) !important;
}
.brand-card__web {
  font-size: var(--step--1) !important;
  color: var(--ink-faint) !important;
  letter-spacing: 0.01em !important;
  text-decoration: none !important;
  border-bottom: 1px solid transparent !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  transition: color var(--dur) var(--ease), border-color var(--dur) var(--ease) !important;
}
.brand-card__web:hover {
  color: var(--clay-deep) !important;
  border-bottom-color: var(--clay-line) !important;
}
</style>
