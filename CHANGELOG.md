# Obsidian changelog

All notable changes to the Obsidian design system, newest first.
One entry per daily iteration. The original export (README.md,
tokens.json, tokens.css, components/, assets/) is Ryuki's Claude
artifact export, imported 2026-11-02; entries below record what
changed after import, not the import's own contents.

## [1.27.0] - 2026-11-29

Twenty-seventh daily iteration after adoption. Added one component:
ColorPicker (`components/ColorPicker/`, README.md + preview.html).

- One tone for a label, picked from a small palette in a popover
  (`.color-picker` field wrapper, label over control, 6px gap, the
  same shape as Input's `.field` and TimePicker's `.time-picker`),
  for the one moment the question is "warna label apa": the colour
  of a new label, the tone of a card's tag, the accent of a column.
  The trigger (`.color-btn`, Input's `.inp` as a `<button>`, 38px,
  `fill`, 1px `line-strong`, `radius-10`) carries a 16px
  `.color-dot` at the left and an `.ml` label naming the tone in
  words — "Desain", "Dev", "Riset", "Konten", "Docs" — in
  `type-label` `text`; a field with no tone shows "Pilih warna" in
  `faint` (`.is-empty`) and the dot is an empty dashed circle, and
  an open trigger takes the `focus-line` border, the way Select's
  open trigger does. The popover (`.color-pop`, a
  `.menu.v-obsidian-surface`, 288px wide, padding 12,
  `role="dialog"`, `aria-label="Pilih warna label"`) is placed
  with `Obsidian.popover` 6–8px below the trigger, flipping above
  on overflow, and holds the grid and a footer. `.color-grid` is
  a `role="listbox"` of six `.color-opt` buttons in 3 columns and
  2 rows (12px gap); each option is a 32px `.color-sw` circle
  above its name (`.color-name`, mono 11px `faint`) — the five
  label tones at full strength (`label-dev`, `label-desain`,
  `label-riset`, `label-konten`, `label-docs`, set through
  `--tone` from the token, never a hex in the markup) plus
  "Tanpa warna", a dashed `line-strong` circle on `fill` ground
  with the `minus` icon in `faint`. Hover swells the circle to
  1.1 on Dark Luxe timing and brightens the name to `text`. The
  picked tone (`.color-opt.is-selected`) takes a 2px `accent`
  ring at 2px offset around the circle — gold as a point of
  light around the colour, never a fill over it — with its name
  in `text` at 600, popping on Dark Luxe timing when the
  selection moves. `.color-foot` (a 1px `line` rule on top)
  holds one `.btn-2.btn-sm` "Hapus" at the left and
  `.color-status` at the right (mono 12px `faint`,
  `role="status"`, "Warna: Desain" for the picked tone, "Tanpa
  warna" while empty); "Hapus" clears the value to no tone and
  stays open. The pick rule is the one state no other popover
  owns in one click: one click picks, confirms, and closes —
  the same confirm shape as Select's option pick — morphing
  the trigger label to the tone name and returning focus to
  the trigger; picking the tone already selected leaves the
  value and closes. A disabled picker
  (`.color-picker.is-disabled`, `muted`, trigger `disabled`,
  reason in the note slot, "Terkunci · butuh paket tim") never
  opens. Error reuses Input's pattern (`.color-picker.is-err`
  puts an `error-line` border on the trigger, `.field-err`
  12px/600 `danger` in the fixed-height `.field-err-wrap`,
  cleared as soon as a tone is picked), so the form never
  jumps. The picker shows state and never owns it: the
  consumer provides the current value (a tone id — `dev`,
  `desain`, `riset`, `konten`, `docs` — or none) and the pick
  handler. Keyboard: ArrowLeft / ArrowRight move one option,
  ArrowUp / ArrowDown one row of three, Home / End jump to the
  first / last option, Enter or Space picks the focused option
  the way a click does, Escape closes without picking; focus
  moves to the selected swatch (or the first option) on open
  and returns to the trigger on close. Each option is a
  `role="option"` with `aria-selected` in sync and an
  `aria-label` naming the tone ("Desain", "Tanpa warna"), the
  status is a `role="status"` live region, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the trigger and the focused swatch. Under
  `prefers-reduced-motion: reduce` the enter, the pop, the
  swell, and the morph resolve instantly.
- Rationale: Tag owns showing a label in its tone and
  StatusPill owns showing a status, but no component owned
  picking a tone, so each form that needed a label colour
  would have improvised its own swatches, selected ring, and
  confirm rule, or fallen back to a free text field with no
  shared palette. ColorPicker names that pattern without
  changing Tag's, StatusPill's, Select's, or Menu's contract;
  the palette is the five label tones plus no colour by
  design, the tone is an id and the token owns the hex, and
  the field, trigger, popover, and footer are Input's,
  Select's, Menu's, and DatePicker's shapes, reused.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.color-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 40/40 — the picked panel renders six options
  with Desain selected (`aria-selected` true) and the trigger
  reading "Desain" with its dot on `var(--label-desain)`,
  status "Dipilih: Desain" and footer "Warna: Desain", the
  none option carries the `minus` icon, the empty picker reads
  "Pilih warna" with "Tanpa warna" and the none option
  selected, picking Konten confirms in one click with the
  trigger morphing to "Konten", its dot on
  `var(--label-konten)`, `aria-expanded` false and focus back
  on the trigger, "Hapus" clears back to empty, the trigger
  click focuses the first option, ArrowRight moves to Desain,
  ArrowDown one row to Docs, End to Tanpa warna, Home back to
  Dev, Enter picks Dev, Escape keeps the value with focus back
  on the trigger, the error field shows "Pilih warna label
  dulu.", the disabled field is disabled with its reason, and
  no page or console errors. (The Google Fonts import cannot
  load in the sandbox; the failed font fetch is environmental
  and excluded from the error check.)

## [1.26.0] - 2026-11-28

Twenty-sixth daily iteration after adoption. Added one component:
DateRangePicker (`components/DateRangePicker/`, README.md +
preview.html).

