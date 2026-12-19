# Divider

One thin rule between two things: a 1px `line` hairline, full
width, no margin of its own. It exists for the one case no
other component covers: the break itself — between two
sections of a panel, above a footer, between two choices —
where every panel until now drew its own 1px rule ad hoc
(NotificationList's foot, MemberPicker's foot, ColorPicker's
foot, the modal actions) and each one had to decide the token,
the spacing, and the label shape again. Divider names that
rule once, so the break is the same everywhere it appears.

- `.divider`: the rule itself, a real `<hr class="divider">` —
  `border: 0; border-top: 1px solid var(--line)`, full width,
  1px tall, margin 0. It carries no spacing: the gap of the
  stack it sits in is its spacing (12px in a panel, 16px
  between blocks), so a divider never adds a margin of its
  own and never moves the things around it.
- `.divider-gold`: the same rule in `surface-line` — gold as
  light, for the one major break in a view: under a page head,
  above a summary footer. At most one gold divider per view;
  a minor break is always the plain `line` rule.
- `.divider-label`: a labelled break — a flex row, 12px gap,
  of two `.divider-line` spans (`flex: 1`, the same 1px
  `line` rule, `aria-hidden="true"`) around a
  `.divider-text` in `type-overline` `faint`, uppercase with
  .14em tracking — "ATAU", "LANJUTAN", "SELENGKAPNYA". The
  wrapper is a `<div class="divider divider-label"
  role="separator">`; the label is read as text, the lines
  are hidden from assistive tech. A labelled divider says
  what the break means; a plain one says nothing.
- `.divider-v`: the vertical form, for inline groups — a
  toolbar, a footer row — `width: 1px`, `align-self:
  stretch`, `border-left: 1px solid var(--line)`. It is a
  `<span class="divider divider-v" role="separator"
  aria-orientation="vertical">` inside a flex row, and it is
  `aria-hidden="true"` when the group it splits already has
  its own label. `.divider-v.divider-gold` is the gold
  vertical, under the same one-per-view rule.
- `.divider-label.divider-gold`: a labelled break with gold
  lines — the major break that still needs its word, under a
  page head that names the next section.

**Behaviour:** none — a divider is static. It has no hover,
no press, no enter, and no reduced-motion rule, because
there is nothing to animate. It renders at 1px in either
form and never grows, never wraps, never scrolls.

**Consumer provides:** the divider in markup, in the right
place — between two blocks, never inside a button or a link,
never as the only child of a panel. The label text, when the
break needs one, is the consumer's word, in the overline
shape.

**Accessibility:** a plain `<hr>` carries the implicit
`separator` role, so a screen reader names the break without
any attribute. The labelled form keeps `role="separator"` on
the wrapper and hides its two line spans, so only the label
text is announced. A vertical divider inside a labelled
toolbar group is `aria-hidden="true"` — the group label
already says what the row is. Focus never lands on a
divider; there is no `:focus-visible` rule for one.

**Do not:** use a divider as a surface border — surfaces
carry their own `surface-line`, and a divider inside a
surface edge doubles the line; stack two dividers with
nothing between them; use the gold form for a minor break;
use a labelled divider inside a form, where a field label
is the break; or put body text on a divider — the label
slot holds one overline word, never a sentence.
