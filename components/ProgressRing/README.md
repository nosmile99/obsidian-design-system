# ProgressRing

Determinate circular progress: a gold arc on a faint track, with the
value in the middle, for the one place a bar does not fit — a compact
tile, a sprint header, a card meta row. It owns the circular form of
the determinate value that ProgressBar owns as a bar. Spinner owns
the indeterminate ring, and the two never mix: a ring that moves
with no value behind it is Spinner, a ring that shows a value is
this one.

- `.pring`: the wrapper, `role="progressbar"` with
  `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` kept
  in sync, and `aria-label` naming what it measures ("Checklist
  kartu"). Default 40px, 4px stroke. The SVG inside is
  `aria-hidden="true"`; the wrapper carries the semantics.
- The track is a circle stroked `line`; the arc is stroked with the
  `pring-gold` gradient (`gold-light → gold-deep`, 135°), round
  linecap, starting at the top and sweeping clockwise. Both circles
  use `pathLength="100"`, so the dash math is the value itself:
  `stroke-dasharray: 100`, `stroke-dashoffset: 100 - value`. The
  whole SVG is rotated −90° so the arc starts at twelve o'clock.
- `.pring-val`: the centre label, mono 11px/600 in `text`, "62%".
  At 100% the ring takes `.is-done` and the label swaps to the
  `check` icon in `accent` — the value is complete, not "100%".
- Sizes: `.pring-sm` 28px, 3px stroke, mono 9px; `.pring-lg`
  56px, 5px stroke, mono 13px. The default 40px is the tile size;
  the large size is the header size, never a panel centrepiece.
- `.pring-row`: the ring paired with a text label, gap 10px. The
  label names the thing in words — "Checklist 3/4", "Sprint 14 ·
  62%" — in `type-small`, `muted` with the count in `text`. A ring
  on its own says a number; the row says what the number is of.
- Gradient def: the arc references `url(#pring-gold)`. The
  consumer includes one hidden `<svg><defs>` with that linear
  gradient per page — the same once-per-page pattern as the icon
  sprite — until a bundle pass injects it.

**Behaviour:** setting the value moves the arc on Honey Bubble
timing (`--hb-dur` / `--hb-ease`, 616ms) and the centre label
updates at the same moment; a value set before first paint renders
without animation. Reaching 100 adds `.is-done` and swaps the
centre label to the check. The arc never animates on its own.

**Consumer provides:** the value 0–100; the label naming what it
measures (as `aria-label` on the ring, and as visible text when
the ring sits in a `.pring-row`); and the `pring-gold` gradient def
once per page.

**Accessibility:** the wrapper is `role="progressbar"` with
`aria-valuenow` in sync with the arc and the centre label, so the
value is announced once through the role; the SVG and the centre
label are `aria-hidden="true"`. The label next to the ring is plain
text, never a control, and the ring itself is never a button or a
link. Under `prefers-reduced-motion: reduce` the arc transition
resolves instantly through the same variables.

**Do not:** use for an unknown or ongoing wait (that is Spinner);
use a status hue for the arc — gold is the only fill, the same rule
as ProgressBar; use as a button or a link; show a ring with no
label naming what it measures; put a ring larger than 56px in a
tile (that is Metric with a bar); or show "100%" as text when
`.is-done` applies.
