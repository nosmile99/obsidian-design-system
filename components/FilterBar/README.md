# FilterBar

The filter row above a board, a table, or a search result — one
search box, one row of Chip toggles, a result count, and a reset —
for the one moment a list is too long to scan by eye. No component
owned it: Input owns the `.search` box, Chip owns the toggles and
already names the "Reset filter" reveal, and Pagination owns the
page status line, but the row that composes them — what order they
sit in, when the reset appears, what the count says — had no
pattern of its own, so each board would have improvised its own
filter row.

- `.filter-bar`: the row. Flex, wrapping, 10px gap, sitting in
  page flow under TopBar and above the columns, in the page's
  28px side padding (16px on phones). The search box leads, the
  chips follow, the count and the reset sit at the right end.
  On a narrow screen the chips wrap below the search and the
  count moves to its own line — the bar never scrolls
  horizontally and never clips a chip.
- `.filter-search`: Input's `.search` (38px, `radius-12`, min
  220px, `search` icon in `muted`, focus-within takes
  `focus-line`), grown to fill the free width up to 320px.
  Placeholder "Cari kartu" in `faint`. Typing filters the list
  as you type; the bar owns no list of its own.
- `.filter-chips`: a `role="group"` row of Chip toggles (label
  chips with tone dots, column chips, or one assignee group),
  labelled "Filter" so the group names itself. Chips keep
  their own contract: selected is the gold gradient,
  multi-select carries `aria-pressed`.
- `.filter-count`: the result count in mono 12px `faint`,
  "12 dari 48 kartu" — how many match, of how many exist.
  It sits in a `role="status"` live region, so a screen reader
  hears the count change without hearing the whole row. When
  nothing is filtered it reads the full total, "48 kartu".
- `.filter-reset`: a quiet `.btn-2.btn-sm` "Reset filter", shown
  only while any filter is active — a query typed, a chip
  selected, or both — and hidden otherwise, revealed with
  `Obsidian.toggleShown`. Pressing it clears the query,
  deselects every chip, restores the full count, and returns
  focus to the search box.

**Motion:** chips toggle on Dark Luxe timing; the reset appears
and vanishes with `Obsidian.appear` / `vanish`; the count morphs
to its new value (`Obsidian.morph`), the same label morph as a
changed count anywhere else. Filtering itself is instant — rows
appear and vanish as the query changes, with no re-animation of
the bar. Under `prefers-reduced-motion: reduce` the appear,
the vanish, and the morph resolve instantly.

**Behaviour:** the bar is state, not data — it reports what the
user typed and which chips are on, and the consumer filters the
list. One filter bar per view, above the list it filters. A bar
with no chips is just a search box with a count; a bar with no
search is a chip row with a count. When the count reaches zero
the bar shows "0 dari 48 kartu" and the list below it shows
EmptyState — the bar never renders the empty state itself.
Escape inside the search clears the query when one is typed,
and moves focus out of the search when it is already empty.

**Consumer provides:** the search placeholder if it is not
"Cari kartu", the chip groups and their labels, the total count,
and the filter handler that hides or shows rows. The bar owns
the layout, the reset visibility, and the count text; the
consumer owns what matches.

**Accessibility:** the search input carries
`aria-label="Cari kartu"`; the chip row is `role="group"` with
`aria-label="Filter"`; each chip keeps its own `aria-pressed`;
the count is `role="status"` and announces only the new number;
the reset button is labelled "Reset filter" in words, so it
reads without seeing which filters are on. Icons are
`aria-hidden="true"` because the labels name everything in
words. Under `prefers-reduced-motion: reduce` the appear, the
vanish, and the morph resolve instantly and focus still moves
as above.

**Do not:** put a primary button in the bar — the one gold
button per view lives in TopBar; show the reset when nothing
is filtered; let the bar scroll horizontally on a phone; use
the count to page — that is Pagination's status line; filter
on submit or on Enter — filtering is live, as you type; or
put two filter bars over the same list.
