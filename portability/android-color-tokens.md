# Android color token mapping

How the Obsidian color tokens are named and valued on
Android, so the signature survives the platform change:
near-black ground, gold as light not paint, one dark theme.
This file is a mapping, not an implementation. Nothing here
is applied to any Android project automatically; a project
adopts it on Ryuki's word, the same gate as every port.

Source of truth stays `tokens.json` (color set, 50 tokens).
If a value changes there, this table changes in the same
iteration; the Android names never change, because call
sites will depend on them.

## Naming

One token, three spellings, the token name is the identity:

- Web: kebab-case custom property, `var(--surface-line)`.
- Compose: PascalCase on one object,
  `ObsidianColors.SurfaceLine`. No Material color roles are
  renamed onto these; `primary` is not `accent`, because
  gold is light for one action, not a theme primary that
  every component may spend.
- Views: snake_case resource with the `obsidian_` prefix,
  `@color/obsidian_surface_line`, so the tokens never
  collide with app or library colors.

## Value conversion

Web writes alpha last (`#RRGGBBAA`); Android writes alpha
first (`#AARRGGBB`). 20 of the 50 tokens carry alpha, and
copying one across unconverted silently swaps the color
with its transparency: `surface-line` is `#e5c15840` on
the web and `0x40E5C158` on Android, gold at 25 percent,
not a blue-grey at 88 percent. Opaque tokens gain an `FF`
alpha. Compose takes the value as `Color(0xAARRGGBB)`;
Views takes it as a `#AARRGGBB` color resource. The table
below is already converted; nobody converts by hand.

## The mapping

