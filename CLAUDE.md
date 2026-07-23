# The Blended Co. — App Context

Bespoke fragrance experience booking app for weddings and events. Mobile-first, responsive up to desktop — every screen is a 390px column on phones and widens at `md:`/`lg:` (multi-column grids on Home/Catalogue, card-chrome-on-a-backdrop for the single-column flow screens). Built in Next.js 14 App Router with Tailwind CSS and TypeScript.

**Live:** https://the-blended-pnre3bojz-aagrahnigam-mastersunions-projects.vercel.app  
**Repo:** https://github.com/aagrahnigam-mastersunion/blended-co

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 — custom tokens, all animations in config |
| Language | TypeScript (strict) |
| Fonts | Cormorant Garamond (serif) + DM Sans (sans) via `next/font/google` |
| Lead capture | API route → Google Apps Script webhook → Google Sheet |
| Deploy | Vercel |

---

## File Structure

```
app/
  layout.tsx          # Fonts loaded here as CSS vars --font-cormorant / --font-dm-sans
  page.tsx            # Single client component — owns all screen state
  globals.css         # Tailwind directives + range input + scrollbar styles
  api/leads/route.ts  # POST endpoint that forwards leads to Google Sheet webhook

components/
  ui/
    Shell.tsx         # Outer full-bleed wrapper + inner capped content column (max-w-mobile, widens at md:/lg:); optional style (bg colour) applies to the outer wrapper; optional `wide` prop for multi-column screens
    BrandLogo.tsx     # Inline SVG logo, props: size = 'sm' | 'md' | 'lg'
    Btn.tsx           # Button/anchor, props: variant, as, href, disabled
    BackBtn.tsx       # Left-arrow back button
    Ornament.tsx      # Gold line-circle-line decorative element
    Divider.tsx       # 1px peach horizontal rule
  screens/
    HomeScreen.tsx     # Landing — quiz, booking, and catalogue cards (grid on desktop)
    WheelScreen.tsx    # Interactive SVG fragrance wheel
    ResultScreen.tsx   # Scent profile reveal — full-bleed colour background
    CatalogueScreen.tsx # Experience catalogue — 14 stations, category filter, expandable pricing
    BookingScreen.tsx  # Form + tiered experience/tier picker + lead POST
    QuoteScreen.tsx    # Itemised quote + WhatsApp CTA

lib/
  data.ts             # All static data: FAMILIES, SUB_SEGMENTS, PROFILES, EXPERIENCES, EXPERIENCE_CATEGORIES, EVENT_TYPES, DELHI_CITIES
  pricing.ts          # Shared tiered-pricing engine: bandIndex, priceFor, cheapestFrom, calculateQuote — used by both BookingScreen and QuoteScreen

types/
  index.ts            # Screen, TransDir, ProfileKey, VariantKey, SelectedSegment, ExperienceBar, PriceTier, PriceBand, ExperienceSelection, BookingData
```

---

## Screen Navigation

All navigation is **client-side state** — no URL changes, no router.

```
home ──→ quiz ──→ result ──→ booking ──→ quote
  ├──────────────────→ booking ──→ quote
  ├──→ catalogue (from home)
  └──→ catalogue (from result) ──→ booking ──→ quote
```

State lives entirely in `app/page.tsx`:

```ts
screen:        Screen        // 'home' | 'quiz' | 'result' | 'booking' | 'quote' | 'catalogue'
quizResult:    ProfileKey    // set when wheel resolves — 'SK' | 'RW' | 'VB' | 'MO'
quoteData:     BookingData   // set when booking form submits
bookingFrom:   Screen        // tracks whether booking was entered from 'home', 'result', or 'catalogue'
catalogueFrom: Screen        // tracks whether catalogue was entered from 'home' or 'result'
transDir:      TransDir      // 'forward' | 'back' — drives slide animation class
```

`go(screen, dir)` scrolls to top, sets direction, then swaps screen. Screens receive `transDir` and apply `animate-slide-forward` or `animate-slide-back` on their root div.

---

## Design Tokens (Tailwind)

Defined in `tailwind.config.ts` under `theme.extend`.

| Token | Hex | Tailwind class examples |
|---|---|---|
| cream | `#FBF7F4` | `bg-cream`, `text-cream` |
| peach | `#F2E4DC` | `bg-peach`, `border-peach` |
| coral | `#D4957E` | `bg-coral`, `text-coral` |
| gold | `#C49870` | `text-gold` |
| rosewood | `#8B5E52` | `border-rosewood`, `focus:border-rosewood` |
| espresso | `#3D2020` | `text-espresso`, `bg-espresso` |
| taupe | `#9A7468` | `text-taupe` |

