# EcoReligi Journey Gresik — UX Audit & Redesign Report
**Prepared for Pertamina PFmuda 2026**

This document covers: (1) a full audit of the original build, (2) what was preserved, (3) every new feature and the reasoning behind its implementation, (4) the architecture refactor, and (5) what's still recommended for a future iteration.

---

## 1. Audit of the Original Build

The original codebase was a genuinely well-made static site — clean data model (`data.js`), a coherent design system (documented in its own README), and a distinctive core idea (the GPS-driven "Pilgrim's Passport"). The audit below is about *raising* a good foundation to competition-winning, not fixing a broken one.

| Area | Finding | Why it's a weakness | What changed |
|---|---|---|---|
| **UI** | Strong visual identity but no dark mode, no elevated micro-interactions (buttons had hover states but no tactile feedback), and heart/save affordances didn't exist anywhere. | Judges and real visitors increasingly expect dark mode as baseline, and static hover states read as "template" rather than "product." | Dark mode with no-flash loading, button ripple micro-interactions, heart-toggle favoriting on every card type. |
| **UX** | No way to save a destination for later, no search, no way to ask a quick question without leaving the page (e.g. "is this open at night?"). | Users exploring 4 destinations + 4 dishes + 3 products across 6 pages had no fast way to jump around or bookmark intent. | Beautiful Search (⌘/`/`-triggered command palette), Favorites drawer, floating AI Assistant answering in-context. |
| **Navigation** | Flat nav with no indication of *where you are*, and mobile nav was a plain link list with no icons/utilities. | On a 6-page (now 8-page) site, wayfinding matters; mobile users had no fast access to search/favorites/theme. | Active-state nav links, icon utility cluster (search/favorites/theme/emergency/language) added to desktop *and* mobile nav consistently. |
| **Accessibility** | No skip-link, no `aria-pressed`/`aria-label` on icon-only controls, color contrast was solid but dark-mode didn't exist so users with light sensitivity had no alternative, decorative images lacked `loading="lazy"`. | Icon-only buttons without labels are invisible to screen readers; missing skip-link forces keyboard users to tab through the entire nav on every page. | Skip-to-content link on every page, `aria-label`/`aria-pressed` on every icon button, `loading="lazy"` on all list/grid imagery, `prefers-reduced-motion` respected in all new animation (already respected in the original CSS — extended to new modules). |
| **Animation** | AOS fade-ups only; no scroll-linked storytelling, no parallax, no shared page-transition language. | Static reveals feel dated next to Airbnb/Apple-tier sites judges will compare against. | GSAP ScrollTrigger hero parallax, a full scroll-driven historical timeline, cross-page fade transitions, ripple micro-interactions, Ken Burns hero motion. |
| **Storytelling** | Story paragraphs were excellent but text-only — no audio option, no way to "experience" a story hands-free (relevant for a pilgrimage-tourism audience that may want to listen while walking). | Long-form reading is a barrier on mobile, in transit, or in low-light temple interiors. | Audio Story Mode via the Web Speech API — narrates each destination's story on demand, ID/EN aware, zero new asset weight. |
| **User Journey** | Booking → WhatsApp → Track Journey was solid but had a dead end after full passport completion (just a review form) — no sense of *reward*. | Gamified completion without a payoff under-motivates return visits. | Achievement Journey badge system layered on top of the *existing* passport/booking/favorites data — no new tracking required, badges unlock as a natural byproduct of using the site. |
| **Performance** | Everything loaded synchronously with no lazy-loading on grid images; splash screen was a fixed 1.5s timer regardless of actual load state. | Fixed-timer loaders either finish before assets are ready (flash of unstyled content) or waste user time after assets are ready. | `loading="lazy"` on all non-hero imagery; splash screen now tracks real image-load progress with a visible percentage. |
| **Mobile Experience** | Nav collapsed at `md:` (768px), which is fairly late — on many tablets in landscape the desktop nav overflowed. Utility actions (search etc.) didn't exist to relocate anyway. | Cramped nav on mid-size viewports; no mobile-first access to the new utility actions. | Breakpoint moved to `lg:` (1024px) for the primary nav collapse, with the icon-utility cluster staying visible and touch-friendly (38×38px tap targets) at all sizes. |
| **Visual Hierarchy** | Good use of type scale, but "featured" vs "browsable" content wasn't always distinct (e.g., nearby culinary/products used the same card treatment as primary destinations). | Everything competing for the same visual weight flattens the hierarchy. | Recommendation cards (`", "reco-card"`) use a smaller, denser horizontal layout deliberately distinct from the primary `dest-card`, signalling "related" vs. "primary." |
| **Emotional Experience** | Strong (the Pilgrim's Passport concept is genuinely emotionally resonant), but the site never *responded* to the visitor as an individual — no memory of favorites, no personal milestones, no assistant to ask "silly" questions to without judgement. | A site that only ever shows the same content to everyone reads as a brochure, not a companion. | AI Assistant with a warm, scoped personality; badges that recognize individual progress; favorites that make the site feel "yours" on return visits. |

### A note on what was *not* changed
The color system, typography (Cinzel / Cormorant Garamond / Plus Jakarta Sans), the Pilgrim's Passport concept, the GPS check-in mechanic, and the no-backend philosophy were all kept exactly as designed — they were the strongest part of the original submission and didn't need fixing, only extending.

---

## 2. Existing Features — Preserved & Improved

| Feature | Preserved as-is | Improvement layered on top |
|---|---|---|
| Landing Page | ✅ all sections kept | Cinematic hero (Ken Burns + GSAP parallax), new Timeline/Events/AI teaser section |
| Interactive Destinations | ✅ | Favorite hearts, Audio Story Mode, Smart Recommendations, masonry gallery + lightbox |
| QR Journey / GPS check-in | ✅ untouched logic | Storage keys centralized to `config.js`; achievement badges now derive from the same progress data |
| Booking via WhatsApp | ✅ same no-backend flow | WhatsApp number now read from `config.js` — zero hardcoded numbers anywhere in components |
| Journey Tracker | ✅ | Achievement Journey badge grid added directly below the passport |
| Storytelling | ✅ all copy kept verbatim | Audio narration option added per destination |
| Culinary | ✅ | Favorite hearts, search-indexed |
| Local Products | ✅ | Favorite hearts, search-indexed |
| Interactive Maps | ✅ Leaflet implementation kept | Tile URL/attribution/centroid now configurable via `config.js` |

---

## 3. New Premium Features — What & Why

1. **AI EcoReligi Assistant** — A floating widget (`ai-widget.js`) talking only to `aiService.js`. The service layer applies a **keyword-based domain guardrail** before any provider runs, so even a future GPT/Gemini backend inherits the "Gresik only" restriction for free. Ships today with a **local knowledge-base provider** built directly from `data.js` (zero cost, zero latency, works offline, no API key exposed in client code) — the ideal choice for a no-backend static submission. Off-topic questions get a warm, on-brand refusal in the visitor's current language.
2. **Audio Story Mode** — Uses the native Web Speech API rather than pre-recorded audio, since there's no audio production pipeline for this submission. This was a deliberate trade-off documented in `audio-story.js`: swap the function body for an `<audio>` tag the moment real narration exists, with zero changes to the button wiring.
3. **Interactive Historical Timeline** (`timeline.html`) — A GSAP ScrollTrigger–powered scroll story from Gresik's oldest dated Islamic gravestone (c. 1082) to today, with an IntersectionObserver fallback so it degrades gracefully.
4. **Digital Tourist Passport** — The existing GPS/QR passport, now paired with…
5. **Achievement Journey** — Badges computed on read from data that already exists (passport progress, favorites, bookings) — deliberately zero new tracking surface.
6. **Smart Recommendation** — Destination pages now surface a ranked "Recommended For You" block combining nearby culinary + products from the existing data graph.
7. **Festival & Event Calendar** (`events.html`) — Haul commemorations, Pasar Bandeng, and the Damar Kurung lantern festival, each linked back to its nearest destination.
8. **Emergency Information** — A modal (ambulance/police/fire/tourist hotline/nearest hospital) reachable from every page's nav, numbers sourced from `config.js`.
9. **Dark Mode** — Applied with an inline no-flash script in `<head>` so there's no flash-of-wrong-theme on load; persists via `localStorage` and syncs across tabs.
10. **Multi-language support** — UI chrome (nav, buttons, assistant, badges, search) is fully bilingual (ID default / EN toggle) via `i18n.js`. **Deliberate scope limit:** long-form destination story copy stays in its authored language rather than being machine-translated — publishing an auto-translated version of religious/heritage narrative risks factual or tonal errors that a real bilingual heritage site wouldn't ship without editorial review.
11. **Favorite Destinations** — `localStorage`-backed, with a heart button on every destination/culinary/product card, a drawer to view them, and a live count badge in the nav.
12. **Beautiful Search** — An instant, categorized command palette (⌘/`/` shortcut) indexing all destinations, culinary, and products in one place.
13. **Photo Gallery** — Reusable `Gallery.render()` module: CSS-columns masonry layout, full lightbox with keyboard nav (←/→/Esc) and a fullscreen button.
14. **Video Hero** — No video asset pipeline exists for this static submission, so the hero uses a slow Ken Burns pan + GSAP scroll parallax as a documented, honest substitute (see the comment in `index.html`) — swap the `<img>` for a `<video>` the moment a licensed clip exists; the `.hero-media` class and layout don't need to change.
15. **Advanced Loading Screen** — The splash screen now tracks real image-load progress with a visible percentage bar instead of a fixed timer.
16. **Page Transitions** — Cross-page fade via `transitions.js`, respecting `prefers-reduced-motion` and skipping external/new-tab/modified-click links.
17. **Micro Interactions** — Ripple feedback on every primary button, heart "pop" animation on favoriting, animated AI typing indicator.
18. **Advanced Scroll Animation** — GSAP ScrollTrigger powers the hero parallax and the full timeline reveal sequence, layered on top of the existing AOS reveals (kept for the rest of the site to avoid unnecessary rework).

---

## 4. Architecture Refactor

### `config.js` — single source of truth
Every environment-specific value — the WhatsApp number, maps provider/URLs, booking ID prefix, emergency numbers, feature flags, localStorage key names — now lives in one frozen object, `window.APP_CONFIG`. **No component hardcodes a phone number or URL anymore**; `booking.js`, `map.js`, `geolocation.js`, `tracker.js`, and every emergency/WhatsApp CTA all read from here. Re-pointing the whole site to a new operator number or a new city requires editing exactly one file.

### `aiService.js` — pluggable AI service layer
```js
AIService.ask(message, { lang, history }) -> { text, refused, provider }
```
The UI (`ai-widget.js`) never talks to a specific backend — it only calls `AIService.ask()`. Swapping providers is a one-line change: `AIService.setProvider("openai")`. The file ships working stubs for OpenAI, Gemini, Ollama, and a local RAG service, each implementing the same `send(message, context)` interface as the default `local` provider, so a real backend integration requires *zero* frontend rewrites — only wiring the fetch endpoint.

---

## 5. Performance, SEO, Accessibility

- **Images:** `loading="lazy"` added to all destination/culinary/product/gallery imagery; hero images stay eager.
- **Accessibility:** skip-to-content link on every page, `aria-label`/`aria-pressed` on all icon-only controls, keyboard support (Esc/←/→) in every modal and the lightbox, `prefers-reduced-motion` respected everywhere motion was added.
- **SEO:** `theme-color`, Open Graph `site_name`/`type` meta added sitewide; existing per-page `<title>`/`<meta description>` kept and left page-specific.
- **Responsive layout:** nav collapse breakpoint moved to `lg:` for better tablet handling; masonry gallery is mobile-first (1 → 2 → 3 columns).
- **Code splitting:** not applicable in the literal bundler sense (this remains a no-build static site by design, matching the original architecture), but functionality is already split into 15+ small, single-responsibility modules loaded only where referenced, which is the equivalent discipline in a build-less codebase.

---

## 6. Recommended Next Steps (Out of Scope for This Pass)

- Replace the Ken Burns hero with a real licensed drone/venue video once available.
- Record professional narration to replace/complement Web Speech API audio for Audio Story Mode.
- Commission a professional translation pass for the long-form story copy rather than leaving it English-only in the `en` locale.
- Wire a real backend (`AIService.setProvider("openai"|"gemini"|"ollama"|"local-rag")`) once one exists — the frontend contract is already in place.
- Add automated accessibility testing (axe-core) and Lighthouse CI to the deployment pipeline.
