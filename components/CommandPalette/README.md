# CommandPalette

Keyboard-first quick-action overlay, opened with Ctrl K, for the
one moment the pointer is too slow — jump to a card, run an
action, switch a view, without leaving the keyboard. No component
owned it: Kbd already documents the "Ctrl K" hint inside Input's
search, Menu owns the listbox fragments and Modal owns the
centred dialog, but the palette that the shortcut opens had no
pattern of its own, so each surface that wanted quick actions
would have improvised its own panel, grouping, and keyboard
handling.

- `.palette`: the panel. Fixed, top-anchored (`top: 12vh`),
  centred, 560px wide, `max-width: calc(100vw - 32px)` so it
  never covers the whole screen on a phone, `max-height:
  calc(100dvh - 160px)` with only the list scrolling. Obsidian
  surface material with `shadow-modal`, a 1px `surface-line`
  border, `radius-18` — a floating panel, not a page edge like
  Drawer and not a centred dialog growing out of a card like
  Modal.
- `.palette-lg`: 640px, for a palette that also shows card meta
  (sprint, due date) on each result row.
- `.palette-backdrop`: the dim behind it, `backdrop` token,
  fixed inset 0. Clicking it closes the palette.
- `.palette-input`: the search row, 52px tall — a 16px `search`
  icon in `muted`, a borderless input (`type-body`, `text`,
  placeholder "Cari perintah atau kartu" in `faint`), and a
  trailing Kbd "Esc" hint. A 1px `line` rule separates it from
  the list. The input never shows a focus outline of its own;
  the panel edge carries the focus.
- `.palette-list`: the scrollable result list, 8px padding.
  Groups (`.palette-group`) carry an overline head
  (`.palette-group-head`, `type-overline` in `faint`: "AKSI",
  "KARTU", "MENUJU") above their rows, the same section rhythm
  as Modal's `.m-sec` and Drawer's `.drawer-sec`.
- `.palette-item`: one result, a 40px row, `radius-10`, leading
  16px icon in `muted`, a `type-label` label in `text`, and a
  trailing mono 11.5px `faint` meta ("Sprint 14", "12 Nov") or
  a Kbd hint ("Ctrl K"). The active row (`.is-active`) takes
  `item-hover-fill` and an `item-hover-line` border — the same
  selection treatment as a selected Menu item — with its icon
  in `text`. No gold on rows: gold stays on the one primary
  action, and a palette has none.
- `.palette-foot`: the pinned bottom bar, a 1px `line` rule on
  top, 12px padding, the keyboard hints in mono 11px `faint`
  with Kbd caps — "↑↓ Pindah", "Enter Jalankan", "Esc Tutup".
  The foot never scrolls and holds no buttons.
- `.palette-empty`: the no-result state, centred, 48px padding
  — "Tidak ada hasil." with "Coba kata lain." below it in
  `faint`, the EmptyState voice inline. A group with no
  matching item hides whole; when nothing matches, the empty
  state replaces the list.

**Motion:** the panel enters on Honey Bubble timing
(`--hb-dur` / `--hb-ease`), starting 10px up at scale .98
with `--hb-blur` and sharpening as it lands; the backdrop
fades in on Dark Luxe timing. Close reverses on `--dl-exit`.
The list does not re-animate on filter — rows appear and
vanish instantly as the query changes, and the active row
scrolls into view. Under `prefers-reduced-motion: reduce`
the enter and the blur resolve instantly.

**Behaviour:** Ctrl K (or Cmd K) opens the palette from
anywhere and focuses the input; typing filters every group
at once. ArrowUp / ArrowDown move the active row and wrap
at the ends, Enter runs the active action and closes the
palette, Escape closes it without running anything. Focus
moves into the input on open and returns to the opener on
close. One palette open at a time — opening a second closes
the first. The palette never asks "yakin" and never holds a
form: an action that needs input opens the view that owns
it, and the palette closes first.

**Consumer provides:** the trigger (or the global Ctrl K
binding), the groups and their items, and what each action
does. The palette owns the frame, the filter, the keyboard
handling, and the focus; the consumer owns the actions.

**Accessibility:** the panel is `role="dialog"` with
`aria-modal="true"` and `aria-label="Perintah cepat"`. The
input is `role="combobox"` with `aria-expanded` in sync,
`aria-controls` pointing at the list, and
`aria-activedescendant` pointing at the active option. The
list is `role="listbox"`, groups are `role="group"` labelled
by their head, items are `role="option"` with
`aria-selected` on the active one. Icons, meta, and Kbd
hints are `aria-hidden="true"` because the label already
names the action or the card in words. Under
`prefers-reduced-motion: reduce` the enter and blur resolve
instantly and focus still moves as above.

**Do not:** use for a form, a detail view, or a confirm —
that is Modal, Drawer, or a confirmed button; put a primary
button or any other control in the foot; show more than
about eight items without grouping them; let the list grow
past its max height (it scrolls); use the gold gradient on
rows or on the active row; or keep two palettes open at
once.
