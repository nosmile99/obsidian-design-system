# Reaction

A row of toggleable reaction pills under a comment or on a card:
one tap says "aku juga" without writing a reply. It exists for
the one case CommentThread's inline like does not cover: the
grouped, multi-kind reaction — two kinds side by side, each with
its count and its names, plus a way to add a kind that is not
there yet. The like inside a comment is one button for one
kind; Reaction is the row that holds every kind an object has,
and the menu that adds one.

The system defines exactly two kinds, both from the 17-icon
set: **Suka** (`heart`) and **Setuju** (`check`). No custom
kinds, no third icon, no free text — a reaction is a tap, not a
message, so the row never grows past two pills and the add
button.

- `.reacts`: the row, flex, 6px gap, wrapping. It sits under
  the comment text or in the card meta, never inside a button
  or a link.
- `.react`: one kind, a real `<button type="button">` —
  `fill` ground, 1px `line-chip`, `radius-full`, padding 4px
  10px, 6px gap, the icon at 14px in `muted` and the count in
  mono 12px/600 `text-dim`. Hover takes `item-hover-fill`
  with an `item-hover-line` border and the label brightens to
  `text`.
- `.react.is-mine`: your reaction — the gold gradient with
  `on-gold` icon and count and a `gold-edge` border, the same
  selected treatment as Chip. A pressed pill stays legible on
  hover (no hover override).
- `.react-count`: the count, a `Roller` host, so a change
  rolls the digit instead of swapping it.
- `.react-add`: the add pill, a dashed `line-chip` border,
  the `plus` icon at 14px and the label "Tambah reaksi" in
  `muted`. It opens the kind menu; it is not a reaction
  itself.
- `.react-menu`: the kind menu, a `.menu.v-obsidian-surface`
  placed with `Obsidian.popover` 6px below the add pill,
  flipping above on overflow. Two `.menu-item` rows — Suka,
  Setuju — each with its icon, its name, and a trailing
  `check` in `accent` while it is yours.
- `.react-status`: the row summary, mono 12px `faint`,
  `role="status"` — "3 suka · 2 setuju", "1 suka", "Belum
  ada reaksi" while empty.
- A kind with zero reactions is not rendered: un-reacting the
  last reactor removes the pill with `Obsidian.vanish` on
  Dark Luxe timing, and the add menu can bring it back.
- `.reacts.is-disabled`: `muted`, pills `disabled`, the add
  pill `disabled`, reason in the note slot, "Terkunci ·
  butuh paket tim". A disabled row never toggles and never
  opens the menu.

**Behaviour:** clicking a pill toggles your reaction for that
kind — the count rolls up or down, the icon pops on Dark Luxe
timing, `aria-pressed` flips, and the status morphs. Clicking
a kind in the menu toggles your reaction for that kind and
closes the menu, the same confirm shape as ColorPicker's
option pick: picking a kind you already have removes your
reaction; picking one you do not have adds it, and if the kind
was not on the row it enters with `Obsidian.appear` (Honey
Bubble enter, brief gold glow). Escape or an outside click
closes the menu without picking, and focus returns to the add
pill.

**Consumer provides:** the reactions in kind order — each
`{kind, count, mine, names}` where `names` lists the reactors
newest first, starting with "Kamu" when it is yours — and the
toggle handler. The consumer owns the counts: the component
shows state and never owns it.

**Accessibility:** each pill is a real `<button>` with
`aria-pressed` in sync and an `aria-label` naming the kind,
the count, the reactors, and your state in words — "Suka, 3
reaksi, Kamu, Aulia, dan 1 lainnya, kamu sudah menyukai" —
kept in sync when the state changes. Names are written out
(one name, two joined with "dan", three or more as "Aulia,
Bagas, dan 1 lainnya"), so the count never has to be read off
colour or position. The status is a `role="status"` live
region; the menu is a `role="menu"` with `menuitem` rows, and
focus is `:focus-visible` as a 2px solid `accent` outline at
2px offset around each pill and each menu item. Under
`prefers-reduced-motion: reduce` the roll, the pop, the
enter, the vanish, and the morph resolve instantly.

**Do not:** use the row for voting or polling (that is a form,
not a reaction); add a third kind or a custom icon; put a
reaction pill inside a KanbanCard's click target — the row
sits below the card body, outside the button that opens it;
show a zero-count kind; or render the row as plain text with
no toggle.
