# Calendar

A month grid that shows the board by due date, for the one moment
the question is "what is due when": the sprint's due dates, a
release week, a month of deadlines. It owns the whole view — month,
weekday heads, day cells, and the cards inside them — and composes
what already exists: the month title morphs like DatePicker's, the
day number's today ring and selected gold circle are DatePicker's,
the tone dots are StatusPill's, the card rows are KanbanCard titles
without the card chrome, and the count line is Pagination's mono
count. Calendar adds only what none of them owns: the month as a
view, and which cards fall on which day.

- `.calendar`: the view, a `v-obsidian-surface` panel, padding 20.
  One calendar per view.
- `.cal-view-head`: the nav row — two 30px `.btn-2.icon-btn`
  chevrons (the left one `.flip`) around `.cal-view-title`
  (Space Grotesk 16/600, a `.ml` that morphs "November 2026" →
  "Desember 2026"), with a `.btn-2.btn-sm` "Hari ini" at the
  right end.
- `.cal-view-dow`: the weekday heads — Sen Sel Rab Kam Jum Sab
  Min, mono 10.5px `faint`. Weeks start Monday.
- `.cal-view-grid`: a real `<table>`, 7 columns,
  `border-spacing: 6px`. Each `td` is a day cell: 1px `line`
  border, `radius-12`, min-height 84px, padding 8px, top
  aligned. A month grid is five or six rows, never more.
- `.cal-day`: the whole cell is one `<button>` that fills it.
  The day number is a 26px circle, mono 12px/600 `muted`, at
  the cell's top left.
- `.cal-day.is-today`: the number takes a `focus-line` ring
  with `gold-pale` text — DatePicker's today. `.cal-day.is-selected`: the number takes the gold gradient with
  `on-gold` text — DatePicker's selected day. A day that is
  both today and selected keeps the gold circle and the ring.
- A day outside the month is a plain span, not a button: its
  number is `faint`, it shows no cards, and it takes no click.
- `.cal-card`: one card row inside a cell — a 6px tone dot
  (set with `--tone`, status hues only) and a title in
  `type-small` (12.5px/600) with ellipsis. At most two titles
  per cell, then `.cal-more` (mono 11.5px `faint`, "+1 lagi",
  "+2 lagi"). Rows carry no fill: the cell is the item, and
  the rows sit directly on it.
- `.calendar-compact`: the dense variant, 56px cells with no
  titles — a row of at most three tone dots and a mono count
  ("+2") — for a small panel or a side sheet where the full
  cell would dominate.
- `.cal-day-list`: below the grid, the selected day's cards —
  an overline ("KARTU · 12 NOV 2026") and one row per card
  (tone dot, title, mono `faint` label name, "Desain",
  "Riset"). A day with no cards shows one quiet line,
  "Belum ada kartu tanggal ini." The list is the consumer's
  rendering of the selected day, not part of the grid.

**Motion:** changing month slides the grid the way DatePicker
changes month — the old grid out 14px and blurred, the new
one in on Honey Bubble timing (`--hb-dur`, `--hb-ease`) — so
the month never jumps. Selecting a day pops the number circle
on Dark Luxe timing (`--dl-dur`, `--v-ease`) and the day list
enters with `Obsidian.appear`. Under `prefers-reduced-motion:
reduce` the slide, the pop, and the enter resolve instantly
through the same variables.

**Behaviour:** the calendar shows state, it does not own it.
The consumer provides the month and the cards keyed by date
(`{date, title, tone, label}`), moves the month on nav, and
renders the selected day's cards in `.cal-day-list`. Clicking
a day selects it; "Hari ini" returns to the current month and
selects today; the chevrons move one month at a time. The
preview's script shows the three lines, and a bundle pass
will fold them into an `Obsidian.calendar` hook.

**Consumer provides:** the month, the cards by date, the
select handler that renders `.cal-day-list`, and the label
names the rows show. The consumer also owns opening a card:
a title in the day list is a button that opens the card it
names, the same contract as ActivityFeed's object name.

**Accessibility:** the grid is a real `<table>` with an
`aria-label` naming the month ("Kalender November 2026") and
`th scope="col"` weekday heads. Each day button carries an
`aria-label` naming the date and its card count ("12 November
2026, 3 kartu"); today carries `aria-current="date"`, the
selected day `aria-pressed="true"`. Out-of-month days are
spans, never buttons, so keyboard and pointer both skip
them. Dots and the "+N lagi" line are `aria-hidden="true"`
because the button label already carries the count. The day
list is an `aria-live="polite"` region, so selecting a day
announces its cards. Focus is `:focus-visible` on the day
button, drawn as a 2px solid `accent` outline at 2px offset
around the cell. Under `prefers-reduced-motion: reduce` the
slide and the pop resolve instantly and focus still moves as
above.

**Do not:** use to pick a date (that is DatePicker, in a
popover); use for a list of cards without dates (that is the
board, BoardColumn); put a full card inside a cell (that is
KanbanCard, opened from the day list); shade weekends or
colour a whole cell by status (status hues appear only as
dots, never as large fills); show more than two titles per
cell (the third card is what "+N lagi" is for); or let an
out-of-month day take a click.
