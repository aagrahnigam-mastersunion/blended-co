# The Blended Co. — App Context

Bespoke fragrance experience booking app for weddings and events. Mobile-first (max-width 390px), built in Next.js 14 App Router with Tailwind CSS and TypeScript.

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
    Shell.tsx         # max-w-[390px] mx-auto wrapper, takes optional style for bg colour
    BrandLogo.tsx     # Inline SVG logo, props: size = 'sm' | 'md' | 'lg'
    Btn.tsx           # Button/anchor, props: variant, as, href, disabled
    BackBtn.tsx       # Left-arrow back button
    Ornament.tsx      # Gold line-circle-line decorative element
    Divider.tsx       # 1px peach horizontal rule
  screens/
    HomeScreen.tsx    # Landing — two cards: quiz and booking
    WheelScreen.tsx   # Interactive SVG fragrance wheel
    ResultScreen.tsx  # Scent profile reveal — full-bleed colour background
    BookingScreen.tsx # Form + quote calculator + lead POST
    QuoteScreen.tsx   # Itemised quote + WhatsApp CTA

lib/
  data.ts             # All static data: FAMILIES, SUB_SEGMENTS, PROFILES, PRODUCTS, EVENT_TYPES, DELHI_CITIES

types/
  index.ts            # Screen, TransDir, ProfileKey, VariantKey, SelectedSegment, BookingData
```

---

## Screen Navigation

All navigation is **client-side state** — no URL changes, no router.

```
home ──→ quiz ──→ result ──→ booking ──→ quote
  └─────────────────→ booking ──→ quote
```

State lives entirely in `app/page.tsx`:

```ts
screen:      Screen        // 'home' | 'quiz' | 'result' | 'booking' | 'quote'
quizResult:  ProfileKey    // set when wheel resolves — 'SK' | 'RW' | 'VB' | 'MO'
quoteData:   BookingData   // set when booking form submits
bookingFrom: Screen        // tracks whether booking was entered from 'home' or 'result'
transDir:    TransDir      // 'forward' | 'back' — drives slide animation class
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
Max width: `max-w-mobile` = 390px (applied in Shell).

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

## Quote Calculator (`BookingScreen.tsx` + `QuoteScreen.tsx`)

Pricing is calculated in **both** screens independently (same formula, no shared state for the numbers):

```ts
// 1. Base subtotal
subtotal = sum of (product.price × guests) for each selected product

// 2. Combo discount (applied to subtotal)
comboDiscount = selectedProducts.length === 3 ? 0.20
              : selectedProducts.length === 2 ? 0.12
              : 0

// 3. Wedding discount (applied to subtotal, stacks with combo)
weddingDiscount = eventType === 'Wedding' ? 0.10 : 0

// 4. Total discount capped at 30%
totalDiscPct = Math.min(comboDiscount + weddingDiscount, 0.30)
afterDiscount = subtotal - Math.round(subtotal × totalDiscPct)

// 5. Fixed fees
setupFee  = 5000
travelFee = city is NOT in DELHI_CITIES list ? 3000 : 0

// 6. Final totals
total    = afterDiscount + setupFee + travelFee
perGuest = Math.round(total / guests)
```

**Delhi city list** (no travel fee): delhi, gurgaon, gurugram, noida, faridabad, ghaziabad, greater noida.  
Detection is `city.toLowerCase().includes(c)` — partial match, so "South Delhi" qualifies.

**Product prices:**
```
Perfume Bar   ₹180/guest
Candle Bar    ₹220/guest
Potpourri Bar ₹130/guest
```

---

## Lead Capture Flow

1. `BookingScreen.handleContinue()` validates the form
2. Quote totals are calculated client-side
3. A `LeadPayload` object is built:
   ```ts
   { name, phone, eventType, eventDate, city, guests,
     products: string[],   // human labels e.g. ['Perfume Bar', 'Candle Bar']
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

- Sanya's actual WhatsApp number (placeholder `91XXXXXXXXXX` in `.env.local`)
- Google Apps Script deployed and URL set in `.env.local`
- Vercel env vars set (app will silently skip lead save until done)
- GitHub ↔ Vercel auto-deploy link (connection failed during CLI deploy — set manually in Vercel dashboard under Settings → Git)
- Admin/dashboard view of leads
- Thank-you / confirmation screen after quote is sent
- Analytics / event tracking
