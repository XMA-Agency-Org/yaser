# Conventions — how this deck is built

## Stack
- **Slidev** (`@slidev/cli` v52), Vue 3, UnoCSS. Package manager: **bun**.
- `bun run dev` — live preview at `http://localhost:3030`.
- `bun run build` — static SPA into `dist/` (deployed via `netlify.toml` / `vercel.json`).
- `bun run export` — PDF/PPTX export.

## Structure
```
slides.md            the deck — kept thin; content + component calls only
style.css            global design tokens + base typography + layout helpers
data/brands.ts       single source of truth for all brand data
components/*.vue      reusable slide pieces (auto-imported by Slidev)
docs/                this documentation
```

## Componentization
Slides stay thin. Anything repeated or non-trivial is a component:

| Component | Props | Purpose |
| :-- | :-- | :-- |
| `BrandCard` | `brand: Brand` | One reference brand (name · origin · note · IG) |
| `ReferenceGrid` | `brands: Brand[]`, `cols?` | Maps brands → cards in a CSS grid |
| `PositioningMap` | — | Price × perceived-luxury quadrant (reads `positioningPoints`) |
| `Stat` / `StatGrid` | `value`, `unit?`, `label` / `cols?` | KPI numerals (mono) |
| `Territory` | `index`, `title`, `scent`, `design`, `bestFor` | A creative-direction column |
| `SectionMarker` | `index`, `kicker?` | Numbered editorial divider |

## Adding / editing a brand
Edit the relevant array in `data/brands.ts` (`groupA`, `groupB`, `groupCWestern`,
`groupCLocal`, or the curated `competitiveSet` / `aspirational`). Keep group-grid notes to
**one line (~80 chars)** so the dense slides stay legible. The grids re-render automatically.

## Per-slide data imports
Each slide compiles as its own component, so a `<script setup>` import does **not** carry to
other slides. Any slide using brand data must import what it uses in its own `<script setup>`
block (see slides 8, 9, 13–16).

## Fit & zoom
Slides are a fixed canvas — content past the fold is clipped. The deck applies a global
`zoom: 0.6` via the headmatter `defaults:` block (and an explicit `zoom` on slide 1, which
`defaults` does not cover). Individual slides may also set `class: fill` (map) or
`class: dark-slide` (bookends). When adding a dense slide, prefer tightening copy over
raising zoom.

## Styling rules (from global + project conventions)
- Tokens only — no hardcoded colour/size/space values.
- One accent (`--clay`). No purple/blue, no glow, no gradient text, no pure black.
- All numerals use the `num` class (mono).
- No emojis anywhere — use SVG/CSS primitives.
- Every CSS declaration carries `!important` (see [design-system.md](./design-system.md)).
