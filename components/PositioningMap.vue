<script setup lang="ts">
import { positioningPoints } from '../data/brands'
</script>

<template>
  <div class="map">
    <div class="map__plane">
      <!-- accessible-premium band (the lane this brand enters) -->
      <div class="map__band" />

      <!-- axes -->
      <div class="map__axis map__axis--y" />
      <div class="map__axis map__axis--x" />

      <!-- points -->
      <div
        v-for="(p, i) in positioningPoints"
        :key="p.label"
        class="map__pt"
        :class="{ 'map__pt--target': p.target }"
        :style="{ left: p.x + '%', bottom: p.y + '%', '--i': i }"
      >
        <span class="map__dot" />
        <span class="map__label">{{ p.label }}</span>
      </div>

      <!-- axis captions -->
      <span class="map__cap map__cap--y">Perceived luxury →</span>
      <span class="map__cap map__cap--x">Price →</span>
    </div>

    <div class="map__legend">
      <span class="map__legend-item"><span class="map__swatch map__swatch--ref" /> References</span>
      <span class="map__legend-item"><span class="map__swatch map__swatch--target" /> The brand — the gap we engineer</span>
    </div>
  </div>
</template>

<style scoped>
.map { display: flex !important; flex-direction: column !important; gap: var(--space-3) !important; height: 100% !important; }
.map__plane {
  position: relative !important;
  flex: 1 !important;
  min-height: 0 !important;
  border-left: 1px solid var(--ink) !important;
  border-bottom: 1px solid var(--ink) !important;
  margin: var(--space-3) var(--space-5) var(--space-3) var(--space-4) !important;
}
.map__band {
  position: absolute !important;
  left: 24% !important;
  width: 34% !important;
  top: 0 !important;
  bottom: 0 !important;
  background: var(--clay-soft) !important;
  border-left: 1px dashed var(--clay-line) !important;
  border-right: 1px dashed var(--clay-line) !important;
}
.map__axis { position: absolute !important; background: var(--line) !important; }

.map__pt {
  position: absolute !important;
  transform: translate(-50%, 50%) !important;
  display: flex !important;
  align-items: center !important;
  gap: 0.45rem !important;
  animation: pop var(--dur) var(--ease) both !important;
  animation-delay: calc(var(--i) * 70ms) !important;
  white-space: nowrap !important;
}
@keyframes pop { from { opacity: 0 !important; transform: translate(-50%, 50%) scale(0.6) !important; } to { opacity: 1 !important; transform: translate(-50%, 50%) scale(1) !important; } }

.map__dot {
  width: 9px !important; height: 9px !important; border-radius: 50% !important;
  background: var(--ink) !important; flex: none !important;
}
.map__label {
  font-family: var(--font-mono) !important;
  font-size: var(--step--1) !important;
  letter-spacing: 0.02em !important;
  color: var(--ink-soft) !important;
}
.map__pt--target .map__dot {
  width: 15px !important; height: 15px !important;
  background: var(--clay) !important;
  box-shadow: 0 0 0 5px var(--clay-soft) !important;
}
.map__pt--target .map__label {
  font-family: var(--font-serif) !important;
  font-size: var(--step-0) !important;
  color: var(--clay-deep) !important;
  font-weight: 500 !important;
  letter-spacing: var(--track-tight) !important;
}

.map__cap {
  position: absolute !important;
  font-family: var(--font-mono) !important;
  font-size: var(--step--1) !important;
  letter-spacing: var(--track-wide) !important;
  text-transform: uppercase !important;
  color: var(--ink-faint) !important;
}
.map__cap--x { bottom: -1.7rem !important; right: 0 !important; }
.map__cap--y { top: -0.2rem !important; left: -0.6rem !important; transform-origin: left !important; transform: rotate(-90deg) translateX(-100%) !important; }

.map__legend { display: flex !important; gap: var(--space-5) !important; padding-left: var(--space-4) !important; }
.map__legend-item {
  display: inline-flex !important; align-items: center !important; gap: 0.5rem !important;
  font-size: var(--step--1) !important; color: var(--ink-soft) !important;
}
.map__swatch { width: 11px !important; height: 11px !important; border-radius: 50% !important; display: inline-block !important; }
.map__swatch--ref { background: var(--ink) !important; }
.map__swatch--target { background: var(--clay) !important; }
</style>
