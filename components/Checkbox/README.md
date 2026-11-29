# Checkbox

Zero or more picks from a short list, always visible, inside a form:
labels on a card, columns to include, notification options — plus the
single explicit agreement ("Saya setuju dengan aturan tim") that must
be ticked rather than toggled. It owns the whole field — label,
options, error — and composes what already exists: the field wrapper
is Input's `.field` shape, the box is Checklist's `.ck-box` (20px,
`radius-6`, gold gradient with an `on-gold` check that pops in), the
error is Input's `.field-err` in its fixed-height wrap, and the
disabled option carries its reason the way Select's disabled option
does. Checkbox adds only what none of them owns: the multi-pick
field, and the indeterminate parent that says "some, not all".

- `.check-group`: the field wrapper, the same shape as Input's
  `.field` and RadioGroup's `.radio-group` — label over control,
  6px gap. Pair two with `.field-row` (2 columns, 1 under 760px).
  One group per field; the values picked are the field's value.
  The label is `.field-label` (`type-field-label`, `muted`); a
  group with nothing picked shows nothing checked, never a
  placeholder — a checkbox has no placeholder state.
- `.check-stack`: the options, stacked, 8px gap. For two or three
  short options, `.check-row` lays them side by side at a 12px
  gap instead; the row wraps under 760px and never scrolls
  horizontally.
- `.check`: one option, a `<label>` wrapping a real
  `<input type="checkbox">` — 40px row, 10px side padding,
  `radius-10`, `type-label` text in `text`. The native input is
  visually hidden but stays focusable, so Space toggles and Tab
  moves through the options with no script. Hover takes
  `item-hover-fill` with an `item-hover-line` border, the same
  treatment as a Menu item. The option label names the value in
  words; an optional `.check-note` (mono 11.5px `faint`, for
  example "Hanya anggota tim") sits under the label inside the
  row and never replaces it.
- `.check-box`: the 20px square, `fill` ground, 1px `line-strong`
  border, `radius-6` — Checklist's `.ck-box`, reused, not
  redrawn. The checked box takes the gold gradient fill with a
  `gold-edge` border and the `check` icon in `on-gold`, the same
  done treatment as a Checklist row. `.check-sm` shrinks the box
  to 16px with a 10px check for dense subordinate rows.
- `.check.is-indeterminate` is not a class the consumer writes:
  the parent row of a "Pilih semua" group is indeterminate when
  some — not all, not none — of its children are checked. The
  consumer sets `input.indeterminate = true` and the box shows
  the gold gradient with an `on-gold` minus bar instead of the
  check. The parent never owns a value of its own: clicking it
  checks all children when it is unchecked or indeterminate, and
  clears all when it is checked.
- `.check.is-disabled`: `muted` text, no hover state, the box
  stays `line` with no check, and the input is `disabled`, so
  keyboard and pointer both skip it. The reason it cannot be
  picked ("Terkunci") sits in the trailing `.check-note` slot in
  mono `faint`.
- Error: `.check-group.is-err` — every box takes an
  `error-line` border and `.field-err` (12px/600 `danger`)
  appears in the fixed-height `.field-err-wrap`, the same as
  Input, Select, and RadioGroup, so the form never jumps.
  Clear the error as soon as a value is picked.

**Motion:** the check pops in on Honey Bubble timing
(`--hb-dur`, `--hb-ease-pop`), a small scale-in from .6 to 1,
the same pop as Checklist's box; the minus bar fades in on
Dark Luxe timing. The row hover is the Dark Luxe hover.
Under `prefers-reduced-motion: reduce` the pop resolves
instantly through the same variables.

**Behaviour:** picking is native — no script, no
`aria-checked`, no roving tabindex. The consumer reads the
checked inputs. The one place a script is needed is the
"Pilih semua" parent: it listens to its children, sets
`indeterminate` when the pick is partial, and checks or
clears all children on click. One group owns one name for a
multi-pick (each option its own `value`); a single agreement
is a group of one.

**Consumer provides:** the label, options `{value, label,
note, disabled, disabledNote}`, the current values (or
none), and an optional error message. The consumer also owns
the option order: options in the order given. For a "Pilih
semua" group the consumer provides the parent label and the
same options as children.

**Accessibility:** the `<fieldset>` / `<legend>` pair is the
group contract; the input keeps its native checkbox
semantics, so a screen reader announces "checkbox, checked,
1 of 3" without any ARIA on the row, and an indeterminate
parent announces as mixed. Focus is `:focus-visible` on the
input, drawn as a 2px solid `accent` outline at 2px offset
around the box. Box, check, dash, and notes are
`aria-hidden="true"` only where the label already names the
value in words; the note that explains a disabled option
stays readable. Under `prefers-reduced-motion: reduce` the
pop resolves instantly and focus still moves as above.

**Do not:** use for one value from a short list (that is
RadioGroup — one value per field, a multi-pick is this);
use for a single on/off setting (that is Switch — a
checkbox agreement is a tick that must be given, not a
setting to flip); use for multi-value toggles shown as
chips (that is Chip); use inside a card for sub-tasks with
a running count, a progress bar, and an add row (that is
Checklist — this box is the same drawing, the field around
it is not); use when the options number more than five (a
stack that long wants a Select); put gold on the row or a
gold fill in an unchecked box; or give two groups the same
input name.