- One start date and one end date, picked in a popover with two
  month grids side by side (`.range-picker` field wrapper, label
  over control, 6px gap, the same shape as Input's `.field` and
  TimePicker's `.time-picker`), for the one moment the question
  is "dari kapan sampai kapan": a sprint's dates, a release
  week, a reporting window. The trigger (`.range-btn`, Input's
  `.inp` as a `<button>`, 38px, `fill`, 1px `line-strong`,
  `radius-10`, the `cal` icon in `muted`) shows the range in
  mono 13px/600 `text` in short form — "2–13 Nov 2026" inside
  one month, "28 Nov–5 Des 2026" across months, "28 Des 2026–
  5 Jan 2027" across years, a single day as "12 Nov 2026" —
  and "Pilih rentang" in `faint` when empty (`.is-empty`); an
  open trigger takes the `focus-line` border, the way Select's
  open trigger does. The popover (`.range-pop`, a
  `.menu.v-obsidian-surface`, 604px wide, padding 12,
  `role="dialog"`, `aria-label="Pilih rentang tanggal"`) is
  placed with `Obsidian.popover` 6–8px below the trigger,
  flipping above on overflow, and holds two months, a preset
  row, and a footer. `.range-months` lays the two
  `.range-month` grids side by side (12px gap), stacking into
  one column under 760px while the popover narrows to 292px
  and scrolls; each month is DatePicker's month, reused, not
  redrawn — one shared `.range-head` (two 30px
  `.btn-2.icon-btn.range-nav` chevrons, the left one `.flip`,
  around `.range-title`, Space Grotesk 14/600, a `.ml` that
  morphs "November – Desember 2026"), `.range-dow` (Sen Sel
  Rab Kam Jum Sab Min, mono 10.5px `faint`, weeks start
  Monday), and a 7×6 `.range-grid` of `.range-day`
  (`.no-swell`, `radius-10`, 13px/600). The left month is the
  view month, the right one the month after; the nav moves
  both together, and changing month slides the old grids out
  14px and blurs the new ones in, the same as DatePicker's
  month change. `.is-out` is the other month (`faint`, 500),
  `.is-today` is the `focus-line` ring with `gold-pale` text,
  and `.is-start` / `.is-end` take the gold gradient with
  `on-gold` text — DatePicker's selected day, reused — popping
  on Dark Luxe timing when set, while the days between them
  take `.is-in-range`, a quiet gold wash (`item-hover-fill`)
  with no border, so the span reads as one band and the two
  ends read as its edges. While a start is set and no end yet,
  hovering a day previews the would-be span with the same wash
  (`.is-preview`), following the hovered day on either side of
  the start. `.range-presets` is a row of quiet
  `.btn-2.btn-sm` buttons — "Minggu ini" (Monday to Sunday of
  the current week) and "Bulan ini" (the 1st to the last day of
  the current month) — each setting the range and confirming at
  once, the same as a second pick; the row holds only presets
  the picker can compute itself. `.range-foot` (a 1px `line`
  rule on top) holds one `.btn-2.btn-sm` "Hapus" at the left
  and `.range-count` at the right (mono 12px `faint`,
  `role="status"`, "12 hari" for the picked span, "Pilih
  tanggal akhir." while a start is pending, "—" while empty,
  inclusive: a single day is "1 hari"); "Hapus" clears the
  value and stays open. The pick rule is the one state no
  other popover owns: the first click sets the start and the
  popover stays open, the second click sets the end, morphs
  the trigger label to the range, and closes — the same
  confirm shape as TimePicker's minute pick. Clicking a day
  before the start restarts the range from that day, clicking
  the start day again while only a start is set clears it, and
  clicking any day while a complete range is set starts a new
  range from that day. A disabled picker
  (`.range-picker.is-disabled`, `muted`, trigger `disabled`,
  reason in the note slot, "Terkunci · butuh paket tim")
  never opens. Error reuses Input's pattern
  (`.range-picker.is-err` puts an `error-line` border on the
  trigger, `.field-err` 12px/600 `danger` in the
  fixed-height `.field-err-wrap`, cleared as soon as a range
  is picked), so the form never jumps. The picker shows state
  and never owns it: the consumer provides the current value
  (a `{start, end}` pair of dates, or none) and the pick
  handler. Keyboard: ArrowLeft / ArrowRight move one day,
  ArrowUp / ArrowDown one week, Home / End jump to Monday /
  Sunday of the focused week, Enter picks the focused day the
  way a click does, Escape closes without picking; focus moves
  to the start day (or today) on open and returns to the
  trigger on close. Each day button's `aria-label` names the
  date and its range state ("12 Nov 2026, awal rentang",
  "dalam rentang", "akhir rentang"), the count is a
  `role="status"` live region, and focus is `:focus-visible`
  as a 2px solid `accent` outline at 2px offset around the
  trigger and the focused day. Under
  `prefers-reduced-motion: reduce` the enter, the slide, the
  pop, and the morph resolve instantly.
- Rationale: DatePicker owns picking one date in a popover and
  Calendar owns the month as a view, but a sprint's dates are
  a range — the README's own eyebrow example is "SPRINT 14 ·
  2–13 NOV 2026" — and no component owned picking a start and
  an end date together, so each form that needed one would
  have improvised its own two grids, span highlight, and
  confirm rule, or fallen back to two DatePickers with no
  shared state. DateRangePicker names that pattern without
  changing DatePicker's or Calendar's contract; each month
  grid is DatePicker's month, the start and end are
  DatePicker's selected day, and the footer is DatePicker's
  "Hari ini" / "Hapus" pair, renamed for a range.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.range-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 49/49 — the sprint panel renders two month
  grids with 84 day buttons titled "November – Desember
  2026", 2 Nov is the gold start, 13 Nov the gold end, 10
  days wash in range, the trigger reads "2–13 Nov 2026" with
  status "2–13 Nov 2026 · 12 hari" and footer count "12
  hari", today (28 Nov) carries the today ring, the empty
  picker reads "Pilih rentang" with count "—", picking 5 Nov
  sets the start with the popover staying open and the count
  reading "Pilih tanggal akhir.", hovering 12 Nov previews
  6 days, a second click confirms "5–12 Nov 2026 · 8 hari"
  with `aria-expanded` false and focus back on the trigger,
  clicking 20 Nov starts a new range, clicking 18 Nov
  restarts from that day, clicking the start again clears it,
  "Bulan ini" sets 1–30 Nov 2026 with "30 hari", "Minggu ini"
  sets 23–29 Nov 2026 with "7 hari", "Hapus" clears back to
  empty, the trigger click focuses today, ArrowLeft moves
  focus to 27 Nov and Enter picks it as the start, month nav
  moves to "Desember 2026 – Januari 2027" and back, the error
  field shows "Tanggal akhir harus setelah tanggal mulai.",
  the disabled field is disabled with its reason, the months
  stack under 760px, and no page or console errors. (The
  Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error
  check.)

## [1.25.0] - 2026-11-27

Twenty-fifth daily iteration after adoption. Added one component:
Table (`components/Table/`, README.md + preview.html).

- The table shell around TableRow's rows (`.tbl`, a
  `v-obsidian-surface` panel, padding 10, 6px gap — TableRow's
  container, now owned here), for the one moment the board's
  cards must be scanned as a list and worked on in bulk:
  triage a sprint, pick cards to move or delete, compare due
  dates at a glance. The row itself stays TableRow's (`.trow`
  in a `.tgrid`: title, StatusPill, tags, due date, owner).
  `.tbl-head` is TableRow's static `.thead` grown into an
  interactive head — the same mono 10.5px, .12em tracking,
  `faint`, uppercase labels ("KARTU · STATUS · LABEL · TENGGAT
  · PEMILIK") — with `.tbl-sort` buttons on the sortable
  columns: click cycles naik → turun → tanpa urutan, rows
  reorder with a FLIP move (transform only, never a re-render
  flash), the chev rests at 50% opacity pointing right and
  rotates −90° for naik and 90° for turun on Dark Luxe timing,
  `aria-sort` stays in sync on the columnheader, and a column
  with no order ("LABEL") is a plain span, never a disabled
  button. Only one column sorts at a time; clearing the sort
  returns the rows to the consumer's default order.
  `.tbl-select` adds a leading 36px column (`.tgrid-sel`) with
  one `.tbl-check` per row and one in the head — the box is
  Checkbox's `.check-box`, reused, not redrawn: a 20px square,
  `fill` ground, 1px `line-strong` border, `radius-6`, wrapping
  a real `<input type="checkbox">`, checked it takes the gold
  gradient with a `gold-edge` border and the `check` icon in
  `on-gold`, popping in on Honey Bubble timing. The head box is
  the "Pilih semua" parent: some-but-not-all shows the gold
  gradient with an `on-gold` minus bar (Checkbox's
  indeterminate, reused), clicking it checks all visible rows
  when unchecked or indeterminate and clears all when checked.
  A checked row takes `item-hover-fill` with an
  `item-hover-line` border, and clicking the box never opens
  the row. `.tbl-bar` is the selection bar, shown only while at
  least one row is selected, in flow between head and body: the
  count (a `.ml` morphing "3 dipilih", mono 12px `text`) and at
  most two quiet `.btn-2.btn-sm` actions the consumer provides
  ("Pindah", "Hapus") plus "Batalkan" to clear; it enters and
  leaves with `Obsidian.appear` / `vanish` on Dark Luxe timing.
  The bar is state, not action: it reports the selection and
  the consumer owns what the buttons do. `.tbl-foot` is the
  footer (a 1px `line` rule on top, padding 10px 14px 4px):
  `.tbl-count` (mono 12px `faint`, `role="status"`, "12 dari 48
  kartu", FilterBar's line, reused) at the left and the
  consumer's Pagination slotted at the right, which Table never
  renders itself; zero rows show EmptyState in the body, never
  a count alone. `.tbl-sticky` is the sticky-head variant: head
  and body sit inside `.tbl-scroll` (`max-height` set by the
  consumer, 320px in the preview, `overflow-y: auto`) and the
  head sticks to the top with the surface ground under it and a
  1px `line` rule below, while the bar and footer stay outside
  the scroll region. `.tbl-dense` is the dense variant (32px
  fixed-height rows, title 13px, due and owner 11px, avatar
  20px, status pill 11px with 2px padding, tag 18px, check box
  16px with a 10px check — Checkbox's `.check-sm`, reused).
  Breakpoints from TableRow, unchanged: under 900px the due
  column drops, under 760px only title and status remain and
  the header hides, and with selection the 36px check column
  stays beside them. The shell is `role="table"` with a
  `role="rowgroup"` body; sort buttons carry an `aria-label`
  naming the column and its next direction, each check box an
  `aria-label` naming its row, the head box "Pilih semua kartu
  yang terlihat", the bar count is `aria-live="polite"`, and
  focus is `:focus-visible` as a 2px solid `accent` outline at
  2px offset around sort buttons and check boxes. The table
  shows state and never owns it: the consumer provides the rows
  with a stable id and a sortable value per sortable column,
  the sort and selection handlers, the bar actions, and the
  footer count.
- Rationale: TableRow owns the row — its container, header,
  grid, and breakpoints — but no component owned the table
  itself, so each surface that needed a sortable, selectable
  list would have improvised its own sort header, select-all
  parent, selection bar, sticky head, and footer count, or
  fallen back to a static header with no way to work on rows
  in bulk. Table names that pattern without changing
  TableRow's, Checkbox's, FilterBar's, Pagination's, or
  EmptyState's contract; the box is Checkbox's drawing, the
  count is FilterBar's line, the empty body is EmptyState.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.tbl-head` / `.tbl-sort` / `.tbl-check` / `.tbl-bar` /
  `.tbl-foot` / `.tbl-sticky` / `.tbl-dense` classes in. No
  system-wide rule changed, so README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 31/31 — the main table renders 6 rows with 4
  sort buttons and the bar hidden, sorting by due date asc
  puts 30 Okt first and 13 Nov last with `aria-sort` ascending
  and `is-asc` on the button, a second click reverses to desc,
  a third restores the default order with `aria-sort` none,
  sorting by title asc puts Audit first, picking one row shows
  the bar with "1 dipilih" and the head box indeterminate,
  select-all checks all 6 rows with "6 dipilih", "Batalkan"
  clears the selection and hides the bar, a row click reports
  opening while a box click selects without opening, "Hapus"
  removes the row leaving 5, the dense variant renders 3 rows
  at exactly 32px, the sticky variant renders 8 rows with the
  head staying at the scroll box top, and no page or console
  errors. (The Google Fonts import cannot load in the sandbox;
  the failed font fetch is environmental and excluded from the
  error check.)

## Bundle catch-up — 2026-11-27 (no version bump)

Integration pass, not a new component: the head stays [1.25.0].
Folded the 3 post-catch-up components (v1.23.0–v1.25.0) into the
shippable single-file bundle `components/bundle.css` (1006 → 1121
lines) and `components/bundle.js` (1074 → 1525 lines), which had
frozen at v1.22.0 since the 2026-11-24 pass. Bundle integration
is no longer pending for any of them.

- Styles: Checkbox, TimePicker, Table — scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. No token changes, no README changes;
  tokens.css and tokens.json are byte-identical (untouched since
  import).
- Behaviour: bundle.js gains `checkbox`, `timepicker`, and `table`
  on `window.Obsidian`, mirroring the per-component preview
  scripts. One collision resolved as purely additive: the new
  Table's rules never redefine an adoption-era board-table rule
  (`.tbl`, `.tgrid`, `.thead`, `.tbody`, `.trow`); the old board
  `.tbl` shell is the new Table's shell by design, and the new
  `.tgrid-sel` media rules sit later in the file so they win for
  `.tgrid.tgrid-sel` elements while the old `.tgrid` rules keep
  governing plain board tables. One bug found and fixed during
  the fold: the TimePicker preview authors the popover with
  inline `position:relative`, which would override `.menu`'s
  `position:fixed` and break `Obsidian.popover` placement — the
  hook clears `pop.style.position` once at init. A second bug
  surfaced in browser verification: confirming a time with Enter
  closed the popover, returned focus to the trigger, and the
  browser's Enter default action then clicked the newly focused
  trigger and reopened it at once — the hook now calls
  `preventDefault()` on Enter (and Escape) in the popover's
  keydown handler.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all 34 checks — Checkbox renders with a checked label and a
  disabled one, checking updates the status line, Space toggles
  natively, a checked box paints the gold gradient with the
  check scaled in, the parent starts indeterminate with the
  dash and checks all children on click, unchecking one child
  returns it to indeterminate, saving without the agreement
  shows the error and checking it clears it, and the 16px small
  box stays ungolded when disabled; TimePicker starts empty
  with the popover detached, the trigger opens a fixed popover
  with 24 hours and 12 minutes, an hour pick selects without
  confirming, a minute pick confirms and closes, Hapus clears,
  Sekarang rounds to the current time, ArrowDown plus Enter
  confirms from the keyboard, Escape closes with focus back on
  the trigger, the coarse variant offers 4 minute options, and
  the error and disabled fields behave; Table renders 6 rows
  with select-all and 4 sort buttons and the bar hidden,
  sorting by title cycles asc/desc/reset, sorting by due date
  syncs `aria-sort` and `is-asc`, select-all checks all 6 rows
  with "6 dipilih", unchecking one row makes the head
  indeterminate with "5 dipilih", a row click opens while a box
  click selects without opening, Batalkan clears the selection,
  Hapus removes 2 rows leaving 4, the dense variant renders 3
  rows at 32px, the sticky variant renders 8 rows with a sticky
  head, and the old adoption-era board table still renders on
  its old rules (5 columns, 10px row padding, no new Table
  classes inside); no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.24.0] - 2026-11-26

Twenty-fourth daily iteration after adoption. Added one component:
TimePicker (`components/TimePicker/`, README.md + preview.html).

- One time of day, 24-hour, picked in a popover opened from a
  field trigger (`.time-picker` field wrapper, label over
  control, 6px gap, the same shape as Input's `.field` and
  Select's `.select`), for the one moment the question is
  "jam berapa": a due time on a card, a meeting start, a
  reminder time. The trigger (`.inp.time-btn`, 38px, `fill`,
  1px `line-strong`, `radius-10`) shows the value in mono
  13px/600 `text` ("20:58", 24-hour, no seconds) and "Pilih
  jam" in `faint` when empty (`.is-empty`); an open trigger
  takes the `focus-line` border, the way Select's open
  trigger does. There is no icon on the trigger: the 17-icon
  set has no clock, so the time itself is the label. The
  popover (`.menu.time-pop.v-obsidian-surface`, 232px wide,
  padding 12, `role="dialog"`, `aria-label="Pilih jam"`)
  is placed with `Obsidian.popover` 6–8px below the trigger
  at the trigger's width, flipping above on overflow, and
  holds two columns and a footer. `.time-cols` lays the
  columns side by side (8px gap); each `.time-col` has an
  overline head (mono 10.5px `faint`, "JAM" / "MENIT") over
  a `<ul role="listbox">` `.time-list` — 180px tall (five
  36px rows visible), scrolling, never paging. The hour
  column lists 00–23; the minute column lists 00–55 in
  5-minute steps. Each `.time-opt` is a 36px row, mono
  13px/600, `radius-10`, `role="option"` with `aria-selected`
  in sync; hover takes `item-hover-fill` with an
  `item-hover-line` border, the same treatment as a Menu
  item, and the selected row takes the gold gradient (135°,
  `gold-light → gold-deep`) with `on-gold` text — DatePicker's
  selected day, reused, not redrawn. `.time-coarse` is the
  coarse variant, for times that only need quarter hours
  (meeting slots, sprint ceremonies): the minute column
  lists 00, 15, 30, 45 and nothing else. The footer
  (`.time-foot`, a 1px `line` rule on top) holds two
  `.btn-2.btn-sm` buttons — "Sekarang" sets both columns to
  the current time and confirms, "Hapus" clears the value —
  DatePicker's "Hari ini" / "Hapus" pair, renamed for time.
  The confirm rule is the one state no other popover owns:
  an hour pick never closes the popover, because the time is
  not complete without minutes, while a minute pick confirms
  the time, morphs the trigger label to it, and closes; Escape
  closes without picking and focus returns to the trigger on
  any close. A disabled picker (`.time-picker.is-disabled`,
  `muted`, trigger `disabled`, reason in the note slot,
  "Terkunci · butuh paket tim") never opens. Error reuses
  Input's pattern (`.time-picker.is-err` puts an `error-line`
  border on the trigger, `.field-err` 12px/600 `danger` in
  the fixed-height `.field-err-wrap`, cleared as soon as a
  time is picked), so the form never jumps. The popover
  enters on Dark Luxe timing, the selected row pops on Dark
  Luxe timing when the selection moves, and the trigger label
  morphs through `.ml`; all three resolve instantly under
  `prefers-reduced-motion: reduce`. Keyboard: ArrowUp /
  ArrowDown move within the focused column and wrap,
  ArrowLeft / ArrowRight move between the columns, Home / End
  jump to the ends, typing digits jumps to the nearest matching
  value in the focused column ("1" then "7" for 17), Enter
  confirms and closes, Escape closes without picking, one
  popover open at a time; focus moves to the selected hour on
  open and returns to the trigger on close, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the trigger and the focused option. The
  picker shows state and never owns it: the consumer provides
  the current value (or none), the step (fine 5-minute by
  default, coarse 15-minute with `.time-coarse`), and the pick
  handler.
- Rationale: DatePicker owns picking a date in a popover and
  Calendar owns the month as a view, but a time of day had no
  component, so each form that needed a due time, a meeting
  start, or a reminder time would have improvised its own
  columns, step, and confirm rule — or fallen back to a free
  text field with no shared format. TimePicker names that
  pattern without changing DatePicker's or Calendar's
  contract; it pairs with DatePicker ("Tanggal" and "Jam")
  when both are needed, and stays out of durations, which
  are Slider's.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.time-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 24/24 — the hour list holds 24 options and
  the minute list 12 at the 5-minute step (4 at the coarse
  15-minute step), the empty trigger reads "Pilih jam", an
  hour click selects without confirming, a minute click
  confirms 20:45 on the trigger and in the status line,
  "Hapus" clears back to "Pilih jam", "Sekarang" sets the
  current time rounded down to 5 minutes, ArrowDown moves
  within the hour column and Enter confirms from the keyboard,
  ArrowRight moves focus to the minute column, Escape returns
  focus to the trigger, typing "1" then "7" jumps to hour 17,
  the error field shows "Jam selesai harus setelah jam mulai.",
  the disabled field is disabled with its reason, the
  selected row paints the gold gradient, and no page or
  console errors. (The Google Fonts import cannot load in the
  sandbox; the failed font fetch is environmental and excluded
  from the error check.)

## [1.23.0] - 2026-11-25

Twenty-third daily iteration after adoption. Added one component:
Checkbox (`components/Checkbox/`, README.md + preview.html).

- Zero or more picks from a short list, always visible, inside a
  form (`.check-group` field wrapper, label over options, 6px gap,
  the same shape as Input's `.field` and RadioGroup's
  `.radio-group`), for the one moment the choice must be seen to
  be weighed and more than one may be picked: labels on a card,
  columns to include, notification options — plus the single
  explicit agreement ("Saya setuju dengan aturan tim") that must
  be ticked rather than toggled. Options stack in `.check-stack`
  (8px gap) or sit side by side in `.check-row` (12px gap,
  wrapping under 760px, never scrolling horizontally) for two or
  three short options. Each `.check` is a 40px `<label>` row
  wrapping a real `<input type="checkbox">` — visually hidden but
  focusable, so Space toggles and Tab moves through the options
  with no script — a `.check-box` 20px square, a `type-label`
  label, and an optional `.check-note` (mono 11.5px `faint`,
  "Hanya anggota tim"). The box is Checklist's `.ck-box`,
  reused, not redrawn: `fill` ground, 1px `line-strong` border,
  `radius-6`; checked it takes the gold gradient with a
  `gold-edge` border and the `check` icon in `on-gold`, popping
  in on Honey Bubble timing (`--hb-dur`, `--hb-ease-pop`), the
  same done treatment as a Checklist row. `.check-sm` shrinks
  the box to 16px with a 10px check for dense subordinate rows.
  The one state none of the other controls owns is
  indeterminate: the parent row of a "Pilih semua" group shows
  the gold gradient with an `on-gold` minus bar instead of the
  check when some — not all, not none — of its children are
  checked, and clicking it checks all children when it is
  unchecked or indeterminate and clears all when it is checked.
  A disabled option (`.check.is-disabled`, `muted`, no hover,
  input `disabled` so keyboard and pointer both skip it)
  carries its reason in the trailing note slot ("Terkunci ·
  butuh paket tim"). Error reuses Input's pattern
  (`.check-group.is-err` puts an `error-line` border on every
  box, `.field-err` 12px/600 `danger` in the fixed-height
  `.field-err-wrap`, cleared as soon as a value is picked), so
  the form never jumps. The group is a `<fieldset>` with a
  `<legend>` carrying the label, one shared input `name` per
  multi-pick group, and focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset around the box; the native
  input keeps its checkbox semantics, so a screen reader
  announces "checkbox, checked, 1 of 3" and an indeterminate
  parent announces as mixed, with no ARIA on the row. The box,
  check, dash, and notes are `aria-hidden="true"` only where the
  label already names the value in words; the note that explains
  a disabled option stays readable. Under
  `prefers-reduced-motion: reduce` the check pop and the dash
  resolve instantly.
- Rationale: RadioGroup owns the always-visible single choice,
  Switch owns a single on/off setting, Chip owns multi-value
  toggles shown as chips, and Checklist owns sub-tasks inside a
  card with a running count, a progress bar, and an add row, but
  a form field whose few options may all be picked — or a single
  agreement that must be explicitly ticked — had no component,
  and the partial-pick parent had no pattern at all, so each
  form that needed one would have improvised its own box, row,
  and indeterminate state. Checkbox names that pattern without
  changing any of their contracts; the box is Checklist's
  drawing, the field around it is new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.check-group` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 13/13 — the label group renders with Desain checked
  and Arsip disabled with its reason, checking Dev moves the
  status to 2 labels, unchecking all shows "Belum ada label
  dipilih.", Space toggles the focused checkbox natively, the
  checked box paints the gold gradient with the check scaled
  in, the "Semua kolom" parent starts indeterminate with the
  dash shown, clicking it checks all three children, unchecking
  one child returns it to indeterminate, clicking it again from
  indeterminate checks all, saving without the agreement shows
  "Centang persetujuan dulu." and checking it clears the error,
  the small box is 16px and the disabled box stays ungolded,
  and no page or console errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.22.0] - 2026-11-24

Twenty-second daily iteration after adoption. Added one component:
Calendar (`components/Calendar/`, README.md + preview.html).

- A month grid that shows the board by due date (`.calendar`,
  a `v-obsidian-surface` panel, padding 20), for the one moment
  the question is "what is due when": the sprint's due dates,
  a release week, a month of deadlines. `.cal-view-head` holds
  two 30px `.btn-2.icon-btn` chevrons (the left one `.flip`)
  around `.cal-view-title` (Space Grotesk 16/600, a `.ml` that
  morphs "November 2026" → "Desember 2026") and a `.btn-2.btn-sm`
  "Hari ini" at the right end. `.cal-view-grid` is a real
  `<table>`, 7 columns, `border-spacing: 6px`, weekday heads in
  mono 10.5px `faint` (weeks start Monday); each `td` is a day
  cell (1px `line` border, `radius-12`, min-height 84px,
  padding 8px, top aligned) and the whole cell is one
  `<button class="cal-day">`. The day number is a 26px circle,
  mono 12px/600 `muted`; today takes a `focus-line` ring with
  `gold-pale` text and the selected day takes the gold gradient
  with `on-gold` text — DatePicker's today and selected day,
  reused. A day outside the month is a plain span, `faint`
  number, no cards, no click. Each cell shows at most two
  `.cal-card` rows (a 6px tone dot set with `--tone`, status
  hues only, plus a `type-small` title with ellipsis) and then
  `.cal-more` (mono 11.5px `faint`, "+1 lagi"); rows carry no
  fill, the cell is the item. `.calendar-compact` is the dense
  variant (56px cells, at most three tone dots and a mono
  count, no titles) for a small panel or a side sheet.
  `.cal-day-list` below the grid renders the selected day's
  cards — an overline ("KARTU · 12 NOV 2026") and one row per
  card (tone dot, title, mono `faint` label name), or the one
  quiet line "Belum ada kartu tanggal ini." Changing month
  slides the grid on Honey Bubble timing (old grid out 14px
  and blurred, new one in, the same as DatePicker's month
  change); selecting a day pops the number circle on Dark Luxe
  timing and the day list enters with `Obsidian.appear`. The
  calendar shows state and never owns it: the consumer provides
  the month and the cards keyed by date, moves the month on
  nav, and renders the selected day's cards. The grid is a
  real `<table>` with an `aria-label` naming the month, each
  day button carries an `aria-label` naming the date and its
  card count ("12 Nov 2026, 3 kartu"), today carries
  `aria-current="date"`, the selected day `aria-pressed="true"`,
  dots and the "+N lagi" line are `aria-hidden="true"`, the day
  list is an `aria-live="polite"` region, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the cell; under `prefers-reduced-motion: reduce`
  the slide and the pop resolve instantly.
- Rationale: DatePicker owns picking one date in a popover and
  BoardColumn owns columns by status, but no component owned
  the month as a view — which cards fall on which day — so each
  surface that wanted a due-date overview would have improvised
  its own grid, cell, and overflow rule. Calendar names that
  pattern without changing DatePicker's or BoardColumn's
  contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.calendar` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 26/26 — the November 2026 grid renders 42 cells with
  30 day buttons and 12 out-of-month days, today (24 Nov) is
  selected with its card listed, 12 Nov shows two titles plus
  "+1 lagi" and lists three cards on click, an empty day shows
  "Belum ada kartu tanggal ini.", next/prev move months with
  Dec 2 showing its card and October showing none, "Hari ini"
  returns to November with the 24th selected, the compact
  variant shows dots only, and no page or console errors. (The
  Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error
  check.)

## Bundle catch-up — 2026-11-24 (no version bump)

Integration pass, not a new component: the head stays [1.22.0].
Folded the 3 post-catch-up components (v1.20.0–v1.22.0) into the
shippable single-file bundle `components/bundle.css` (858 → 1006
lines) and `components/bundle.js` (762 → 1074 lines), which had
frozen at v1.19.0 since the 2026-11-21 pass. Bundle integration
is no longer pending for any of them.

- Styles: Slider, Stepper, Calendar — scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. No token changes, no README changes;
  tokens.css and tokens.json are byte-identical (untouched since
  import).
- Behaviour: bundle.js gains `slider`, `stepper`, and `calendar`
  on `window.Obsidian`, mirroring the per-component preview
  scripts. One collision resolved by scoping: `.cal-day` is also
  DatePicker's small square day button, so every Calendar
  day-button rule is scoped under `.calendar`, and the DatePicker
  paint on a selected/today button is neutralised inside a
  `.calendar` (only the number circle is gold there).
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all checks — Slider renders and the value, fill, and
  aria-valuetext track the thumb; Stepper advances and goes back
  with done steps as buttons; Calendar renders the November 2026
  grid, month navigation works, picking a day selects it and
  lists its cards; no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.21.0] - 2026-11-23

Twenty-first daily iteration after adoption. Added one component:
Stepper (`components/Stepper/`, README.md + preview.html).

- A linear sequence of steps with its progress shown (`.stepper`,
  a real `<ol>`, flex, steps sharing the width), for the one
  moment a task must be done in order and the user must see
  where they are in it: creating a project, setting up a
  sprint, an onboarding flow. Each `.step` is a grid with a
  30px `.step-mark` circle centred above its label stack
  (`.step-text`: `.step-label` in `type-label` and an optional
  `.step-note`, mono 11.5px `faint`, "3 ditambahkan",
  "Opsional"), 8px gap, centred text. The connector is a 1px
  line drawn through the markers, not a separate element:
  each step draws the half leading into it (`::before`, left
  edge to marker) and the half leading out of it (`::after`,
  marker to right edge), so the line stays continuous across
  steps of any width; the segment is `line` until the step it
  leads into is done or current, then it is the gold gradient
  (90°, `gold-light → gold-deep`) — the path already walked
  is gold, the path ahead stays quiet. A done step
  (`.is-done`) takes the gold gradient marker with a
  `gold-edge` border and the number swapped for the `check`
  icon in `on-gold`, the same done treatment as ProgressRing
  at 100%; a current step (`.is-current`) keeps its `fill`
  ground with an `accent` border, the number in `accent`, and
  a 3px gold halo at 12% — gold as a point of light, the same
  restraint as RadioGroup's dot. A done step is a button
  (`.step-go`) when the flow lets the user go back to it, with
  hover brightening the label and the marker taking
  `shadow-gold`; the current step is never a button and an
  upcoming step never takes a click. `.stepper-v` is the
  vertical variant (markers left, labels right, 12px gap,
  connector down the marker column) for a narrow panel or a
  side sheet; `.stepper-sm` is the dense variant (24px
  markers, 12.5px labels) for a card header or a compact
  panel. At most five steps per flow. The marker pops on
  Dark Luxe timing when its state changes and the connector
  changes colour instantly; the stepper shows state and never
  advances itself — the consumer moves `.is-done` and
  `.is-current` (and `aria-current="step"`) and owns the
  back behaviour. The sequence carries an `aria-label` naming
  the flow, done-step buttons carry an `aria-label` naming
  the step and its state ("Detail proyek, selesai"), markers,
  numbers, and connectors are `aria-hidden="true"`, focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the marker, and the swell resolves instantly
  under `prefers-reduced-motion: reduce`.
- Rationale: Tabs owns sections inside one view that can be
  visited in any order, Breadcrumb owns a path between pages,
  and Pagination owns pages of a list, but a task that must
  be done in order — with a visible done, current, and ahead
  — had no component, so each wizard would have improvised
  its own markers, connector, and state rules. Stepper names
  that pattern without changing Tabs', Breadcrumb's, or
  Pagination's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.stepper` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 17/17 — three steppers render, Lanjut advances the
  current step and turns the previous one into a gold check,
  clicking a done step returns to it, Kembali disables at
  step 1, the vertical and small variants hold their
  structure, connectors render, and no page or console errors.

## [1.20.0] - 2026-11-22

Twentieth daily iteration after adoption. Added one component:
Slider (`components/Slider/`, README.md + preview.html).

- One continuous numeric value inside a form (`.slider` field
  wrapper, label over control, 6px gap, the same shape as
  Input's `.field` and Select's `.select`), for the one moment
  the position itself is the answer: estimasi jam, bobot
  prioritas, batas WIP per kolom. The label row
  (`.slider-head`) holds the label left and the value
  (`.slider-val`, mono 12px `text`, "8 jam") right, so the
  track shows the position and the value shows the number.
  The 20px hit area (`.slider-track`) carries a 4px `line`
  track, `radius-full`, with `.slider-fill` on top — the gold
  gradient (90°, `gold-light → gold-deep`) at the width the
  value says. The thumb is a real `<input type="range">`
  stretched over the track, so arrows move one step,
  PageUp / PageDown ten steps, and Home / End jump to the
  ends with no script: an 18px circle, `surface-top` ground
  with a 6px `accent` centre dot and a 1px `item-hover-line`
  border with `shadow-thumb` — gold as a point of light,
  never a fill, the same restraint as RadioGroup's dot.
  Hover brightens the border, dragging swells the thumb to
  1.15 on Dark Luxe timing. Optional `.slider-ticks` (mono
  11.5px `faint`, at most three labels, "0", "8", "16 jam")
  mark the ends and the middle; `.slider-sm` shrinks the
  thumb to 14px on a 3px track for dense rows; `.slider-note`
  (mono 11.5px `faint`) holds the one sentence the value
  needs ("0 berarti tanpa batas"). A disabled slider
  (`.slider.is-disabled`, `muted`, grey fill, no gold dot,
  input `disabled`) carries its reason in the note slot
  ("Terkunci · butuh paket tim"). Error reuses Input's
  pattern (`.slider.is-err` puts an `error-line` border on
  the thumb, `.field-err` 12px/600 `danger` in the
  fixed-height `.field-err-wrap`, cleared as soon as the
  value moves back into range), for the one rule the range
  alone cannot express ("Estimasi minimal 1 jam"). The fill
  moves on Honey Bubble timing when the value is set
  programmatically and follows the thumb instantly while
  dragging; the input keeps native slider semantics, the
  label is a real `<label for>`, the value is a real
  `<output>`, `aria-valuetext` carries the value with its
  unit ("8 jam"), the track, fill, ticks, and dot are
  `aria-hidden="true"`, and focus is `:focus-visible` as a
  2px solid `accent` outline at 2px offset around the thumb.
  Under `prefers-reduced-motion: reduce` the fill and the
  swell resolve instantly.
- Rationale: Input owns text, Select owns the single choice
  whose options hide behind a trigger, RadioGroup owns the
  visible single choice from a short list, and Switch owns
  on/off, but a value along a range had no component, so
  each form that needed an estimate, a weight, or a limit
  would have improvised its own track, thumb, and value
  display. Slider names that pattern without changing any
  of their contracts.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.slider` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.19.0] - 2026-11-21

Nineteenth daily iteration after adoption. Added one component:
RadioGroup (`components/RadioGroup/`, README.md + preview.html).

- One value from a short list, always visible, inside a form
  (`.radio-group` field wrapper, label over options, 6px gap,
  the same shape as Input's `.field` and Select's `.select`),
  for the one moment the choice must be seen to be weighed:
  visibility, priority, sprint mode. Options stack in
  `.radio-stack` (8px gap) or sit side by side in `.radio-row`
  (12px gap, wrapping under 760px, never scrolling
  horizontally) for two or three short options. Each `.radio`
  is a 40px `<label>` row wrapping a real `<input
  type="radio">` — visually hidden but focusable, so arrow
  keys move within the group and Tab enters and leaves it
  with no script — a `.radio-dot` 18px circle (`fill`, 1px
  `line-strong`, `radius-full`; `.radio-sm` 16px for dense
  rows), a `type-label` label, and an optional `.radio-note`
  (mono 11.5px `faint`, "Hanya anggota tim"). The checked dot
  takes an `item-hover-line` border and an 8px inner dot in
  `accent` — gold as a point of light, never a fill. Hover
  takes `item-hover-fill` with an `item-hover-line` border.
  A disabled option (`.radio.is-disabled`, `muted`, no hover,
  input `disabled` so keyboard and pointer both skip it)
  carries its reason in the trailing note slot ("Terkunci ·
  butuh paket tim"). Error reuses Input's pattern
  (`.radio-group.is-err` puts an `error-line` border on every
  dot, `.field-err` 12px/600 `danger` in the fixed-height
  `.field-err-wrap`, cleared as soon as a value is picked),
  so the form never jumps. The group is a `<fieldset>` with a
  `<legend>` carrying the label, one shared input `name` per
  group, and focus is `:focus-visible` as a 2px solid `accent`
  outline at 2px offset around the dot. The inner dot pops in
  on Dark Luxe timing (`--dl-dur`, `--v-ease`) and resolves
  instantly under `prefers-reduced-motion: reduce`.
- Rationale: Input owns text, Select owns the single choice
  whose options hide behind a trigger, Switch owns on/off,
  Chip owns multi-value toggles, and SegmentedControl owns
  switching views of the same data, but a form field whose
  few options must stay visible had no component, so each
  form that needed one would have improvised its own radio
  row, dot, and error state. RadioGroup names that pattern
  without changing any of their contracts.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.radio-group` classes in. No system-wide rule changed, so
  README.md is untouched.

## Bundle catch-up — 2026-11-21 (no version bump)

Integration pass, not a new component: the head stays [1.19.0].
Folded the 4 post-catch-up components (v1.16.0–v1.19.0) into the
shippable single-file bundle `components/bundle.css` (723 → 858
lines) and `components/bundle.js` (526 → 762 lines), which had
frozen at v1.15.0 since the 2026-11-17 pass. Bundle integration
is no longer pending for any of them.

- Styles: Drawer, CommandPalette, FilterBar, RadioGroup — scoped
  rules folded into bundle.css in version order, before the
  tones section so tones still win over defaults. No token
  changes, no README changes; tokens.css and tokens.json are
  byte-identical (untouched since import).
- Behaviour: bundle.js gains `drawer`, `palette`, and
  `filterbar` on `window.Obsidian`, mirroring the per-component
  preview scripts. RadioGroup gains no hook by design — picking
  is native, no script. `components/index.d.ts` gains the
  matching signatures.
- Collisions resolved by exclusion, not renaming: the previews'
  demo-only rules were dropped — `.btn` / `.btn-primary`
  triggers (consumers use Button's `.v-obsidian-btn` /
  `.btn-2`), CommandPalette's `.kbd` and `.toast` (already in
  the bundle), FilterBar's `.chip` (Chip already owns it; the
  generic `.dot` covers the tone dot), RadioGroup's
  `.field-err` (Input already owns it) and `.btn-2` demo
  button, plus the `.dr-` / `.cp-` / `.fb-` / `.rg-` demo
  surfaces. FilterBar's bar reports `{query, chips}` through
  `onChange` and the consumer filters the list, per its README
  ("the bar is state, not data"); the count morphs through the
  existing `Obsidian.morph`, with the count host seeded once so
  no stale text node survives.
