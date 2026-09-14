# Light/Dark Design System — Delivery Report

## What was wrong

The site already had a dark-mode toggle (`Theme` in `assets/js/theme.js`, driven by
`html[data-theme]` + a `.dark` class), but "dark mode" itself was implemented as a
pile of page-by-page, utility-by-utility patches at the bottom of `main.css`:

```css
html[data-theme="dark"] .bg-white,
html[data-theme="dark"] .bg-white\/40 { background-color:#1D2124 !important; }
html[data-theme="dark"] .text-ink { color: var(--ink) !important; }
```

This only worked for the exact utility classes someone remembered to patch. Any
card, paragraph, border, or icon that used a slightly different class (`bg-white/5`
vs `bg-white`, `text-ink/80` vs `text-ink/70`, etc.) fell through the cracks —
which is exactly why cards blended into the page, paragraphs disappeared, and
different pages looked inconsistent in dark mode. Two components (`timeline.html`)
also used Tailwind's `dark:` variant, which silently does nothing here because
`tailwind.config.js` never set `darkMode: "class"` — those classes only
responded to the OS-level color scheme, not the in-app toggle.

## What was built instead

A single semantic token layer, defined once in `assets/css/main.css`, that every
page and component now reads from. Nothing else determines color.

### Design tokens (CSS custom properties)

| Category | Tokens |
|---|---|
| Surface | `--surface-page`, `--surface-section`, `--surface-card`, `--surface-card-elevated`, `--surface-overlay` |
| Text | `--text-primary`, `--text-secondary`, `--text-muted`, `--text-inverse` |
| Border | `--border-soft`, `--border-medium`, `--border-strong` |
| Shadow | `--shadow-soft`, `--shadow-card`, `--shadow-floating` |

Each has one Light value and one Dark value (set under `html[data-theme="dark"]`),
matching the palette specified for this project.

### Semantic utility classes

`surface-page`, `surface-section`, `surface-card`, `surface-card-elevated`,
`surface-overlay`, `text-primary`, `text-secondary`, `text-muted`, `text-inverse`,
`border-soft`, `border-medium`, `border-strong`, `shadow-soft`, `shadow-card`,
`shadow-floating`, plus interactive helpers `hover-card`, `hover-button`,
`focus-ring`.

Because the values live in CSS variables that flip under `html[data-theme="dark"]`,
every element using these classes gets correct dark-mode behavior automatically —
no per-page or per-utility patch needed, and no `!important` anywhere.

## Files modified

- `assets/css/main.css` — added the token system + utility classes; removed the
  old `!important` patch block; migrated ~20 components to the new tokens
  (nav/glass-nav, buttons' shared states, journey/event/reco cards, timeline dot
  & card, Pilgrim's Passport + stamps, progress bar, search modal, favorites
  drawer, emergency modal, badges, leaflet popups, fav-heart button, the AI
  assistant widget).
- `assets/js/tailwind-config.js` — added `darkMode: "class"` so Tailwind's own
  `dark:` variant (if used again) is driven by the same toggle as the rest of
  the app instead of the OS color scheme.
- `index.html`, `booking.html`, `culinary.html`, `destination.html`,
  `events.html`, `products.html`, `timeline.html`, `tracker.html` — replaced
  `bg-cream`, `bg-white`, `text-ink*`, `border-ink*` with the semantic classes.
- `assets/js/tracker.js`, `assets/js/search.js`, `assets/js/map.js`,
  `assets/js/partials.js` — same replacement inside the HTML templates these
  scripts render (leaflet popups, search results, favorites list, tracker
  checkpoints).
- `timeline.html`, `assets/js/partials.js`, `assets/js/search.js` — removed the
  dead `dark:text-cream/*` classes described above and replaced them with the
  reactive `text-muted` / `text-secondary` tokens.

## Components verified against the checklist

Navbar & mobile menu, hero, journey cards, destination cards, timeline (line,
dots, cards), event cards, product cards, culinary cards, buttons (gold /
emerald / outline), forms & inputs, search modal, favorites drawer, journey
tracker, Pilgrim's Passport + achievement stamps/badges, checkpoint toast,
emergency panel, AI assistant widget (launcher, panel, bubbles, chips, input),
footer, and every full-width section band.

## Intentionally left untouched

A handful of elements sit on **fixed, always-dark brand panels** (the
`bg-emerald-dark` hero bands, the `bg-ink` footer, three `bg-white/5` glass
cards on the emerald "Timeline / Events / AI" band, and one `bg-white/20`
progress dot on the emerald destination panel). These don't change color
between Light and Dark mode by design — they're brand-colored blocks, not
theme-reactive surfaces — so `text-cream` / `bg-white/5` remain there
deliberately rather than being swapped for tokens.

## Remaining inconsistencies

None identified against the component checklist. Visual layout, spacing,
typography scale, and existing light-mode appearance were left unchanged —
only the color *mechanism* changed, from scattered utility patches to a single
token source. One minor, low-risk visual adjustment was necessary to satisfy
the stated goal ("cards should always stand apart from the page background" /
"timeline cards lose contrast"): `--surface-section` and `--surface-card` now
have distinct dark-mode values (`#1A1C1D` / `#232526` / `#2B2D2F`) instead of
sharing one near-black color, which is what was causing cards to blend into
the page in dark mode.
