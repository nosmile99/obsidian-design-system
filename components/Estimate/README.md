# Estimate

How big a card is, in points. Priority owns urgency, Deadline
owns when, Checklist owns the parts; Estimate owns size, so a
board stops writing "besar" in one title, "2 hari" on the next
card, and nothing at all on the rest.

- The scale is fixed: none, then 1, 2, 3, 5, 8, 13. There is
  no 4, no 21, and no hours. The gaps widen on purpose, because
  a big card is harder to size than a small one and the scale
  says so; a card that wants more than 13 gets split into
  cards that fit, never estimated harder. Points are relative
  size inside one team, never a promise of days, and they are
  never converted to hours anywhere in the UI.
- Bands name the size in words: 1 and 2 Kecil, 3 and 5 Sedang,
  8 Besar, 13 Sangat besar. The full label is the number and
  the band together, "5 poin · Sedang", and 13 adds the only
  instruction the component gives, "13 poin · Sangat besar ·
  pecah kartu". Belum diatur is the missing value voice, a
  dashed pill and the words in `faint` at 400, never a zero,
  because zero points would read as free.
- `.est` is the read-only form, an inline-flex span: `.est-num`
  a mono number in a pill (`fill` ground, 1px `line-chip`,
  `radius-full`, 22px tall, `text-soft`), `.est-word` the label
  at 12px/600 in `muted`. At 8 and 13 the pill takes the quiet
  amber outline (`amber-fill`, `amber-line`, `gold-pale`), the
  same selection the pickers use, and never red: effort is
  size, not urgency, and red stays spent on Mendesak and
  overdue. `cfg.compact` drops the words for a card meta row,
  leaving the pill with the full label in `title` and
  `aria-label`; everywhere else the words ride.
- `.est-pick` is the picker form for the modal and the
  property list: seven `.est-opt` pills (`fill`, `line-strong`,
  `radius-full`, mono numbers), Belum diatur first so clearing
  is a choice, not a hidden gesture. The selected option is
  the quiet-control selection, amber outline on `amber-fill`
  with a `gold-pale` number, never the gold gradient, which
  stays the one primary action per view. Each option's
  `aria-label` carries the band, so the picker reads "Estimasi
  8 poin · Besar", not a bare number.

**Behaviour:** `Obsidian.estimate(root, cfg)` renders and
wires either form and returns `{ points, band, label, set }`.
The value comes from `cfg.points` or `data-points`; anything
off the scale (4, 21, 0, 2.5, "5") falls back to none at
install, and `set()` refuses it and keeps the old value,
while `set(null)` clears on purpose. On `.est` the hook draws
the pill and words and keeps `role="img"` plus the
`aria-label` ("Estimasi: 5 poin · Sedang") in sync. On
`.est-pick` it builds the seven options, gives the root
`role="radiogroup"`, each option `role="radio"` with
`aria-checked` and a roving tabindex; Left, Right, Up, and
Down move and select, Home and End jump to the ends, click
selects. A user change pops the picked pill once, morphs the
status line ("Estimasi diubah ke 5 poin", or "Estimasi
dihapus" for none), and reports `onChange(points, band)`;
`set()` is the consumer's own move, so it updates the UI and
reports `onChange` without morphing the status. A disabled
picker (`cfg.disabled`, `.is-disabled`, or
`aria-disabled="true"`) dims to 45%, takes no focus, and
refuses clicks and keys, while `set()` still works, because
disabled binds the user, not the data. Summing a column or a
sprint is the consumer's arithmetic over `points()`, with
none counted as unestimated, never as zero.

**Consumer provides:** the points, and where they sit: the
compact pill only in card meta, the full label everywhere
else, the picker only where the estimate can change. What a
point is worth, when a 13 must actually split, and whether a
sprint has a point budget are the product's rules, never the
component's.

**Accessibility:** the read-only form is one `role="img"` with
the size in words, so the number is never shape or color
alone; the pill itself is `aria-hidden`. The picker is a real
radiogroup: one tab stop, arrows move within it, the checked
option is announced with its band. Focus is `:focus-visible`
as a 2px solid `accent` outline at 2px offset. The status
line is `aria-live="polite"` in the consumer's markup, the
same contract as the other hooks. Under
`prefers-reduced-motion: reduce` the pill transition resolves
instantly through the shared variables and the pop is skipped
by the runtime's own scaling.

**Do not:** add 4, 21, or a custom step; show hours or days
next to the points or convert between them; color 13 red or
1 green, size is not a verdict; show a zero for unestimated;
sum none as zero in a total; or make the read-only form a
button that cycles points on click, changing the estimate is
the picker's job, in the open.
