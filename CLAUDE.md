# Project: Yaser — Perfume Brand Launch Deck

## Overview
- **Type**: Slidev presentation (static SPA)
- **Stack**: Slidev v52, Vue 3, UnoCSS, TypeScript
- **Package Manager**: bun
- **Started**: 2026-06-02
- **Source**: `../Market research .md` — XMA Agency Creative Research & Discovery Brief

## Architecture Decisions
- Design tokens are the single source of styling truth in `style.css`; nothing is hardcoded.
- Brand data is centralized in `data/brands.ts` so reference slides are data-driven.
- Slides stay thin — repeated/non-trivial markup is extracted into `components/*.vue`.
- A global `zoom: 0.6` (headmatter `defaults:` + explicit on slide 1) keeps every slide inside
  the fixed canvas and visually consistent.

## Preferences & Rules
- **Aesthetic**: ivory quiet-luxury — bone base, ink text, ONE clay accent. No gold, no glow,
  no purple/blue, no gradient text, no pure black. Restraint reads more expensive.
- **Tone**: client-facing pitch — omit internal hedges from the deck body.
- **Reference depth**: carry all 28 brands; group-grid notes are crisp one-liners.
- All numerals use the `num` class (JetBrains Mono).
- Every CSS declaration carries `!important` (so tokens beat the Slidev theme/UnoCSS reset).

## Patterns & Conventions
- Each slide compiles as its own component → `<script setup>` imports do NOT carry across
  slides. Every data-using slide imports what it needs in its own `<script setup>`.
- Dark slides opt in with `class: dark-slide`; the map uses `class: fill`.
- See `docs/` for the full design system, content map, and conventions.

## Learnings & Corrections
- ❌ Inline `unit` on a large mono `Stat` value had no line-break opportunity and overflowed
  into the next column → ✅ fold the unit word into the label instead.
- ❌ 12 rich brand cards overflowed the fixed slide canvas → ✅ tighten notes to one line AND
  rely on the global `zoom: 0.6`.
- ❌ Positioning-map points placed too close collided their labels →
  ✅ stagger x/y so each label has clearance.
- `defaults: { zoom }` in headmatter applies to all slides EXCEPT slide 1 — slide 1 needs its
  own `zoom` in the headmatter.

## Dependencies & Tooling
- `@slidev/cli`, `@slidev/theme-default`, `@slidev/theme-seriph`, `vue`.
- Fonts via Slidev `fonts:` headmatter (Google Fonts): Fraunces, Outfit, JetBrains Mono.

## Component Registry
`BrandCard`, `ReferenceGrid`, `PositioningMap`, `Stat`, `StatGrid`, `Territory`,
`SectionMarker` — documented in `docs/conventions.md`.

## Current State
20-slide deck complete and building cleanly (`bun run build`). Verified in-browser: cover,
snapshot, positioning map, and all four reference grids. Brand name/identity is still TBD in
the source brief — the cover and copy use the placeholder framing intentionally.