| Token | Web | Compose | Views resource | Android value |
| --- | --- | --- | --- | --- |
| `bg` | `#08090c` | `ObsidianColors.Bg` | `obsidian_bg` | `0xFF08090C` |
| `text` | `#f4f4f6` | `ObsidianColors.Text` | `obsidian_text` | `0xFFF4F4F6` |
| `text-soft` | `#d5d7df` | `ObsidianColors.TextSoft` | `obsidian_text_soft` | `0xFFD5D7DF` |
| `text-dim` | `#c7c9d3` | `ObsidianColors.TextDim` | `obsidian_text_dim` | `0xFFC7C9D3` |
| `muted` | `#9a9dab` | `ObsidianColors.Muted` | `obsidian_muted` | `0xFF9A9DAB` |
| `faint` | `#8d909e` | `ObsidianColors.Faint` | `obsidian_faint` | `0xFF8D909E` |
| `accent` | `#e5c158` | `ObsidianColors.Accent` | `obsidian_accent` | `0xFFE5C158` |
| `accent-ink` | `#08090c` | `ObsidianColors.AccentInk` | `obsidian_accent_ink` | `0xFF08090C` |
| `gold-light` | `#f0d27a` | `ObsidianColors.GoldLight` | `obsidian_gold_light` | `0xFFF0D27A` |
| `gold-deep` | `#c99e32` | `ObsidianColors.GoldDeep` | `obsidian_gold_deep` | `0xFFC99E32` |
| `on-gold` | `#0d0e12` | `ObsidianColors.OnGold` | `obsidian_on_gold` | `0xFF0D0E12` |
| `gold-pale` | `#fde68a` | `ObsidianColors.GoldPale` | `obsidian_gold_pale` | `0xFFFDE68A` |
| `gold-edge` | `#fff3c999` | `ObsidianColors.GoldEdge` | `obsidian_gold_edge` | `0x99FFF3C9` |
| `amber-fill` | `#fbbf2426` | `ObsidianColors.AmberFill` | `obsidian_amber_fill` | `0x26FBBF24` |
| `amber-line` | `#fbbf244d` | `ObsidianColors.AmberLine` | `obsidian_amber_line` | `0x4DFBBF24` |
| `surface-top` | `#1e2028` | `ObsidianColors.SurfaceTop` | `obsidian_surface_top` | `0xFF1E2028` |
| `surface-bottom` | `#0e1015` | `ObsidianColors.SurfaceBottom` | `obsidian_surface_bottom` | `0xFF0E1015` |
| `surface-line` | `#e5c15840` | `ObsidianColors.SurfaceLine` | `obsidian_surface_line` | `0x40E5C158` |
| `item-top` | `#ffffff0d` | `ObsidianColors.ItemTop` | `obsidian_item_top` | `0x0DFFFFFF` |
| `item-bottom` | `#ffffff05` | `ObsidianColors.ItemBottom` | `obsidian_item_bottom` | `0x05FFFFFF` |
| `item-hover-line` | `#e5c15866` | `ObsidianColors.ItemHoverLine` | `obsidian_item_hover_line` | `0x66E5C158` |
| `item-hover-fill` | `#e5c1580f` | `ObsidianColors.ItemHoverFill` | `obsidian_item_hover_fill` | `0x0FE5C158` |
| `fill` | `#ffffff0a` | `ObsidianColors.Fill` | `obsidian_fill` | `0x0AFFFFFF` |
| `fill-hover` | `#ffffff1a` | `ObsidianColors.FillHover` | `obsidian_fill_hover` | `0x1AFFFFFF` |
| `line` | `#ffffff14` | `ObsidianColors.Line` | `obsidian_line` | `0x14FFFFFF` |
| `line-strong` | `#ffffff1a` | `ObsidianColors.LineStrong` | `obsidian_line_strong` | `0x1AFFFFFF` |
| `line-chip` | `#ffffff1f` | `ObsidianColors.LineChip` | `obsidian_line_chip` | `0x1FFFFFFF` |
| `focus-line` | `#e5c15880` | `ObsidianColors.FocusLine` | `obsidian_focus_line` | `0x80E5C158` |
| `topbar-fill` | `#08090ce0` | `ObsidianColors.TopbarFill` | `obsidian_topbar_fill` | `0xE008090C` |
| `backdrop` | `#040508bd` | `ObsidianColors.Backdrop` | `obsidian_backdrop` | `0xBD040508` |
| `option-fill` | `#14161c` | `ObsidianColors.OptionFill` | `obsidian_option_fill` | `0xFF14161C` |
| `lens-top` | `#ffffff` | `ObsidianColors.LensTop` | `obsidian_lens_top` | `0xFFFFFFFF` |
| `lens-bottom` | `#e9eaef` | `ObsidianColors.LensBottom` | `obsidian_lens_bottom` | `0xFFE9EAEF` |
| `glow-gold` | `#e5c15817` | `ObsidianColors.GlowGold` | `obsidian_glow_gold` | `0x17E5C158` |
| `glow-blue` | `#6e82ff0d` | `ObsidianColors.GlowBlue` | `obsidian_glow_blue` | `0x0D6E82FF` |
| `danger` | `#fca5a5` | `ObsidianColors.Danger` | `obsidian_danger` | `0xFFFCA5A5` |
| `danger-line` | `#f8717159` | `ObsidianColors.DangerLine` | `obsidian_danger_line` | `0x59F87171` |
| `error-line` | `#f87171b3` | `ObsidianColors.ErrorLine` | `obsidian_error_line` | `0xB3F87171` |
| `success-light` | `#6ee7b7` | `ObsidianColors.SuccessLight` | `obsidian_success_light` | `0xFF6EE7B7` |
| `success-deep` | `#10b981` | `ObsidianColors.SuccessDeep` | `obsidian_success_deep` | `0xFF10B981` |
| `success-edge` | `#a7f3d0` | `ObsidianColors.SuccessEdge` | `obsidian_success_edge` | `0xFFA7F3D0` |
| `status-backlog` | `#a1a8bb` | `ObsidianColors.StatusBacklog` | `obsidian_status_backlog` | `0xFFA1A8BB` |
| `status-doing` | `#72abff` | `ObsidianColors.StatusDoing` | `obsidian_status_doing` | `0xFF72ABFF` |
| `status-blocked` | `#ff8282` | `ObsidianColors.StatusBlocked` | `obsidian_status_blocked` | `0xFFFF8282` |
| `status-done` | `#34d399` | `ObsidianColors.StatusDone` | `obsidian_status_done` | `0xFF34D399` |
| `label-dev` | `#7db2ff` | `ObsidianColors.LabelDev` | `obsidian_label_dev` | `0xFF7DB2FF` |
| `label-desain` | `#b79bff` | `ObsidianColors.LabelDesain` | `obsidian_label_desain` | `0xFFB79BFF` |
| `label-riset` | `#f1d36b` | `ObsidianColors.LabelRiset` | `obsidian_label_riset` | `0xFFF1D36B` |
| `label-konten` | `#ff9db5` | `ObsidianColors.LabelKonten` | `obsidian_label_konten` | `0xFFFF9DB5` |
| `label-docs` | `#6ee7b7` | `ObsidianColors.LabelDocs` | `obsidian_label_docs` | `0xFF6EE7B7` |

