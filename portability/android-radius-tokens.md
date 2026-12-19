# Android radius token mapping

How the Obsidian radius tokens are named and valued on
Android, so the nested corners survive the platform
change: the 18dp surface, the 12dp item inside it, the
10dp control inside that, and the fully round chip, pill,
and switch. This file is a mapping, not an
implementation. Nothing here is applied to any Android
project automatically; a project adopts it on Ryuki's
word, the same gate as every port.

Source of truth stays `tokens.json` (radius set, 9
tokens). If a value changes there, this table changes in
the same iteration; the Android names never change,
because call sites will depend on them. Color, type, and
spacing naming and values are the previous steps,
`portability/android-color-tokens.md`,
`portability/android-type-tokens.md`, and
`portability/android-spacing-tokens.md`.

## Naming

One token, three spellings, the token name is the
identity:

- Web: kebab-case custom property, `var(--radius-12)`.
- Compose: PascalCase on one object,
  `ObsidianRadius.Radius12`, a `Dp` used as
  `RoundedCornerShape(ObsidianRadius.Radius12)`. No
  Material shape scale is renamed onto these, because
  Material's extra-small to extra-large steps would
  collapse 9, 10, and 11 into one bucket, and those
  three steps are where the small controls are told
  apart.
- Views: snake_case dimension resource with the
  `obsidian_` prefix, `@dimen/obsidian_radius_12`,
  referenced from a shape drawable's corner radius, so
  the tokens never collide with app or library
  dimensions.

The number stays in the name on every platform, as it
does for spacing: a call site reads as the corner it
creates, and a renamed step (`RadiusMd`) would hide the
one fact a radius token exists to state. The one token
with no number, `radius-full`, keeps its word in every
spelling, because it is not a distance at all, as the
next section says.

## Value conversion

Radius converts from px to dp with the number unchanged:
`radius-12` is 12px on the web and 12dp on Android. CSS
px and dp are both density-independent units, so the
corner is the same size on any screen, and no density
bucket gets its own copy of the table.

The same two unit traps as spacing apply, for the same
reasons:

- Never sp. A corner that grows with the user's font-size
  setting rounds a control the layout did not grow, and
  at a large font scale a 12sp radius on a 38dp field is
  a capsule nobody specified. Font scale is answered by
  wrapping and minimum heights, as the type mapping says,
  never by inflating corners.
- Never raw px. A pixel radius in code is a
  physical-pixel distance: on a high-density phone it
  renders at a third of the intended size, and the
  surface corner quietly squares off. Radii computed in
  code convert through dp, not through a density
  multiplier written by hand.

`radius-full` does not convert as a number. The web value
999px means "round the ends completely": the effective
radius is half the element's height, whatever that height
is. Copying 999 into a dp field happens to look right
only because Android clamps an oversized corner, and it
breaks the moment the value is read back, compared, or
animated. So `radius-full` maps to a percentage, not a
distance:

- Compose: `RoundedCornerShape(percent = 50)`, named
  `ObsidianRadius.Full`. A square element that must be a
  circle, the avatar and the switch thumb, uses
  `CircleShape`, which is the same rule stated for a
  square; a pill-shaped element, the chip, the status
  pill, and the switch track, uses the 50 percent shape,
  because its width is not its height.
- Views: a shape drawable with a corner radius far above
  any height the element will take, declared once as
  `@dimen/obsidian_radius_full` at 999dp and referenced,
  never retyped per drawable. Views has no percentage
  corner, so the clamped oversize is the honest spelling,
  and keeping it in one resource keeps the clamp in one
  place.

## The mapping

| Token | Web | Android | Compose | Views resource | Used for |
| --- | --- | --- | --- | --- | --- |
| `radius-6` | 6px | 6dp | `ObsidianRadius.Radius6` | `obsidian_radius_6` | Checkbox, drag grip |
| `radius-8` | 8px | 8dp | `ObsidianRadius.Radius8` | `obsidian_radius_8` | Badges, tags, link buttons, editable title |
| `radius-9` | 9px | 9dp | `ObsidianRadius.Radius9` | `obsidian_radius_9` | Logo tile, the Pindah (move) button |
| `radius-10` | 10px | 10dp | `ObsidianRadius.Radius10` | `obsidian_radius_10` | Small buttons, segment lens, inputs, calendar days |
| `radius-11` | 11px | 11dp | `ObsidianRadius.Radius11` | `obsidian_radius_11` | 34dp icon buttons |
| `radius-12` | 12px | 12dp | `ObsidianRadius.Radius12` | `obsidian_radius_12` | Buttons, items, search, metric tiles, textareas |
| `radius-14` | 14px | 14dp | `ObsidianRadius.Radius14` | `obsidian_radius_14` | Segmented track, menus and popovers, toasts |
| `radius-18` | 18px | 18dp | `ObsidianRadius.Radius18` | `obsidian_radius_18` | Surfaces: columns, panels, the modal |
| `radius-full` | 999px | 50 percent | `ObsidianRadius.Full` | `obsidian_radius_full` | Chips, status pills, the switch, avatars |

