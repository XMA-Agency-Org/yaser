# Design System — Quiet-Luxury Ivory

The deck's look is **ivory gallery / quiet luxury**: a warm bone canvas, ink text, one
restrained clay accent, large editorial serif, airy spacing. The guiding principle (taken
from the brief itself) is *restraint reads more expensive* — so there is **one** accent
colour, no gold, no glow, no gradients.

All values live as CSS custom properties in [`style.css`](../style.css) and are referenced
everywhere — **never hardcode a colour, size or space value in a component or slide.**

## Tokens

### Colour
| Token | Value | Use |
| :-- | :-- | :-- |
| `--bone` | `#f5f1ea` | Primary slide background |
| `--bone-2` / `--bone-3` | `#efe9df` / `#e7dfd2` | Panels, subtle fills |
| `--ink` | `#1a1714` | Primary text, axis lines, dots |
| `--ink-soft` | `#5c544b` | Secondary text, notes |
| `--ink-faint` | `#8c8275` | Origins, captions, meta |
| `--line` | `#ded5c7` | Hairline dividers |
| `--clay` | `#a6603d` | The single accent (eyebrow rule, target dot) |
| `--clay-deep` | `#7d4226` | Accent text (eyebrows, IG handles, emphasis) |
| `--clay-soft` / `--clay-line` | rgba clay | Accent fills / accent borders |
| `--ink-bg` / `--ink-bg-2` | `#16130f` / `#211c16` | Dark bookend slides only (cover, divider, closing) |

### Type
- **Serif** `Fraunces` — display headlines, brand names, ledes, the mandate statement.
- **Sans** `Outfit` — body copy, UI labels.
- **Mono** `JetBrains Mono` — **all numerals/data**, eyebrows, origins, captions, tags.
- Fluid scale `--step--1 … --step-6` via `clamp()`. Tracking/leading tokens
  (`--track-tight`, `--leading-snug`, …) drive rhythm.
- Fonts are loaded by Slidev's `fonts:` headmatter block in `slides.md` (Google Fonts).

### Space & rhythm
`--space-1 … --space-8` (0.35rem → 6.4rem), `--radius`, `--radius-lg`, `--measure: 60ch`,
plus `--ease` and `--dur` for motion.

## Motion
Calm by design. Reference grids and map points use short staggered CSS rise/pop reveals
(`transform`/`opacity` only). Cards lift 2px on hover. **No** continuous loops, parallax,
or scroll-jacking.

## `!important` policy
Every declaration in `style.css` and the component `<style>` blocks carries `!important`.
This is intentional: it guarantees the design tokens win over the Slidev default theme +
UnoCSS reset. The transform is applied by [`/tmp/add_important.py`](#) — if you add new CSS,
keep declarations single-purpose and append `!important` to each.

## Dark bookend slides
Opt a slide into the dark palette with `class: dark-slide` in its frontmatter. Used only for
the cover, the reference-landscape divider, and the closing slide.
