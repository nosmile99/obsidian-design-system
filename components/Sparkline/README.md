# Sparkline

The trend inside a number: a wordless line under a Metric value
that answers "ke arah mana" without becoming a chart. Metric
owns the tile and its progress bar, ProgressBar owns one
proportion, Table owns the exact rows; Sparkline owns the shape
of the last few values, so a dashboard stops improvising its
own tiny chart per tile or pasting a screenshot of one.

- `.spark`, a real `<figure>`: margin 0, full width of its
  tile, `--spark-h` 36px tall (`.spark-sm` 24px for a table
  cell or a card meta row, `.spark-lg` 56px for a panel head).
  Values ride in `data-values="4,6,5,8,7,10"` or in
  `cfg.values`; point names ride in `data-labels="Sen|Sel|Rab"`
  or `cfg.labels`. At most 24 points: a longer series is a
  chart or a Table, not a sparkline.
- The plot is one inline SVG the hook draws: straight segments
  only, never a smoothed curve, because a curve invents values
  between the points. `.spark-line` is 2px, round joins, in
  `--tone` (default `accent`, so gold is the resting state and
  a `tone-*` class or `--tone` recolors it); `.spark-area` is
  the same tone at a 14% tint, the tag tint rule, never a
  solid fill; `.spark-base` is a 1px `line` rule on the floor;
  `.spark-last` is the final point, a filled dot ringed in
  `bg` so it reads as "sekarang" against the line.
- `.spark-meta`, the caption row under the plot (flex, 8px
  gap, baseline aligned): `.spark-label` is `type-overline`
  in `faint` ("7 HARI TERAKHIR"), `.spark-delta` is mono
  11.5px/600 naming the change in words, "naik 38%", "turun
  12%", "tetap", first value to last, and `.spark-read` sits
  at the right in mono `muted` for the scrubbed point. The
  delta is colored by whether the move is good, not by its
  direction: `cfg.goodWhen` is `"up"` by default and `"down"`
  for counts that should fall (blocked cards, errors), good
  is `status-done`, bad is `status-blocked`, flat is `faint`,
  and the word always carries the meaning without the color.
  A first value of 0 has no percentage, so the delta names
  the absolute move with its unit instead ("naik 5 kartu").
- Scrubbing reads one point: hovering or touching the plot
  snaps `.spark-cursor` (a hollow dot in `--tone`) and its
  dashed `.spark-guide` to the nearest point and writes that
  point into `.spark-read` ("Rab · 8 kartu"); leaving clears
  both back to the last value. The figure is focusable when
  it holds more than one point, Left and Right move the
  cursor, Home and End jump to the ends, Escape clears it.
- Empty and single states are named, not faked: no values
  draws the dashed baseline and "Belum ada data" in the
  caption, one value draws its single dot on the midline
  with no delta. A flat series runs along the midline and
  its delta reads "tetap". The hook refuses a `set()` whose
  values are not finite numbers and keeps the old series.

**Behaviour:** `Obsidian.sparkline(root, cfg)` draws the plot,
wires the scrub, and returns `{ set, values, delta, scrub }`.
The line draws itself in once on the Honey Bubble duration
(stroke dashoffset on `--hb-dur` / `--hb-ease-soft`, so
reduced motion resolves it instantly through the same
variables); `set()` redraws without replaying the draw-in,
because the shape changed, not the surface. `cfg.unit`
suffixes readouts ("kartu"), `cfg.format` overrides number
formatting, `cfg.status` morphs a status line the way the
other hooks do, `onScrub(index, value)` and
`onChange(values)` report. The sparkline shows a series and
never owns it: the consumer provides the values, the labels,
the unit, and which direction is good.

**Consumer provides:** the values (and labels when points
have names), the caption label, the unit, and `goodWhen`
when falling is the good direction. The exact current value
stays in the Metric tile or the surrounding text; the
sparkline never replaces it.

**Accessibility:** the figure carries an `aria-label` the
hook keeps in sync ("Kartu selesai, 7 titik, naik 38 persen,
terakhir 18 kartu"), so the trend is never color or shape
alone; the SVG itself is `aria-hidden`. Focus is
`:focus-visible` as a 2px solid `accent` outline at 2px
offset, arrows scrub without scrolling the page, and the
readout is `aria-live="polite"`. Under
`prefers-reduced-motion: reduce` the draw-in resolves
instantly and the cursor still snaps point to point.

**Do not:** smooth the line into a curve; show more than 24
points or add axes, gridlines, or a legend (that is a chart,
which this system does not have yet, or a Table); fill the
area solid or use a status hue as paint; color a delta by
direction when falling is good; hide the current value
inside the sparkline alone; or animate the line on every
data refresh.
