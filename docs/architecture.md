# Architecture and how to add things

Status: draft, 2026-10-26. Sections marked **PROPOSED** are not agreed yet: confirm with Almaz before building.

## 1. Where the code is today

| Area | Today | File |
|---|---|---|
| Routes | `/` home, `/work/balaty` custom page, `/notes/:project` and `/notes/:project/:slug` notes | `src/App.jsx` |
| Case deck | `/demo-en-2026`: scroll-driven case deck (interview presentation + video frames). **Unlisted**: `noindex`, not in the sitemap, not linked from home. Text lives in `en.html`; CSS, JS and images are shared, so a localized copy (`/demo-ru-2026`, planned) only adds its own `.html` + page. Phones (<768px) get the shared `CaseMobileStub` placeholder (see section 4). Brief: `docs/deck-brief.md` | `src/pages/demo-en-2026.astro`, `src/views/Deck/`, `public/deck/img/` |
| Case deck · Checkout | `/demo-checkout-en-2026`: the same deck cut to one case (intro → Checkout → thank you + contacts). **Unlisted** like the full deck. Text lives in `checkout-en.html`; number keys follow the `#nav` buttons, so the chapter count can differ per copy | `src/pages/demo-checkout-en-2026.astro`, `src/views/Deck/checkout-en.html` |
| Case deck · Checkout (RU) | `/demo-checkout-ru-2026`: standalone Russian Checkout case (no voiceover): intro → 6 case slides → contact card. `lang="ru"` via the `lang` prop of `Base.astro`; fonts load the Cyrillic subset (only Latin is preloaded). **Arrow keys only** (`data-nav="keys"` on `#viewport`): no scroll navigation, a pagination `← n / N →` in the chrome and a first-visit dialog (`#navIntro`, remembered in localStorage). Phone walkthroughs use a CSS iPhone (`.pf-phone`) with screens exported from Figma/Paper (`public/deck/img/*-ru-*.webp`, one unified status bar baked in) and a tap pointer (`.pf-tap`); slides can slow their scrubbed steps with `data-step-ms`. Localized strings for counters, copy button and screen-reader announcements come from `data-*` attributes | `src/pages/demo-checkout-ru-2026.astro`, `src/views/Deck/checkout-ru.html` |
| Home | Intro card (photo, headline, "Get CV", "Contact me") + contact dialog, a locked folder card (left column; tilts open on hover, opens the contact dialog with "portfolio in progress" copy), an fxPad-89 poster card (right column, links to `/fxpad-89/`), a Balaty case card under it and a Qaryz work-in-progress card under the intro card (links to `/notes/qaryz`). Simple 3-column grid with the intro card fixed in the middle column and vertically centered in the viewport at every width; the other cards are placed from it (folder card and fxPad-89 top-aligned with it, Qaryz under it) and the page scrolls. Stacks to one column below 1240px (intro, folder card, fxPad-89, Qaryz, Balaty). **Not a real masonry yet** | `src/pages/index.astro`, `src/views/HomePage/`, `src/components/FolderCover/`, `src/components/FxpadCard/`, `src/components/BalatyCard/`, `src/components/QaryzCard/` |
| Case: Balaty | Fully custom page (sticker honeycomb, own CSS) | `src/pages/BalatyPage/` |
| Notes | Per-project microblog feed. Content lives in `notes/` in this repo (an Obsidian vault, published with `notes/_scripts/publish.sh`; until Dec 2026 it was the separate `almazisak/portfolio-notes` repo), read at `dev`/`build` by `scripts/fetch-notes.mjs` into the gitignored `src/lib/notes.generated.json` and `public/notes/`. **Protected, do not remove in cleanups** | `notes/`, `scripts/fetch-notes.mjs`, `src/lib/notes.js`, `src/pages/NotesPage/`, `.githooks/pre-commit` |
| Case registry | None. Balaty is a hardcoded route. A registry is part of the target, see section 3 | `src/App.jsx` |
| FXPAD-89 converter | `/fxpad-89/`: standalone currency-converter PWA (pet project, part of "disposable software"). Plain static files, no build step: one `index.html` with inline CSS/JS, `manifest.webmanifest`, `sw.js` (offline), self-hosted Geist (UI) and Geist Mono (amounts, header), a synthesized rubber-dome key click (Web Audio, no files: a click on press, a quieter lower one on release, pitch varied ±8%), a text-only header (Figma "Header · 80s · r16", variant F: the name in Geist Mono, a refresh pill with the age of the rates, a settings button; both buttons are 36 px with a 44 px hit area), circle-flags SVGs (MIT, from github.com/HatScripts/circle-flags; the license ships next to them in `flags/LICENSE.md`). **Own palette from the Figma file "Almaz FXPAD-89" (page Split · r10), not the site tokens**: the same screen ships on the FXPAD-89 hardware. Rates come from `/api/fxpad-89/rates` (Vercel Function, USD base, CDN-cached 1 h, ExchangeRate-API with a jsDelivr fallback); the device reads the same endpoint (`?symbols=USD,KZT` for a small answer). **On a desktop browser** (≥900×640, mouse) the same converter stands in a page that fits one window height (Figma "Desktop page · FINAL · r35", `.desk`): a yellow tile with the name and a short text, the device in the middle, four illustrated steps on black and the nameplate with a QR code for the phone. The keys Clicks, Install app and Bug or idea stand upright in a trapezoid bay between the first two tiles (outline drawn by `drawTiles()`). Install app opens a dialog (`#installSheet`, laid out like `ContactDialog`) with the steps for this browser on a computer: Chrome, Edge, Safari, or the advice to open the page in one of them. A click on a step plays it on the converter (`playStep()`), any key or press stops it. **Installed on a computer** (`display-mode: standalone`) it is the phone layout instead, never this page: `fitAppWindow()` shrinks the window to 402×874 on launch and right after installing (the manifest cannot set a size; Chrome stops at 500 px wide, so there the app grows up to 560 px instead of 440). Safari's Dock app ignores the resize, but remembers a size set by hand. Name: "fxPad-89 · Currency converter" in the tab and in the install dialog (manifest `name`), "fxPad-89" in the installed app (`short_name`, the iOS title, the document title); Chrome on a computer has one name for the dialog and the app, so it keeps the full one there. A Mac web app that only reports `navigator.standalone` gets the same layout from a small script in the head (`html.is-app`). There is no gear and no settings screen: `syncLayout()` moves the same keys and nameplate between the page and the phone settings when the mode changes, and the Bug or idea form is a centred card. On the phone `.desk` is `display: contents` and its other parts are hidden. The converter itself is drawn as the physical device (Figma frame "Device · front · r11": housing, black lens over the 320×240 screen, numpad slab; nameplate, LED and printed label dropped in r13), scaled to fit its tile (`transform`, not `zoom`: Safari clipped the shadow); the currency picker slides the slab down and the screen grows to the full lens. **Row order**: drag a row of the main screen up or down (touch or mouse; it lifts after 8 px or a short hold), or Alt + ↑/↓ on a focused row; the input row stays the same currency, the order is kept in localStorage. No grip icon. **Currency picker**: one list with search in two groups, POPULAR (8) and ALL CURRENCIES (the rest, by code), no headings in search results; a check marks the currencies that are on the converter's screen; picking a currency that is already in another row swaps the two. **Settings on the phone** (Figma page "Settings · zoom-out · r14", variant E · Crop) are a second state of the same screen, not a modal: the gear in the header zooms out (`.app.is-settings`, 600 ms), the converter turns out to be the screen of the device, which shrinks to 23 px margins and moves up, cropped at the keypad. The device is the converter window itself, a solid object (black glass on top, the numpad slab below, both full width, no housing around them): it only scales and rounds its corners, nothing on it moves or resizes. Below it ride in three keys that look and press like the numpad's (Clicks on/off is a latching push button: down with a lit green LED when on, up and dark when off; Install app in blue latches the same way and turns the nameplate into 3 install steps for the phone's own system, `html[data-os]` (Figma "Instruction plate · r19", 1 Plate); Bug or idea is a plain key that opens a bottom sheet (`<dialog>`, Figma "Feedback open state · r25", 3 Compose: Cancel and Send on top) with one free-form message field and nothing else, sent by `POST /api/fxpad-89/feedback` as a row to Almaz's private Google Sheet through the sheet's own Apps Script (`api/fxpad-89/feedback-sheet.gs.txt`, pasted by hand); the function needs `FXPAD_FEEDBACK_SHEET_URL` in Vercel, and the sheet stands on the phone keyboard (`--kb-form`); Install app is hidden once the app is installed: `html.is-installed`), a divider with a "Close ×" button in the middle (Figma "Swipe hint · r18", Close) and a nameplate (model, price, made by, rates by; Figma "Settings layout · 4 Keys + 5 Nameplate"). Tap the device or Close, swipe down anywhere (the zoom follows the finger, `--p`; if the settings have to scroll, only on the device and Close), Esc or Back return. Positions come from `layoutSettings()` (any window size; short screens lift the device, then scroll). Not in the sitemap yet | `public/fxpad-89/`, `api/fxpad-89/rates.js`, `api/fxpad-89/feedback.js` |
| Loading skeleton | Site-wide `PageLoader`: dotted paper with a shimmer wave until the page has loaded. How to use: section 4 | `src/components/PageLoader/` |
| Dialog | Native `<dialog>` + `showModal()`: focus trap, Esc and focus restore come for free | `src/components/ContactDialog/` |
| Shared bar | Sticky `HeroBar` on Balaty and Notes pages | `src/components/HeroBar/` |
| Styles | Plain CSS per component; tokens in `src/styles/tokens.css` (used by Notes and the Notes hero bar), other files still hardcode colors | see `docs/color-tokens.md` |
| Fonts | Astro Fonts API (Google provider, self-hosted at build) for Geist, Geist Mono, Playfair Display, exposed as `--font-*` variables in `src/styles/tokens.css` | `astro.config.mjs`, `src/layouts/Base.astro` |

