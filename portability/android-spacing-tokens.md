# Android spacing token mapping

How the Obsidian spacing tokens are named and valued on
Android, so the rhythm survives the platform change: the
source's own pixel steps, cards padded 12, columns given
14 at the side, the page gutter 28, and nothing snapped
to a grid the source never used. This file is a mapping,
not an implementation. Nothing here is applied to any
Android project automatically; a project adopts it on
Ryuki's word, the same gate as every port.

Source of truth stays `tokens.json` (spacing set, 12
tokens). If a value changes there, this table changes in
the same iteration; the Android names never change,
because call sites will depend on them. Color and type
naming and values are the previous steps,
`portability/android-color-tokens.md` and
`portability/android-type-tokens.md`.

## Naming

One token, three spellings, the token name is the identity:

- Web: kebab-case custom property, `var(--space-12)`.
- Compose: PascalCase on one object,
  `ObsidianSpacing.Space12`, a `Dp`. No Material spacing
  scale is renamed onto these, because Material has no
  scale that holds 6, 10, 14, 18, and 22 as first-class
  steps, and those steps are where Obsidian's density
  lives.
- Views: snake_case dimension resource with the
  `obsidian_` prefix, `@dimen/obsidian_space_12`, so the
  tokens never collide with app or library dimensions.

The number stays in the name on every platform. That is
deliberate: the token name is its value, so a call site
reads as the distance it creates, and a renamed step
(`SpaceMd`) would hide the one fact a spacing token
exists to state.

## Value conversion

Spacing converts from px to dp with the number unchanged:
`space-12` is 12px on the web and 12dp on Android. CSS px
and dp are both density-independent units, so the number
is the distance on any screen, and no density bucket gets
its own copy of the table. A `values-xxhdpi` variant of a
spacing token is a token that escaped.

Two units are traps here, in opposite directions:

- Never sp. Type converted to sp so it follows the user's
  font-size setting; spacing must not. A gutter that grows
  with the font scale squeezes the content it frames, and
  at a large font scale the layout needs its width for
  words, not for wider margins. Font scale is answered by
  wrapping and minimum heights, as the type mapping says,
  never by inflating the space around the text.
- Never raw px. A `12px` dimension or a pixel offset in
  code is a physical-pixel distance: on a high-density
  phone it renders at a third of the intended size, and
  the card padding quietly disappears. The same applies
  to offsets computed in code, which convert through dp,
  not through a density multiplier written by hand.

The steps are not snapped to a 4 or 8 grid on the way
across. 6, 10, 14, 18, and 22 are real steps with real
jobs (tag gaps, the card gap in a column, column side
padding, modal section gaps, the space below a page
head); rounding 14 to 16 and 10 to 8 to please a grid
collapses distinctions the source made on purpose, and
the board stops breathing the way Obsidian breathes.

The 1px hairline is not a spacing token and does not
become one. Borders and dividers are 1dp on Android, the
same visual weight as the web hairline, named by their
color token (`line`, `surface-line`), never by a
`space-1` that does not exist.

## The mapping

| Token | Web | Android | Compose | Views resource | Used for |
| --- | --- | --- | --- | --- | --- |
| `space-4` | 4px | 4dp | `ObsidianSpacing.Space4` | `obsidian_space_4` | Segmented-track padding, icon-to-number gap |
| `space-6` | 6px | 6dp | `ObsidianSpacing.Space6` | `obsidian_space_6` | Gap between tags, checklist rows, table rows |
| `space-8` | 8px | 8dp | `ObsidianSpacing.Space8` | `obsidian_space_8` | Chip gaps, button icon gap, popover offset |
| `space-10` | 10px | 10dp | `ObsidianSpacing.Space10` | `obsidian_space_10` | Gap between cards in a column, metric tiles, props |
| `space-12` | 12px | 12dp | `ObsidianSpacing.Space12` | `obsidian_space_12` | Card padding, toolbar gap, field-row gap |
| `space-14` | 14px | 14dp | `ObsidianSpacing.Space14` | `obsidian_space_14` | Column side padding, row padding, topbar gap |
| `space-16` | 16px | 16dp | `ObsidianSpacing.Space16` | `obsidian_space_16` | Board gap, primary button side padding, phone gutter |
| `space-18` | 18px | 18dp | `ObsidianSpacing.Space18` | `obsidian_space_18` | Between modal sections, below the toolbar |
| `space-20` | 20px | 20dp | `ObsidianSpacing.Space20` | `obsidian_space_20` | Panel and kit block padding |
| `space-22` | 22px | 22dp | `ObsidianSpacing.Space22` | `obsidian_space_22` | Below the page head, toast bottom offset |
| `space-24` | 24px | 24dp | `ObsidianSpacing.Space24` | `obsidian_space_24` | Modal top padding, page-head gap |
| `space-28` | 28px | 28dp | `ObsidianSpacing.Space28` | `obsidian_space_28` | Page and top-bar side padding on wide windows |

