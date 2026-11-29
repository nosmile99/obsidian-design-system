# ProgressBar

A determinate progress bar: the shared gold bar that already
appears ad hoc in Checklist (`.ck-bar`) and Metric (`.bar`),
pinned here as one component so every bar in the system has the
same track, fill, timing, and accessibility contract. It does not
replace those two usages yet; it names the pattern they follow
and the pattern new surfaces should use.

- `.progress` — the track. Height 4px, 3px radius (the same
  literal radius the existing bars use), `line`
  background, `overflow: hidden`. It carries no margin of its
  own: the consumer places it (below a label row, inside a tile,
  under a checklist head) and sets that spacing.
- `.progress-fill` — the fill. Block, full height, same 3px
  radius, gold gradient 90deg `gold-light → gold-deep` — the
  same gradient as the primary button, selected chip, and
  switch. Its width is the progress, set by the consumer as a
  percentage (inline style or script, clamped to 0–100). Width
  changes animate with the Honey Bubble timing already used by
  the existing bars: `transition: width var(--hb-dur)
  var(--hb-ease)`, so under `prefers-reduced-motion: reduce`
  the fill resolves instantly through the same variables, with
  no branching in code.
- `.progress-meta` — the optional label row above the track.
  One line, flex, space between: a label in `type-meta`
  (`muted`) on the left (“Checklist migrasi”, “Sprint 14”) and
  the value in mono (`font-mono-tech`, `muted`) on the right
  (“3/5”, “60%”). The value is always shown as text, never
  conveyed by the bar alone.
- Accessibility: the track carries `role="progressbar"` with
  `aria-valuemin="0"`, `aria-valuemax="100"`, and
  `aria-valuenow` kept in sync with the fill width, plus an
  `aria-label` naming what is progressing. The visible meta row
  is the text alternative; a bar without a label or a meta row
  is incomplete.

**Consumer provides:** the percentage (0–100), a label naming
what is progressing, and the value text. Update the fill width
and `aria-valuenow` together; never animate the width with a
script timer, the CSS transition does the movement.

**Do not:** colour the fill by status (no red, green, or status
tones as fills — status hues appear only as dots, tags, and
pills, never as large fills; gold is the only fill here), put
text inside the 4px bar, use it as an indeterminate loader or
spinner (there is no indeterminate state in this system), or
stack two bars for one thing.
