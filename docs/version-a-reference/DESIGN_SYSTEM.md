# 14K — Design System

**Aesthetic Direction:** Balanced Professional · Modern Editorial Minimalism  
**Brand Mark:** `14K` (rotated 90° clockwise monogram derived from Akbar Dwi Kurniawan: A→1, D→4, K→K)

## Color Tokens

| Token | Hex | Light Mode Role | Dark Mode Role |
|---|---|---|---|
| Warm Ivory | `#F5F4F0` | Primary background | Primary text / foreground |
| Warm Stone | `#EBE9E2` | Subtle surface / card tint | — |
| Deep Charcoal | `#141414` | Primary text / ink | Primary background |
| Elevated Charcoal | `#1C1C1C` | — | Elevated card / surface |
| Signature Maroon | `#800020` | Primary CTA, active highlight, badge accent | Button fill with light text |
| Muted Burgundy | `#B85C70` | — | Primary interactive accent / links (AA on `#141414`) |
| Muted Gold | `#B39A68` | Fine rules, hairlines, dark-mode secondary accent | Secondary accent, key rule lines |
| Deep Bronze Gold | `#7A6338` | Accessible gold-family text/label on `#F5F4F0` | — |
| Muted Slate | `#57554F` / `#A3A098` | Secondary copy & metadata | Secondary copy & metadata |

### Contrast Compliance (WCAG AA)
- `#141414` on `#F5F4F0`: ~16.6:1 (AAA)
- `#800020` on `#F5F4F0`: ~8.7:1 (AAA)
- `#F5F4F0` on `#800020`: ~8.7:1 (AAA)
- `#B85C70` on `#141414`: ~4.7:1 (AA large & normal text)
- `#7A6338` on `#F5F4F0`: ~4.9:1 (AA normal text, used instead of raw `#B39A68` for small text on ivory)
- `#B39A68` on `#141414`: ~6.9:1 (AA/AAA)

## Typography

- **Display & Headings:** `Plus Jakarta Sans` (weights 500, 600, 700, tight tracking `-0.025em`) — crisp geometric editorial presence.
- **Body Copy:** `Inter` (weights 400, 500, 600, generous line-height `1.65`) — high-legibility prose.
- **Technical Metadata & Metrics:** `JetBrains Mono` (weights 400, 500, `tabular-nums`) — for model metrics, version tags, and tabular data.

## Layout, Spacing & Motion Principles

- **Grid:** Max container width `1200px` (`max-w-6xl`), generous vertical rhythm (`py-20` to `py-28`), crisp `1px` architectural hairlines (`border-border`), subtle radius (`rounded-md` / `rounded-lg`), no heavy drop shadows or glassmorphism.
- **Motion:** Purposeful, restrained easing (`cubic-bezier(0.22, 1, 0.36, 1)`). Signature brand animation runs ~3.9s once per initial session (`sessionStorage`) with manual Replay button and immediate static settle when `prefers-reduced-motion: reduce` is enabled.
- **Portrait Reveal:** Original `portrait.png` rendered with `grayscale(100%) contrast(1.04)` by default, transitioning smoothly over `500ms` to full natural color on pointer hover, keyboard focus, or touch tap.
