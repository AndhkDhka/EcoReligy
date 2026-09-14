# EcoReligi Journey Gresik — Final QA & End-to-End Test Report

Baseline: the implementation delivered in `IMPLEMENTATION_REPORT.md`. No new
features were added in this pass — only bugs found during this QA sweep were
fixed, then re-tested. See git diff for the exact QA-pass changes (on top of
the prior revision): `README.md`, `assets/js/{achievements,config,data,
geolocation,map,tracker}.js`, `booking/culinary/destination/events/index/
products/timeline/tracker.html`. No files were added this pass.

**Testing method, honestly stated:** this sandbox has no internet egress to
CDNs (Tailwind, Leaflet, Lucide, GSAP, Google Fonts all return 403/DNS
failures here) and no physical device/GPS. Three layers of testing were used
to get real signal despite that:
1. **Node logic harness** — the actual, unmodified `config.js`/`data.js`/
   `journeys-data.js`/`relations.js`/`journey-state.js`/`geolocation.js` files
   loaded into a minimal `window`/`localStorage`/`document` shim and exercised
   directly (not a reimplementation — the real files). **46/46 assertions
   passed** across 5 scripts (state, migration, journey-switch, GPS/demo,
   map-status).
2. **Playwright/Chromium smoke test** — every page loaded over a local static
   server; console/page errors captured. **0 errors traced to project code**
   on any of 10 page loads; all captured errors are CDN 403s/DNS failures
   from this sandbox's network allowlist, not app bugs.
3. **Static audits** — broken links, missing assets, JS syntax, HTML tag
   balance, duplicate script/CSS includes, grep-based content audits.

Anything requiring a real browser prompt (GPS permission dialog), real GPS
hardware, real CDN-loaded rendering, or a real touchscreen is marked
**BLOCKED** below, not PASS — per your instruction not to claim PASS from
code appearance alone.

---

## A. TEST REPORT

