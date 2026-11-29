# Stepper

A linear sequence of steps with its progress shown, for the one
moment a task must be done in order and the user must see where
they are in it: creating a project, setting up a sprint, an
onboarding flow. It owns the whole sequence — marker, label,
connector, and the three states — and composes what already
exists: the marker is a 30px circle in the same restraint as
RadioGroup's dot, the done marker is the gold gradient ProgressBar
already uses, the label is `type-label`, and the note is mono
like Pagination's count. Stepper adds only what none of them
owns: the order itself, and which step is done, current, or
still ahead.

- `.stepper`: the sequence, a real `<ol>` with `list-style:
  none`, flex, one step per item. Steps share the width
  (`flex: 1`), so four steps read as four equal parts of one
  task and the labels never crowd one side. One stepper per
  flow, one flow per view.
- `.step`: one step, a grid with the marker centred above the
  label, 8px gap, centred text. The marker and the label are
  the whole step — no icon, no extra decoration.
- `.step-mark`: the 30px circle, `fill` ground, 1px
  `line-strong` border, `radius-full`, mono 12px/600 number
  in `muted`. The number is the step's position in the
  sequence ("2"), never a count of anything else.
- `.step-text`: the label stack under the marker — `.step-label`
  (`type-label`, 13px/600) and an optional `.step-note` (mono
  11.5px `faint`, "3 ditambahkan", "Opsional") for the one
  fact the step needs. The label names the step ("Anggota");
  the note never replaces it.
- The connector is a 1px line drawn through the markers, not
  a separate element: each step draws the half that leads into
  it (`::before`, from its left edge to its marker) and the
  half that leads out of it (`::after`, from its marker to its
  right edge), so the line is continuous across steps of any
  width. The segment is `line` until the step it leads into is
  done or current, then it is the gold gradient (90°,
  `gold-light → gold-deep`) — the path already walked is gold,
  the path ahead stays quiet.
- `.step.is-done`: the marker takes the gold gradient fill with
  a `gold-edge` border, and the number swaps to the `check`
  icon in `on-gold` — the same done treatment as ProgressRing
  at 100%, gold as a completed mark, never a large fill. The
  label is `text`. A done step is a button (`.step-go`) when
  the flow lets the user go back to it; hovering brightens the
  label to `text` and the marker takes `shadow-gold`.
- `.step.is-current`: the marker keeps its `fill` ground and
  takes an `accent` border with the number in `accent`, plus a
  3px gold halo at 12% — gold as a point of light, the same
  restraint as RadioGroup's dot. The label is `text` 600. The
  current step is never a button: the user is already there.
- A step with neither class is upcoming: `muted` number,
  `muted` label, `line` connector on both sides. It is never a
  button and never takes a click — the flow moves forward only
  through its own Lanjut button, never by jumping ahead.
- `.stepper-v`: the vertical variant, markers left and labels
  right in a flex row at a 12px gap, for a narrow panel or a
  side sheet where a horizontal row would squeeze the labels.
  The connector runs down the marker column: each step draws
  the segment below its marker (`::after`, marker bottom to
  step bottom) and the segment above it (`::before`, the 20px
  gap to the previous step), with the same gold rule — the
  segment into a done or current step is gold.
- `.stepper-sm`: the dense variant, 24px markers with mono
  11px numbers and 12.5px labels, for a card header or a
  compact panel where the full 30px marker would dominate.
  The connector stays 1px and sits at the marker centre
  (12px).

**Motion:** the marker pops when its state changes — border
and number colour move on Dark Luxe timing (`--dl-dur`,
`--v-ease`), and a newly current marker swells briefly to
1.08 before settling. The connector changes colour instantly;
a line that grew would lie about how far the user has walked.
When the whole flow changes panel, the new content enters
with `Obsidian.appear`. Under `prefers-reduced-motion:
reduce` the swell resolves instantly through the same
variables.

**Behaviour:** the stepper shows state, it does not own it. The
consumer moves `.is-done` and `.is-current` (and
`aria-current="step"`) when the flow advances, and swaps the
done marker's number for the `check` icon — the preview's
script shows the three lines, and a bundle pass will fold
them into an `Obsidian.stepper` hook. A done step that is a
button goes back to that step; the consumer owns what going
back means (kept values, or a fresh start). The stepper never
advances itself and never validates: a step that cannot be
left yet keeps its Lanjut button disabled in the flow, not in
the stepper.

**Consumer provides:** the ordered step labels, at most five
steps per flow (more than five belongs in a different flow,
not a smaller stepper), which steps are done and which is
current, an optional note per step, and the back behaviour
for done steps that are buttons. The consumer also owns the
step count the flow announces ("Langkah 2 dari 4") — the
stepper shows the position, the flow says it in words.

**Accessibility:** the sequence is a real `<ol>` with an
`aria-label` naming the flow ("Langkah pembuatan proyek"), so
a screen reader announces the order and the position. The
current step carries `aria-current="step"` on its `<li>`; a
done step that is a button carries an `aria-label` naming the
step and its state ("Detail proyek, selesai"); an upcoming
step is a plain `<li>` with no control. Markers, numbers, and
connectors are `aria-hidden="true"` because the label and the
state already name everything in words. Focus is
`:focus-visible` on a done-step button, drawn as a 2px solid
`accent` outline at 2px offset around the marker. Under
`prefers-reduced-motion: reduce` the swell resolves instantly
and focus still moves as above.

**Do not:** use for sections inside one view that can be
visited in any order (that is Tabs); use for a path between
pages (that is Breadcrumb); use for pages of a list (that is
Pagination); put more than five steps in one stepper; make an
upcoming step clickable; put a progress bar inside a step
(that is ProgressBar, beside the stepper, not inside it);
gold the whole marker of the current step, or put a number
and a check in the same marker; or let the stepper advance
itself — the flow owns the movement, the stepper only shows
it.
