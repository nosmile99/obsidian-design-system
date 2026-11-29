# Surface

The two materials everything is built from. Use these classes, don't restyle containers by hand.

- `.v-obsidian-surface` — a polished slab: radial gradient `surface-top` (centre-top) → `surface-bottom` at 70%, 1px `surface-line` gold hairline, `shadow-surface` (deep drop + 1px white inner top highlight), `radius-18`, `text` color. For columns, panels, menus, popovers, the modal and toasts.
- `.v-obsidian-item` — a lighter chip of glass inside a surface: vertical gradient `item-top → item-bottom`, 1px `line`, `radius-12`. On hover the border turns `item-hover-line` and the fill `item-hover-fill`. For cards, table rows, menu items, comment bubbles, activity rows, accordion items.
- Items sit only on surfaces (or on `bg`); never nest surface in surface.
- The page itself may carry `.ob-ambient` on `body` for the two faint radial glows (`glow-gold` top-left, `glow-blue` top-right).

**Consumer provides:** padding (columns 14×12, panels 20, modal 24×26) and content.
