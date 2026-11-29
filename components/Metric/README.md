# Metric

Sprint numbers in the page head: three mono tiles, the last with a progress bar.

- `dl.metrics` — grid of three (`minmax(112px,auto)`, 10px gap). `.metric`: `fill`, 1px `line-strong`, `radius-12`, padding 12×16.
- `dt` — `type-overline`: mono 10.5px, .14em tracking, `faint`, UPPERCASE (“KARTU”, “SELESAI”, “PROGRESS”).
- `dd` — `type-metric`: mono 30px/600 (24px under 760px). Values are `.roller`s; `pop()` the ones that changed (1.18 scale for the percentage).
- `.pct-sign` 18px `muted`, hidden while the value is 0. `.bar > i` is a 4px gold-gradient bar on a `line` track whose width eases on `--hb-ease`.

**Consumer provides:** label, integer value, optional percentage for the bar.
