# Toast

One-line confirmation at the bottom centre. One at a time — a new toast replaces the old.

- `.toast.v-obsidian-surface` in a fixed `.toasts` stack (bottom 22px, `z-toast`): padding 11×16, 13px/600, `radius-14`, max `min(92vw,520px)`, `role=status` inside an `aria-live=polite` region.
- A leading `.dot` in the tone of what happened: the destination column's status tone for moves, `status-done` for saves, `status-blocked` for deletes, `accent` otherwise.
- Copy is past-tense and short, no punctuation: “Dipindah ke Done”, “Kartu dihapus”, “Perubahan disimpan”, “Kartu ditambahkan, tersembunyi oleh filter”.
- `Obsidian.toast(msg, tone)` appears it on the Dark Luxe enter, holds `--toast-hold` (3200ms), then vanishes.

**Consumer provides:** message and tone. No actions or close buttons inside toasts.
