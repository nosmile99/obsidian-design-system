# Chip

Pill toggles for filters and small single/multi choices, each led by an 8px tone dot.

- `.chip` — `fill` ground, 1px `line-chip`, `text-dim` label 12.5px/600, padding 6×12, `radius-full`. Hover: white label on a 9% white fill.
- `.chip.is-selected` — the gold gradient with `on-gold` label and `gold-edge`. A selected chip stays legible on hover (no hover override).
- Lead with `<span class="dot tone-…">` — `tone-dev|desain|riset|konten|docs` for labels, `tone-backlog|doing|blocked|done` for columns.
- Multi-select: `aria-pressed`. Single choice (the card form's “Kolom tujuan”): `role="radiogroup"` on the row, `role="radio"` + `aria-checked` on chips.
- When any filter is active, reveal a `.btn-2.btn-sm` “Reset filter” with `Obsidian.toggleShown`.

**Consumer provides:** label text, tone class, selection state and its handler.
