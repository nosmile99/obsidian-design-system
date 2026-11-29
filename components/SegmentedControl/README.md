# SegmentedControl

The view switcher (Board / Tabel / Komponen). A white lens slides under the chosen segment and the labels it covers turn `on-gold` frame by frame.

**Markup:** `.seg` (role tablist) → `.seg-lens` → the `.seg-btn` buttons (role tab) → `.seg-ink` holding a dark copy of every label. `Obsidian.segmented(el, onChange)` positions the lens, clips the ink layer to the lens on every animation frame, and handles press swell on both copies.

- Track: `fill`, 1px accent at 20%, padding 4px, `radius-14`. Segment: 8×18 padding, 13px/600, `text-dim`, white on hover.
- Lens: `lens-top → lens-bottom`, `shadow-lens`, `radius-10`; it travels on `--hb-ease` for `--hb-dur`, so it overshoots slightly and settles.

**Consumer provides:** 2–4 short labels (keep the ink copy identical), the change handler. Use for switching views of the same data, not for navigation between pages.
