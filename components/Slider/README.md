# Slider

One continuous numeric value inside a form: estimasi jam, bobot
prioritas, batas WIP per kolom. It owns the whole field — label,
value, track, ticks, error — and composes what already exists:
the field wrapper is Input's `.field` shape, the value text is
mono like Pagination's count, the gold fill is ProgressBar's
gradient, and the error is Input's `.field-err` in its
fixed-height wrap. Slider adds only what none of them owns: the
value you drag to, where the position itself is the answer.

- `.slider`: the field wrapper, the same shape as Input's
  `.field` and Select's `.select` — label over control, 6px
  gap. Pair two with `.field-row` (2 columns, 1 under 760px).
  One slider per field, one value per field. The label is
  `.field-label` (`type-field-label`, `muted`); the value sits
  in `.slider-head` at the right end of the label row, never
  under the track.
- `.slider-head`: the label row, label left and `.slider-val`
  right, baseline aligned. The label names what is measured
  ("Estimasi"); the value names the number with its unit
  ("8 jam", "0 berarti tanpa batas" lives in the note, never
  in the value).
- `.slider-val`: mono 12px `text`, the current value with its
  unit. It updates live as the thumb moves, and it is the only
  place the number appears in words — the track shows the
  position, the value shows the number.
- `.slider-track`: the 20px hit area the thumb travels in,
  `relative`. The 4px track itself is `line`, `radius-full`,
  centred in the hit area; `.slider-fill` sits on top of it,
  the gold gradient (90°, `gold-light → gold-deep`) at the
  width the value says, `radius-full`. The fill is a div, not
  a pseudo-element, so its width animates and a consumer can
  set it without touching the input.
- The thumb is the real `<input type="range">`, stretched
  over the track, `appearance: none`, transparent background,
  so the native keyboard and pointer behaviour survives:
  arrows move one step, PageUp / PageDown ten steps, Home /
  End jump to the ends. The thumb is an 18px circle,
  `surface-top` ground with a 6px `accent` centre dot — gold
  as a point of light, never a fill, the same restraint as
  RadioGroup's dot — a 1px `item-hover-line` border and
  `shadow-thumb`. Hover brightens the border; dragging
  swells the thumb to 1.15 on Dark Luxe timing.
- `.slider-ticks`: the optional min / mid / max row under the
  track, mono 11.5px `faint` ("0", "8", "16 jam"), flex
  `space-between`. Ticks are marks, not controls — they never
  take clicks and never show more than three labels.
- `.slider-sm`: the dense variant, 14px thumb with a 5px
  centre dot on a 3px track, for rows where the slider shares
  space with other controls.
- `.slider-note`: mono 11.5px `faint` under the control, for
  the one sentence the value needs ("0 berarti tanpa batas",
  "Diubah tiap sprint"). It never replaces the value.
- `.slider.is-disabled`: `muted` label and value, the fill
  stays `line-strong` grey, the thumb keeps its `line`
  border with no gold dot, and the input is `disabled`, so
  keyboard and pointer both skip it. The reason it cannot move
  ("Terkunci · butuh paket tim") sits in the `.slider-note`
  slot in mono `faint`.
- Error: `.slider.is-err` — the thumb border takes
  `error-line` and `.field-err` (12px/600 `danger`) appears
  in the fixed-height `.field-err-wrap`, the same as Input
  and Select, so the form never jumps. The error is a rule
  the range alone cannot express ("Estimasi minimal 1 jam"),
  and it clears as soon as the value moves back into range.

**Motion:** the fill width moves on Honey Bubble timing
(`--hb-dur`, `--hb-ease`) when the value is set
programmatically, and follows the thumb instantly while
dragging; the thumb press swells on Dark Luxe timing
(`--dl-dur`, `--v-ease`). Under
`prefers-reduced-motion: reduce` the fill transition and
the thumb swell resolve instantly through the same
variables.

**Behaviour:** the control is a native `<input
type="range">` with `min`, `max`, `step`, and `value`, so
a screen reader and a keyboard need no script to use it.
One small wiring step belongs to the consumer: on `input`,
set `.slider-fill` width to `(value - min) / (max - min)`
as a percentage, set `.slider-val` text to the value with
its unit, and set `aria-valuetext` to the same words. The
preview's script shows the three lines; a bundle pass
will fold them into an `Obsidian.slider` hook. The
consumer reads `.value` as a number.

**Consumer provides:** the label, `min`, `max`, `step`,
the starting `value`, the unit for the value text
("jam", or none), optional tick labels, an optional note,
and an optional minimum rule for the error state. The
consumer also owns the step size: a step the hand cannot
feel (finer than the thumb can land on) is a wrong step.

**Accessibility:** the input keeps its native slider
semantics, so a screen reader announces the value as it
moves without any ARIA on the track. The label is a real
`<label for>`; the value is a real `<output>` linked to
the input, and `aria-valuetext` carries the value with
its unit ("8 jam") so the number is never announced bare.
The track, the fill, the ticks, and the thumb dot are
`aria-hidden="true"` because the label and the value
already name everything in words. Focus is
`:focus-visible` on the input, drawn as a 2px solid
`accent` outline at 2px offset around the thumb. Under
`prefers-reduced-motion: reduce` the fill and the swell
resolve instantly and focus still moves as above.

**Do not:** use for a value from a short list (that is
RadioGroup when the options must be seen, Select when
they hide behind a trigger); use for on/off (that is
Switch); use for two values at once (no dual-thumb range
— two fields, or a different control); put the value
under the track; put gold on the track past the fill, or
a gold fill on the thumb; let the ticks take clicks; or
hide the value and make the position the only answer.
