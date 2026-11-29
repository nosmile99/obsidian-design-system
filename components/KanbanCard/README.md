# KanbanCard

The unit of work on the board: tags, title, checklist progress, meta row, move button, owner.

**Anatomy** (`article.card.v-obsidian-item`, padding 12×12×10, 8px gap, `tabindex=0`):
1. `.grip` — 22px drag handle, top-right, `faint`, shown on hover/focus (always at .85 on touch). Touch drags start only from the grip.
2. `.tags` — `Tag`s.
3. `h3.card-title` — `type-card-title` (14/1.35/600), wraps anywhere, 18px right padding to clear the grip.
4. `.card-bar > i` — 3px gold bar = checklist done/total. Omit when there is no checklist.
5. `.card-meta` — 11.5px `muted`: `cal` + due (“12 Nov”, a `.ml`), `checksq` + “1/4”, `msg` + comment count; then `.sp`, the `.btn-move` “Pindah” button (absent in Done), and the owner `Avatar`.

**States:** `.is-drag-src` (28% opacity, dashed border) while its ghost (`.drag-ghost`, `shadow-drag`, rotated −1.6°, scale 1.03) follows the pointer; a gold `.drop-line` marks the landing slot. When moved, the card flies in an overlay for `--hb-moved`, squashes on landing (1.05 × .95), neighbours FLIP, the destination column flashes its status tone, counts roll, and a toast says “Dipindah ke <Kolom>”.

**Consumer provides:** title, labels, due, checklist counts, comment count, owner. Click or Enter opens the `Modal`.
