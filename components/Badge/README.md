# Badge

Small amber count chips: column counts, thread counts, the Aktivitas count.

- `.badge.font-mono-tech` — 22px tall, padding 0 8px, `amber-fill` ground, `gold-pale` digits 12px/700, 1px `amber-line`, `radius-8`.
- Put the number in a `.roller` driven by `Obsidian.Roller` so digits roll instead of swapping; call `Obsidian.pop(badge)` when the value changes.
- At zero, hide the badge with `Obsidian.toggleShown(badge, false)` rather than showing “0” (column counts do this).

**Consumer provides:** the count. Numbers only — words go in a `Tag` or `StatusPill`.