- Verified by content and in a real browser: all 4 distinctive
  class families present in bundle.css, all 3 new behaviour
  hooks present in bundle.js, `node --check` passes, and a
  smoke page (`bundle-verify/bundle-catchup-2026-11-21.html`,
  driven by `verify-catchup-2026-11-21.js` in headless
  Chromium) passes 13/13 — drawer opens on trigger with focus
  on close and closes on Escape, palette opens on Ctrl K,
  filters to one match and runs it on Enter, filter bar
  reports query/chips, morphs the count and resets clean, and
  the radio dot shows gold on pick with the required-group
  error clearing on change. Backup of the pre-pass bundle at
  `components/.backup-2026-11-21/`.

## [1.18.0] - 2026-11-20

Eighteenth daily iteration after adoption. Added one component:
FilterBar (`components/FilterBar/`, README.md + preview.html).

- The filter row above a board, a table, or a search result
  (`.filter-bar`, flex, wrapping, 10px gap, in page flow under
  TopBar and above the columns), for the one moment a list is
  too long to scan by eye. The search box leads
  (`.filter-search`, Input's `.search` grown to fill the free
  width up to 320px, placeholder "Cari kartu"), the chips
  follow (`.filter-chips`, a `role="group"` row of Chip
  toggles labelled "Filter"), and the count and the reset sit
  at the right end (`.filter-count`, mono 12px `faint`,
  "12 dari 48 kartu", in a `role="status"` live region;
  `.filter-reset`, a quiet `.btn-2.btn-sm` "Reset filter",
  shown only while any filter is active and hidden otherwise,
  revealed with `Obsidian.toggleShown`). On a narrow screen
  the chips wrap below the search and the count moves to its
  own line — the bar never scrolls horizontally and never
  clips a chip. The bar is state, not data: it reports what
  the user typed and which chips are on, and the consumer
  filters the list. Pressing reset clears the query,
  deselects every chip, restores the full count, and returns
  focus to the search box; Escape in the search clears the
  query when one is typed and moves focus out when it is
  already empty. When the count reaches zero the bar shows
  "0 dari 48 kartu" and the list below it shows EmptyState —
  the bar never renders the empty state itself. Filtering is
  live as you type, rows appear and vanish instantly with no
  re-animation of the bar; chips toggle on Dark Luxe timing,
  the reset appears and vanishes with `Obsidian.appear` /
  `vanish`, the count morphs to its new value, and all three
  resolve instantly under `prefers-reduced-motion: reduce`.
