# Agadir Fine Tour — Identity notes

## The mark

One horizon holds the whole place: a sun setting into the Atlantic, a dune rising from the same line, and a wave moving beneath it. The geometry is deliberately quiet — no camel clip art, no postcard scenery, no gradients. It should feel like a maker's stamp found in a field notebook.

- **Sun** — the golden hour on the dunes, `#D7B98C`
- **Dune** — the desert edge above Agadir, `#D7B98C`
- **Horizon** — the line the whole brand is built around
- **Wave** — the Atlantic, drawn as a single hand-set line
- **Seal** — deep Atlantic `#123C46`, a calm container for the scene

## Files

| File | Use |
|---|---|
| `public/brand/logo-horizontal.svg` | Header, documents, email signatures |
| `public/brand/logo-stacked.svg` | Square placements, print, merchandise |
| `public/brand/logo-mark.svg` | Avatar, stamp, small applications |
| `public/brand/logo-monochrome.svg` | One-colour print on light stock |
| `public/brand/logo-monochrome-light.svg` | One-colour print on dark stock |
| `public/brand/png/logo-horizontal.png` | 1440 px transparent PNG, ready to share |
| `public/brand/png/logo-stacked.png` | 900 px transparent PNG |
| `public/brand/png/logo-mark.png` | 900 × 900 px transparent PNG, avatar-ready |
| `public/brand/png/logo-monochrome.png` | 1440 px transparent PNG, one colour |
| `public/brand/png/logo-monochrome-light.png` | 1440 px transparent PNG for dark backgrounds |
| `public/favicon.svg` | Browser favicon |
| `docs/brand/logo-sheet.png` | Presentation sheet showing every variant |

The PNG files are generated from the SVG masters with `node scripts/export-logos.mjs` (Chrome + Manrope), so they can be rebuilt whenever a master changes.

The live site draws the horizontal lockup in React (`src/components/Logo.tsx`) so it always stays crisp and inherits the correct tone. The SVG files above are the standalone masters for everything outside the site.

> The wordmark in the SVG masters uses Manrope as live text. For professional print, outline the type or supply the files to a printer with Manrope installed.

## Typography

- **Display** — Cormorant Garamond, weight 500, italic for emphasis.
- **Interface** — Manrope, weights 400–700, wide tracking for the wordmark and small capitals.

## Colour

| Token | Hex | Role |
|---|---|---|
| Atlantic | `#123C46` | Primary dark, the seal, type on sand |
| Desert Sand | `#D7B98C` | Sun, dune, highlights, primary buttons |
| Warm Ivory | `#F5F0E6` | Page base, type on dark |
| Terracotta | `#A95F3F` | Editorial accent, small marks |
| Charcoal | `#202522` | Primary text, footer |
| Soft White | `#FFFFFF` | Breathing room, form surfaces |
| Muted Sage | `#7E8972` | Small confirmations, ticks |

## Clear space & minimum size

Keep clear space equal to at least half the diameter of the circular mark on every side. Do not place the wordmark closer than that to another element.

- Horizontal lockup: minimum width **140 px** (digital) / **35 mm** (print).
- Stacked lockup: minimum width **110 px** / **28 mm**.
- Mark only: minimum **24 px** / **8 mm**.

## Don'ts

- Do not stretch, rotate or outline the mark.
- Do not place it on a busy photograph without the dark scrim used on the site.
- Do not introduce colours outside the palette.
- Do not rebuild the mark with different curves or a camel illustration.
