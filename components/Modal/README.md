# Modal

Card detail. It grows out of the card that was clicked and shrinks back into it.

**Anatomy** (`.modal.v-obsidian-surface`, `role=dialog`, `aria-modal`, max 680px wide, `radius-18`, `shadow-modal`, over a `backdrop`):
- `.m-top` — the card's `Tag`s and a `.btn-2.icon-btn.m-close` (×).
- `h2.m-title` — `type-modal-title` (24/1.25/700), `contenteditable`; Enter commits, empty reverts.
- `.props` — rows of `.prop` (116px key column): `.pk` icon + key in `muted` 13px (Status, Pemilik, Tenggat, Label), `.pv` value (`StatusPill`, `Avatar` + name, date, `Tag`s). Missing values read “Belum diatur” / “Tanpa label” in `faint`.
- `.m-sec` Deskripsi — `.m-desc` auto-growing textarea (84–240px).
- `.m-sec` `Checklist`.
- `.m-actions` — top `line` rule; “Pindahkan ke” + a `Chip` per other column; `.sp`; `.btn-2.danger.btn-sm` Hapus.

**Motion:** the frame animates left/top/width/height and radius 12→18px from the card's rect on `--hb-ease` for `--hb-dur`, sharpening from `--hb-blur`; the title and tags fly from their spots on the card; a blurred ghost of the card fades out inside it. Only then do the details (`.m-detail`) appear, staggered at half the stagger step. Close reverses: details vanish, frame flies home, card fades back in. Escape, backdrop click and × all close.

**Consumer provides:** the card, its source element (for the flight), move/delete handlers.