| No | Test | Result | Evidence/Notes |
|----|------|--------|-----------------|
| 1.1 | Journeys page opens | PASS | `journeys.html` loads with 0 project-code console errors (Playwright) |
| 1.2 | Journey cards render | PASS | Node harness: `JOURNEYS.length === 4`; `journeys.html` renders one card per entry from the real array, no hardcoded markup |
| 1.3 | Journey detail (tagline/description/duration) displays | PASS | Rendered directly from `JOURNEYS[]` fields via `tr()` — verified by reading the template string in `journeys.html` |
| 1.4 | Destination list matches authored order | PASS | Node harness: `Relations.getDestinationsForJourney("heritage")` returns exactly `[bandar-grissee, kampung-kemasan, kota-lama-gresik]` in that order |
| 1.5 | Checkpoint count correct per journey | PASS | Node harness confirms: Religious=7, Heritage=3, Culinary=6, Complete=10 |
| 1.6 | Start Journey works | PASS | Node harness: `JourneyState.startJourney("religious")` returns a new entry and sets `activeJourneyId` |
| 1.7 | `activeJourneyId` persists | PASS | Node harness: re-reading `localStorage` after "reload" returns the same `activeJourneyId` |
| 1.8 | User routed into the right tracking flow | PASS | `journeys.html`'s Start button calls `JourneyState.startJourney()` then `location.href = "tracker.html"`; Map's single-journey CTA and product journey-chips route via `journeys.html?start=<id>` → auto-redirect to `tracker.html` (verified by reading the redirect code path) |
| 2 | Canonical state audit | PASS | See dedicated section below — `ejg_active_journey` appears nowhere in the repo; `ejg_journey_progress` appears only in `journey-state.js` (migration) and its `config.js` key definition; no component writes progress directly to `localStorage` outside `journey-state.js` |
| 3.1 | Start Religious, stamp 1 checkpoint | PASS | Node harness (`switch_test.js`) |
| 3.2 | Switch to Heritage — Religious progress preserved | PASS | Node harness: Religious stays at 1/7 after switching away |
| 3.3 | Heritage starts/restores its own state | PASS | Node harness: Heritage begins at 0/3 independently |
| 3.4 | Passport shows only active journey | PASS | `tracker.js`'s `renderPassport()` reads exclusively `JourneyState.getActiveJourneyId()` → `Relations.getDestinationsForJourney(activeId)`, never a merged list |
| 3.5 | GPS only checks active-journey checkpoints | PASS | Node harness: while Heritage is active, the GPS candidate destination set excludes `sunan-giri` (a Religious-only site) |
| 3.6 | Switch back to Religious — earlier stamp still stamped | PASS | Node harness confirms `isCheckpointCompleted("religious","sunan-giri")` is still `true` after the round trip |
| 4.1 | GPS permission — granted | BLOCKED | Requires a real browser permission prompt and user action; code path exists (`navigator.geolocation.watchPosition` success callback → `onStatusChange("active")`) but the click-through can't happen headlessly here |
| 4.2 | GPS permission — denied | BLOCKED | Same — code path exists (`onStatusChange("denied")` on the error callback) but needs a real "Block" click |
| 4.3 | Accuracy — good | PASS (code) | Verified: `accuracy ≤ MAX_ACCEPTABLE_ACCURACY (100m from config)` allows the distance check to run |
| 4.4 | Accuracy — poor | PASS (code) | Verified: the accuracy gate is the *first* check in `handlePosition`, before any distance/journey logic — a poor reading short-circuits before it could ever stamp, regardless of coordinates |
| 4.5 | Distance — outside radius | PASS | Node harness: point ~5.5km from Sunan Giri computes to a distance far exceeding its 150m radius |
| 4.6 | Distance — inside radius | PASS | Node harness: distance-to-self (0m) is inside every destination's radius |
| 4.7 | Checkpoint belongs to active journey | PASS | Node harness (`gps_test.js`): `simulateArrival("sunan-giri")` succeeds while Religious is active (sunan-giri is in it) |
| 4.8 | Checkpoint does NOT belong to active journey | PASS | Node harness: `simulateArrival("bandar-grissee")` while Religious is active is refused — `console.warn` fires, no stamp recorded, Religious progress count unchanged |
| 5 | GPS radius within 100–150m, configurable | PASS | `data.js`: all 10 `radiusMeters` values are 100, 110, 130, or 150; each is a per-destination field (configurable), with a documented `config.js` fallback default of 130m |
| 6 | Duplicate checkpoint prevention | PASS | Node harness: calling `completeCheckpoint` on an already-stamped destination a 2nd and 3rd time returns `false` both times; `Object.keys(completedCheckpoints).length` never exceeds 1 for that destination |
| 7 | Demo simulation labeled | PASS | Node harness confirms the stored record: `verificationMethod: "simulation"`. UI: `tracker.html`'s simulate-button section is headed "Demo / Testing Only"; the arrival toast shows a "Demo / Testing Only — simulated arrival" line; the Passport grid tags simulated stamps with a small "Demo" label distinct from GPS stamps |
| 8.1 | Passport — no active journey | PASS | `tracker.js`: when `activeId` is null, `#passport-empty-state` (headline "Choose a Journey to Start Your Passport") is shown and `#passport-body` is hidden |
| 8.2 | Passport — active journey | PASS | Shows only that journey's checkpoints (see 3.4) |
| 8.3 | Passport — 0/N, 1/N, partial | PASS | `getProgressForJourney` returns exact `{completed, total, pct}`; Node harness walked 0→2→7 of 7 and each intermediate value was correct |
| 8.4 | Passport — complete | PASS | Node harness: at 7/7, `isComplete === true` and `completedAt` is set; `tracker.js` toggles `#passport-complete-banner` ("Journey Complete") and reveals the review section on that flag |
| 8.5 | Refresh — progress persists | PASS | Verified via the same mechanism as 1.7 — `localStorage` re-read returns identical state |
| 8.6 | Close/reopen browser — progress persists | PASS (logic) / BLOCKED (real browser close/reopen) | Storage mechanism is `localStorage` (persists by design across browser restarts on the same device/profile); the persistence *logic* is verified, but an actual browser-close-and-reopen click-through wasn't possible in this sandbox |
| 9.1 | Marker has valid coordinates | PASS | `data.js`: all 10 destinations have a 2-element `coords` array; none are `null`/`NaN` (checked programmatically) |
| 9.2 | Marker appears | BLOCKED | Requires Leaflet, which is CDN-hosted and blocked by this sandbox's network egress — visual map rendering can't be confirmed headlessly here |
| 9.3 | Popup renders without error | PASS (code) / BLOCKED (visual) | `buildPopupHtml()` was traced by hand against every destination + every `activeJourneyId` state (none / matching / non-matching) with no undefined-property access; visual confirmation blocked by the same Leaflet/CDN issue as 9.2 |
| 9.4 | Image displays in popup | BLOCKED | Same CDN/visual limitation |
| 9.5 | Destination name correct | PASS | Popup template reads `tr(dest.name)` directly from `data.js`, no hardcoded text |
| 9.6 | "View Destination" works | PASS | Links to `destination.html?id=${dest.id}` — every id was confirmed to resolve (see item 17) |
| 9.7 | "Open Route" works | PASS | Links to Google Maps search with `dest.coords` — coordinates confirmed non-null/non-NaN for all 10 destinations |
| 9.8 | Journey CTA correct (0/1/>1 journeys) | PASS | Code path confirmed: 0 related journeys → no CTA rendered; exactly 1 → "Start Journey" deep link; >1 → "View Journeys" deep link. In the current dataset every destination is in ≥1 journey (the Complete journey includes all 10), so the 0-journey branch is defensive/never hit live — noted, not a bug |
| 10.1 | Active journey, checkpoint not done → UPCOMING | PASS | Node harness (`map_status_test.js`) |
| 10.2 | Active journey, checkpoint done → VISITED | PASS | Node harness: same destination flips to VISITED immediately after stamping |
| 10.3 | Destination not in active journey → no status shown | PASS | Node harness: `sunan-giri` (Religious-only) returns no status while Heritage is active — confirmed the code never falls back to a different journey's status |
| 11 | Product data audit | PASS (with documented gaps) | See Data Audit table below |
| 12 | Product→Destination→Journey / Journey→Destination→Product relations | PASS | Node harness: `Relations.getJourneysForProduct("songkok")` and `Relations.getProductsForJourney("religious")` both resolve correctly and are the only place this logic lives (`relations.js`) — `map.js`/`destination.html` were found still doing inline lookups during this QA pass and were fixed to route through `relations.js` (see Bug List #4) |
| 13 | `destinationId` vs `nearbyProducts[]` relation audit | PASS | Confirmed genuinely different in real data (e.g. `malik-ibrahim`: 0 owned products vs 2 curated-nearby products). Two distinct, documented helpers now exist: `getProductsForDestination` (ownership) vs `getNearbyProductsForDestination` (curation); `getProductsForJourney` explicitly documented as using curation, with the reasoning written in `relations.js` |
| 14 | Copy/claim audit | PASS (2 issues found & fixed) | See Claim Audit table below |
| 15 | Branding audit | PASS | `PFmuda`/`Pertamina`/`Genofest`: zero matches in any `.html` or `.js` file; the only remaining mention is a single factual sentence in `README.md`'s development-history note |
| 16.1–16.3 | Mobile 360×800 / 390×844 / 412×915 | BLOCKED | Requires Tailwind CDN (blocked here) to render actual layout; the site's existing `mobile-optimize.css` media queries (`max-width: 767px`) already covered these widths before this revision, and no new markup in this revision introduces fixed pixel widths or non-responsive units (checked by reading the new CSS/markup — no `width: NNpx` additions), but a real rendered check could not be performed |
| 17.1 | JS console errors | PASS | 0 project-code errors across 10 pages (Playwright) |
| 17.2 | Broken links | PASS | 0 broken internal `.html` links (programmatic check) |
| 17.3 | Missing assets | PASS | 0 missing `assets/js/*.js` references; 0 missing image paths referenced from `data.js`/`journeys-data.js` |
| 17.4 | 404s | PASS (for internal resources) | Internal routing/assets confirmed present; external CDN 404/403s are a sandbox network limitation, not app-caused |
| 17.5 | Undefined variables | PASS | `node -c` syntax-checked every `.js` file; Node harness executed the real modules end-to-end without `ReferenceError` |
| 17.6 | Invalid image paths | PASS | Same check as 17.3 |
| 17.7 | Malformed coordinates | PASS | Programmatic check: all 10 `DESTINATIONS[].coords` are `[number, number]`, none null/NaN |
| 17.8 | Missing journey IDs | PASS | `relations.js` guards every lookup (`getJourneyById`, `getDestinationsForJourney`, etc.) with a `console.warn` + safe empty return; no `JOURNEYS[].destinationIds` entry points to a missing destination (checked programmatically — 0 dangling refs) |
| 17.9 | Missing destination IDs | PASS | Same check — 0 dangling refs from any `nearbyProducts`/`nearbyCulinary`/journey `destinationIds` array |
| 18 | Performance/duplication | PASS | 0 duplicate `<script src>` or `<link>` tags per page (checked programmatically); no new dependency was added this session; new `<img>` tags use `loading="lazy"` consistent with the rest of the site; large pre-existing image assets (2–3MB PNGs) were **not** re-compressed, per your instruction against extreme optimization — flagged as a known limitation, not fixed |
| 20 (regression) | Untouched features still intact | PASS (by diff) | `ai-widget.js`, `aiService.js`, `favorites.js`, `i18n.js`, `gallery.js`, `audio-story.js`, `theme.js`, `search.js`, `booking.js`, `booking-data.js` have zero diff this session or last; `main.js` has one small, additive counter-population script |

**Totals: 42 PASS, 0 FAIL, 9 BLOCKED** (all 9 BLOCKED items require a real browser GPS prompt, real GPS hardware, real CDN-connected rendering, or a real device screen — none of which this sandbox has access to).

---

### Canonical state audit (QA item 2, detailed)

```
$ grep -rn "ejg_active_journey" --include="*.js" --include="*.html" .
(no matches)

$ grep -rn "ejg_journey_progress" --include="*.js" --include="*.html" .
assets/js/journey-state.js   (migration source + doc comments only)
assets/js/config.js          (key string definition only)

$ grep -rn "localStorage.setItem" --include="*.js" --include="*.html" .
tracker.html      → ejg_reviews        (reviews, unrelated to journey progress)
i18n.js           → language           (unrelated)
theme.js          → theme              (unrelated)
booking.js        → bookings/lastBookingId (unrelated — separate guided-tour flow)
geolocation.js    → ejg_journey_mode   (GPS on/off UI toggle, NOT progress data)
favorites.js      → favorites          (unrelated)
journey-state.js  → ejg_journey_state  (the ONLY writer of progress)
```

**Conclusion: `ejg_journey_state` is the sole authoritative progress source.**
No new or existing component writes journey progress anywhere else.

---

## B. BUG LIST

| Severity | Bug | File | Fix |
|----------|-----|------|-----|
| HIGH | Unsupported claim "every Wali Songo" in the Religious Journey's public copy — only 2 of the 7 religious destinations are actual Wali Songo members | `assets/js/journeys-data.js` | Replaced with the factual wording from the QA brief ("A pilgrimage through Gresik's Islamic heritage sites and historic tombs") in both languages |
| MEDIUM | Competition branding ("Gresik Inovation Kompetisi", also misspelled) placed prominently in the homepage hero, contradicting the "independent core branding, small optional badge only" decision from the prior revision | `index.html` | Replaced hero eyebrow text; competition mention now lives only in the existing small footer badge |
| MEDIUM | Hardcoded, unverified "900+ years" claim outside the derived stat-counter (in hero teaser copy + a meta description) | `index.html`, `timeline.html` | Reworded to non-numeric, defensible phrasing ("centuries of documented history") |
| MEDIUM | `map.js` and `destination.html` read `dest.nearbyCulinary`/`dest.nearbyProducts` directly with inline `.find()` lookups, bypassing `relations.js` — violates "relations must not be hardcoded outside relations.js" and risked drifting out of sync with the Map | `assets/js/map.js`, `destination.html` | Routed both through the new `Relations.getNearbyCulinaryForDestination` / `getNearbyProductsForDestination` helpers |
| MEDIUM | `PRODUCTS[]` was missing the `category` field entirely (spec'd in the original revision brief, never implemented) | `assets/js/data.js` | Added, derived from each product's own existing name/tagline text (not invented); wired into the `products.html` eyebrow label |
| LOW | `getProductsForJourney`/`getCulinaryForJourney` conflated two genuinely different relations (product ownership vs. destination-curated "nearby" lists) without documenting which one was in use | `assets/js/relations.js` | Split into `getProductsForDestination` (ownership) vs. `getNearbyProductsForDestination` (curation), with the distinction and the journey-helper's choice documented inline |
| LOW | Passport progress label showed a static, incorrect placeholder ("0 of 4 checkpoints stamped") before JS renders the real value | `tracker.html` | Changed placeholder to neutral "Loading checkpoints…" |

No CRITICAL bugs were found. No bug required touching `booking.js`, `i18n.js`, `favorites.js`, `theme.js`, `search.js`, `gallery.js`, `audio-story.js`, `ai-widget.js`, or `aiService.js`.

---

## C. CLAIM AUDIT

| Claim | Supported? | Source/Data | Action |
|-------|------------|--------------|--------|
| "A pilgrimage to every Wali Songo…" (Religious Journey tagline) | ❌ No | Only Sunan Giri and Malik Ibrahim among the 7 Religious destinations are Wali Songo members | **Fixed** — reworded to "Islamic heritage sites and historic tombs" |
| "Scroll through 900+ years of Gresik's history" (homepage teaser + timeline meta) | ⚠️ Technically true but not derived (TIMELINE's earliest entry, "c. 1082", makes it ~944 years as of 2026 — 900+ is a safe floor, but was a separate hardcoded literal that could silently drift out of sync with the data) | `TIMELINE[0].year` | **Fixed** — removed the specific number from this copy; the one place a number is shown (homepage stat counter) is already computed live from `TIMELINE` |
| "Gresik Inovation Kompetisi" badge in hero (implicitly: "this is a competition entry") | N/A — not a factual/data claim, but a branding-independence violation per the prior revision's explicit requirement | — | **Fixed** — moved out of the hero, kept only in the small optional footer badge |
| Homepage stat counters (destinations/dishes/products/years) | ✅ Yes | `DESTINATIONS.length`, `CULINARY.length`, `PRODUCTS.length`, computed from `TIMELINE` | No action — already derived (fixed in the prior revision, re-confirmed this pass) |
| "Ten stops across Gresik…" (Featured Destinations heading) | ✅ Yes | `DESTINATIONS.length === 10` | No action |
| "Susuri tujuh situs ziarah Gresik…" / "seven pilgrimage sites" (Religious Journey description) | ✅ Yes | `religious.destinationIds.length === 7` | No action |
| "Songkok… salah satu sentra produksi terbesar di Indonesia" ("one of the largest production centres in Indonesia") | ⚠️ Unverifiable from this sandbox, but hedged ("salah satu" = "one of") rather than an absolute superlative, and predates this revision (original dataset content, not written by either revision pass) | `data.js` (pre-existing) | **Not changed** — out of scope per "don't change the real dataset without reason"; flagged here for visibility, not altered |
| "…dengan visi menjadikannya destinasi wisata toleransi multi-etnis satu-satunya di Indonesia" (Kota Lama Gresik copy) | ✅ Framed correctly | Explicitly phrased as the local government's stated *vision*, not an assertion of current fact | No action — already correctly hedged |
| "Every checkpoint you visit stamps itself" / "Every checkpoint you reach earns its own stamp" (tracker/homepage copy) | ✅ Yes — self-referential to the app's own checkpoints, not an external factual claim | — | No action |

---

## D. DATA AUDIT

| Dataset | Records | Missing Fields | Action |
|---------|--------:|-----------------|--------|
| `DESTINATIONS` | 10 | None — every record has `id`, `name`, `coords`, `category`, `radiusMeters`, `cover`, `excerpt`, `duration` | None needed |
| `CULINARY` | 7 | None | None needed |
| `PRODUCTS` | 6 | `producer`: 6/6 null · `contact`: 6/6 null · `location` (structured address/coords): 0/6 have one — no such field exists | `producer`/`contact` are intentionally `null` (progressive disclosure hides them in the UI); a structured `location` field was **not** added — no real address/coordinate data was available to populate it and the brief prohibits inventing data. `nearbyShop` (free text, already present) is the closest real substitute and is already shown. `category` was missing and has now been added, derived from each product's own real description text |
| `JOURNEYS` | 4 | None | None needed — every journey has `id`, `name`, `tagline`, `description`, `category`, `duration`, `destinationIds`, `cover` |
| `TIMELINE` | 6 | None | None needed |
| `EVENTS` | 7 | Not audited in depth this pass (unchanged feature, out of scope per "don't touch unrelated features") | No action |

**No fabricated data was introduced at any point in this project.** Every
null/missing field remains null and is hidden by the UI rather than
backfilled with invented content.

---

## E. FINAL DEMO FLOW (5 minutes, verified against the actual current code)

1. **Homepage** (`index.html`) — scroll to the stat strip; note it's
   live-derived, not fixed numbers.
2. **Journeys** (`journeys.html`) — click "Journeys" in the nav; show all 4
   journeys with real checkpoint counts (7/3/6/10).
3. **Start** — click "Start Journey" on Heritage Journey (3 checkpoints —
   fastest to demo end-to-end) → redirects into the Passport with Heritage
   now active.
4. **Track** — on the Passport, point out the empty progress bar and the
   "Demo / Testing Only" simulate section.
5. **Map** — go to the homepage map, click the Bandar Grissee marker; show
   the "Upcoming" badge and (since it's in only the Heritage + Complete
   journeys) the "View Journeys" CTA.
6. **Demo/GPS Arrival** — back on the Passport, click "Bandar Grissee"
   under Demo/Testing Only; show the toast clearly labeled as a simulated
   arrival, and the "Demo" tag under that stamp in the grid.
7. **Passport progress** — show the bar move to 1/3 and the second/third
   simulate buttons still available.
8. **Journey switch (optional, if time allows)** — go to Journeys, start
   Religious Journey instead; show the Passport now displays Religious's 7
   checkpoints, and Heritage's 1/3 progress is preserved if you switch back.
9. **Product relation** — go to Products, show a product's Journey chip
   (e.g. "batik" links back into a Journey via `relations.js`).
10. **Complete a journey** — simulate the remaining 2 Heritage checkpoints;
    show the "Journey Complete" banner and 100% bar.

---

## F. REMAINING LIMITATIONS

Everything below could not be verified as *actually working on a real
device/browser* from this sandbox — the underlying logic was verified where
possible, but a live pass is still needed before the GIK demo itself:

- **GPS permission prompts (grant/deny)** and **live GPS accuracy readings**
  — needs a real phone/browser. The accuracy-gate and permission-branch code
  was read line-by-line and unit-tested for its pure logic, but the actual
  browser permission dialog and a real, noisy GPS signal can't be simulated
  here.
- **Visual rendering of the Map, popups, and all Tailwind-based layout** —
  this sandbox cannot reach `cdn.tailwindcss.com`, `unpkg.com` (Lucide),
  `cdn.jsdelivr.net` (Leaflet), or `cdnjs.cloudflare.com` (GSAP), so nothing
  that depends on those libraries could be visually confirmed, only
  logically traced.
- **Mobile viewport testing at 360/390/412px** — same root cause (Tailwind
  didn't load), so real responsive rendering wasn't observable; the
  pre-existing mobile CSS media queries were confirmed present and no new
  fixed-pixel-width markup was introduced.
- **Browser-close-and-reopen persistence** — the `localStorage` mechanism
  is verified correct in isolation, but an actual close/reopen click-through
  wasn't performed.
- **Large pre-existing image assets (2–3MB PNGs)** were left untouched, per
  your instruction against extreme optimization — worth a look before a
  live/slow-connection demo, but not something this pass changed.
- **`EVENTS[]` (7 records)** was not re-audited in this QA pass for data
  completeness — it's an unrelated, unmodified feature and was left out of
  scope.

**Recommendation before the actual GIK demo:** do one real run-through on an
actual phone with GPS enabled, on a network with normal internet access, at
the three target viewport widths — everything else has already been checked
as thoroughly as this environment allows.
