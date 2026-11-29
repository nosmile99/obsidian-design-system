# Menu

Popover lists: the move menu (“PINDAH KE”) and the custom select.

- `.menu.v-obsidian-surface` — fixed, min-width 190px, padding 8, 4px gap, `radius-14`. Optional `.menu-title` overline (mono 10.5px, .14em, `faint`).
- `.menu-item.v-obsidian-item` — 8×10 padding, 13px/600, leading `.dot` or `Avatar`; `.menu-n` trailing count in mono `faint`. Selected: `.is-selected` (accent-tinted fill, `item-hover-line` border) with a trailing accent `check`.
- `.sel-menu` for selects: 38px rows, 22px avatars, `role=listbox/option`, opens at the trigger's width and focuses the selected option; ArrowUp/Down cycle.
- Trigger for selects: `.inp.sel-btn` with avatar, a `.ml` label (morphs on change) and a `chev` that rotates 90°→−90° when open.
- Place with `Obsidian.popover(menu, anchor)`: 6–8px below the anchor, flips above when it would overflow, appears on the Dark Luxe enter with items staggered at half a step. Close on pick, outside pointerdown, or Escape.

**Consumer provides:** options, the current value, the pick handler.
