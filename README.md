Obsidian is a dark, gold-lit workspace UI — a kanban board for a product team — built from two presets: **Dark Luxe** (the look: polished obsidian slabs, gold light) and **Honey Bubble** (the motion: slow, viscous, slightly overshooting, everything sharpening out of blur). It reads as quiet and expensive: near-black ground, one warm metal, and movement that feels like honey rather than springs.

## Content

- **Language:** Indonesian, plain and practical. Column and status names stay in English as the team uses them (Backlog, In Progress, Blocked, Done); everything else is Indonesian.
- **Voice:** direct, instructional, second person implied. “Seret kartu antar kolom, atau pakai tombol Pindah. Klik kartu untuk membuka detailnya.”
- **Buttons:** verb first, sentence case, two words where possible — “Tambah kartu”, “Kartu baru”, “Buat kartu”, “Pindah”, “Kirim”, “Batal”, “Hapus”, “Reset filter”.
- **State changes in labels:** present → progressive → past: “Simpan perubahan” → “Menyimpan” → “Tersimpan”; “Tambah kartu” → “Ditambahkan”.
- **Toasts:** past tense, no full stop — “Dipindah ke Done”, “Kartu dihapus”, “Perubahan disimpan”.
- **Errors:** one plain sentence with a full stop — “Judul wajib diisi.”, “Judul minimal 3 karakter.”
- **Empty states:** say what to do — “Kosong. Seret kartu ke sini.” Missing values: “Belum diatur”, “Tanpa label”.
- **Overlines and eyebrows:** UPPERCASE mono with a middle dot — “SPRINT 14 · 2–13 NOV 2026”, “PINDAH KE”, “KARTU”.
- **Dates:** short “12 Nov” on cards and tables; long “Sen, 10 November 2026” in pickers; times “20:58”, relative “Kemarin”.
- **No** emoji, no exclamation marks, no marketing adjectives.

## Color

