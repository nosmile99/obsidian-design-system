# Table

The table shell around TableRow's rows: the sortable header, row
selection with its bar, the sticky head, the footer count, and the
dense variant — for the one moment the board's cards must be scanned
as a list and worked on in bulk: triage a sprint, pick cards to move
or delete, compare due dates at a glance. It owns the shell only.
The row itself stays TableRow's: `.trow` in a `.tgrid`, title,
StatusPill, tags, due date, owner. Table composes what already
exists: the container is TableRow's `.tbl` (`v-obsidian-surface`,
padding 10, 6px gap), the selection box is Checkbox's `.check-box`
drawing, the selection bar's buttons are Button's `.btn-2.btn-sm`,
the footer count is FilterBar's "12 dari 48 kartu" line, and the
empty body is EmptyState. Table adds only what none of them owns:
the sortable header, the select-all parent, the bar, the sticky
head, and the dense row.

- `.tbl`: the shell, a `v-obsidian-surface` panel, padding 10, 6px
  gap — TableRow's container, now owned here. It holds, in order,
  the head, the selection bar (when any row is selected), the body
  of rows, and the footer. One table per list; the table never
  nests inside another table.
- `.tbl-head`: the header row, TableRow's `.thead` grown into an
  interactive head — the same mono 10.5px, .12em tracking, `faint`,
  uppercase labels ("KARTU · STATUS · LABEL · TENGGAT · PEMILIK"),
  the same `.tgrid` columns, padding 6px 14px. A sortable column
  head is a `.tbl-sort` button (the label plus a 12px `chev`):
  click cycles naik → turun → tanpa urutan, and the rows reorder
  with a FLIP move, transform only, never a re-render flash. The
  chev rests at 50% opacity pointing right; naik rotates it −90°
  (up), turun 90° (down), on Dark Luxe timing. A column that
  cannot sort ("LABEL") is a plain span, never a disabled button.
  Only one column sorts at a time; clearing the sort returns the
  rows to the consumer's default order.