### Target vs today
The concept (masonry home, motion-presentation cases) is ahead of the code. Reconcile like this:
- **The MDX long-read machinery is gone.** DCB PIM, `CaseLayout`, the case blocks and the MDX plugin were removed in the cleanup (PR #70). DCB PIM will be republished in another form. Each case is its own object, as Balaty is.
- Home becomes a masonry grid with the intro card in the center. Today's intro card is the seed of that central card, keep its content and behavior.
- Balaty already shows the intended approach: a case as its own object with its own layout.

### Known issues to be aware of (do not fix silently, ask first)
- Overlapping colors exist in code (two blues, three near-identical darks, two warm backgrounds): see section 3 of `docs/color-tokens.md`.
- Mixed type fallbacks (`'Geist', 'Inter'`, `'Playfair Display', 'Literata'`): Inter and Literata are not in the approved pair.

## 2. Home layout

**Concept (agreed):** masonry of cards; intro card in the center; dotted-paper background; warm, analog tone; works equally well on mobile.

**Not decided yet (ask, do not guess):**
- Masonry implementation (CSS columns vs grid with row spans vs a small JS layout) and how the centered intro card holds its position as columns reflow.
- Breakpoints. Existing CSS uses 600px and 1024px. An older layout note (since replaced by the masonry concept) named Figma frames at 393 / 834 / 1440; use them only as design-frame sizes after confirming.
- Dotted paper: implement as a CSS background (radial-gradient dots) on the page wrapper. It needs a new dot color token, **PROPOSED** `--color-paper-dot`, value to be picked in Figma. Do not hardcode.
- Card sizes: a small set of sizes (e.g. S/M/L) driven by data, not per-card CSS. **PROPOSED**
- Mobile behavior of the grid (1 column? 2?) and tap targets.

## 3. Case cards and the registry (PROPOSED)

Goal: adding a case = adding a folder and one metadata file. The home grid, routing and prev/next are driven by data, but **case contents stay custom**.

Extend the existing `meta.js` convention (keep `import.meta.glob`) with:

```js
// src/cases/<slug>/meta.js
export default {
  title: 'Balaty',
  subtitle: 'One line, plain English, no local references',
  year: 2016,
  tags: ['Illustration', 'Branding'],
  order: 1,
  kind: 'motion',        // 'teaser' | 'motion' | 'external'
  status: 'ready',       // 'ready' | 'soon'
  size: 'M',             // masonry card size
  cover: './cover.webp', // card visual (illustration, not a screenshot dump)
  href: undefined,       // only for kind: 'external' (e.g. YouTube)
}
```

How each `kind` behaves:
- **teaser**: the card opens a native `<dialog>` (reuse the ContactDialog pattern) with a short teaser: what it is, role, one number if it exists. Used while the case is not ready (`status: 'soon'` shows the "Soon" badge, `--color-accent-subtle`).
- **motion**: the card goes to `/work/<slug>`. The case is its own React component (`src/cases/<slug>/index.jsx`): ~5 slides, minimal text, usable on the site **and** as a live presentation (keyboard ←/→, visible focus, reduced-motion fallback).
- **external**: the card opens `href` in a new tab (`rel="noopener noreferrer"`). The site teaser is content; the full story lives elsewhere.

Open points: how `/work/:slug` resolves a case component, and moving Balaty into the registry instead of the hardcoded route in `App.jsx`. The registry (`src/lib/cases.js`) and the `/work/:slug` route were removed in the cleanup and have to be re-added. Propose the smallest change and confirm.

## 4. Adding things

### A new case
1. Agree the format with Almaz (kind, number of slides, what is on the card). Read his notes in Obsidian first.
2. Create `src/cases/<slug>/` with `meta.js` and the case component or content. Keep assets inside the folder.
3. Do **not** copy another case's layout. Reuse only tokens, fonts, the grid and the tone. Shared pieces (HeroBar, dialog) are fine.
4. Use tokens for every color; the Playfair accent only for emphasis.
5. If the page should preview well when shared, pass `title`, `description` and `image` to `Base.astro` and add `public/og/<slug>.jpg` (1200×630).
6. Check at ~390px and at desktop width; check keyboard navigation and `prefers-reduced-motion`.

### A phone placeholder for a case
If a case only works on a large screen, put `<CaseMobileStub />` (`src/components/CaseMobileStub/`) as the **first** element inside `<Base>`. Below 768px it shows "made for bigger screens" with "Go to homepage" and "Get CV", and hides every sibling after it. Pass `lang="ru"` for the Russian copy; any line can be overridden (`title`, `accent`, `text`, `home`, `cv`, `homeHref`, `cvHref`). Figma: Case-mobile-placeholder.

### A loading skeleton (any page)
`<PageLoader />` (`src/components/PageLoader/`) is the site-wide loading state: dotted paper on `--color-bg-warm` (same dots as home) with a shimmer wave through the dots. Use it on any page that shows build artifacts while loading (fonts, images, script-driven layout) instead of making a per-page loader.
- Place it as the **first** element inside `<Base>`; on pages with `<CaseMobileStub />`, right after the stub (on phones the stub hides it with the rest of the page).
- It stays until fonts and `window.load` are done (max 8s), then fades out (0.4s). Under `prefers-reduced-motion` the dots are static and there is no fade.
- Props: `lang` (`en` | `ru`) picks the screen-reader text ("Loading" / "Загрузка"); `label` overrides it.
- Once removed it sets `html[data-page-ready]` and fires `page-loader:done` on `document`. Page scripts that open something on load (dialogs, intro animations) wait for it, see the first-visit dialog in `src/views/Deck/deck.js`.
- `role="status"` + `aria-busy` while loading; `z-index: 1000`, above every page layer (native dialogs sit in the top layer anyway).
- Used today on: `/demo-checkout-ru-2026`.

### A new dialog
Use the native `<dialog>` like `ContactDialog`: `showModal()`, `aria-labelledby`, `Esc`, backdrop click, close button with `aria-label`, focus returns to the trigger. Backdrop is `--color-overlay`.

### A new shared component
Put it in `src/components/<Name>/` with `<Name>.jsx` + `<Name>.css`. Class names follow `block__element--modifier`. 

### A new color, font or token
Never inline it. Propose the token name and role to Almaz first; he adds it as a Figma variable, then it goes into `docs/color-tokens.md` and the tokens file.

## 5. Accessibility checklist (every change)
- Text contrast meets WCAG AA; do not rely on color alone.
- Interactive elements are real `button`/`a`; visible `:focus-visible`; tap targets ≥ 44px.
- Dialogs: focus trap, Esc, focus restore, labelled.
- Motion has a `prefers-reduced-motion: reduce` fallback (existing pattern in `HeroBar.css`, `ContactDialog.css`).
- Images have meaningful `alt` or `alt=""` with `aria-hidden` for decoration; icons are `aria-hidden`.
