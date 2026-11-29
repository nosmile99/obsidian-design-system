# Pagination

Page controls for a long list that is shown a slice at a time:
a table of cards, a search result, an activity log. It exists
so a list with more rows than one screen can hold does not
grow without end and does not improvise its own pager per
surface. The current page is marked by a gold fill; the rest
of the row is quiet. Pagination moves through pages of one
list — it never switches views of the same data (that is
SegmentedControl) and never navigates between pages of the
site (that is Breadcrumb).

- `.pagination` — the row: `display: flex`,
  `justify-content: space-between`, `align-items: center`,
  gap 12px, `flex-wrap: wrap`, padding-top 16px. One
  pagination per paged list, placed directly below the
  content it pages, never above it. On a narrow view the
  status line wraps above the controls.
- `.page-status` — the optional status line on the left:
  mono 11.5px (`type-mono-meta`) in `faint`, for example
  "Menampilkan 81–100 dari 168 kartu". It says how many
  items exist and which slice is on screen, so the count
  never lives only inside the controls. It is plain text,
  never a link.
- `.page-list` — the controls on the right: `display: flex`,
  gap 4px, a `<ul>` with `list-style: none`, margin and
  padding 0.
- `.page-btn` — one page: a 34px square button, `radius-11`,
  `fill` ground, 1px `line` border, mono 12px/600 in
  `text-dim`. Hover gives it `fill-hover` and brightens the
  label to `text`. Focus is the system `:focus-visible`:
  2px solid `accent` outline at 2px offset.
- `.page-btn[aria-current="page"]` — the current page: the
  gold gradient (`gold-light → gold-deep`, 135°) with an
  `on-gold` label and a `gold-edge` border. No shadow, no
  extra mark: the gradient is the whole signal. It stays a
  button, not a link — clicking it does nothing.
- `.page-prev` / `.page-next` — the step buttons: icon-only
  34px buttons in the same quiet style as `.page-btn`, with
  the `chev` icon at 16px in `currentColor`, pointing left
  and right. They carry `aria-label` ("Halaman sebelumnya",
  "Halaman berikutnya") because they show no text.
- `.page-btn[disabled]` — prev on the first page, next on
  the last: `faint`, no hover state, `cursor: default`,
  and natively unfocusable. The control never pretends a
  step exists past the end of the list.
- `.page-ellipsis` — the "…" between hidden runs: `faint`,
  34px wide, centred, `aria-hidden="true"`. It is text,
  never a button, and never a link to a hidden page.
- Collapse rule: at most 7 page buttons are shown — the
  first page, the last page, the current page and one
  neighbour on each side, with "…" where a run is hidden.
  Seven or fewer pages show every number. The rule mirrors
  Breadcrumb's collapse: keep the ends, keep the context
  around where you are, hide the middle.

**Behaviour:** selecting a page sets `aria-current="page"`
on it and removes it from the rest, disables prev on page 1
and next on the last page, updates the status line to the
new slice, and the new page content enters with
`Obsidian.appear`. The switch itself does not slide. No
JavaScript lives in the component; the consumer wires the
switch, or the preview's small script shows the pattern,
including rebuilding the collapsed window around the new
current page.

**Consumer provides:** a `<nav aria-label="Pagination">`
around the row, the status line text, the page size, and
the total item count. Page labels are plain numbers; the
status line and the step buttons carry the Indonesian
words ("Menampilkan", "Halaman sebelumnya").

**Accessibility:** the nav landmark with its label tells a
screen reader what the row is; the current page is
announced through `aria-current="page"`; the icon-only step
buttons are labelled; the ellipsis is hidden from assistive
technology; disabled step buttons are not focusable. Under
`prefers-reduced-motion: reduce` the content enter resolves
instantly through the same `--hb-dur` variable. A keyboard
user tabs once into the list and moves between pages with
Tab, never through a hidden run.

**Do not:** paginate a board (kanban columns scroll, they
do not page); show pagination for a single page; put a
status hue or gold on any page but the current one; make
the current page a link; hide the only way to reach an item
behind pagination without a status line saying how many
items exist; or put the total page count inside the gold
button.