- Rationale: Input owns the search box, Chip owns the toggles
  and already names the "Reset filter" reveal, and Pagination
  owns the page status line, but no component owned the row
  that composes them — what order they sit in, when the reset
  appears, what the count says — so each board would have
  improvised its own filter row. FilterBar names that pattern
  without changing Input's, Chip's, or Pagination's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.filter-bar` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.17.0] - 2026-11-19

Seventeenth daily iteration after adoption. Added one component:
CommandPalette (`components/CommandPalette/`, README.md +
preview.html).

- Keyboard-first quick-action overlay (`.palette`, fixed,
  top-anchored at `12vh`, centred, 560px wide, `max-width:
  calc(100vw - 32px)`, `max-height: calc(100dvh - 160px)`),
  for the one moment the pointer is too slow: jump to a card,
  run an action, switch a view, without leaving the keyboard.
  Obsidian surface material with `shadow-modal`, a 1px
  `surface-line` border, `radius-18` — a floating panel, not a
  page edge like Drawer and not a centred dialog growing out of
  a card like Modal. `.palette-lg` 640px for a palette that
  also shows card meta on each row. `.palette-backdrop` dims
  the board behind it (`backdrop` token) and closes on click.
  `.palette-input` is a 52px search row (16px `search` icon,
  borderless input, trailing Kbd "Esc" hint) above a 1px `line`
  rule; `.palette-list` scrolls groups (`.palette-group`) with
  overline heads ("AKSI", "KARTU", "MENUJU") in `faint`; each
  `.palette-item` is a 40px row with a 16px icon, a `type-label`
  label, and a trailing mono 11.5px `faint` meta ("Sprint 14",
  "12 Nov") or Kbd hint. The active row (`.is-active`) takes
  `item-hover-fill` with an `item-hover-line` border, the same
  selection treatment as a selected Menu item, with no gold on
  rows. `.palette-foot` pins the keyboard hints ("↑↓ Pindah",
  "Enter Jalankan", "Esc Tutup") with Kbd caps and holds no
  buttons. `.palette-empty` is the no-result state ("Tidak ada
  hasil." / "Coba kata lain."), shown when no item matches,
  with empty groups hidden whole. The panel enters on Honey
  Bubble timing (`--hb-dur` / `--hb-ease`), starting 10px up
  at scale .98 with `--hb-blur` and sharpening as it lands,
  while the backdrop fades on Dark Luxe timing; close reverses
  on `--dl-exit`. Contract: Ctrl K (or Cmd K) opens from
  anywhere and focuses the input, typing filters every group
  at once, ArrowUp / ArrowDown move the active row and wrap,
  Enter runs the active action and closes, Escape closes
  without running, focus returns to the opener on close, one
  palette open at a time; the panel is `role="dialog"` with
  `aria-modal="true"`, the input is `role="combobox"` with
  `aria-controls` and `aria-activedescendant`, the list is
  `role="listbox"` with `role="option"` rows carrying
  `aria-selected`, and icons, meta, and Kbd hints are
  `aria-hidden="true"` because the label names the action or
  the card in words; under `prefers-reduced-motion: reduce`
  the enter and the blur resolve instantly.
- Rationale: Kbd already documents the "Ctrl K" hint inside
  Input's search, and Menu owns the listbox fragments while
  Modal owns the centred dialog, but the palette that the
  shortcut opens had no component, so each surface that wanted
  quick actions would have improvised its own panel, grouping,
  and keyboard handling. CommandPalette names that pattern
  without changing Kbd's, Menu's, or Modal's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.palette` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.16.0] - 2026-11-18

Sixteenth daily iteration after adoption. Added one component:
Drawer (`components/Drawer/`, README.md + preview.html).

- Side sheet docked to the right edge (`.drawer`, fixed, full
  height, 400px wide, `max-width: calc(100vw - 32px)`),
  for the one place a centred dialog hides too much: card
  detail kept open while the board stays visible, panel
  settings, a filter panel. Obsidian surface material with
  `shadow-modal`, a 1px `surface-line` border on the left edge
  only, `radius-18` on the two left corners and 0 on the
  right — the sheet is part of the page edge, not a floating
  card. Sizes: `.drawer-sm` 320px and `.drawer-lg` 480px.
  `.drawer-backdrop` dims the board behind it (`backdrop`
  token) and closes on click. `.drawer-head` (20px padding,
  eyebrow overline + `type-block-title` title + `x` close
  button) and `.drawer-foot` (1px `line` rule on top, one
  quiet button and at most one primary button) never scroll;
  only `.drawer-body` scrolls, in sections (`.drawer-sec`)
  with overline heads, the same section rhythm as Modal's
  `.m-sec`. The sheet slides in from the right on Honey
  Bubble timing (`--hb-dur` / `--hb-ease`), starting 48px out
  with `--hb-blur` and sharpening as it lands, while the
  backdrop fades on Dark Luxe timing; close reverses on
  `--dl-exit`. Contract: `role="dialog"` with
  `aria-modal="true"` and `aria-labelledby` on the title,
  focus moves into the drawer on open and returns to the
  opener on close, Escape, backdrop click, and the close
  button all close, focus stays inside while open, one drawer
  open at a time, and the slide and blur resolve instantly
  under `prefers-reduced-motion: reduce`.
- Rationale: Modal owns the centred dialog that grows out of
  a card and covers the board, but a detail panel that must
  stay open beside the board had no component, so each
  surface that wanted a side sheet would have improvised its
  own width, edge, and close behaviour. Drawer names that
  pattern without changing Modal's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.drawer` classes in. No system-wide rule changed, so
  README.md is untouched.

## Bundle catch-up — 2026-11-17 (no version bump)

Integration pass, not a new component: the head stays [1.15.0].
Folded the 15 post-adoption components (v1.1.0–v1.15.0) into the
shippable single-file bundle `components/bundle.css` (388 → 723
lines) and `components/bundle.js` (254 → 526 lines), which had
frozen at adoption v1.0.0. Bundle integration is no longer
pending for any of them.

- Styles: EmptyState, ProgressBar, Skeleton, Breadcrumb, Notice,
  Tooltip, Tabs, Pagination, Spinner, AvatarStack, ActivityFeed,
  Select, Attachment, ProgressRing, Kbd — scoped rules folded
  into bundle.css in version order, before the tones section so
  tones still win over defaults. No token changes, no README
  changes; tokens.css is byte-identical.
- Behaviour: bundle.js gains `tabs`, `select`, `progress`,
  `pagination`, `pring`, `notice`, `breadcrumb`, and `kbd` on
  `window.Obsidian`, mirroring the per-component preview scripts;
  the existing appear/vanish runtime is untouched.
  `components/index.d.ts` gains the matching signatures.
- Collisions resolved by scoping, not renaming: Select's 22px
  avatar, block label, trigger label, and option note live under
  `.select` / `.sel-trigger` / `.sel-option`, so the adoption
  `.avatar`, `.m-lab`, `.ml`, and `.menu-n` keep theirs;
  Attachment's `.attach.progress` overrides the base `.progress`
  by specificity; the ProgressRing gold gradient def
  (`#pring-gold`) ships with the markup that uses `.pring`.
- Verified by content: all 15 distinctive classes present in
  bundle.css, all 8 new behaviour hooks present in bundle.js,
  `node --check` passes, and a smoke page ("Obsidian Bundle
  Smoke Test", artifact `obsidian-bundle-smoke-test`) renders one
  instance of each component from tokens.css + bundle.css +
  bundle.js only. Backup of the pre-pass bundle at
  `components/.backup-2026-11-17/`.

## [1.15.0] - 2026-11-17

Fifteenth daily iteration after adoption. Added one component:
Kbd (`components/Kbd/`, README.md + preview.html).

- Keyboard shortcut keycap (`.kbd`, a real `<kbd>` element, 20px
  tall, mono 11px/600 `text-dim`, `fill` ground, 1px
  `line-strong` border with a 2px bottom edge for the keycap
  depth, `radius-6`; `.kbd-sm` 18px for menu rows and the search
  box), for the one place a shortcut must be seen, not just
  pressed: the trailing hint in a menu item, the "Ctrl K" hint
  inside Input's `.search`, a shortcut list in a help panel.
  `.kbd-combo` joins keys with a `+` in mono 11px `faint` at a
  4px gap ("Ctrl K", never the glued string "Ctrl+K"), the
  separator `aria-hidden="true"` so the combo reads as keys.
  `.kbd.is-down` marks a held key (`text`, `item-hover-line`
  border, translateY(1px)) for consumers that track real key
  presses. Key names are the names printed on the key (Ctrl,
  Shift, Alt, Esc, Enter, Tab, Space, capitals for letters;
  arrow keys use the printed arrows), never symbol glyphs.
  Quiet by design: no gold, no status hue, the same restraint
  as Tooltip. The cap is a static label with no behaviour of
  its own, and it is never hidden from assistive tech — in a
  menu row the label names the action, not the shortcut, so the
  kbd carries information of its own; under
  `prefers-reduced-motion: reduce` the press translate resolves
  instantly.
- Rationale: menus show actions with no hint of their keys and
  the search box names no shortcut, but no component owned the
  keycap itself, so each surface that wanted one would have
  improvised its own cap, size, and separator. Kbd names that
  pattern without changing Menu's or Input's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.kbd` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.14.0] - 2026-11-16

Fourteenth daily iteration after adoption. Added one component:
ProgressRing (`components/ProgressRing/`, README.md + preview.html).

- Determinate circular progress (`.pring`, default 40px, 4px
  stroke, `role="progressbar"` with `aria-valuenow` in sync and
  `aria-label` naming what it measures), for the one place a bar
  does not fit: a compact tile, a sprint header, a card meta row.
  The track is a circle stroked `line`; the arc is the gold
  gradient (`gold-light → gold-deep`, 135°) with a round linecap,
  starting at the top and sweeping clockwise; both circles use
  `pathLength="100"`, so the dash math is the value itself
  (`stroke-dasharray: 100`, `stroke-dashoffset: 100 - value`).
  The centre label (`.pring-val`, mono 11px/600 `text`) shows the
  percentage, and at 100% the ring takes `.is-done` and the label
  swaps to the `check` icon in `accent`. Sizes: `.pring-sm` 28px
  (3px stroke, mono 9px) and `.pring-lg` 56px (5px stroke, mono
  13px). `.pring-row` pairs the ring with a text label ("Checklist
  3/4", "Sprint 14 · 62%") at a 10px gap, so the number always
  says what it is of. The arc references `url(#pring-gold)`, one
  hidden gradient def per page, the same once-per-page pattern as
  the icon sprite. Value changes move the arc on Honey Bubble
  timing (`--hb-dur` / `--hb-ease`); the SVG and the centre label
  are `aria-hidden="true"` so the value is announced once through
  the progressbar role, and the arc transition resolves instantly
  under `prefers-reduced-motion: reduce`.
- Rationale: ProgressBar owns the determinate value as a bar and
  Spinner owns the indeterminate ring, but a compact tile or a
  card meta row has no room for a bar plus a label, so each
  surface that needed a circular value would have improvised its
  own arc, size, and done state. ProgressRing names that pattern
  without changing ProgressBar's or Spinner's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.pring` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.13.0] - 2026-11-15

Thirteenth daily iteration after adoption. Added one component:
Attachment (`components/Attachment/`, README.md + preview.html).

- One file attached to a card, panel, or thread (`.attach`
  row in an `.attach-list` stack, 8px gap), for the
  "Lampiran" section Tabs names but no component owned: a
  32px kind tile (`.attach-ic`) showing the extension as
  mono 10px/700 `muted`, uppercase, at most four letters
  ("PDF", "PNG", "XLSX") — the 17-icon set has no file icon,
  so the extension is the kind marker, with no status hue
  and no gold; a name (`.attach-name`, `type-card-title`,
  ellipsis, an `<a>` when downloadable, the only download
  control in the row) and a mono 11.5px `faint` meta line
  (`.attach-meta`, "2,4 MB · 12 Nov · Aulia": size, short
  date, uploader); trailing 32px icon buttons
  (`.attach-actions`) — download is the `arrow` icon rotated
  90° down, remove is `trash` turning `danger` on hover,
  each labelled with the file name. Uploading
  (`.attach.is-uploading`) shows "Mengunggah · 62%" plus a
  ProgressBar gold track under the body with
  `role="progressbar"` and `aria-valuenow` in sync, and a
  single cancel (`x`) button; a failed upload
  (`.attach.is-failed`) takes the `error-line` border with a
  12px/600 `danger` "Gagal diunggah." and a quiet "Coba lagi"
  button that restarts the upload. `.attach-add` is a
  full-width 40px dashed `line-chip` button, "Tambah
  lampiran", under the list. Contract: list `role="list"`
  with rows `role="listitem"`, tile extension
  `aria-hidden="true"` because the name already carries it,
  remove runs `Obsidian.vanish` then the toast "Lampiran
  dihapus", a long list pages with Pagination, and a panel
  with no files shows EmptyState instead of an empty list;
  under `prefers-reduced-motion: reduce` the progress
  transition and the row enter resolve instantly.
- Rationale: Tabs names "Lampiran" as a card-modal section
  and CommentThread and Modal imply files exist, but no
  component owned the file row itself, so each surface that
  needed attachments would have improvised its own tile,
  meta order, upload state, and failure state. Attachment
  names that pattern without changing Tabs', ProgressBar's,
  or EmptyState's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.attach` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.12.0] - 2026-11-14

Twelfth daily iteration after adoption. Added one component:
Select (`components/Select/`, README.md + preview.html).

- The whole form-select field (`.select` wrapper with label
  over control, 6px gap, like Input's `.field`), for one
  value from a short list: assignee, priority, label,
  sprint. The trigger (`.sel-trigger`) builds on Input's
  `.inp` with Menu's `.sel-btn` treatment — 38px, `fill`,
  1px `line-strong`, `radius-10`, leading avatar or 8px
  tone `.dot`, morphing `.ml` value label, trailing `chev`
  rotating 90° to −90° on open; a field with no value
  shows the placeholder "Belum diatur" in `faint`
  (`.is-empty`), and an open trigger takes the
  `focus-line` border. The list (`.sel-list`) is Menu's
  `.sel-menu`, placed with `Obsidian.popover` 6–8px below
  the trigger at the trigger's width, flipping above on
  overflow, opening on the Dark Luxe enter with items
  staggered at half a step. Options (`.sel-option`, 38px
  rows on Menu's `.menu-item`) show a trailing `accent`
  check when selected; `.sel-group` groups options under a
  `.sel-group-head` overline; `.is-disabled` options are
  `muted` with the reason ("Cuti") in the trailing
  `.menu-n` slot and are skipped by keyboard and
  type-ahead. Error reuses Input's pattern
  (`.sel-trigger.is-err` with the 3px red halo plus
  `.field-err` in the fixed-height `.field-err-wrap`,
  cleared as soon as a value is picked); a disabled field
  (`.select.is-disabled`) never opens. Contract: trigger
  `aria-haspopup="listbox"` with `aria-expanded` in sync,
  list `role="listbox"` labelled by the field label,
  options `role="option"` with `aria-selected`, groups
  `role="group"`; ArrowUp / ArrowDown cycle, Home / End
  jump, typing jumps to the next matching option, Enter
  or Space picks and closes, Escape closes without
  picking, Tab closes; focus moves to the selected option
  on open and returns to the trigger on close; picking
  morphs `.ml` to the new value; one list open at a time.
  Avatars and dots are `aria-hidden="true"` because the
  option label names the person or state in words, and
  the enter animation and morph resolve instantly under
  `prefers-reduced-motion: reduce`.
- Rationale: tokens.json already names the select
  (`focus-line` is "open select", `option-fill` is the
  native option background, `space-6` is the
  "select-to-anchor offset"), and Menu owns the listbox
  fragments (`.sel-menu`, `.sel-btn`) while Input owns
  the trigger base — but no component owned the field
  itself, so each form that needed a dropdown would have
  improvised its own label, placeholder, groups, disabled
  options, and error state. Select names that pattern
  without changing Menu's or Input's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.select` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.11.0] - 2026-11-13

Eleventh daily iteration after adoption. Added one component:
ActivityFeed (`components/ActivityFeed/`, README.md + preview.html).

- Chronological log of what happened (`.feed` list with
  `role="log"`, `.feed-day` groups, `.feed-day-head` overline
  "HARI INI · 13 NOV 2026", `.feed-item` rows of 24px marker,
  text, and mono time), for the board's "how it got there":
  a card moved, a member added, a label changed, a sprint
  closed. A person event shows the actor's plain `.avatar`;
  a system event shows a `fill` circle with an 8px tone dot;
  a 1px `line` rail runs down the marker column behind the
  markers. Status and label hues appear only as 6px
  `.feed-dot` dots before a column or label name set with
  `--tone`. Cap rule: at most 20 events shown, older events
  page with Pagination; a feed with no events is not rendered
  and the panel shows EmptyState instead. Contract: new
  events prepend with `Obsidian.appear` (a new day opens a
  new group above), the object name is the only control in a
  line and opens the card it names, avatars and dots are
  `aria-hidden="true"` because actor and state are named in
  words, times are real `<time>` elements, and the enter
  animation is removed under `prefers-reduced-motion: reduce`.
- Rationale: CommentThread owns discussion and Pagination
  already names an activity log as a consumer, but no
  component owned the event log itself, so each surface that
  needed "who did what, when" would have improvised its own
  row, grouping, and cap. ActivityFeed names that pattern
  without changing CommentThread's or Pagination's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.feed` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.10.0] - 2026-11-12

Tenth daily iteration after adoption. Added one component:
AvatarStack (`components/AvatarStack/`, README.md + preview.html).

- Group of overlapping avatars (`.avatar-stack` row of plain
  `.avatar` circles, 8px overlap, 2px `--stack-ring` ring
  defaulting to `bg` so neighbouring hues stay separable;
  `.avatar-stack-lg` 28px variant), for a card, row, or panel
  header that shows several people at once. Cap rule: at most
  3 avatars are shown and the rest collapse into
  `.avatar-more`, a `fill` circle with a `line-chip` border
  and mono 11px `muted` "+N"; three or fewer people show no
  count, and the count never reads "+0". Hover lifts the one
  avatar under the pointer 2px above its neighbours on Dark
  Luxe timing; a newly added avatar enters with
  `Obsidian.appear`. Contract: the stack carries
  `role="group"` (or is a real `<button class="avatar-stack">`
  when it opens a member list) with an `aria-label` naming
  every person including the hidden ones; each avatar and the
  count are `aria-hidden="true"`, the avatar `title` stays for
  sighted hover, and the stack is not focusable unless it is
  the button variant. Under `prefers-reduced-motion: reduce`
  the hover lift is removed.
- Rationale: Avatar owns one person and KanbanCard and
  TableRow each show at most one owner, so a card with three
  assignees or a thread with five participants had no shared
  pattern and each surface would have improvised its own
  overlap, spacing, and overflow rule. AvatarStack names
  that pattern without changing Avatar's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.avatar-stack` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.9.0] - 2026-11-11

Ninth daily iteration after adoption. Added one component:
Spinner (`components/Spinner/`, README.md + preview.html).

- Indeterminate loading indicator (`.spinner` 16px ring, 2px
  stroke, faint `line` track with a gold `accent` arc turning
  360° in 0.8s linear; `.spinner-sm` 13px and `.spinner-lg`
  20px; `.spinner-on-gold` recoloured for use on a gold fill;
  `.spin-line` inline row with a label in the progressive
  form, "Menyimpan", "Memuat kartu"), for the one moment no
  other loading pattern covers: an action already sent whose
  result has not come back yet. In a button it replaces the
  leading icon, the button is disabled while it spins, and
  the label switches to the progressive form. Contract: the
  ring is `aria-hidden="true"` and the state is announced
  through the label inside a `role="status"` live region;
  under `prefers-reduced-motion: reduce` the rotation stops
  and the static gold arc plus the label carry the meaning.
- Rationale: ProgressBar is determinate only and says so in
  its contract, and Skeleton holds a layout's place but never
  moves and never sits inside a control, so a button awaiting
  a response or a field syncing had no loading representation
  and would have improvised one per surface. Spinner names
  that pattern without changing either contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.spinner` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.8.0] - 2026-11-10

Eighth daily iteration after adoption. Added one component:
Pagination (`components/Pagination/`, README.md + preview.html).

- Page controls for a long list shown a slice at a time
  (`.pagination` row, optional `.page-status` mono line
  "Menampilkan 81–100 dari 168 kartu", `.page-list` controls,
  `.page-btn` 34px square buttons, `.page-prev` / `.page-next`
  icon-only step buttons, `.page-ellipsis` "…" between hidden
  runs), for a table of cards, a search result, or an activity
  log that holds more rows than one screen. The current page
  is the only gold element: the gold gradient (135°,
  `gold-light → gold-deep`) with an `on-gold` label and a
  `gold-edge` border; every other page is a quiet `fill`
  button in mono `text-dim`. Collapse rule: at most 7 page
  buttons — first, last, current ±1, "…" where a run is
  hidden; seven or fewer pages show every number. Contract:
  `<nav aria-label="Pagination">`, current page
  `aria-current="page"`, step buttons labelled ("Halaman
  sebelumnya", "Halaman berikutnya") because they show no
  text, ellipsis `aria-hidden`, prev disabled on page 1 and
  next disabled on the last page, and the new page content
  entering with `Obsidian.appear`.
- Rationale: TableRow owns the row but no component owned
  paging a long list, so each table, search result, or log
  would have improvised its own pager — with its own collapse
  rule and its own way of marking the current page. Pagination
  names that pattern without changing TableRow's contract,
  and it stays out of the board: kanban columns scroll, they
  do not page.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.pagination` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.7.0] - 2026-11-09

Seventh daily iteration after adoption. Added one component:
Tabs (`components/Tabs/`, README.md + preview.html).

- Section switching inside one view (`.tabs` bar with a 1px
  `line` bottom rule, `.tab` buttons, `.tab-count` optional
  mono count pill, `.tab-panel` content panels), for panels
  with several sections — card detail (Detail / Aktivitas /
  Lampiran), project settings (Ringkasan / Anggota /
  Pengaturan) — that should show one section at a time
  without growing taller or opening another view. The
  selected tab is marked only by a 2px gold-gradient
  underline (`gold-light → gold-deep`, 90°) and a `text`
  label; the bar scrolls horizontally instead of wrapping.
  Contract: `role="tablist"` with `role="tab"` tabs linked
  to `role="tabpanel"` panels via `aria-controls` /
  `aria-labelledby`, roving tabindex, automatic activation
  on ArrowLeft / ArrowRight / Home / End, a disabled tab
  (`aria-disabled="true"`) skipped by keyboard and with no
  hover state, and panels entering with `Obsidian.appear`.
- Rationale: SegmentedControl switches views of the same
  data and Breadcrumb navigates between pages, but no
  component owned switching sections inside one view, so
  each multi-section panel would have improvised its own
  tab bar. Tabs names that pattern without changing
  SegmentedControl's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  and a small wiring script until a bundle pass folds the
  `.tabs` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.6.0] - 2026-11-08

Sixth daily iteration after adoption. Added one component:
Tooltip (`components/Tooltip/`, README.md + preview.html).

- Short label on hover and keyboard focus (`.tip-wrap` relative
  wrapper, `.tooltip` bubble, `.tip-top` / `.tip-bottom` /
  `.tip-left` / `.tip-right` placements), for icon-only buttons
  and terse controls that need to say what they do without
  taking up layout space. The bubble is the obsidian surface
  gradient with a `surface-line` border, `shadow-surface`,
  `radius-10`, mono 12px in `text`, a rotated-square pointer,
  no gold and no status hue. It shows on `:hover` and
  `:focus-within` with the Dark Luxe enter and a 350ms show
  delay, hides immediately on leave or blur, and is gated to
  `@media (hover: hover)` so touch taps never leave a stuck
  tooltip. Contract: the trigger keeps its own `aria-label`,
  the tooltip carries `role="tooltip"` and is referenced by
  `aria-describedby`, the copy is one short line matching the
  label in meaning, and the tooltip never holds interactive
  content or appears on a disabled control.
- Rationale: icon-only controls (the move button, the dismiss
  `x`, the drag grip) already carry `aria-label`s, but the only
  visible label available was the native `title` attribute —
  unstyled, slow, and unreachable by keyboard — so each
  control would have improvised its own hint. Tooltip names
  that pattern without changing any existing control.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.tooltip` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.5.0] - 2026-11-07

Fifth daily iteration after adoption. Added one component:
Notice (`components/Notice/`, README.md + preview.html).

- Persistent inline notice inside a panel (`.notice` box with a
  `.notice-dot` tone dot, `.notice-title`, `.notice-body`,
  at most one `.notice-action` quiet button and an optional
  `.notice-close` dismiss button), for messages that stay until
  resolved or dismissed. Four tone classes set `--tone` only
  (info `status-doing`, success `status-done`, warning
  `accent`, error `status-blocked`); the tone appears as a dot,
  a 12% `color-mix()` tint and a 32% hairline, never as a large
  fill. Contract: one notice per panel, title and/or body but
  never neither, error carries `role="alert"`, the other tones
  `role="status"`, the title names the state in words so the
  message reads without colour, and an error with an unresolved
  cause keeps no close button.
- Rationale: Toast owns only the transient confirmation (one
  line, bottom stack, gone in 3200ms, no actions), so a panel
  that needed to hold a message in place — a failed sync, an
  unassigned-card warning, a closed sprint — had no component
  and would have improvised its own box per panel. Notice
  names that pattern without touching Toast's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.notice` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.4.0] - 2026-11-06

