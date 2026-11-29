# Roller

Every number that changes rolls like an odometer: counts, metrics, likes, character counters.

- Markup: an empty `<span class="roller">`; `const r = Obsidian.Roller(span); r.set(n)`.
- One `.rl-col` per digit, exactly 1ch × 1.2em, each holding a strip 9,0…9,0 that slides on `--hb-ease-pop` for `--hb-dur`. Added digits grow in from width 0; dropped digits shrink away. Interrupting mid-roll continues from the current position.
- While the roller is hidden (`display:none` ancestor) it rebuilds instantly — never animate the unseen. Pass `{delay}` to land the roll after a related motion (a card's flight).
- Pair with `Obsidian.pop()` on the number's container for emphasis. Use tabular mono contexts (`font-mono-tech`).

**Consumer provides:** a non-negative integer.
