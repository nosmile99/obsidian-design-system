# Tabs

A tab bar that switches between sections of one view: "Detail",
"Aktivitas", "Lampiran" inside a card modal, or "Ringkasan",
"Anggota", "Pengaturan" inside a panel. It exists so a panel
with several sections can show one at a time without growing
taller or opening another view. The selected tab is marked by
a gold underline; the rest of the bar is quiet. Tabs navigate
within a view — they never switch views of the same data (that
is SegmentedControl) and never navigate between pages (that is
Breadcrumb).

- `.tabs` — the bar: `display: flex`, gap 4px, a 1px `line`
  rule along the bottom, `overflow-x: auto` with the scrollbar
  hidden, so a long set of tabs scrolls instead of wrapping.
  One tab bar per panel, placed directly above the panels it
  switches, never floating in the middle of content.
- `.tab` — one tab: a button, padding 10×12, `type-label`
  (13px/600) in `muted`, `radius-10` on the top corners only,
  `white-space: nowrap`. Hover brightens the label to `text`
  and shows a `line-strong` underline. The tab keeps its
  width when selected — only the label colour and the
  underline change — so switching tabs never reflows the bar.
- `.tab[aria-selected="true"]` — the selected tab: label in
  `text`, underline `::after` 2px, the gold gradient
  (`gold-light → gold-deep`, 90°) spanning the full tab
  width, sitting on the bar's bottom rule. No fill, no chip:
  the underline is the whole signal.
- `.tab-count` — an optional count inside a tab: mono 11px
  (`type-mono-meta`) in `faint`, in a `fill` pill with
  `radius-full`, padding 1×6, 6px after the label. It counts
  items in that section ("Aktivitas 12"); it never carries a
  status hue. The count stays `faint` on the selected tab —
  the underline already says which tab is active.
- `.tab[aria-disabled="true"]` — a disabled tab: label in
  `faint`, no hover state, no underline, skipped by keyboard
  navigation. Used for a section that exists but is not
  available yet ("Lampiran" before any file is attached).
- `.tab-panel` — the panel under the bar: padding 16px 0,
  `type-body` in `text-soft`. Only the selected tab's panel
  is shown; the rest carry the `hidden` attribute.

**Behaviour:** selecting a tab sets `aria-selected="true"` on
it, `false` on the rest, moves `tabindex="0"` to it (roving
tabindex, the rest are `-1`), and unhides its panel while
hiding the others. ArrowRight and ArrowLeft move between
tabs and select as they move (automatic activation); Home
and End jump to the first and last tab. The switch itself is
instant — the panel content enters with `Obsidian.appear`,
it does not slide. No JavaScript lives in the component;
the consumer wires the switch, or the preview's small
script shows the pattern.

**Consumer provides:** the tab bar with `role="tablist"`,
each tab with `role="tab"`, `aria-selected`, `aria-controls`
pointing at its panel id, and each panel with
`role="tabpanel"`, `aria-labelledby` pointing back at its
tab, and `tabindex="0"`. Labels are one or two words, in
Indonesian, sentence case ("Detail", "Aktivitas", "Lampiran").

**Accessibility:** the tablist pattern above is the
contract — a screen reader announces the tab, its position,
and its selected state, and the panel it controls. Keyboard
users move with arrows and never have to tab through every
tab to reach the panel. Under `prefers-reduced-motion:
reduce` the panel enter resolves instantly through the
same `--hb-dur` variable. A disabled tab is announced as
disabled and cannot be selected by any input.

**Do not:** use tabs to switch views of the same data (that
is SegmentedControl: Board / Tabel / Komponen); use them
for page navigation (that is Breadcrumb); put more than one
tab bar in a panel; put icons, avatars, or status dots
inside a tab; let a label wrap or run past two words; or
hide the only way to reach a section behind a tab — every
section must also be reachable without the tab bar when it
holds something the user needs to act on.
