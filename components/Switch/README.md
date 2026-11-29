# Switch

An on/off setting that applies immediately.

- `button.switch[role=switch][aria-checked]` — 44×26 track, `radius-full`. Off: `fill-hover` track, 14% white border, a 20px `text` thumb with `shadow-thumb`. On: gold-gradient track with `gold-edge`, thumb turns `on-gold` and slides 18px on `--hb-ease-pop` (it overshoots, then settles).
- Wrap in `.switch-row` with a label span (13px `text-soft`) and point `aria-labelledby` at it. The label states the “on” outcome as a sentence: “Buka Board setelah kartu dibuat”.

**Consumer provides:** label, state, handler.
