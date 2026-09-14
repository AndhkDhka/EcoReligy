# EcoReligi Journey Gresik
**A community-built digital tourism initiative for Gresik.** A premium, no-backend
self-guided Journey experience — pick a Journey, track it with GPS, and complete your
digital Pilgrim's Passport. No booking or login required to use Journey Mode.

> **Development history:** This project originated as a submission built on the
> Pertamina PFmuda 2026 codebase, and was later extended and re-audited for entry in
> Gresik Inovasi Kompetisi (GIK) 2026. Branding has since been made independent of any
> single competition so the site can continue as an ongoing product. See
> `AUDIT_REPORT.md` for the original UX audit and `IMPLEMENTATION_REPORT.md` for the
> GIK-revision architecture, test report, and known limitations.

## 0. What's new in this pass
AI EcoReligi Assistant (Gresik-only, pluggable backend via `aiService.js`) · Audio Story
Mode · Interactive Historical Timeline (`timeline.html`) · Achievement Journey badges ·
Smart Recommendations · Festival & Event Calendar (`events.html`) · Emergency Info ·
Dark Mode · Bahasa Indonesia / English toggle · Favorites · Beautiful Search · Photo
Gallery (masonry + lightbox) · Cinematic hero · Advanced loading screen · Page
transitions · Micro-interactions · Centralized `config.js` (no more hardcoded WhatsApp
numbers anywhere).

## 1. Sitemap
```
index.html          Home — hero, journey categories, interactive map, featured destinations, passport teaser
destination.html     Destination detail (?id=sunan-giri | malik-ibrahim | bandar-grissee | kampung-kemasan)
culinary.html        Culinary Journey — 4 signature dishes
products.html        Local Products — 3 UMKM crafts
booking.html         Start Your Trip — booking form → WhatsApp handoff
tracker.html         Track Journey — the Pilgrim's Passport + Achievement Journey badges
timeline.html        Interactive Historical Timeline (GSAP ScrollTrigger)
events.html          Festival & Event Calendar
```

## 2. User flow
1. Visitor lands on the hero, scrolls into the four Journey categories.
2. Explores the interactive map or featured destination cards → opens a destination detail page.
3. Discovers nearby culinary and products linked from each destination.
4. Books a trip (no login) → receives a Booking ID → WhatsApp opens pre-filled.
5. Opens Track Journey, turns on GPS Journey Mode, and receives an automatic passport stamp on arrival at each checkpoint (or uses the simulate buttons for a desk demo).
6. Once all four checkpoints are stamped, a review form unlocks.

## 3. Design system

**Signature element — "The Pilgrim's Passport."** Religious pilgrimage has always used physical proof of a completed path (a stamped booklet, a blessed token). The Journey Tracker translates that tradition into a GPS-driven passport: entering a destination's radius stamps a circular emblem automatically, no check-in button required. This is the one idea the whole site is built around, and it replaces a generic "progress bar" tracker with something rooted in the subject itself.

### Color
| Token | Hex | Use |
|---|---|---|
| Emerald | `#0F766E` | Primary — CTAs, links, map markers |
| Emerald Dark | `#0B5951` | Section backgrounds, hero overlays |
| Gold | `#C8A95A` | Secondary accent — dividers, stamps, hero eyebrow |
| Cream | `#F8F6F1` | Page background |
| Ink | `#1C1C1C` | Body text |
| Clay | `#B85C38` | Rare accent — warnings, error states |

### Typography
- **Cinzel** — display headings, nav logo, section titles (carved, ceremonial feel)
- **Cormorant Garamond** (italic for pull quotes) — editorial storytelling paragraphs
- **Plus Jakarta Sans** — UI text, body copy, forms

### Spacing & layout
- Section rhythm: `py-20` to `py-32` on desktop, generous whitespace over density.
- Content max-width `7xl` (1280px) for grids, `4xl`/`3xl` for long-form story text to keep line length readable.
- Radius scale: `rounded-xl` (inputs) → `rounded-3xl` (cards) → `rounded-4xl` (hero panels, passport).

### Components
`journey-card`, `dest-card` (hover lift + image zoom), glass nav (transparent over hero, frosted on scroll), gold-stamp passport tile, checkpoint arrival toast, progress bar with emerald→gold gradient fill, booking form → confirmation panel swap.

### Motion
- Splash: logo fade + underline grow, once per session (`sessionStorage`).
- Hero: GSAP staggered entrance on eyebrow/heading/subhead/buttons.
- Scroll reveals: AOS `fade-up` on section entry, IntersectionObserver fallback (`.reveal`) if AOS fails to load.
- Stamp pop animation on checkpoint completion.
- All motion respects `prefers-reduced-motion`.

### Icons
Lucide, loaded via CDN, `lucide.createIcons()` called after every dynamic render.

## 4. No backend, by design
- No login, no payment, no database.
- Booking form generates a `EJG-YYYY-####` ID client-side and opens `wa.me` with a pre-filled message.
- Journey progress and reviews persist in `localStorage` only, per browser/device.
- Geolocation uses the browser's native `watchPosition` API; nothing is sent to a server.

