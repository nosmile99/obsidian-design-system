# Skeleton

A loading placeholder: the quiet shapes shown while real content
is still loading. It fills the gap ProgressBar deliberately leaves
open — ProgressBar has no indeterminate state, and a surface that
cannot say how far along it is still needs a loading
representation. Skeleton is that representation: it holds the
layout's place without pretending to be content.

- `.skel` — the base shape. Background `fill`, no border, no
  text. It carries no size of its own: the consumer sets width
  and height (inline style, or a shape class below), so one
  skeleton can stand in for a title, a line of body text, an
  avatar, or a media block.
- `.skel-line` — a text line: height 12px, `radius-6`. Stack
  two or three with 8px gaps for a paragraph; make the last line
  shorter (60–70% width) so the block reads as unfinished text,
  not a bar.
- `.skel-title` — a heading line: height 16px, `radius-6`.
- `.skel-avatar` — a round placeholder: 32px square,
  `radius-full`. Use 28px in card meta rows, 40px in headers.
- `.skel-block` — a media or panel placeholder: height 120px
  minimum, `radius-12`, the same radius as an item. Set a taller
  height when it stands in for a cover or chart.
- `.skel-row` — a flex row for avatar-plus-lines: `display:
  flex`, `gap: 12px`, `align-items: center`. The avatar goes
  first, the lines stack in a flex column beside it.
- `.skel-card` — a whole card placeholder: an item-shaped box
  (padding 12, `radius-12`, `line` border, `item` background
  gradient) holding a `.skel-row` and two `.skel-line` shapes.
  Use it where a KanbanCard will land; use loose shapes
  elsewhere.
- Pulse: shapes breathe once every 1.6s (opacity between `fill`
  and `fill-hover` levels) through a `skel-pulse` keyframe, so
  the placeholder reads as alive, not as an empty box. The pulse
  is ambient, not Honey Bubble: it loops, so it cannot ride the
  enter/exit variables. Under `prefers-reduced-motion: reduce`
  the animation is removed and the shapes sit still.

**Consumer provides:** the shape layout that mirrors the
content coming (same line count, same rough widths), and the
swap: remove the skeleton and render the real content when it
arrives. The skeleton never morphs into content — replace it
whole, and let the real content enter with `Obsidian.appear`.

**Accessibility:** the skeleton itself is `aria-hidden="true"`
(it contains no text and no information). The region that is
loading carries `aria-busy="true"` until the real content
replaces it; remove `aria-busy` with the swap. Never put fake
text, fake numbers, or fake avatars inside a skeleton — a
placeholder that looks like data is a lie the screen reader
cannot catch.

**Do not:** use gold anywhere in a skeleton (gold is light for
real actions and real progress, never for a placeholder), make a
skeleton interactive or focusable, use it as a progress bar
(that is ProgressBar, with a real percentage), or leave it on
screen after the content has loaded.