Font classes: `font-serif` (Cormorant Garamond), `font-sans` (DM Sans).  
Border radius: `rounded-brand` = 12px.  
Max width: `max-w-mobile` = 390px — the mobile content width, applied in `Shell`. `Shell` widens this at `md:`/`lg:` (`md:max-w-xl lg:max-w-2xl` normally, `md:max-w-3xl lg:max-w-5xl` when `<Shell wide>` is passed, used by Home and Catalogue for their grid layouts).

---

## Fragrance Wheel Logic (`WheelScreen.tsx`)

The wheel is a pure SVG — no canvas, no library.

**Geometry constants:**
```ts
CX = 215, CY = 215, SIZE = 430   // SVG viewport
R_HOLE   = 66                     // centre hole radius
R_IN_OUT = 148                    // inner ring outer edge
R_OUT_IN = 156                    // outer ring inner edge (gap between rings)
R_OUT_OUT = 214                   // outer ring outer edge
```

**`arcPath(cx, cy, r1, r2, startAngle, endAngle)`** — generates an SVG donut-arc path between two radii and two angles (0° = 12 o'clock). 1.4° gap between segments for visual separation.

**Two rings of segments:**
- **Inner ring** — 4 family segments (Floral, Fresh, Woody, Amber), each spanning 90°, drawn between R_HOLE and R_IN_OUT
- **Outer ring** — 8 sub-segments (2 per family), each spanning 45°, drawn between R_OUT_IN and R_OUT_OUT

**Selection logic:**
- User taps a segment → `toggle(type, id, profile)` adds/removes it from `selected[]`
- Max 3 selections; if 4th is tapped the oldest is dropped (FIFO)
- Unselected segments fade to `opacity: 0.35` when any selection is active
- At ≥ 2 selections the CTA unlocks

**Profile resolution:**
```ts
// Count how many selected segments map to each profile key
const counts = {}
selected.forEach(s => counts[s.profile] = (counts[s.profile] || 0) + 1)
// Winner = profile with the highest vote count
const winner = Object.entries(counts).sort((a,b) => b[1]-a[1])[0][0]
```

**Family → profile mapping** (in `lib/data.ts`):
```
Floral → RW (Rose Wanderer)
Fresh  → SK (Sugar Kiss)
Woody  → MO (Midnight Oud)
Amber  → VB (Velvet Bloom)
```

**Tooltip:** tapping any segment also calls `showTip()` which sets a tooltip card for 3.2 s then auto-dismisses.

---

## Scent Profiles (`lib/data.ts → PROFILES`)

| Key | Name | Background colour | Text colour |
|---|---|---|---|
| SK | Sugar Kiss | `#F2C4A8` (peach-orange) | `#3D2020` (dark) |
| RW | Rose Wanderer | `#E8BDCF` (rose pink) | `#3D2020` (dark) |
| VB | Velvet Bloom | `#C8956A` (amber) | `#fff` |
| MO | Midnight Oud | `#3D2020` (near-black) | `#FBF7F4` |

`ResultScreen` uses `p.color` as inline background on `<Shell>` to override the default cream. The CTA button inverts based on `isLight = p.textColor === '#3D2020'`.

---

## Quote Calculator (`lib/pricing.ts`)

Pricing is calculated by a **shared** helper, `calculateQuote()`, imported by both `BookingScreen.tsx` and `QuoteScreen.tsx` — no more duplicated formula.

Each bookable `ExperienceBar` (see `lib/data.ts → EXPERIENCES`) has `tiers` (e.g. Silver/Gold/Platinum, each with a `unit` like "10 ml") and `bands` — exactly 3 price bands in fixed order `[100–200 guests, 200–300 guests, 300+ guests]`, where `band.prices[i]` is the price for `tiers[i]`. Price per guest **decreases** as guest count increases (bulk pricing). The 3 "Live Artists" stations (Live Calligraphy, Live Engraving, Caricature) have no per-guest price — only a `pricingNote` — and are not selectable in the booking flow.

```ts
// 1. Guest count → price band (guests < 100 fall back to the 100–200 band,
//    which is the highest per-guest price — correct, not just a fallback)
bandIndex = guests <= 200 ? 0 : guests <= 300 ? 1 : 2

// 2. Per-line pricing
unitPrice = experience.bands[bandIndex].prices[tierIndex]
lineTotal = unitPrice × guests

// 3. Base subtotal
subtotal = sum of lineTotal for each selected experience

// 4. Combo discount (applied to subtotal)
comboDiscount = selections.length >= 3 ? 0.20
              : selections.length === 2 ? 0.12
              : 0

// 5. Wedding discount (applied to subtotal, stacks with combo)
weddingDiscount = eventType === 'Wedding' ? 0.10 : 0

// 6. Total discount capped at 30%
totalDiscPct = Math.min(comboDiscount + weddingDiscount, 0.30)
afterDiscount = subtotal - Math.round(subtotal × totalDiscPct)

// 7. Fixed fees
setupFee  = 5000
travelFee = city is NOT in DELHI_CITIES list ? 3000 : 0

// 8. Final totals
total    = afterDiscount + setupFee + travelFee
perGuest = Math.round(total / guests)
```

**Delhi city list** (no travel fee): delhi, gurgaon, gurugram, noida, faridabad, ghaziabad, greater noida.  
Detection is `city.toLowerCase().includes(c)` — partial match, so "South Delhi" qualifies.

Booking's "Experience bars" section lists all 11 tiered `EXPERIENCES` (grouped by category), pre-selected with `{ id: 'perfume-bar', tier: 'Silver' }`. Selecting one reveals a tier picker if it has more than one tier; single-tier ("Standard") experiences auto-assign.

---

## Lead Capture Flow

1. `BookingScreen.handleContinue()` validates the form
2. Quote totals are calculated client-side
3. A `LeadPayload` object is built:
   ```ts
   { name, phone, eventType, eventDate, city, guests,
     products: string[],   // human labels incl. tier, e.g. ['Perfume Bar — Gold (30 ml)']
     estimatedTotal, perGuestPrice,
     source: 'quiz_flow' | 'direct' }
   ```
4. `fetch('/api/leads', { method:'POST', body: JSON.stringify(lead) })` — **fire-and-forget**, errors are swallowed so the user is never blocked
5. `app/api/leads/route.ts` forwards the JSON body as-is to `GOOGLE_SHEET_WEBHOOK_URL`
6. If the env var is missing or the webhook fails, the route still returns `{ ok: true, saved: false }` — silent failure by design

`source` is set by `page.tsx` based on entry path: `'quiz_flow'` when entering booking from the result screen, `'direct'` when entering from home.

---

## WhatsApp CTA

Built in `QuoteScreen.tsx`. Reads `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER` at runtime.

Pre-filled message template:
```
Hi Sanya, I'd like to book {eventType} for {guests} guests.
Products: {labels joined by ', '}.
Estimated quote: ₹{total formatted en-IN}.
My name is {name}.
```

Opens `https://wa.me/{number}?text={encoded}` in a new tab.

---

## Environment Variables

| Variable | Where used | Notes |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `QuoteScreen.tsx` (client) | Full number, no `+`, no spaces. e.g. `919876543210` |
| `GOOGLE_SHEET_WEBHOOK_URL` | `app/api/leads/route.ts` (server) | Google Apps Script `/exec` URL. Deploy as Web App: Execute as Me, access Anyone. |

Template in `.env.local.example`. Actual values in `.env.local` (gitignored).

---

## Animations

All keyframes and durations are defined in `tailwind.config.ts`. Applied as utility classes:

| Class | Effect |
|---|---|
| `animate-slide-forward` | Screen enters from right (navigation forward) |
| `animate-slide-back` | Screen enters from left (back button) |
| `animate-wheel-reveal` | Wheel scales + rotates in on mount |
| `animate-center-pop` | Centre count badge bounces in on selection change |
| `animate-result-reveal` | Profile card scales + fades up |
| `animate-booking-section` | Each booking form section fades up with staggered delay |
| `animate-guest-num-pop` | Guest number bounces on slider change |
| `animate-check-bounce` | Checkmark bounces when product selected |
| `animate-tooltip-in` | Tooltip card scales up from slightly below |

---

## Things Not Yet Built

- Local `.env.local` still has the WhatsApp number placeholder (`91XXXXXXXXXX`) — `GOOGLE_SHEET_WEBHOOK_URL` locally is a real URL. Both `NEXT_PUBLIC_WHATSAPP_NUMBER` and `GOOGLE_SHEET_WEBHOOK_URL` ARE set on Vercel (Production) — double check the WhatsApp value there isn't also the placeholder.
- GitHub ↔ Vercel auto-deploy link — unclear if this is connected; deploy manually with `vercel --prod` if pushing to GitHub doesn't trigger a new deployment.
- Custom Gifting catalogue section (totes, jewellery boxes, luggage tags, etc. from the source PDF) — only the 14 Live Stations were built; scoped out deliberately.
- Admin/dashboard view of leads
- Thank-you / confirmation screen after quote is sent
- Analytics / event tracking
