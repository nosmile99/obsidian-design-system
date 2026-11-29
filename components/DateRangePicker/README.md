# DateRangePicker

One start date and one end date, picked in a popover with two month
grids side by side: a sprint's dates ("2–13 Nov 2026"), a release
week, a reporting window. It owns the whole field — label, trigger,
popover, error — and composes what already exists: the field wrapper
is Input's `.field` shape, the trigger is Input's `.inp` with
DatePicker's `cal` icon, each month grid is DatePicker's `.cal`
grown into a pair, and the footer is DatePicker's "Hari ini" /
"Hapus" pair, renamed for a range. DateRangePicker adds only what
none of them owns: the second month, the range between two picks,
and the confirm-on-second-pick rule.

- `.range-picker`: the field wrapper, the same shape as Input's
  `.field` and TimePicker's `.time-picker` — label over control,
  6px gap. Pair two with `.field-row` (2 columns, 1 under 760px).
  One picker per field; the range picked is the field's value.
  The label is `.field-label` (`type-field-label`, `muted`).
- `.range-btn`: the trigger, Input's `.inp` as a `<button>` —
  38px, `fill`, 1px `line-strong`, `radius-10`, the `cal` icon
  in `muted` and an `.ml` label. The value is mono 13px/600 in
  `text`, short form: "2–13 Nov 2026" inside one month,
  "28 Nov–5 Des 2026" across months, "28 Des 2026–5 Jan 2027"
  across years, a single day as "12 Nov 2026". A field with no
  value shows "Pilih rentang" in `faint` (`.is-empty`). An open
  trigger takes the `focus-line` border, the way Select's open
  trigger does.
- `.range-pop`: the popover, a `.menu.v-obsidian-surface` —
  604px wide, padding 12, `role="dialog"` with
  `aria-label="Pilih rentang tanggal"`, placed with
  `Obsidian.popover` 6–8px below the trigger, flipping above on
  overflow, opening on the Dark Luxe enter. It holds two months,
  a preset row, and a footer, nothing else.
- `.range-months`: the two `.range-month` grids side by side,
  12px gap, stacking into one column under 760px (the popover
  then narrows to 292px and scrolls within the viewport).
  Each `.range-month` is DatePicker's month, reused, not
  redrawn: `.range-head` with two 30px `.btn-2.icon-btn.range-nav`
  chevrons (the left one `.flip`) around `.range-title` (Space
  Grotesk 14/600, a `.ml` that morphs "November 2026" →
  "Desember 2026"), `.range-dow` (Sen Sel Rab Kam Jum Sab Min,
  mono 10.5px `faint`, weeks start Monday), and `.range-grid`
  7×6 of `.range-day` (`.no-swell`, `radius-10`, 13px/600).
  The left month is the view month, the right one the month
  after; the nav moves both together, and changing month slides
  the old grids out 14px and blurs the new ones in, the same as
  DatePicker's month change.
- `.range-day`: one day. `.is-out` is the other month (`faint`,
  500); `.is-today` is the `focus-line` ring with `gold-pale`
  text. `.is-start` and `.is-end` take the gold gradient (135°,
  `gold-light → gold-deep`) with `on-gold` text and a `gold-edge`
  border — DatePicker's selected day, reused — and pop on Dark
  Luxe timing when set. Days between them take `.is-in-range`,
  a quiet gold wash (`item-hover-fill`) with no border, so the
  span reads as one band and the two ends read as its edges.
  While a start is set and no end yet, hovering a day previews
  the would-be span with the same wash (`.is-preview`); the
  preview follows the hovered day on either side of the start.
- `.range-presets`: a row of quiet `.btn-2.btn-sm` buttons
  between the months and the footer — "Minggu ini" (Monday to
  Sunday of the current week) and "Bulan ini" (the 1st to the
  last day of the current month). A preset sets the range and
  confirms at once, the same as a second pick. The row holds
  only presets the picker can compute itself; a sprint or a
  custom window is the consumer's own button, not a preset.
- `.range-foot`: the footer, a 1px `line` rule on top, one
  `.btn-2.btn-sm` "Hapus" at the left and `.range-count` at
  the right (mono 12px `faint`, `role="status"`, "12 hari"
  for the picked span, "Pilih tanggal mulai." while a start
  is pending, "—" while empty). The count is inclusive: a
  single day is "1 hari". "Hapus" clears the value and stays
  open.
- Pick rule: the first click sets the start and the popover
  stays open; the second click sets the end, morphs the
  trigger label to the range, and closes the popover — the
  same confirm shape as TimePicker's minute pick. Clicking a
  day before the start restarts the range from that day;
  clicking the start day again while only a start is set
  clears it; clicking any day while a complete range is set
  starts a new range from that day. Escape closes without
  picking and leaves the value as it was; focus returns to
  the trigger on any close.
- `.range-picker.is-disabled`: `muted`, the trigger is
  `disabled` and the popover never opens. The reason it cannot
  be picked ("Terkunci") sits in the note slot under the
  trigger, the way Select's disabled field does.
- Error: `.range-picker.is-err` — the trigger takes an
  `error-line` border and `.field-err` (12px/600 `danger`)
  appears in the fixed-height `.field-err-wrap`, the same as
  Input, Select, and TimePicker, so the form never jumps.
  Clear the error as soon as a range is picked. The error is
  for the one rule the grids alone cannot express ("Tanggal
  akhir harus setelah tanggal mulai").

**Motion:** the popover enters on Dark Luxe timing
(`--dl-enter`, `--v-ease`), the same enter as Select's list;
the month grids slide on Honey Bubble timing when the view
moves; the start and end days pop on Dark Luxe timing when
set; the trigger label morphs to the new range through
`.ml`. Under `prefers-reduced-motion: reduce` the enter, the
slide, the pop, and the morph resolve instantly through the
same variables.

**Behaviour:** the consumer provides the current value (a
`{start, end}` pair of dates, or none) and the pick handler,
and owns the value after the pick — the picker shows state
and never owns it. ArrowLeft / ArrowRight move one day,
ArrowUp / ArrowDown one week, Home / End jump to Monday /
Sunday of the focused week, Enter picks the focused day the
way a click does, Escape closes without picking. One popover
open at a time; opening a second closes the first.

**Consumer provides:** the label, the current value (or
none), the pick handler, and an optional error message and
disabled reason. Dates are real dates, never strings; the
short form on the trigger is display only.

**Accessibility:** the trigger carries
`aria-haspopup="dialog"` with `aria-expanded` in sync; the
popover is `role="dialog"` with
`aria-label="Pilih rentang tanggal"`; each day is a button
whose `aria-label` names the date and its range state
("12 Nov 2026, awal rentang", "dalam rentang", "akhir
rentang"); the count is a `role="status"` live region; the
presets and "Hapus" are labelled in words. Focus moves to
the start day (or today) on open and returns to the trigger
on close; focus is `:focus-visible` as a 2px solid `accent`
outline at 2px offset around the trigger and around the
focused day. Under `prefers-reduced-motion: reduce` the
enter and the pop resolve instantly and focus still moves
as above.

**Do not:** use for a single date (that is DatePicker — pair
the two fields, "Tanggal" and "Rentang", when both are
needed); use for a time of day (that is TimePicker); use for
a duration in hours (that is Slider — a range of dates is a
span, not a length); put gold on the month heads or a gold
fill on an in-range day; show a range as two separate
DatePickers with no shared state; or open the popover from
anything but its own trigger.
