# Agadir Fine Tour

A premium, cinematic single-page website for **Agadir Fine Tour** — desert, mountain and Atlantic experiences around Agadir and Taghazout, Morocco.

Built with React 19, Vite, TypeScript, GSAP + ScrollTrigger, Lenis, and hand-authored modular CSS. Icons by Lucide.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## What is in the site

- Cinematic hero with restrained scroll choreography and a horizon transition.
- Introduction to Agadir, Taghazout and the region.
- Eight verified experiences with category filtering, detail dialogs and WhatsApp questions.
- Featured golden-hour camel ride section.
- Region editorial, trust section, field-notes gallery.
- Three-step booking explanation.
- WhatsApp-first booking request: validation, formatted message, no online payment.
- Nine-question FAQ, closing CTA, full footer and floating WhatsApp access.
- Reduced-motion support, keyboard-friendly dialogs and menu, semantic landmarks, SEO and Open Graph metadata, TravelAgency JSON-LD.

## Content rules

All activity copy, prices and practical notes come from the official website (checked 8 December 2026) and are centralised so they are easy to update:

- `src/data/activities.ts` — activities, prices, categories, what to bring, notes, imagery.
- `src/data/site.ts` — phone, WhatsApp, email, Instagram, site URL.
- `src/lib/whatsapp.ts` — message templates and date formatting.

Verified starting prices at research time: Camel Ride from €18, Camel Ride & BBQ from €25, Quad Biking from €40, Horse Riding from €20, Paradise Valley from €20. Surf Lessons, Jet Ski and Boat Tour are “ask for price”.

**Do not add durations, inclusions, pickup costs, cancellation policies, review counts or addresses without confirmation from the owner.** Where those details are not published, the site says they are confirmed on WhatsApp. The full research record is in `docs/agadir-fine-tour-research.md`.

## Brand

The new identity is an original geometric horizon mark: sun, dune and Atlantic wave inside a deep teal seal. Variants, usage and clear-space rules live in `docs/brand/logo-notes.md`; standalone SVG masters are in `public/brand/`. The site's live logo is `src/components/Logo.tsx`.

Palette: Atlantic `#123C46`, Desert Sand `#D7B98C`, Warm Ivory `#F5F0E6`, Terracotta `#A95F3F`, Charcoal `#202522`, Soft White `#FFFFFF`, Muted Sage `#7E8972`.

Typography: Cormorant Garamond (display) and Manrope (interface), loaded from Google Fonts.

## Booking flow

The form never pays or confirms anything. It validates the request, builds a formatted WhatsApp message and opens `wa.me/212716269283` in a new tab. The success panel repeats the details and offers a fallback link if the popup was blocked. The team then confirms availability and meeting details on WhatsApp — exactly matching the official booking process.

## Testing

Playwright scripts are included for a local check:

```bash
npm run dev -- --port 5199 --strictPort
node scripts/interaction-check.mjs
node scripts/visual-check.mjs
```

Both scripts launch the installed Chrome channel and use `http://localhost:5199`. Screenshots are written to `shots/` (ignored by git). The interaction script checks mobile menu, filters, dialogs, validation, WhatsApp URL/message, FAQ, focus behaviour and image loading.

## Deployment

Any static host works. Upload the output of `npm run build` (`dist/`) with the site served from the domain root. Update `src/data/site.ts` and the canonical/OG URLs in `index.html` if the domain changes.

## Known limitations

- Instagram content could not be reviewed (login wall). The owner confirmed the profile link `@agadir_fine_tour` on 9 Dec 2026; the site now uses that exact URL. See the research document.
- The Paradise Valley photograph is the only official image available and is low resolution (400 × 449); it is used at moderate size and upscaled carefully.
- Availability, durations, pickup, weather/refund policies and child pricing are not published by the business and are intentionally left to WhatsApp confirmation.
