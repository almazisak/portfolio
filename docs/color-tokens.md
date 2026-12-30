# Color tokens

Status: **as-found**. This table is built from an audit of `src/` on 2026-10-26: every color value the code actually uses, nothing more. It replaces the earlier copy of the Paper palette. Extend it from Figma (see section 4).

`src/styles/tokens.css` now exists and holds the tokens used by Notes and the Notes hero bar; the rest of the code still hardcodes colors in component CSS files. The names below are the proposed token names for these exact values.

## 1. Format
- One flat semantic layer, no primitives. Name: `--color-{role}[-{variant}]` (e.g. `--color-accent-subtle`, `--color-primary-hover`).
- Variants: `-subtle`, `-hover`, `-pressed`, `-border`, `-alt`, `-bright`. Roles describe use, not appearance.
- Defined once in `:root` in `src/styles/tokens.css` (imported first in `src/main.jsx`). Fonts are `--font-sans`, `--font-serif`, `--font-mono` there too. Components use only `var(--color-*)`.
- Alpha values are written as `rgb(r g b / %)`.
- No dark theme.

## 2. Tokens found in the code

"Uses" counts declarations in `src/**/*.css` and `.jsx`. "Figma" is to be filled when the variable is synced.

### Text
Three text colors for everything except Balaty (it keeps its own values for now and is ignored by this scheme).

| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-ink` | `#1A1A1A` | Primary: post and intro text, headings, project title, secondary button label, hero bar | HomePage, NotesPage, HeroBar, ContactDialog tag | — | — |
| `--color-ink-soft` | `#323232` | Secondary: contact dialog text, blockquotes, neighbouring copy; also the hover fill of the secondary button | ContactDialog, NotesPage, HomePage | — | — |
| `--color-ink-light` | `#898989` | Tertiary: meta text, timestamps, breadcrumbs, footer, captions | NotesPage | — | — |

Retired: `#080708` and `#383737` (still used in Balaty), `#706E69` (no longer used anywhere).

### Surfaces
| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-bg` | `#F9F7F3` | Page background; also the label color on the primary button in the hero bar | body, hero bar, Balaty | — | — |
| `--color-bg-warm` | `#F4EFEA` | Home page background; secondary button background | 2: HomePage | — | — |
| `--color-surface` | `#FFFFFF` | Cards, dialog; text on dark buttons | intro card (`#FFF`), dialog, secondary button hover/pressed label, primary button label (home) | — | — |
| `--color-secondary` | `#E8DED5` | Secondary button bg (home); Notes status pill and hero-bar back hover | 1 + Notes | — | — |
| `--color-sand` | `#F3E8D3` | Tan placeholder / cover backgrounds | NotesPage | — | — |

### Accent (orange)
| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-accent` | `#FF8811` | Brand orange: CV button label in the hero bar | HeroBar | — | — |
| `--color-accent-subtle` | `#FAEAD8` | CV button bg, back-button hover | 2: HeroBar | — | — |
| `--color-accent-subtle-hover` | `#FAE5CF` | CV button hover | 1: HeroBar | — | — |
| `--color-accent-subtle-pressed` | `#FAE1C6` | CV button pressed | 1: HeroBar | — | — |
| `--color-accent-alt` | `#FE864A` | Softer orange: "work in progress" tag and the wavy line in the Qaryz home card; every orange accent in the RU Checkout deck (replaces `--color-accent` there). Close to `--color-accent`, could merge | 2: QaryzCard; RU Checkout deck | — | Raw hex in Figma, not a variable yet |

### Primary (blue)
Two different blues are used for the same role. Both are listed as found.

| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-primary` | `#2092E9` | "Contact" button in hero bar; focus outline in hero bar and dialog | 3 | — | — |
| `--color-primary-hover` | `#1D85E0` | Hover | 1: HeroBar | — | — |
| `--color-primary-pressed` | `#1771C8` | Pressed | 1: HeroBar | — | — |
| `--color-primary-alt` | `#5D9BFF` | "Contact me" button on the home intro card; every blue accent in the RU Checkout deck (replaces `--color-primary` there except focus rings). As text on `--color-bg-warm` it is 2.42:1, below 3:1: to fix | 1: HomePage; RU Checkout deck | — | — |
| `--color-primary-alt-hover` | `#4377DB` | Hover | 1: HomePage | — | — |
| `--color-primary-alt-pressed` | `#2E58B7` | Pressed | 1: HomePage | — | — |

### Status
| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-status` | `#FCC934` | Status pill background on Notes pages; sticky notes in the case deck | NotesPage, Deck | — | — |
| `--color-success-bright` | `#48F08B` | "fastest" tag background in contact dialog | 1: ContactDialog | — | — |

