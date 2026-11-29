# TopBar

The sticky app header: mark, name, breadcrumb, view switcher, one primary action.

- `header.topbar` — sticky, `z-topbar`, padding 12×28, 14px gap, `topbar-fill` ground with a 1px `surface-line` bottom rule.
- `.brand` — `.logo` (30px `accent` tile, `radius-9`, a ◆ U+25C6 glyph 15px/700 in `accent-ink`), `.brand-name` (`type-brand`, Space Grotesk 16/700), `.crumb` (mono 12px `faint`, “/ sprint-14”).
- `SegmentedControl` 18px after the brand; `.top-actions` pushed right with the one gold button (“Kartu baru”, `plus` icon).
- Under 760px: padding 10×16, name and crumb hide, the button keeps only its icon.

The mark is typographic — a diamond glyph on a gold tile. There is no drawn logo file.
