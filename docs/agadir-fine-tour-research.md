# Agadir Fine Tour — Brand & Content Research

**Research date:** 8 December 2026
**Primary source:** [agadirfine.com](https://agadirfine.com/) — home, excursions, all 8 activity pages, about, contact
**Secondary source:** Instagram — attempted, not accessible (see limitations)

This document records only information found on the official website or supplied in the client brief. Nothing here is inferred as a verified business policy. Items marked **unverified** must be confirmed by the owner before publishing.

---

## 1. Verified business identity

| Field | Verified detail | Source |
|---|---|---|
| Business name | **Agadir Fine Tour** | Site header, footer, logo |
| What it does | “Activities and excursions in Agadir, Morocco.” | Footer |
| Positioning line | “Activities and excursions in and around Agadir.” | About page |
| Website | https://agadirfine.com/ | Site |
| WhatsApp / phone | **+212 716 269 283** (`wa.me/212716269283`) | Header CTA, footer, contact page |
| Email | **agadirfinetour@gmail.com** | Footer, contact page |
| Instagram | **[@agadir_fine_tour](https://www.instagram.com/agadir_fine_tour?cnvx=aTAxY3lhM3NleWpp)** — link supplied by the owner on 9 Dec 2026 | Footer, gallery |
| Copyright line | © 2026 Agadir Fine Tour | Footer |
| Languages offered on current site | English, French, German, Italian, Spanish (translation widget) | Footer |

### Instagram discrepancy

- The original brief supplied `instagram.com/agadir_fine_tour`.
- The official website consistently linked to **`instagram.com/agadir_hiddenkeys`** (three separate links) at research time.
- Both Instagram URLs were attempted on 8 Dec 2026. Instagram returned a login/consent wall and no usable public post content. **Instagram content was not reviewed.**
- On 9 Dec 2026 the owner confirmed the correct profile is **`@agadir_fine_tour`** and supplied `https://www.instagram.com/agadir_fine_tour?cnvx=aTAxY3lhM3NleWpp`. The site now uses that exact link in `src/data/site.ts`, the footer, the gallery and the structured data.

---

## 2. Verified activities & prices

The official site lists eight activities. Prices are shown as **“From …”**; they are not stated to be per person and no child pricing is published.

| # | Activity | Category (site filter) | Price | URL |
|---|---|---|---|---|
| 1 | Camel Ride | Desert | From **€18** | `/camel-ride-agadir/` |
| 2 | Camel Ride & BBQ | Desert | From **€25** | `/camel-ride-bbq-agadir/` |
| 3 | Quad Biking | Adventure | From **€40** | `/quad-biking-agadir/` |
| 4 | Horse Riding | Nature | From **€20** | `/horse-riding-agadir/` |
| 5 | Paradise Valley | Nature | From **€20** | `/paradise-valley-agadir/` |
| 6 | Surf Lessons | Sea | **Ask for price** | `/surf-lessons-agadir/` |
| 7 | Jet Ski | Sea | **Ask for price** | `/jet-ski-agadir/` |
| 8 | Boat Tour | Sea | **Ask for price** | `/boat-tour-agadir/` |

The site’s category filters are **All / Desert / Adventure / Sea / Nature**. This build uses the same four categories.

### Verified descriptions

**Camel Ride**
> Ride at a gentle pace and watch the light turn gold.
> There is no quicker way to feel you have arrived in Morocco than from the saddle of a camel. The pace is slow, the view is high and there is nothing to do but enjoy it.
> No experience is needed. Hold the handle and lean back as the camel stands, then relax into its rhythm.
> What to bring: long, comfortable trousers; closed shoes; sunglasses and sunscreen; a light layer for late afternoon.

**Camel Ride & BBQ**
> A camel ride followed by a barbecue.
> Start on camelback and finish around the food. This is the relaxed choice for people who want an outing and a meal in one.
> Tell us about children, vegetarian wishes or allergies in your message so we can answer before you come.
> What to bring: comfortable clothes; closed shoes; a jacket for the evening; your camera or phone.

**Quad Biking**
> Take the handlebars and head off the road.
> For travellers who would rather drive than sit, a quad opens up tracks you cannot reach by car.
> Listen to the safety briefing, keep your distance and start slowly. Ask us about the minimum driver age before booking.
> What to bring: clothes that can get dusty; closed shoes; sunglasses; a scarf for your nose and mouth.

**Horse Riding**
> See the countryside from horseback, beginners welcome.
> A ride on horseback shows you a quieter side of Agadir, away from traffic and crowds.
> Tell us your riding level when you book so the outing suits you.
> What to bring: long trousers; closed shoes; sun protection; water.

**Paradise Valley**
> Rock pools and palm trees in the mountains north of Agadir.
> Leave the beach for a morning of mountain air. Paradise Valley is a gorge with palms and natural pools.
> Water levels depend on the season and recent rain, so ask us about current conditions before you go.
> What to bring: shoes with good grip; swimwear and towel; drinking water; sunscreen.

**Surf Lessons**
> Catch your first wave on the Atlantic coast.
> The Atlantic coast around Agadir is a popular place to learn to surf.
> Send us your level, your dates and your group size and we will answer with the price and availability.
> What to bring: swimwear; towel; water-resistant sunscreen; dry clothes.

**Jet Ski**
> Speed across the bay with the Atlantic spray on your face.
> For a burst of speed, take to the water on a jet ski and see the Agadir coast from the sea.
> Sea conditions decide when it is possible to go out. Send us your date and we will confirm price, duration and age requirements.
> What to bring: swimwear; towel; water-resistant sunscreen; dry clothes.

**Boat Tour**
> See Agadir and its coast from the water.
> See the marina, the bay and the hill of the old Kasbah from a different angle.
> Departures depend on the sea. Send us your date and we will confirm price and conditions.
> What to bring: a windproof layer; sunscreen and hat; non-slip shoes; seasickness remedy if you need it.

---

## 3. Verified booking process

From the homepage, activity pages, and contact page:

1. Choose an activity and see the price.
2. Fill in the booking form: activity, date, preferred time, adults, children, name, hotel / pick-up place, message.
3. Send the pre-filled message on WhatsApp.
4. The team replies on WhatsApp with availability and details.

Supporting statements on the current site:

- **“Prices up front — See what you pay before you ask.”**
- **“One-minute booking — Fill in the form, send on WhatsApp.”**
- **“No online payment — This website never asks for your card.”**
- **“WhatsApp opens with your message ready. Press ‘Send’ to complete your request.”**
- **“We confirm availability and where to meet.”**
- **“We answer on WhatsApp with availability and details.”**
- **“We answer you directly.”**

**Do not imply instant confirmation.** This build states that a message request is confirmed only when the team replies.

---

## 4. Verified locations & places

Mentioned on the official site or in the client brief:

- **Agadir** — base city; camel rides, quad biking, horse riding, surf lessons, jet ski, boat tours.
- **Taghazout** — named in the client brief as part of the business’s area; also used for the coastal/region storytelling. The official site does not list a standalone Taghazout tour.
- **Paradise Valley** — a gorge with palms and natural pools, “in the mountains north of Agadir.”
- **Agadir marina, bay, and the hill of the old Kasbah** — referenced in the Boat Tour description.
- **The Atlantic coast around Agadir** — referenced in Surf Lessons.
- **The dunes near Agadir** — visual context of the camel photos; the site does not name a specific dune location.

No street address or map pin is published. Do not invent one.

---

## 5. Existing brand assets

### Logo
- Current logo: `https://agadirfine.com/wp-content/uploads/2026/12/agadir-fine-tour-logo.png`
- A detailed illustrative badge featuring a camel, jet ski, script wordmark, and waves.
- Reference copy saved at `docs/reference/logo-original.png`.
- The brief calls for a new, minimal, geometric identity. This build does **not** reuse the old logo.

### Photography (official site assets)
Downloaded from agadirfine.com / ewperienceagadir.com and optimised for this build:

| Asset | Subject | Original size |
|---|---|---|
| `hero-camel.jpg` | Camel caravan crossing dunes at golden hour | 1600 × 1200 |
| `camel-portrait.jpg` | Camel riders silhouetted against the setting sun (portrait) | 1200 × 1600 |
| `camel-bbq.jpg` | Camels resting on dunes, sun low on the horizon | 1600 × 1200 |
| `quad.jpg` | Guests on quad bikes in sandy country | 1200 × 1358 |
| `horse.jpg` | Guest on horseback, countryside near Agadir | 1428 × 1600 |
| `paradise.jpg` | Rock pools and cliffs at Paradise Valley | 400 × 449 (low resolution) |
| `surf.jpg` | Lone surfer entering the Atlantic | 6000 × 4000 (Unsplash, used on official site) |
| `jetski.jpg` | Jet skis running at speed | 4443 × 2956 (Unsplash, used on official site) |
| `boat.jpg` | Agadir marina and bay | 3648 × 2736 (Unsplash, used on official site) |
| `gallery-1…6.jpg` | Guests and camels, recent rides | 1200 × 1600 each |
| `logo-original.png` | Existing logo reference | 1018 × 839 |

### Additional editorial photograph
- **Taghazout at sunset** by Aleksander Stypczynski, Unsplash (photo `I9aYPbya6hg`, location confirmed “Taghazout, Morocco”). Used under the Unsplash License. Saved as `public/images/taghazout*.webp`; source in `docs/reference/` only if needed.

### Gaps in imagery
- No verified high-resolution Paradise Valley photo beyond the 400 px official image.
- No verified photos of the BBQ food, jet ski operation, boat, or surf school from the business itself.
- No team or portrait photography.
- The horse photo included a dated camera stamp; it is cropped out in the optimised web asset.

---

## 6. Missing / unverified information — must not be invented

- Activity durations.
- Detailed inclusions (transport, food, equipment, entrance fees).
- Whether hotel pick-up is included, its area, or its cost.
- Minimum/ maximum ages, child pricing, driver age for quads.
- Cancellation, refund, rescheduling and weather policies.
- Exact meeting points.
- Physical address / map.
- Per-person vs per-vehicle pricing and group discounts.
- Availability calendar or real-time slots.
- Customer reviews, ratings, awards, certifications, years in business, team size, number of guests served.
- Insurance details.
- Languages spoken by the team (the website offers machine translation, not confirmed spoken languages).

Where the new site needs to reference these, it says they are **confirmed on WhatsApp** rather than stating a policy. This is an accurate description of the verified booking process and must not be replaced with invented policies.

---

## 7. Brand tone observed

- Plain, direct English. Short sentences.
- Reassuring and practical: prices up front, no online payment, no pressure.
- Understated rather than salesy; occasional warm lines (“watch the light turn gold”, “the sky changing colour”).
- Local, human, WhatsApp-first.
- Avoids luxury clichés and does not publish ratings or superlatives.

---

## 8. Design opportunities

1. **Elevate the visual identity** from an illustrative tourism badge to a restrained, premium travel brand while keeping the warmth and accessibility of the current copy.
2. **Give the photography room.** The golden-hour camel images are the strongest brand asset; the current site uses them as small cards.
3. **Keep booking effortless.** The WhatsApp model works; make the form feel like a premium concierge request rather than a checkout.
4. **Be honest about what is not published.** Durations, inclusions, and policies become “confirmed on WhatsApp” rather than invented.
5. **Use the region’s duality** — desert and Atlantic, sand and deep teal — as the core art direction and logo concept.
6. **Improve mobile confidence.** Persistent WhatsApp access, large tap targets, readable editorial typography.
7. **Accessibility & performance.** Semantic structure, keyboard support, reduced-motion support, compressed local imagery, and a fast first paint.

---

## 9. Source limitations

- Instagram was not accessible without login on the research date; no Instagram posts, captions, follower counts, or highlights were reviewed. The only Instagram item in this build is the owner-confirmed profile link, supplied on 9 Dec 2026.
- No booking engine, reviews, or live availability data exists on the official site to integrate with.
- Prices and activity availability should be re-checked with the owner before launch; the site content is centralised in `src/data/activities.ts` for easy updates.
