# ColorPicker

One tone for a label, picked from a small palette in a popover: the
colour of a new label, the tone of a card's tag, the accent of a
column. It owns the whole field — label, trigger, popover, error —
and composes what already exists: the field wrapper is Input's
`.field` shape, the trigger is Input's `.inp` as a button with a
tone dot, the popover is Menu's `.menu` surface placed with
`Obsidian.popover`, and the footer is DatePicker's "Hari ini" /
"Hapus" pair, renamed for a colour. ColorPicker adds only what
none of them owns: the palette itself — five label tones plus no
colour — and the one-click confirm rule.

- `.color-picker`: the field wrapper, the same shape as Input's
  `.field` and TimePicker's `.time-picker` — label over control,
  6px gap. Pair two with `.field-row` (2 columns, 1 under 760px).
  One picker per field; the tone picked is the field's value.
  The label is `.field-label` (`type-field-label`, `muted`).
- `.color-btn`: the trigger, Input's `.inp` as a `<button>` —
  38px, `fill`, 1px `line-strong`, `radius-10`, a 16px
  `.color-dot` at the left and an `.ml` label. The dot is the
  tone itself: a 16px circle filled with the tone (`--tone`,
  set from the token — `label-dev`, `label-desain`,
  `label-riset`, `label-konten`, `label-docs`), never a hex
  written in the markup. The label names the tone in words —
  "Desain", "Dev", "Riset", "Konten", "Docs" — in
  `type-label` `text`. A field with no tone shows "Pilih
  warna" in `faint` (`.is-empty`) and the dot is an empty
  dashed circle. An open trigger takes the `focus-line`
  border, the way Select's open trigger does.
- `.color-pop`: the popover, a `.menu.v-obsidian-surface` —
  288px wide, padding 12, `role="dialog"` with
  `aria-label="Pilih warna label"`, placed with
  `Obsidian.popover` 6–8px below the trigger, flipping above
  on overflow, opening on the Dark Luxe enter. It holds the
  grid and a footer, nothing else.
- `.color-grid`: the palette, a `role="listbox"` of six
  `.color-opt` buttons in 3 columns and 2 rows, 12px gap.
  Each option is a button with a 32px `.color-sw` circle
  above its name (`.color-name`, mono 11px, `faint`). The
  circle is the tone at full strength — a swatch, not a dot
  — so the palette reads as colour first and words second.
  The sixth option is "Tanpa warna": a dashed `line-strong`
  circle on `fill` ground with the `minus` icon in `faint`,
  the same empty treatment as the trigger's dot. Hover swells
  the circle to 1.1 on Dark Luxe timing; the name of the
  hovered or focused option brightens to `text`.
- `.color-opt.is-selected`: the picked tone. The circle takes
  a 2px `accent` ring at 2px offset — gold as a point of
  light around the colour, never a fill over it — and the
  name takes `text` at 600. The ring pops on Dark Luxe
  timing when the selection moves.
- `.color-foot`: the footer, a 1px `line` rule on top, one
  `.btn-2.btn-sm` "Hapus" at the left and `.color-status` at
  the right (mono 12px `faint`, `role="status"`, "Warna:
  Desain" for the picked tone, "Tanpa warna" while empty).
  "Hapus" clears the value to no tone and stays open.
- Pick rule: one click picks, confirms, and closes — the
  same confirm shape as Select's option pick. The trigger
  label morphs to the tone name, the dot takes the tone, and
  focus returns to the trigger. Picking the tone that is
  already selected leaves the value and closes. Escape closes
  without picking and leaves the value as it was.
- `.color-picker.is-disabled`: `muted`, the trigger is
  `disabled` and the popover never opens. The reason it cannot
  be picked ("Terkunci") sits in the note slot under the
  trigger, the way Select's disabled field does.
- Error: `.color-picker.is-err` — the trigger takes an
  `error-line` border and `.field-err` (12px/600 `danger`)
  appears in the fixed-height `.field-err-wrap`, the same as
  Input, Select, and TimePicker, so the form never jumps.
  Clear the error as soon as a tone is picked. The error is
  for the one rule the grid alone cannot express ("Pilih warna
  label dulu" when the label is required).

**Motion:** the popover enters on Dark Luxe timing
(`--dl-enter`, `--v-ease`), the same enter as Select's list;
the selected ring pops and the swatch swells on Dark Luxe
timing; the trigger label morphs to the new tone name through
`.ml`. Under `prefers-reduced-motion: reduce` the enter, the
pop, the swell, and the morph resolve instantly through the
same variables.

**Behaviour:** the consumer provides the current value (a
tone id — `dev`, `desain`, `riset`, `konten`, `docs` — or
none) and the pick handler, and owns the value after the
pick — the picker shows state and never owns it.
ArrowLeft / ArrowRight move one option, ArrowUp / ArrowDown
one row of three, Home / End jump to the first / last
option, Enter or Space picks the focused option the way a
click does, Escape closes without picking. One popover open
at a time; opening a second closes the first.

**Consumer provides:** the label, the current value (or
none), the pick handler, and an optional error message and
disabled reason. Tones are ids, never hex; the token owns
the colour, so a tone renamed in tokens.json renames itself
everywhere the picker is used.

**Accessibility:** the trigger carries
`aria-haspopup="dialog"` with `aria-expanded` in sync; the
popover is `role="dialog"` with
`aria-label="Pilih warna label"`; the grid is a
`role="listbox"` and each option a `role="option"` with
`aria-selected` in sync, its `aria-label` naming the tone
("Desain", "Tanpa warna"); the status is a `role="status"`
live region. Focus moves to the selected swatch (or the
first option) on open and returns to the trigger on close;
focus is `:focus-visible` as a 2px solid `accent` outline at
2px offset around the trigger and around the focused swatch.
Under `prefers-reduced-motion: reduce` the enter and the pop
resolve instantly and focus still moves as above.

**Do not:** use for a status (that is StatusPill — statuses
are assigned, never picked); use for a free colour (the
palette is the five label tones plus no colour, by design —
a hex field is a different component); put a gold fill on a
swatch or a gold fill behind the grid; show the tone only as
a dot with no name (the name is the value, the swatch is the
preview); or open the popover from anything but its own
trigger.