## 5. Folder structure
```
/index.html /destination.html /culinary.html /products.html
/booking.html /tracker.html /timeline.html /events.html
/assets
  /css/main.css            design tokens, components, animations, premium feature styles
  /js/config.js            ⭐ single source of truth: WhatsApp number, maps, feature flags, storage keys
  /js/aiService.js         ⭐ pluggable AI layer (searches /data/knowledge/*.json; OpenAI/Gemini/Ollama/RAG stubs included)
  /js/ai-widget.js         floating EcoReligi AI Assistant UI — actions, related chips, copy, clear
  /data/knowledge/         ⭐ EcoReligi AI's knowledge base (edit these, not JS, to change answers)
    history.json             general Gresik history (Wali Songo, trade port, city of santri)
    tourism.json              religious + heritage sites (Sunan Giri, Malik Ibrahim, Maulana Ishaq,
                               Sunan Prapen, Siti Fatimah, Kampung Kemasan, Bandar Grissee, Kota Lama…)
    culinary.json             Nasi Krawu, Pudak, Otak-Otak Bandeng, Sego Menir, Rujak Cingur
    umkm.json                 Songkok, Batik, Damar Kurung, local crafts, souvenir centres
    culture.json              santri culture, Damar Kurung folk art, haul traditions
    events.json               Haul Sunan Giri, Haul Malik Ibrahim, Pasar Bandeng, Lantern Festival
    faq.json                  routes, transportation, opening hours, tips, booking/passport FAQ
  /js/tailwind-config.js   shared Tailwind Play CDN theme
  /js/data.js              all destination/culinary/product/timeline/event content
  /js/main.js              splash/loading screen, nav, reveals, counters, micro-interactions
  /js/map.js               Leaflet map + markers (reads config.js for tile/URL settings)
  /js/geolocation.js       GPS watch, distance check, stamping, toast
  /js/booking.js           form → Booking ID → WhatsApp (reads config.js — no hardcoded numbers)
  /js/tracker.js           passport rendering, journey-mode toggle, lookup, badge render trigger
  /js/achievements.js      Achievement Journey badges, derived from existing progress data
  /js/theme.js             Dark Mode
  /js/i18n.js              Bahasa Indonesia / English UI toggle
  /js/favorites.js         Favorite Destinations (localStorage)
  /js/search.js            Beautiful Search (instant, categorized)
  /js/gallery.js           Photo Gallery — masonry + lightbox
  /js/audio-story.js       Audio Story Mode (Web Speech API)
  /js/partials.js          shared widget markup (AI panel, search modal, favorites drawer, emergency modal)
  /js/transitions.js       page fade transitions
```

## 6. Tech stack
HTML5 · Tailwind CSS (Play CDN) · vanilla JS (ES6) · Leaflet.js · AOS · GSAP + ScrollTrigger ·
Lucide · Web Speech API · `localStorage`. Still no framework, no build step — deployable as
static files to GitHub Pages or Vercel, exactly like the original submission.

## 7. Extending the content
All destinations, dishes, products, timeline entries, and events live in `assets/js/data.js`.
Add a new object to `DESTINATIONS`, `CULINARY`, `PRODUCTS`, `TIMELINE`, or `EVENTS` and it
automatically appears everywhere it's used — home page, map, listing pages, and the passport
tracker — no other file needs to change.

**EcoReligi AI Assistant** is a separate, independent smart-tourism feature — it is NOT part
of the Booking flow and NOT part of the QR Journey / Track Journey workflow. It answers from
its own knowledge base in `assets/data/knowledge/*.json` (history, tourism, culinary, umkm,
culture, events, faq). To teach the assistant something new, add an entry to the relevant
JSON file — no JavaScript edit required. Each entry supports:
```json
{
  "id": "example-id",
  "type": "tourism",
  "name": "Display Name",
  "keywords": ["phrases the visitor might type"],
  "summary": { "id": "Bahasa Indonesia summary", "en": "English summary" },
  "details": { "id": "…", "en": "…" },
  "facts": { "id": ["…"], "en": ["…"] },
  "location": { "mapsQuery": "Search text for Google Maps" },
  "destinationId": "sunan-giri",
  "relatedDestinations": ["malik-ibrahim"],
  "actions": ["destination", "maps", "booking", "history"]
}
```
`aiService.js` scores every entry's `keywords`/`name` against the visitor's message, then
renders the matched `summary`/`details`/`facts` plus action buttons (Open Destination Page,
Open Google Maps, Book This Journey, Read Full History) and "related destinations" chips —
all driven by data, never hardcoded strings.

## 8. Configuration
Every environment-specific value lives in `assets/js/config.js` — most importantly
`APP_CONFIG.booking.whatsappNumber`. **Replace that one value with the real operator number
before deploying.** Nothing else in the codebase should ever hardcode a phone number.

## 9. Connecting a real AI backend
`assets/js/aiService.js` ships a working `local` knowledge-base provider plus ready-made stubs
for OpenAI, Gemini, Ollama, and a local RAG service. Swap providers with one line:
```js
AIService.setProvider("openai"); // or "gemini" | "ollama" | "local-rag"
```
The UI (`ai-widget.js`) never changes — it only ever calls `AIService.ask()`.
