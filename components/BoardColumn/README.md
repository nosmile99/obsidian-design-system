# BoardColumn

One status lane of the board, with its count and an inline composer.

**Anatomy** (`section.col.v-obsidian-surface`, padding 14×12×12, 10px gap):
- `.col-head` — status `.dot` (`tone-backlog|doing|blocked|done`), `h2.col-title` (`type-column-title`, Space Grotesk 14/600), a count `Badge` with a `Roller` (hidden at 0), `.sp`, and a 30px `.btn-2.col-add` plus button.
- `.col-body` — the `KanbanCard`s, 10px apart, min-height 76px. When empty it shows `.col-empty`: a dashed `line-chip` box, `faint` 12px “Kosong. Seret kartu ke sini.”
- `.col-foot` — `.add-card` ghost button “Tambah kartu”. It vanishes into a `.composer` (item-styled form: auto-growing textarea, gold “Tambah kartu” + “Batal”). Enter submits, Shift+Enter breaks a line, Escape closes. On submit the button turns `.is-confirmed` and morphs to “Ditambahkan” for 1600ms.

**Board:** four columns in a grid (`repeat(4, minmax(262px,1fr))`, 16px gap); under 760px they become 84vw snap-scrolling lanes. Columns animate their height on the Honey Bubble curve whenever cards enter or leave.

**Consumer provides:** status id + name, the cards, add/move handlers.
