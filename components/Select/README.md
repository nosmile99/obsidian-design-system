# Select

One value from a short list, inside a form: assignee, priority,
label, sprint. It owns the whole field — label, trigger, list,
error — and composes what already exists: the trigger is Input's
`.inp` with Menu's `.sel-btn` treatment, the list is Menu's
`.sel-menu`. Select adds only what neither owns: the field
wrapper, the placeholder and disabled states, option groups,
and the combobox contract.

- `.select`: the field wrapper, the same shape as Input's
  `.field` — label over control, 6px gap. Pair two with
  `.field-row` (2 columns, 1 under 760px). One select per
  field, one value per field.
- `.sel-trigger`: the trigger button, builds on
  `.inp.sel-btn` — 38px, `fill`, 1px `line-strong`,
  `radius-10`. Its content is an optional leading avatar or
  8px tone `.dot`, the `.ml` value label, and a trailing
  `chev` that rotates 90° → −90° when the list opens. A
  field with no value shows the placeholder ("Belum diatur")
  in `faint` (`.sel-trigger.is-empty .ml`); the placeholder
  is not a value and never submits. An open trigger takes
  the `focus-line` border. Hover: `fill-hover`.
- `.sel-list`: the listbox, Menu's `.sel-menu`
  (`.menu.v-obsidian-surface`, min-width 190px, padding 8,
  `radius-14`). Placed with `Obsidian.popover(list,
  trigger)`: 6–8px below the trigger, the trigger's width,
  flips above when it would overflow. It opens on the Dark
  Luxe enter with items staggered at half a step.
- `.sel-option`: builds on Menu's `.menu-item` — a 38px row,
  13px/600, leading avatar or tone dot, trailing `check` in
  `accent` when selected. `.is-selected` is the
  accent-tinted fill with an `item-hover-line` border.
- `.sel-group`: an option group — a `.sel-group-head`
  overline (mono 10.5px, .14em, `faint`, uppercase, for
  example "TIM PRODUK") above its options. Groups are
  separated by 8px; there is no divider line between them.
- `.sel-option.is-disabled`: `muted` text, no hover state,
  skipped by keyboard and by type-ahead, never selectable.
  The reason it cannot be picked ("Cuti") sits in the
  trailing `.menu-n` slot in mono `faint`.
- Error: `.sel-trigger.is-err` (border `error-line` + 3px
  red halo) and `.field-err` (12px/600 `danger`) inside the
  fixed-height `.field-err-wrap`, the same as Input, so the
  form never jumps. Clear the error as soon as a value is
  picked.
- Disabled field: `.select.is-disabled` — the trigger is
  `faint` with no pointer events and the list never opens.

**Behaviour:** the trigger is a `<button type="button"
aria-haspopup="listbox" aria-expanded="false">`; the list
is `role="listbox"`, options are `role="option"` with
`aria-selected`, groups are `role="group"` labelled by
their head. Keyboard: Down, Up, Enter, or Space opens the
list; ArrowUp / ArrowDown cycle through options (disabled
options skipped); Home / End jump to the ends; typing a
letter jumps to the next option starting with it; Enter or
Space picks and closes; Escape closes without picking; Tab
closes. On open, focus moves to the selected option; on
close, focus returns to the trigger. Picking morphs `.ml`
to the new value (MorphingLabel) and the trigger's
accessible name follows the value. One list is open at a
time; it closes on pick, outside pointerdown, or Escape.

**Consumer provides:** the label, options `{value, label,
hue | tone, group, disabled, disabledNote}`, the current
value (or none), the placeholder text, the pick handler,
and an optional error message. The consumer also owns the
option order: groups in the order given, options in the
order given.

**Accessibility:** the trigger keeps `aria-expanded` in
sync and the list is labelled by the field label
(`aria-labelledby`); the selected option carries
`aria-selected="true"`; disabled options carry
`aria-disabled="true"`; avatars and dots are
`aria-hidden="true"` because the option label names the
person or state in words. The value is announced through
the trigger label, not a live region. Under
`prefers-reduced-motion: reduce` the list enter and the
label morph resolve instantly through the same variables.

**Do not:** use for navigation or actions (that is Menu);
use for a multi-value choice (one value per field — a
multi-pick is Chip plus Menu, not this); put a search field
inside the list (a list long enough to need its own search
is a different component); render the list inline in the
form (it is a popover at `z-layer`); put gold on the
trigger except the open border and the selected check;
treat the placeholder as a value; or open two selects at
once.