### Lines, overlay, shadows
| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-dot` | `#CCC0AF` | Dots of the dotted-paper background; mixed 55% with `--color-ink-light` for the shimmer dots of the loading skeleton | HomePage (hardcoded), Deck, PageLoader | — | — |
| `--color-divider` | `#F4EFEA` | Dividers on Notes pages: between posts, `hr`, blockquote rule, footer. Same value as `--color-bg-warm` | NotesPage | — | — |
| `--color-border` | `#DCD3C7` | Row dividers in contact dialog | ContactDialog (hardcoded) | — | — |
| `--color-overlay` | `rgb(8 7 8 / 42%)` | Dialog backdrop | 1: ContactDialog | — | — |
| `--color-shadow-dialog` | `rgb(8 7 8 / 28%)` | Dialog drop shadow | 1: ContactDialog | — | — |
| `--color-shadow-bar` | `rgb(26 25 24 / 4%)` | Hero bar shadow when scrolled | 1: HeroBar (note: different base color than the other shadow) | — | — |

### Proposed (case deck, not in Figma yet)
Used only by the case deck (`src/views/Deck/deck.css`, `checkout-ru.css`), defined there locally until confirmed. Confirm the values in Figma, then move them to `tokens.css`.

| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-success` | `#2C9E5A` | Positive values and "yes" marks in deck visuals | Deck | — | — |
| `--color-shadow-warm` | `#7B4421` | Warm shadow under sticky notes and flying cards (mixed to 30–55%) | Deck | — | — |
| `--color-danger` | `#D64541` | "No" marks in deck visuals (red cross, out-of-scope items) | Deck (`src/views/Deck/checkout-ru.css`) | — | — |

### Proposed (home folder cover)
Used only by `src/components/FolderCover/FolderCover.css`, defined there locally until confirmed.

| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-shade` | `#080708` | Base for shades and shadows: folder back shade (22%), front flap shadow (12%). Same base as `--color-overlay` and `--color-shadow-dialog` | FolderCover | — | `N800` (Colors) |

### Proposed (home fxPad-89 card)
Used only by `src/components/FxpadCard/FxpadCard.css`, defined there locally until confirmed. Same values as the yellow tile on the `/fxpad-89/` desktop page.

| Token | Value | Role | Uses / where | Today's name | Figma |
|---|---|---|---|---|---|
| `--color-fxpad` | `#FFB547` | Top of the poster gradient | FxpadCard | `--desk-yellow-top` | — |
| `--color-fxpad-deep` | `#F59A14` | Bottom of the poster gradient | FxpadCard | `--desk-yellow-bottom` | — |

The folder's white lines and labels are `--color-surface` with opacity, and its blue is `--color-primary-alt`, so they add no new values.

Derived in the deck without new hex values: `--color-accent-border` = `--color-accent` at 30%, `--color-on-primary` = `--color-bg`.

## 3. Overlaps and conflicts found (decide in Figma)
- **Two blues** for primary buttons: `#2092E9` family (hero bar) vs `#5D9BFF` family (home). Pick one, then drop `-alt`.
- **Text darks**: resolved everywhere except Balaty (`#1A1A1A` ink, `#323232` soft, `#898989` light). Balaty still uses `#080708` and `#383737`.
- **Two warm backgrounds**: `#F9F7F3` (everywhere else) vs `#F4EFEA` (home only).
- **Label on primary button**: `#F9F7F3` in the hero bar, `#FFFFFF` on the home button.
- **Focus outline color** is inconsistent: blue in hero bar, dialog, home and Notes (Notes follows home); Balaty has its own. Needs a single `--color-focus`.
- **Hover/pressed for dark and orange-subtle buttons** use one-off values (`#FAE5CF`, `#FAE1C6`, `#323232`, `#1A1A1A`). Decide the state system once.
- **Shadows** use different base colors (`8 7 8` vs `26 25 24`).

## 4. Extending the table (Figma is the source)
1. Create or change the color as a **Figma variable**; the CSS token name follows the role: `--color-{role}[-{variant}]`.
2. Add a row here: token, value, role, and the Figma variable name in the last column.
3. Add the token to `tokens.css`; replace the hardcoded value in the component you are touching, not everywhere at once.
4. A value that exists in code but not here is a bug in this file: add it, do not ignore it.

## 5. Not tokens
- UI icons are Tabler and always take the text color (`currentColor`). Size and stroke are tokens too: `--icon-size`, `--icon-stroke` in `tokens.css`. Old hardcoded fills remain only in unused files: `ic-collapse`, `ic-expand` (`#3D3D3A`), `ic-download` (`#F29559`).
- Blue glyph/brand fills: `#1789FC` (`ic-linkedin`, `ic-mail`, `ic-telegram`), `#29A9EB` (`ic-telegram-circle`), and in the sprite `public/icons.svg`: `#0A66C2` (LinkedIn), `#2AABEE` (Telegram), `#3B82F6`. Brand colors of third-party logos can stay hardcoded; the generic blue `#1789FC` on mail/links is a candidate for `--color-primary`.

## 6. Rules for Claude Code
- Do not add a hex or `rgb()` value that is not in section 2. Need a new color: propose a token name and role, wait for Figma.
- Use `var(--color-*)` from `src/styles/tokens.css`. If a token is listed here but not yet defined there, add it to `tokens.css` first. In files not yet migrated, a hardcoded value gets `/* token: --color-xxx */` next to it.
- Do not silently merge or snap values listed in section 3: they are visible design decisions.