Not every rounded corner is a radius token. The progress
bar's 3dp end, the card bar's 2dp end, and the 8dp status
dot at 50 percent are component geometry: half of a
height the component owns, converted px to dp with the
number unchanged, kept in the component's own spec, and
never promoted into this table. The table holds the
shared corner ladder; a bar's own end is the bar's
business. If a component corner starts appearing across
components, it earns a token in its own iteration, with
a usage line, not by quiet adoption.

## The ladder, and when corners are concentric

The tokens form a ladder that steps down as elements
nest: surface 18, menu and track 14, item and button 12,
small control 10, tag 8, checkbox 6. A port picks the
rung by what the element is, from the table, not by
measuring its parent. A card inside a column is 12
because it is an item, not because 18 minus the column's
14dp side padding says 4; the ladder is a hierarchy of
kinds, and computing it from padding collapses the card
corner to a rounding the source never drew.

One case is arithmetic, and it is the flush case: when an
inner element sits a small, fixed inset inside its
parent's corner, the inner radius is the outer radius
minus the inset, so the two corners run parallel. The
segmented control is the example already in the kit:
track 14, inset 4, lens 10. Where the inset is large or
variable, a column's padding, a modal's 26dp sides, the
arithmetic stops and the ladder takes over: a menu item
inside the 14dp menu keeps the item rung, 12, because it
is an item, not a lens tracing the menu's corner. The
test is whether the inner element's only job is to trace
the outer corner, as a lens does; if it is a thing in
its own right, it takes its rung.

Two corollaries travel with the ladder:

- A border follows the corner it outlines. The 1dp
  hairline is drawn on the same shape as the fill it
  edges, `surface-line` on the 18dp surface shape,
  `line` on the 12dp item shape, never a square border
  behind a rounded fill or a rounded border around a
  square one. In Compose the border and the clip take
  the same `RoundedCornerShape`; in Views the stroke
  lives in the same shape drawable as the corners.
- Content is clipped to the corner it sits in. The modal
  clips its scrolling body to the 18dp shape, a card
  clips its cover to the 12dp shape, so nothing square
  pokes past a rounded edge. A surface that does not
  clip is a surface whose first full-bleed child breaks
  the silhouette, and the break shows exactly where the
  gold hairline is meant to catch the light.

## Rules that travel

- The ladder is the identity as much as the gold is:
  18 over 12 over 10, dense and stepped, never one
  radius for everything. A screen rounded uniformly at
  16dp because a platform default said so is no longer
  Obsidian, however correct its colors are. That
  includes the platform's own surfaces: a bottom sheet,
  a dialog, or a snackbar the app styles itself takes
  the surface or menu rung, 18 or 14, not the framework
  corner it arrived with.
- Corners never shrink a touch target, and a touch target
  never inflates a corner. The spacing mapping's 48dp
  minimum target is invisible geometry around the visual
  tile; a 34dp icon button at `radius-11` centred in a
  48dp target keeps its 11dp corner, and the ripple or
  pressed state is clipped to the tile's shape, not to
  the target's square.
- Call sites name tokens, never raw corners. A `12.dp`
  inside a `RoundedCornerShape` or an
  `android:radius="12dp"` in a drawable is a token that
  escaped, even when the number happens to match; the
  exceptions are the component geometry above, which
  lives in the component spec, and `radius-full`, which
  is a percentage and cannot be typed as a distance.
- A corner that is not in the table and not component
  geometry is a question, not a value. It is answered by
  an existing rung, by the component's spec, or by a new
  token in its own iteration, never by a literal that
  only one screen knows about. In particular, 9 and 11
  are real rungs with real jobs, the logo tile and the
  icon button; rounding them to 8 or 12 to shorten the
  table deletes distinctions the source made on purpose.

## Not in this mapping

Shadow and motion are separate token sets and separate
mapping steps. Shadow still needs its own decision,
because Android elevation is a single shadow where
Obsidian depth is a black drop plus a 1px white inner
highlight; that mapping is not improvised here.
Component behaviour does not travel by token: a
component is ported by its README, not by this table.
