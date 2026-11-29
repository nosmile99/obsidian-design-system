# Tooltip

A short label that appears above, below, or beside a control when
the user hovers over it or focuses it with the keyboard: "Pindah
ke Done", "Hapus kartu", "Seret untuk mengurutkan". It exists so
an icon-only button or a terse control can say what it does
without taking up space in the layout. The accessible name
(`aria-label`) already says it to a screen reader; the tooltip
is the visible echo of that name for sighted users. It never
carries information that exists nowhere else.

- `.tip-wrap` — the relative wrapper around a trigger and its
  tooltip. `display: inline-flex`, `position: relative`. One
  trigger, one tooltip; the tooltip is a direct child of the
  wrapper so the hover and focus rules can reach it.
- `.tooltip` — the bubble: `radius-10`, padding 6×10, the
  obsidian surface gradient (`surface-top → surface-bottom`),
  a 1px `surface-line` border, `shadow-surface`, mono 12px
  (`type-mono-meta`) in `text`, `white-space: nowrap`,
  `pointer-events: none`, `z-index: var(--z-topbar)`. The
  bubble sits 8px clear of its trigger, with a small rotated
  square (`::after`, 8px, same fill and border) pointing at
  the trigger. No gold, no status hue: a tooltip is chrome,
  not a signal.
- `.tip-top`, `.tip-bottom`, `.tip-left`, `.tip-right` — the
  placement classes on `.tooltip`. Top is the default: the
  bubble centres above the trigger. Bottom centres below it.
  Left and right centre beside it. The placement is chosen by
  the consumer from the space around the trigger; a tooltip
  never covers the control it describes.
- `.tooltip` is hidden by default (`visibility: hidden`,
  `opacity: 0`, shifted 4px toward its trigger) and shows on
  `.tip-wrap:hover` and `.tip-wrap:focus-within`, with the
  Dark Luxe enter (`--dl-enter`, `--v-ease`) and a 350ms
  show delay so scanning across a row of buttons does not
  flash tooltips. It hides immediately on leave or blur.
  The show rule is gated to `@media (hover: hover)`, so a
  touch tap never leaves a stuck tooltip behind.

**Behaviour:** a tooltip is pure markup and scoped styles; no
bundle.js behaviour and no JavaScript at all. It appears on
hover and on keyboard focus, and disappears on leave, blur,
or Escape (Escape moves focus away, so the blur rule covers
it). It never appears on its own timer and never stays after
its trigger is gone.

**Consumer provides:** the wrapper, the trigger with its
`aria-label` and an `aria-describedby` pointing at the
tooltip id, the tooltip copy, and the placement class. The
tooltip element carries `role="tooltip"` and an `id`.

**Accessibility:** the trigger keeps its own accessible name;
the tooltip is referenced by `aria-describedby` and read as
the description, not the name. The copy is one short line
that matches the `aria-label` in meaning, so the sighted
label and the spoken label never disagree. Under
`prefers-reduced-motion: reduce` the transition is removed
and the tooltip appears instantly. A tooltip never contains
a link, a button, or any other interactive element, and it
never appears on a disabled control: a disabled control
takes no hover and no focus, so there is nothing to describe.

**Do not:** use a tooltip for an error message (that is
Input), for a confirmation (that is Toast), or for a message
that must stay visible (that is Notice); put actions or
links inside one; let the copy run past one short line;
show one on a disabled control; or rely on the tooltip as
the only accessible name — the `aria-label` stays.