Fourth daily iteration after adoption. Added one component:
Breadcrumb (`components/Breadcrumb/`, README.md + preview.html).

- Path navigation (`.crumbs` list, `.crumb-link` ancestor links,
  `.crumb-sep` "/" separator, `.crumb-current` page with
  `aria-current="page"`, `.crumb-more` "…" control that reveals
  collapsed middle levels), in mono 12px, `muted` links that
  brighten to `text` on hover, no gold. Collapse rule: paths
  longer than four levels keep the first level and the last two
  and hide the rest behind `.crumb-more`; the current page is
  never a link and never collapsed. Contract:
  `<nav aria-label="Breadcrumb">` with an `<ol>`, separators
  `aria-hidden`, one breadcrumb per view above the panel title.
- Rationale: tokens.json already names breadcrumbs in the
  `faint` usage and TopBar carries a single non-link `.crumb`
  label, but no component owned the full multi-level path, so
  each deep panel or settings page would have improvised its
  own. Breadcrumb names that pattern without changing TopBar's
  crumb.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.crumbs` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.3.0] - 2026-11-05

Third daily iteration after adoption. Added one component:
Skeleton (`components/Skeleton/`, README.md + preview.html).

- Loading placeholder (`.skel` base shape, `.skel-line`,
  `.skel-title`, `.skel-avatar`, `.skel-block`, `.skel-row`,
  `.skel-card`), holding a layout's place while real content
  loads. Shapes use `fill` only, never gold, and breathe on a
  slow 1.6s pulse that is removed under
  `prefers-reduced-motion: reduce`. Contract: the skeleton is
  `aria-hidden`, the loading region carries `aria-busy="true"`
  until the swap, and the skeleton is replaced whole by the real
  content (which enters with `Obsidian.appear`); no fake text,
  no fake numbers, no interaction.
- Rationale: ProgressBar deliberately has no indeterminate
  state, so surfaces that cannot report a percentage had no
  loading representation at all and would have improvised one
  per surface. Skeleton names that pattern without touching
  ProgressBar's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.skel` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.2.0] - 2026-11-04