## Fills built from stops

Gradients are not tokens; they are recipes over the stops
above, and the recipes travel with the stops:

- Gold gradient: `gold-light` to `gold-deep`, CSS 135deg
  (top-left to bottom-right). Compose:
  `Brush.linearGradient` from the top-left corner to the
  bottom-right. Views: `android:angle="315"`. The
  confirmed green (`success-light` to `success-deep`) uses
  the same direction. Text on either fill is `on-gold`,
  never white.
- Surface: radial, `surface-top` at 0 percent to
  `surface-bottom` at 70 percent, centred at 50 percent
  across and 0 percent down, radius 120 percent of the
  surface. Compose: `Brush.radialGradient` with that
  centre and stops. Views has no percentage centre, so a
  Views surface uses a shape drawable with
  `android:gradientRadius` set per surface size, or falls
  back to flat `surface-bottom` with the `surface-line`
  border; never a linear substitute, the light comes from
  above, not from a side.
- Item: linear, `item-top` to `item-bottom`, top to
  bottom. Views: `android:angle="270"`.
- Lens: `lens-top` to `lens-bottom`, top to bottom, the
  segmented control only.
- Page glow: `glow-gold` top-left, `glow-blue` top-right,
  radial to transparent. Ambient only; `glow-blue` is
  never a UI color on Android either.

## Tone tints

Status and label tints are `color-mix()` on the web: the
tone at 12 to 14 percent for the fill, 30 to 35 percent
for the border. Android has no `color-mix`, and none is
needed: a tint is the tone color with its alpha replaced,
`ObsidianColors.StatusDone.copy(alpha = 0.14f)` in
Compose. In Views, precompute one resource per tone and
step, alpha byte `round(percent * 255)`, named after the
tone (`obsidian_status_done_tint`, `..._line`). The tone
itself still appears only as dots, tags, and pills, never
as a large fill.

## Rules that travel

- Dark only, one set. There is no light variant and no
  `values-night` split; the same values serve both system
  modes, and the app declares a dark theme so system
  surfaces (dialogs, keyboards, scrollbars) do not arrive
  light around it.
- Dynamic color stays off. Material You would recolor the
  gold from the user's wallpaper; the gold is the
  signature, so the palette is fixed.
- Gold is light, not paint: one gold fill per view, the
  rest is hairlines, dots, and text in `accent` or
  `gold-pale`. Quiet controls keep the amber outline:
  `fill` ground, `amber-line` border, `gold-pale` text.
- Contrast carries over unchanged, because the values and
  the grounds they sit on are the same: `text` 18:1,
  `muted` 7.4:1, `accent` 11.5:1 on `bg`, `on-gold` 7.7:1
  on `gold-deep`, every status pill and label tag at
  least 4.6:1 on its own tint. A token used on a ground
  it was not checked on is a new pairing and gets checked
  before it ships, on Android as on the web.
- Call sites name tokens, never hex. A hex literal in a
  layout or a composable is a token that escaped.

## Not in this mapping

Type, spacing, radius, shadow, and motion are separate
token sets and separate mapping steps. Shadow needs its
own decision, because Android elevation is a single
shadow where Obsidian depth is a black drop plus a 1px
white inner highlight; that mapping is not improvised
here. Component behaviour does not travel by token: a
component is ported by its README, not by this table.