- `.tbl-select`: the selection variant. A leading 36px column
  joins the grid (`.tgrid-sel`: 36px, then TableRow's columns),
  holding one `.tbl-check` per row and one in the head. The box
  is Checkbox's `.check-box`, reused, not redrawn: a 20px square,
  `fill` ground, 1px `line-strong` border, `radius-6`, wrapping a
  real `<input type="checkbox">` — visually hidden but focusable,
  so Space toggles and Tab moves through the rows with no script.
  Checked it takes the gold gradient with a `gold-edge` border
  and the `check` icon in `on-gold`, popping in on Honey Bubble
  timing. The head box is the "Pilih semua" parent: when some —
  not all, not none — of the visible rows are checked it shows
  the gold gradient with an `on-gold` minus bar instead of the
  check (Checkbox's indeterminate, reused), and clicking it
  checks all visible rows when it is unchecked or indeterminate
  and clears all when it is checked. A checked row takes
  `item-hover-fill` with an `item-hover-line` border, so the
  selection reads without gold on the row itself. Clicking the
  box never opens the row: the box stops the row's click.
- `.tbl-bar`: the selection bar, shown only while at least one
  row is selected, in flow between the head and the body. It
  holds the count (`.tbl-bar-count`, a `.ml` morphing "3
  dipilih", mono 12px `text`) and the actions — at most two
  quiet `.btn-2.btn-sm` buttons the consumer provides ("Pindah",
  "Hapus") and a "Batalkan" that clears the selection. The bar
  enters and leaves with `Obsidian.appear` / `vanish` on Dark
  Luxe timing; the count morphs when the selection changes. The
  bar is state, not action: it reports what is selected and the
  consumer owns what the buttons do.
- `.tbl-foot`: the footer, a 1px `line` rule on top, padding
  10px 14px 4px. `.tbl-count` (mono 12px `faint`, `role="status"`,
  "12 dari 48 kartu", FilterBar's line, reused) sits at the left;
  the right slot is the consumer's Pagination, which Table never
  renders itself. A table with no footer shows no count; a table
  whose filter leaves zero rows shows EmptyState in the body,
  never a "0 dari 48 kartu" alone.
- `.tbl-sticky`: the sticky-head variant, for a table taller than
  its panel. The head and the body sit inside `.tbl-scroll`
  (`max-height` set by the consumer, 320px in the preview,
  `overflow-y: auto`); the head sticks to the top of that box
  with the surface ground under it and a 1px `line` rule below,
  so the column labels stay visible while the rows scroll. The
  bar and the footer stay outside the scroll region and never
  scroll away.
- `.tbl-dense`: the dense variant, for a compact panel or a side
  sheet. Rows shrink to 32px (fixed height, no vertical padding),
  the title to 13px, the due date and owner to mono 11px, the
  avatar to 20px, the status pill to 11px with 2px padding, the
  tag to 18px, and the check box to 16px with a 10px check
  (Checkbox's `.check-sm`, reused). The head keeps its height;
  only the rows compress.
- Breakpoints, from TableRow, unchanged: under 900px the due
  column drops; under 760px only title and status remain and the
  header hides — and with selection the grid keeps its 36px
  check column beside them, so a row can still be picked on a
  phone.

**Motion:** the sort chev rotates on Dark Luxe timing
(`--dl-dur`, `--v-ease`); reordered rows move with
`Obsidian.snap` / `play`, transform only, on Honey Bubble
timing; the selection bar enters and leaves on Dark Luxe
timing and the count morphs through `.ml`; the check pops on
Honey Bubble timing when it changes. Under
`prefers-reduced-motion: reduce` the rotation, the FLIP move,
the bar enter, and the pop resolve instantly through the same
variables.

**Behaviour:** the consumer provides the rows and owns them —
their order, their selection, and what the bar buttons do. The
table shows state and never owns it: it reports the sort column
and direction, the selected ids, and the select-all intent, and
re-renders only what the consumer hands back. A sort click
cycles naik → turun → tanpa urutan; the head box toggles all
visible rows; "Batalkan" clears the selection and hides the
bar; a row click still opens the row (TableRow's contract) and
a box click never does. One table sorts at a time per view.

**Consumer provides:** the rows (the same card data the board
uses, with a stable id per row and a sortable value per sortable
column), the sort handler, the selection handler, the bar
actions, and the footer count. The consumer also owns the
`max-height` of a sticky table and which columns sort.

**Accessibility:** the shell is `role="table"` with a
`role="rowgroup"` body; the head is `role="row"` and each head
cell `role="columnheader"` carrying `aria-sort` ("ascending" /
"descending" / "none") in sync with the sort state, and each
sort button carries an `aria-label` naming the column and its
next direction ("Urutkan berdasarkan tenggat, naik"). Rows are
`role="row"` with `role="cell"` cells (TableRow's rows keep
their own semantics); each check box carries an `aria-label`
naming its row ("Pilih kartu Migrasi database ke PostgreSQL
17"), the head box is labelled "Pilih semua kartu yang
terlihat", the bar count is an `aria-live="polite"` region, and
the footer count is `role="status"`. The chev, the dots, and the
tags are `aria-hidden="true"` where the label already names the
value in words. Focus is `:focus-visible` as a 2px solid
`accent` outline at 2px offset around sort buttons and check
boxes; focus never leaves the table on sort or on select-all.

**Do not:** use for a board (that is BoardColumn — a table is
a list to scan and select, not columns to drag between); sort
more than one column at once; put a sort button on a column
with no order ("LABEL"); render paging inside the table (that
is Pagination, slotted into the footer); show the bar when
nothing is selected; or draw a new checkbox — the box is
Checkbox's, and if Checkbox is not yet in the bundle the
preview carries its drawing until a bundle pass folds it in.
