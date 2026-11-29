# StatusPill

A card's column as a pill: dot + word in the column tone.

- `.pill` (static) or `.status-btn` (opens the move menu in the table) + `tone-backlog|doing|blocked|done`. Padding 4×11 (9 left), `radius-full`, 12px/700; tone at 12% fill and 35% border.
- Inside: `.dot` then the word. On `.status-btn` the word is a `.ml` so it morphs when the status changes.
- The four columns, in order: Backlog (`status-backlog`), In Progress (`status-doing`), Blocked (`status-blocked`), Done (`status-done`). Column names stay in English, as in the source.

**Contrast:** every pill's text is ≥4.6:1 on its own tint. The word always rides with the dot, so color is never the only signal.