Second daily iteration after adoption. Added one component:
ProgressBar (`components/ProgressBar/`, README.md + preview.html).

- Determinate progress bar (`.progress` track, `.progress-fill`
  gold gradient, optional `.progress-meta` label row), pinning
  the bar pattern that already appears ad hoc in Checklist
  (`.ck-bar`) and Metric (`.bar`): 4px track on `line`, gold
  gradient 90deg `gold-light → gold-deep`, width transition on
  Honey Bubble timing (`--hb-dur` / `--hb-ease`), so reduced
  motion resolves it instantly through the same variables.
  Contract: `role="progressbar"` with `aria-valuenow` kept in
  sync with the fill width, value always shown as text, gold
  the only fill (status hues never become large fills), no
  indeterminate state.
- Rationale: the README already names progress bars as a gold
  gradient surface and two components already render their own
  copies, but no component owned the pattern, so each new
  surface would have improvised a third copy. The component
  names the shared pattern without changing the two existing
  usages yet.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.progress` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.1.0] - 2026-11-03

First daily iteration after adoption. Added one component:
EmptyState (`components/EmptyState/`, README.md + preview.html).

- Panel-level empty state (centred title, one guidance sentence,
  at most one secondary action), distinct from the in-column
  `.col-empty` box that already exists in BoardColumn. Covers
  empty panels, tabs, and no-result searches, which previously
  had no component of their own.
- Rationale: the content voice already specified empty states
  ("say what to do") but no component owned that pattern, so
  each panel would have improvised its own. The component pins
  the pattern to existing tokens and the one-action rule.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.empty` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.0.0] - 2026-11-02