Not every distance in a component is a spacing token.
Component dimensions (a 240dp sidebar, a 420dp confirm
dialog, the modal's 26dp side padding, a 36dp row height)
convert px to dp with the number unchanged, stay in the
component's own spec, and are never rounded to the
nearest token and never promoted into this table. The
table holds the shared rhythm; a component's own size is
the component's business. If a component distance starts
appearing across components, it earns a token in its own
iteration, with a usage line, not by quiet adoption.

## A gap has one owner

On the web, sibling gaps are the parent's (`gap` on the
flex or grid container) and margins between blocks
collapse. Android margins do not collapse, and a gap
declared twice is a gap doubled. So every distance has
exactly one owner:

- A repeated gap between siblings belongs to the parent:
  `Arrangement.spacedBy(ObsidianSpacing.Space10)` in
  Compose, an item decoration or divider spacing in a
  Views list. The children carry no margin of their own.
- Padding inside a thing belongs to the thing: card
  padding is `space-12` on the card, in Compose a
  `Modifier.padding`, in Views `android:padding` with the
  dimen. The parent never adds it again as a margin.
- A one-off distance between two unlike blocks is a
  single spacer or margin at the token value, declared
  once, on one side. Two facing margins at `space-18`
  are 36dp of space nobody specified.

## Gutter, insets, and direction

The page gutter is `space-28` on a wide window and
`space-16` under a 760dp window width, the web's phone
breakpoint carried over as dp, the same breakpoint the
type mapping uses for `type-metric`. The gutter is a
token swap, not a formula: nothing interpolates between
16 and 28, and the vertical rhythm does not change with
it (a banner keeps its 10dp vertical padding at both
widths, only its side padding follows the gutter).

System insets add to the gutter, never replace it. On an
edge-to-edge screen the content padding is the window
inset plus the gutter token, so a cutout or a navigation
bar pushes the content in by exactly its own size and
the Obsidian margin survives intact. The toast's
`space-22` bottom offset is measured from above the
navigation bar and the keyboard, not from the physical
bottom of the screen, or the toast hides behind both.

Spacing is directional in start and end, never left and
right. Asymmetric padding (column sides, the modal's
26dp sides) is declared as start and end in Compose
`PaddingValues` and as `paddingStart` and `paddingEnd`
in Views, so a right-to-left locale mirrors the layout
without a second set of values. Symmetric tokens need no
such care, which is most of them, and that is not a
reason to write left and right for the rest.

## Rules that travel

- The rhythm is the identity as much as the gold is:
  dense, even, unsnapped. A screen re-spaced onto an
  8dp grid is no longer Obsidian, however correct its
  colors are.
- Spacing never shrinks a touch target. The web kit is
  dense (36px sidebar rows, a 28px banner close button);
  on Android a touchable row is at least 48dp tall and a
  touchable icon at least 48dp square, with the visual
  tile centred and the token gaps between targets kept.
  The extra height is target, not padding, and it is
  never taken back out of the neighbouring gap.
- Call sites name tokens, never raw distances. A `12.dp`
  or `android:padding="12dp"` in a layout is a token that
  escaped, even when the number happens to match; the
  exceptions are the component dimensions above, which
  live in the component spec, and the 1dp hairline.
- A distance that is not in the table and not a component
  dimension is a question, not a value. It is answered
  by an existing token, by the component's spec, or by a
  new token in its own iteration, never by a literal
  that only one screen knows about.

## Not in this mapping

Radius, shadow, and motion are separate token sets and
separate mapping steps. Shadow still needs its own
decision, because Android elevation is a single shadow
where Obsidian depth is a black drop plus a 1px white
inner highlight; that mapping is not improvised here.
Component behaviour does not travel by token: a component
is ported by its README, not by this table.
