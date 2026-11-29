# Input

Text fields: the toolbar search, single-line inputs, auto-growing textareas, with inline validation.

- `.field` — label over control, 6px gap. Label `.m-lab` (`type-field-label`: 12px/700, .02em, `muted`). Pair two with `.field-row` (2 columns, 1 under 760px); `.field-top` puts a counter beside the label.
- `.inp` — 38px, padding 0 12px, `fill`, 1px `line-strong`, `radius-10`, placeholder `faint`, focus border `focus-line` (no glow). Also the base of select and date triggers.
- `.m-desc` — textarea: padding 10×12, `radius-12`, line-height 1.5, 84–240px (56–200 in comment forms); height follows content via the bundle's global auto-grow.
- `.search` — 38px pill-ish box (`radius-12`, min 220px) with a `search` icon in `muted`; focus-within → `focus-line`. Full width under 760px.
- Error: `.inp.is-err` (border `error-line` + 3px red halo) and `.field-err` (12px/600 `danger`) inside a fixed-height `.field-err-wrap` so the form never jumps; show/hide with `toggleShown`. Messages are plain sentences: “Judul wajib diisi.”, “Judul minimal 3 karakter.” Clear the error as soon as the value becomes valid.
- Counters: mono 12px `muted` `.roller` + “/120”.

**Consumer provides:** label, placeholder (an example, “Contoh: Uji refund QRIS”, or “Opsional”), validation rules.
