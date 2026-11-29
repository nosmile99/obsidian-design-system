# TimePicker

One time of day, 24-hour, picked in a popover opened from a field
trigger: a due time on a card ("Jatuh tempo pukul 17:00"), a meeting
start, a reminder time. It owns the whole field — label, trigger,
popover, error — and composes what already exists: the field wrapper
is Input's `.field` shape, the trigger is Input's `.inp`, the popover
is Menu's `.menu` placed with `Obsidian.popover`, the selected value
takes the gold gradient the way DatePicker's selected day does, and
the footer is DatePicker's "Hari ini" / "Hapus" pair, renamed for
time. TimePicker adds only what none of them owns: the hour and
minute columns, and the confirm-on-minute rule.

- `.time-picker`: the field wrapper, the same shape as Input's
  `.field` and Select's `.select` — label over control, 6px gap.
  Pair two with `.field-row` (2 columns, 1 under 760px). One
  picker per field; the time picked is the field's value. The
  label is `.field-label` (`type-field-label`, `muted`).
- `.time-btn`: the trigger, Input's `.inp` as a `<button>` —
  38px, `fill`, 1px `line-strong`, `radius-10`. The value is
  mono 13px/600 in `text` ("20:58", 24-hour, no seconds, the
  same "20:58" the README already names for times). A field
  with no value shows "Pilih jam" in `faint` (`.is-empty`).
  An open trigger takes the `focus-line` border, the way
  Select's open trigger does. There is no icon on the trigger:
  the 17-icon set has no clock, so the time itself is the
  label — do not draw a clock glyph for this component.
- `.time-pop`: the popover, a `.menu.v-obsidian-surface` —
  232px wide, padding 12, `role="dialog"` with
  `aria-label="Pilih jam"`, placed with `Obsidian.popover`
  6–8px below the trigger at the trigger's width, flipping
  above on overflow, opening on the Dark Luxe enter. It holds
  two columns and a footer, nothing else.
- `.time-cols`: the two columns side by side, 8px gap. Each
  `.time-col` has an overline head (`.time-col-head`, mono
  10.5px `faint`, "JAM" / "MENIT") over a `<ul
  role="listbox">` `.time-list` — 180px tall (five 36px rows
  visible), scrolling, never paging. The hour column lists
  00–23; the minute column lists 00–55 in 5-minute steps.
- `.time-opt`: one value, a 36px row, mono 13px/600, `radius-10`,
  `role="option"` with `aria-selected` in sync. Hover takes
  `item-hover-fill` with an `item-hover-line` border, the same
  treatment as a Menu item. The selected row takes the gold
  gradient (135°, `gold-light → gold-deep`) with `on-gold`
  text — DatePicker's selected day, reused, not redrawn — and
  pops on Dark Luxe timing when the selection moves. The
  selected row scrolls into view on open; the list never
  scrolls on hover.
- `.time-coarse`: the coarse variant, for times that only need
  quarter hours — meeting slots, sprint ceremonies. The minute
  column lists 00, 15, 30, 45 and nothing else. The hour
  column is unchanged. A coarse picker never shows a
  5-minute value; a fine picker never rounds one away.
- `.time-foot`: the footer, a 1px `line` rule on top, two
  `.btn-2.btn-sm` buttons — "Sekarang" sets both columns to
  the current time and confirms, "Hapus" clears the value.
  The footer holds no other action; confirming is the minute
  pick, not a button.
- Confirm rule: an hour pick never closes the popover — the
  time is not complete without minutes. A minute pick
  confirms the time, morphs the trigger label to it, and
  closes the popover. "Sekarang" confirms and closes too.
  Escape closes without picking and leaves the value as it
  was; focus returns to the trigger on any close.
- `.time-picker.is-disabled`: `muted`, the trigger is
  `disabled` and the popover never opens. The reason it cannot
  be picked ("Terkunci") sits in the note slot under the
  trigger, the way Select's disabled field does.
- Error: `.time-picker.is-err` — the trigger takes an
  `error-line` border and `.field-err` (12px/600 `danger`)
  appears in the fixed-height `.field-err-wrap`, the same as
  Input, Select, and RadioGroup, so the form never jumps.
  Clear the error as soon as a time is picked. The error is
  for the one rule the columns alone cannot express ("Jam
  selesai harus setelah jam mulai").

**Motion:** the popover enters on Dark Luxe timing
(`--dl-enter`, `--v-ease`), the same enter as Select's list;
the selected row pops on Dark Luxe timing when the selection
moves; the trigger label morphs to the new time through
`.ml`. Under `prefers-reduced-motion: reduce` the enter, the
pop, and the morph resolve instantly through the same
variables.

**Behaviour:** the consumer provides the current value (or
none) and the pick handler, and owns the value after the
pick — the picker shows state and never owns it. ArrowUp /
ArrowDown move within the focused column and wrap, ArrowLeft
/ ArrowRight move between the columns, Home / End jump to
the first and last value in the column, typing digits jumps
to the nearest matching value in the focused column (type
"1" then "7" for 17), Enter confirms the time and closes,
Escape closes without picking. One popover open at a time;
opening a second closes the first.

**Consumer provides:** the label, the current value (or
none), the pick handler, and an optional error message and
disabled reason. The consumer also owns the step: fine
(5-minute) by default, coarse (15-minute) with
`.time-coarse`. Times are 24-hour, "HH:MM", never 12-hour,
never with seconds.

**Accessibility:** the trigger carries
`aria-haspopup="dialog"` with `aria-expanded` in sync; the
popover is `role="dialog"` with `aria-label="Pilih jam"`;
each column is `role="listbox"` labelled by its head
("Jam" / "Menit"), each option `role="option"` with
`aria-selected`, the footer buttons are labelled in words,
and the trigger's value is its text, so a screen reader
announces the time through the button itself. Focus moves
to the selected hour on open and returns to the trigger on
close; focus is `:focus-visible` as a 2px solid `accent`
outline at 2px offset around the trigger and around the
focused option. Under `prefers-reduced-motion: reduce` the
enter and the pop resolve instantly and focus still moves
as above.

**Do not:** use for a date (that is DatePicker — pair the
two fields, "Tanggal" and "Jam", when both are needed);
use for a duration (that is Slider — a time of day is a
point, not a length); use for a range of hours (two
TimePickers, start and end, with the error slot for the
order rule); show seconds or a 12-hour clock; put gold on
the column heads or a gold fill on an unselected row; or
open the popover from anything but its own trigger.
