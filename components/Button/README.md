# Button

Gold for the one action the view is for; quiet amber-outlined buttons for everything else.

**Classes**
- `.v-obsidian-btn` — primary. `gold-light → gold-deep` gradient at 135°, `on-gold` label, 1px `gold-edge`, `shadow-gold`, radius `radius-12`, padding 9×16, weight 700. Hover lifts 2px and scales 1.015 with `shadow-gold-hover`. At most one per view or per form.
- `.btn-2` — secondary. `fill` ground, `gold-pale` label, 1px `amber-line`, weight 600, padding 8×14. Hover to `fill-hover`.
- `.btn-2.danger` — destructive: `danger` label and `danger-line` border. Pair with the `trash` icon (“Hapus”).
- `.btn-sm` (6×12, 12.5px, `radius-10`), `.icon-btn` (34×34, `radius-11`, needs `aria-label`), `.btn-move` (the card's “Pindah” button, collapses to its arrow under 310px card width).
- `.is-confirmed` — success state after a save: `success-light → success-deep`, `success-edge`, `shadow-confirm`. Hold it for `--confirm-hold` (1600ms), then revert.

**Behaviour.** Every button swells on press (`scale: var(--hb-swell)`, opacity .86) — fast in on the Dark Luxe curve, back out with the Honey Bubble wobble. Add `.no-swell` to opt out (checkbox-like controls, calendar days). Labels that change go in a `.ml > .ml-cur` span and change through `Obsidian.morph()` — “Simpan perubahan” → “Menyimpan” → “Tersimpan”.

**Consumer provides:** the label (verb first, sentence case, Indonesian: “Tambah kartu”, “Buat kartu”, “Kirim”), an icon from the sprite when it helps, `type`.

Don't put two gold buttons side by side; don't use `.danger` without a confirming context.
