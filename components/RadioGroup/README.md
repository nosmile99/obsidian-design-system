# RadioGroup

One value from a short list, always visible, inside a form:
visibility, priority, sprint mode. It owns the whole field —
label, options, error — and composes what already exists: the
field wrapper is Input's `.field` shape, the error is Input's
`.field-err` in its fixed-height wrap, the disabled option
carries its reason the way Select's disabled option does.
RadioGroup adds only what none of them owns: the always-visible
single choice, where the options themselves are the control.

- `.radio-group`: the field wrapper, the same shape as Input's
  `.field` and Select's `.select` — label over control, 6px
  gap. Pair two with `.field-row` (2 columns, 1 under 760px).
  One group per field, one value per field. The label is
  `.field-label` (`type-field-label`, `muted`); a group with
  no value shows nothing selected, never a placeholder —
  radio has no placeholder state.
- `.radio-stack`: the options, stacked, 8px gap. For two or
  three short options, `.radio-row` lays them side by side
  at a 12px gap instead; the row wraps under 760px and never
  scrolls horizontally.
- `.radio`: one option, a `<label>` wrapping a real
  `<input type="radio">` — 40px row, 10px side padding,
  `radius-10`, `type-label` text in `text`. The native input
  is visually hidden but stays focusable, so arrow keys move
  within the group and Tab enters and leaves it with no
  script. Hover takes `item-hover-fill` with an
  `item-hover-line` border, the same treatment as a Menu
  item. The option label names the value in words; an
  optional `.radio-note` (mono 11.5px `faint`, for example
  "Hanya anggota tim") sits under the label inside the row
  and never replaces it.
- `.radio-dot`: the 18px circle, `fill` ground, 1px
  `line-strong` border, `radius-full`. The checked dot takes
  an `item-hover-line` border and an 8px inner dot in
  `accent` — gold as a point of light, never a fill, the
  same restraint as StatusPill's dot. `.radio-sm` shrinks
  the dot to 16px with a 7px inner dot for dense rows.
- `.radio.is-disabled`: `muted` text, no hover state, the
  dot stays `line` with no inner dot, and the input is
  `disabled`, so keyboard and pointer both skip it. The
  reason it cannot be picked ("Terkunci") sits in the
  trailing `.radio-note` slot in mono `faint`.
- Error: `.radio-group.is-err` — every dot takes an
  `error-line` border and `.field-err` (12px/600 `danger`)
  appears in the fixed-height `.field-err-wrap`, the same
  as Input and Select, so the form never jumps. Clear the
  error as soon as a value is picked.

**Motion:** the inner dot appears on Dark Luxe timing
(`--dl-dur`, `--v-ease`), a small scale-in from .6 to 1,
the same pop as a changed count. The row hover is the
Dark Luxe hover. Under `prefers-reduced-motion: reduce`
the dot pop resolves instantly through the same
variables.

**Behaviour:** the group is a `<fieldset>` with a
`<legend>` carrying the label, so the group names itself
to assistive tech with no extra attributes; each input
shares one `name` and carries its own `value`. Picking is
native — no script, no `aria-checked`, no roving
tabindex. The consumer reads the checked input. One group
owns one name; two groups in one form never share a name.

**Consumer provides:** the label, options `{value, label,
note, disabled, disabledNote}`, the current value (or
none), and an optional error message. The consumer also
owns the option order: options in the order given.

**Accessibility:** the `<fieldset>` / `<legend>` pair is
the group contract; the input keeps its native radio
semantics, so a screen reader announces "radio button,
checked, 2 of 3" without any ARIA on the row. Focus is
`:focus-visible` on the input, drawn as a 2px solid
`accent` outline at 2px offset around the dot. Dots and
notes are `aria-hidden="true"` only where the label
already names the value in words; the note that explains
a disabled option stays readable. Under
`prefers-reduced-motion: reduce` the dot pop resolves
instantly and focus still moves as above.

**Do not:** use for a multi-value choice (one value per
field — a multi-pick is Chip, not this); use to switch
views of the same data (that is SegmentedControl); hide
the options behind a trigger (that is Select — pick
RadioGroup when the choice must be seen to be weighed,
and Select when the list is long or the form is crowded);
use for a single on/off (that is Switch); use when the
options number more than five (a stack that long wants a
Select); put gold on the row or a gold fill in the dot;
or give two groups the same input name.
