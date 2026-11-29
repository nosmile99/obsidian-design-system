# MorphingLabel

Text that changes in place never jumps: the old words blur out and drift 6px left, the new ones blur in, and the box eases to the new width.

- Markup `<span class="ml"><span class="ml-cur">Text</span></span>`; change with `Obsidian.morph(ml, 'New text')` (pass `false` to set instantly).
- Timing is Dark Luxe: exit `--dl-exit` (137ms), enter `--dl-enter` (175ms), width on `--v-ease`.
- Used for button state labels (“Simpan perubahan” → “Menyimpan” → “Tersimpan”), status pills, due dates, checklist counts, select labels and the calendar month.

**Consumer provides:** the next string.