Adopted as the main design system, on Ryuki's word ("Jadikan
Obsidian sistem utama", 2026-11-02 21:29 WIB). Replaces PERFORASI,
which is parked, not deleted, at workspace/design-system-perforasi/.

- Imported state: dark-only, gold-lit workspace UI, kanban for a
  product team, Indonesian content voice, no emoji. 25 components:
  Accordion, Avatar, Badge, BoardColumn, Button, Checklist, Chip,
  CommentThread, Cover, DatePicker, Input, KanbanCard, Menu,
  Metric, Modal, MorphingLabel, Roller, SegmentedControl,
  StatusPill, Surface, Switch, TableRow, Tag, Toast, TopBar.
- Tokens: tokens.json and tokens.css (bg #08090C, accent gold
  #E5C158, Instrument Serif / Space Grotesk / Plus Jakarta Sans /
  JetBrains Mono, nested radii, gold hairlines, black depth).
- Motion: Dark Luxe (161/175/137ms) and Honey Bubble (616ms,
  blur 12px, overshoot) presets, vanilla bundle.js/css runtime
  (window.Obsidian), 17-icon SVG set.
- Standing requirement carried over from PERFORASI: the system
  must, over time, become usable across many app/web types so it
  is our signature. Portability mapping items (for example, an
  Android token mapping for one token set, documented separately)
  count as valid daily iterations. They never change Obsidian's
  own dark web look, and never implement into an existing project
  automatically.
- Evolution: daily cron, one item per iteration, progress reported
  to the Design System side chat, no changes to OP-01, Astryx,
  PERFORASI, or any Android client code.