- Ground is `bg` (#08090C). Text is `text`; secondary `muted`; tertiary `faint`. Long body lines in panels use `text-soft`; unselected controls `text-dim`.
- **Gold is light, not paint.** It appears as the `gold-light → gold-deep` gradient (135°) on the one primary action, selected chips, the switch, progress bars and the selected day; as the flat `accent` on focus outlines, eyebrows, the logo tile and the emphasised word of a title; and as hairlines (`surface-line`, `item-hover-line`, `focus-line`). Text on any gold fill is `on-gold`, never white.
- Quiet controls are amber-outlined: `fill` ground, `amber-line` border, `gold-pale` text (secondary buttons, badges).
- Status and label hues (`status-*`, `label-*`) appear only as dots, tags, pills and the flash on a column — never as large fills. Their tint and border are `color-mix()` of the tone at 12–14% and 30–35%: set `--tone` and the `.tag` / `.pill` classes do the rest.
- `danger` is a soft rose for text and outlines; the success green appears only on a confirmed button. `glow-blue` is ambient only.
- **Contrast** (checked): `text` 18:1, `muted` 7.4:1, `accent` 11.5:1 on `bg`; `on-gold` 7.7:1 on `gold-deep`; `faint` 4.5:1 even on items; every status pill and label tag ≥4.6:1 on its own tint. `faint`, `status-backlog`, `status-doing` and `status-blocked` were lifted slightly from the source to get there (#6D7080, #8E96AD, #5B9DFF, #FF6B6B).

## Type

Four Google families, each with one job:
- **Instrument Serif** (`--font-serif`) — the page title only, `type-display`, fluid 38–60px, line-height 1. Put the product noun in `<em>` to turn it `accent`: “Peluncuran <em>Kasir Pro</em>”.
- **Space Grotesk** (`--font-display`) — names of things: the brand, column titles, block titles, the calendar month, the Aktivitas toggle (`type-brand`, `type-block-title`, `type-column-title`).
- **Plus Jakarta Sans** (`--font-body`) — everything else at 14px / 1.45, antialiased. Buttons 600–700; card titles `type-card-title`; modal title `type-modal-title`.
- **JetBrains Mono** (`--font-mono`, class `.font-mono-tech`) — numbers, counts, dates, times, overlines, table heads. Metric values are `type-metric`; overlines `type-overline` with .12–.16em tracking.

The families are loaded from Google Fonts by `components/bundle.css` (`@import`); in your own page add the same `<link>` or `@import`.

## Space, radius, depth

- Spacing uses the source's own pixel steps (`space-4` … `space-28`, the name is the px value); don't snap them to a 4/8 grid. Cards pad 12, columns 14×12, panels 20, the modal 24×26, the page 28 (16 on phones).
- Radii nest: surface `radius-18` → item and button `radius-12` → small button and input `radius-10` → tag `radius-8` → checkbox `radius-6`; chips, pills and the switch are `radius-full`.
- Depth is black, light is gold: `shadow-surface` on every slab (deep drop plus a 1px white inner highlight), `shadow-modal` on the modal, `shadow-gold` on the primary button. Borders are 1px hairlines — gold around surfaces, white at 8–12% around items and fields.
- Two materials only: `.v-obsidian-surface` and `.v-obsidian-item` (see Surface). Items sit on surfaces; surfaces never nest.

## Motion

Motion is part of the brand. All values live in `components/bundle.css` as custom properties and the runtime (`window.Obsidian`, `components/bundle.js`) reads them fresh on every animation, so editing a preset re-times the whole UI.

| Preset | Values | Used for |
| --- | --- | --- |
| Dark Luxe | `--dl-dur` 161ms, `--dl-enter` 175ms, `--dl-exit` 137ms; `--v-ease` cubic-bezier(.25,1.08,.35,1); exit cubic-bezier(.3,0,.6,1); `--speed-multiplier` 1 | hovers, presses, menus, toasts, label morphs, textarea growth |
| Honey Bubble | `--hb-dur` 616ms, `--hb-blur` 12px, overshoot 1.38, pop 1.34, `--hb-swell` 1.1, moved ×1.08, stagger ×0.07 (≈43ms); `--hb-ease`, `--hb-ease-pop`, `--hb-ease-soft` | layout: cards appearing, flying, reordering, the modal, expanders, rollers, bars |
| Holds | `--toast-hold` 3200ms, `--confirm-hold` 1600ms | how long a toast or a confirmed button stays |

Rules:
- **Enter** = scale .92, rise 10px, from `--hb-blur` to sharp, with a brief gold glow (`shadow-glow`) on things the user just created. **Exit** = scale .9, drift, blur out. Use `Obsidian.appear` / `vanish` / `toggleShown`.
- **Press** swells to 1.1 with opacity .86 — never blur on press.
- **Reflow** is FLIP, transform only, never blur: `snap()` before the DOM change, `play()` after. Container heights animate too.
- **Stagger** siblings by `stagger` (half of it for menu items and modal details).
- **Numbers roll** (`Roller`), **labels morph** (`morph`), changed counts **pop**.
- **Moves fly:** a moved card travels in an overlay for `--hb-moved`, peaks at 1.045 scale with `shadow-lift`, squashes 1.05×.95 on landing; the destination column flashes its status tone and its count rolls at the landing moment.
- Never animate what is hidden; build hidden panels on first open.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, `bundle.css` drops `--speed-multiplier` and `--hb-dur` to near zero and `--hb-blur` to 0, so every runtime animation resolves instantly through the same variables — no branching in code.

## States

- Hover: items get `item-hover-line` + `item-hover-fill`; secondary buttons `fill-hover`; the primary button lifts 2px.
- Focus: `:focus-visible` is a 2px solid `accent` outline at 2px offset (11.5:1 on `bg`). Fields show focus with a `focus-line` border instead.
- Selected: the gold gradient (chips, days, switch) or the white lens (segmented control).
- Confirmed: `.is-confirmed` green gradient for `--confirm-hold`.
- Error: `error-line` border + a 3px red halo + `danger` message below.
- Dragging: source card at 28% opacity with a dashed border; ghost tilted −1.6°; a 3px gold drop line with `shadow-dropline`.

## Iconography

One 17-icon set from the source, drawn on a 24px grid with a 2px round stroke and no fill (the grip and the status centre are solid dots): plus, x, cal, checksq, msg, arrow, search, grip, chev, check, trash, user, tag, status, minus, heart, send.
- In UI, use the sprite: `bundle.js` injects it once, and `Obsidian.icon('cal')` returns `<svg class="ic"><use href="#i-cal"/></svg>`. Icons render at 16px (`.ic`), 13px in card meta, 12px in the move button, and take `currentColor`.
- `assets/Icons/*.svg` are the same drawings as files, inked `muted` (#9A9DAB) so they read in previews; recolor by editing the stroke or use the sprite.
- No emoji, no icon fonts. The logo is typographic: a ◆ glyph on an `accent` tile (see TopBar); there is no logo file.

## Using this system

- Load the tokens CSS, then `components/bundle.css`, then `components/bundle.js`. Components are plain HTML with these class names — no framework. `window.Obsidian` is the motion runtime (`index.d.ts` documents it).
- Name colors by token (`var(--accent)`), never by hex; set tones with `tone-*` classes or `--tone`.
- One gold button per view. One serif title per page.
- The design is dark-only (one theme). `color-scheme: dark` is set in `bundle.css`.
