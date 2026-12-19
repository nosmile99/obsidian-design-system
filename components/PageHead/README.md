# PageHead

The top of a view: one eyebrow, one display title, one sub line,
one meta line, and the view's actions, in that order. It exists
for the one case no other component covers: the moment a view
opens — the board, a project, a settings page — and the user
needs to know where they are, what this view is for, and what
they can do here, before any content below. The bundle already
carries the pieces (the `.page-head` layout, the `.eyebrow` and
`.page-title` and `.page-sub` type classes) and the kit's intro
page uses them, but no component owned the assembly — so each
view improvised its own eyebrow, its own title size, its own
actions row, or skipped the meta line entirely. PageHead names
the assembly without changing the bundle's type classes; the
eyebrow, the display title, and the sub are theirs, and the meta
line, the back link, the actions slot, and the compact form are
new.

- `.ph`: the head, a `<header class="ph">`, flex,
  `align-items: flex-end`, `justify-content: space-between`,
  24px gap, wrapping, `margin-bottom: 22px` (`space-22`, the
  gap below a page head in the tokens). It sits on `bg` ground,
  never inside a surface.
- `.ph-main`: the left column, `min-width: 0`, a flex column
  holding eyebrow, title, sub, and meta in that order.
- `.ph-back`: the back link above the eyebrow, optional — a
  real `<a class="ph-back" href="…">` in `type-label` 600
  `muted`, 6px gap, the `arrow` icon at 14px rotated 180° so
  it points left, `aria-hidden`. Hover brightens the label to
  `text` and the icon to `accent`. It takes 10px of space
  below it. A view one level deep has no back link; a view
  reached from another view names where back goes in words:
  "Kembali ke Papan".
- `.ph-eyebrow`: `type-eyebrow` in `accent`, uppercase,
  margin 0 0 8px — "SPRINT 14 · 2–13 NOV 2026". Short,
  dot-separated facts only, never a sentence. A head with no
  eyebrow starts at the title.
- `.ph-title`: the view's one `h1`, `type-display` (Instrument
  Serif, `clamp(38px, 6vw, 60px)`, line-height 1), margin 0.
  The product noun goes in `<em>` to turn it `accent`:
  "Peluncuran <em>Kasir Pro</em>". Exactly one `h1` per page —
  the component's first rule.
- `.ph-sub`: `type-body` in `muted`, `max-width: 46ch`, margin
  12px 0 0. One plain sentence saying what the view is for:
  "Satu papan untuk semua kartu sprint ini." A head with no
  sub omits the line; it never renders empty.
- `.ph-meta`: mono 11.5px `faint`, margin 10px 0 0, uppercase
  with .12em tracking — "24 KARTU · 6 ANGGOTA · TERAKHIR
  DIUBAH 20:58". Facts about the view, dot-separated, in a
  fixed order: counts first, then the last change. A head with
  no meta omits the line.
- `.ph-actions`: the right column — flex, 8px gap, wrapping,
  `margin-left: auto`. At most one `.v-obsidian-btn` in it
  (one gold button per view); everything else is `.btn-2` or
  quiet. A head with no actions omits the slot entirely, and
  the title column then takes the full width.
- `.ph-compact`: the compact form for a detail or nested view
  — the title drops to `type-modal-title` (24px/1.25/700, Plus
  Jakarta Sans), `margin-bottom: 16px`, no sub (a compact head
  never carries one), meta margin-top 6px. The eyebrow stays;
  it is what keeps a small head from reading as a section
  title.

**Behaviour:** the head is static — it shows the view, it never
owns it. The actions are the consumer's buttons with the
consumer's handlers; the back link is the consumer's href. The
preview wires the primary action to the status line so the click
is checkable ("Aksi terakhir: Kartu baru"). Nothing in the head
animates on its own; the title never morphs, the meta never
rolls — a head that moves on load is a view that cannot settle.

**Icons:** the 17-icon set only, no new drawings. The one icon
in the component is the back link's `arrow`, rotated 180° to
point left.

**Consumer provides:** the eyebrow text (or none), the title
text with the `<em>` noun, the sub text (or none), the meta
segments in order (or none), the actions in order with the
primary action last (rightmost), and the back href (or none).
The head shows state and never owns it.

**Accessibility:** the title is the page's single `h1`; the
eyebrow, the sub, and the meta are plain `<p>` elements, never
headings; the back link is a real `<a>` whose text names the
destination; the icon is `aria-hidden="true"` because the text
already names the action; the status line is a `role="status"`
live region. Focus is `:focus-visible` as a 2px solid `accent`
outline at 2px offset around the back link (buttons carry the
global rule). Under `prefers-reduced-motion: reduce` there is
nothing to resolve — the head has no motion of its own.

**Responsive:** below 760px the actions drop below the title
column (the head wraps, `.ph-actions` takes the full width)
and the head's bottom margin drops to 16px. The title's fluid
clamp already shrinks it; the meta wraps.

**Do not:** put two `h1` elements on a page — a second head is
a section title (`type-block-title`), not a PageHead; put more
than one gold button in the actions — one gold button per view;
put a search, a toolbar, or FilterBar inside the head — filters
sit below the head; put the head inside a surface, a modal, or
a drawer — it sits on `bg` ground at the top of the view;
write a sentence in the eyebrow or the meta — short
dot-separated facts; render an empty sub or meta line — omit,
never leave blank; or use the display title for anything but
the view title.
