# Android shadow token mapping

How the Obsidian shadow tokens are named and valued on
Android, so the depth survives the platform change: black
depth under the slab, gold light around the one action,
and the 1dp white line along the top edge that says the
slab is lit from above. This file is a mapping, not an
implementation. Nothing here is applied to any Android
project automatically; a project adopts it on Ryuki's
word, the same gate as every port.

Source of truth stays `tokens.json` (shadow set, 11
tokens). If a value changes there, this table changes in
the same iteration; the Android names never change,
because call sites will depend on them. Color, type,
spacing, and radius naming and values are the previous
steps, `portability/android-color-tokens.md`,
`portability/android-type-tokens.md`,
`portability/android-spacing-tokens.md`, and
`portability/android-radius-tokens.md`. This is the step
those files left open, because it is the one set Android
cannot spell the way the web does.

## Why this set needs a decision, not a conversion

A web shadow is a list of layers, each with its own
offset, blur, spread, and color, and a layer may sit
inside the element (`inset`). An Android shadow is one
shadow, derived from the element's outline and one
elevation value: the platform picks the offset and the
blur from the elevation, and there is no spread, no
inset, and no second layer. Copying the CSS numbers into
an elevation field therefore keeps none of the three
things that make the depth Obsidian: the black drop is
only one layer of most tokens, the gold in several tokens
is light rather than depth, and the top highlight is
inside the shape, where no elevation can put it.

So each token is decomposed into the parts Android can
carry separately, and every part has exactly one carrier:

- The offset drop is platform elevation. The elevation
  is the web layer's vertical offset, number unchanged,
  px to dp: `shadow-surface` drops 24px, so its elevation
  is 24dp. The platform derives blur from elevation, and
  the web blur is roughly twice the offset in every token
  (24 and 48, 8 and 24, 2 and 6), which is the relation
  elevation already produces. The negative spread has no
  Android spelling and is dropped, not faked: it only
  tightens a shadow that the near-black ground mostly
  hides anyway, as the next section says.
- The drop's color is the spot shadow color, converted
  alpha-first as the color mapping converts every color:
  `#000000bf` is `0xBF000000`, `#e5c15859` is
  `0x59E5C158`. The ambient shadow color is transparent,
  always. The web token names one shadow, not two, and
  leaving the platform ambient on doubles the darkness
  under every slab and greys the gold under the primary
  button. One token, one shadow, spot only.
- A centered glow is drawn, never elevated. `shadow-glow`
  and `shadow-dropline` have no offset, and the second
  layer of `shadow-drag` and `shadow-lift` is a gold halo
  around a card in the air. Elevation always falls
  downward, so a glow spelled as elevation becomes a gold
  smear under the element instead of light around it. The
  carrier is a blurred copy of the element's shape drawn
  behind it in the layer's color, at the layer's blur
  radius in dp. Only one or two elements ever carry a
  drawn glow at once, a flying card, an appearing item, a
  drop line, so the blur cost stays off scrolling lists.
- The ring and the top highlight are drawn on the shape,
  never elevated. The modal's outer ring
  (`0 0 0 1px #e5c1582e`) is a 1dp stroke just outside the
  surface shape, over and above the `surface-line`
  hairline the shape already carries. The inset highlight
  is a 1dp line along the inside of the top edge, clipped
  to the shape's corner, in its layer color
  (`#ffffff1a` on surfaces, `#ffffffa6` on the gold
  button, full white on the lens). It is a top edge, not
  a border: drawing it on all four sides turns a lit slab
  into an outlined box.

## What actually reads on the ground

The ground is `bg`, #08090C, near black. A black drop on
a near-black ground is close to invisible; what the eye
reads as depth on the web is the surface gradient, the
gold hairline, and the white top edge, with the drop
darkening only where a slab overlaps another slab, a
menu over a column, the modal over the board. That order
travels: on Android the hairline, the gradient, and the
top highlight are mandatory and exact, and the elevation
is the approximation. A port that nails the elevation
and drops the highlight has kept the invisible part and
lost the visible one.

Two platform defaults fight this and stay off. Material
tonal elevation lightens a surface as its elevation
rises, which would wash the surface gradient toward grey
exactly where the slab should stay obsidian, so tonal
elevation is 0 on every Obsidian surface; the gradient
stops are the surface color, at every height. And the
framework's own dialog, bottom sheet, and snackbar
elevations and corners are replaced by the token for the
kind, `shadow-modal` for a dialog, `shadow-surface` for
a sheet or a snackbar, the same rule the radius mapping
sets for their corners.

## Naming

One token, three spellings, the token name is the
identity:

- Web: kebab-case custom property,
  `box-shadow: var(--shadow-surface)`.
- Compose: PascalCase on one object,
  `ObsidianShadow.Surface`, a recipe value holding the
  parts above: elevation, spot color, and, where the
  token has them, ring, top highlight, and glow. It is
  not a `Dp` and not a Material elevation level, because
  no single number is the token; a call site applies the
  recipe whole, the way the web applies the custom
  property whole.
- Views: a style per token, `@style/Obsidian.Shadow.Surface`,
  carrying `android:elevation` and, from API 28, the
  outline spot and ambient shadow colors. The ring and
  the top highlight live in the background drawable's
  layer list, because a style cannot draw; the style
  names the depth, the drawable names the edge, and the
  two are applied together or not at all. Below API 28
  the outline colors cannot be set and the platform
  ambient shadow stands; that is accepted, not worked
  around with a second drawable pretending to be a
  shadow.

## The mapping

Elevation is the drop's vertical offset in dp. Spot is
the drop color, alpha first. The last column is what is
drawn besides the elevation, in dp, colors alpha first.

| Token | Web drop | Elevation | Spot | Compose | Views style | Drawn besides |
| --- | --- | --- | --- | --- | --- | --- |
| `shadow-surface` | 0 24px 48px -12px #000000bf | 24dp | `0xBF000000` | `ObsidianShadow.Surface` | `Obsidian.Shadow.Surface` | top highlight 1dp `0x1AFFFFFF` |
| `shadow-modal` | 0 40px 90px -20px #000000e6 | 40dp | `0xE6000000` | `ObsidianShadow.Modal` | `Obsidian.Shadow.Modal` | ring 1dp `0x2EE5C158`, top highlight 1dp `0x1AFFFFFF` |
| `shadow-gold` | 0 8px 24px -4px #e5c15859 | 8dp | `0x59E5C158` | `ObsidianShadow.Gold` | `Obsidian.Shadow.Gold` | top highlight 1dp `0xA6FFFFFF` |
| `shadow-gold-hover` | 0 12px 30px -4px #e5c1588c | 12dp | `0x8CE5C158` | `ObsidianShadow.GoldHover` | `Obsidian.Shadow.GoldHover` | top highlight 1dp `0xCCFFFFFF` |
| `shadow-confirm` | 0 8px 24px -4px #10b98173 | 8dp | `0x7310B981` | `ObsidianShadow.Confirm` | `Obsidian.Shadow.Confirm` | none |
| `shadow-lens` | 0 6px 16px -4px #00000099 | 6dp | `0x99000000` | `ObsidianShadow.Lens` | `Obsidian.Shadow.Lens` | top highlight 1dp `0xFFFFFFFF` |
| `shadow-drag` | 0 28px 50px -10px #000000bf | 28dp | `0xBF000000` | `ObsidianShadow.Drag` | `Obsidian.Shadow.Drag` | glow 30dp `0x2EE5C158` |
| `shadow-lift` | 0 30px 54px -12px #000000cc | 30dp | `0xCC000000` | `ObsidianShadow.Lift` | `Obsidian.Shadow.Lift` | glow 34dp `0x33E5C158` |
| `shadow-glow` | 0 0 25px #e5c15880 | 0dp | none | `ObsidianShadow.Glow` | `Obsidian.Shadow.Glow` | glow 25dp `0x80E5C158` |
| `shadow-thumb` | 0 2px 6px #00000080 | 2dp | `0x80000000` | `ObsidianShadow.Thumb` | `Obsidian.Shadow.Thumb` | none |
| `shadow-dropline` | 0 0 14px #e5c158b3 | 0dp | none | `ObsidianShadow.Dropline` | `Obsidian.Shadow.Dropline` | glow 14dp `0xB3E5C158` |

Not every shadow is a shadow token. The error field's 3px
red halo, a focus ring drawn outside a control, and the
flash on a column when a card lands are state marks owned
by their components, converted the same way, a drawn ring
or glow in the state color, kept in the component's own
spec, and never promoted into this table. The table holds
the shared depth ladder; a state's own halo is the state's
business.

## States, motion, and room to fall

- `shadow-gold-hover` is a pointer and keyboard state,
  not a touch state. On the web it arrives with a 2px
  lift and a slight scale; on Android a finger press does
  not lift the button, so the hover recipe applies to
  hover and focus, and the pressed state keeps
  `shadow-gold` and answers with the press swell the
  motion rules already name. A confirmed button swaps the
  whole recipe to `shadow-confirm` for the confirm hold,
  gold light out, green light in, same elevation, so the
  button does not jump while it changes color.
- Elevation animates, blur does not. A card picked up
  goes from its resting recipe to `shadow-drag`, and at
  the peak of its flight to `shadow-lift`; the elevation
  and the spot alpha animate with the flight, and the
  drawn glow fades in as a whole rather than growing its
  blur radius frame by frame. `shadow-glow` on an
  appearing item fades out as the item lands, alpha only.
  Under reduced motion every one of these resolves to its
  end state instantly, the same rule the web runtime
  follows through its speed variables.
- A shadow needs room its parent does not clip. A column
  inside a scrolling board, a menu inside a panel, a
  flying card over the board: the parent does not clip to
  its padding or its bounds where a child's shadow must
  fall, and the board's own spacing already leaves the
  room the web leaves. A shadow cut off square at a
  parent edge is a clipping bug, never answered by
  lowering the elevation until the cut is less visible.
- The outline follows the corner. Elevation shadows the
  shape the radius mapping names, 18dp on the surface,
  12dp on the button, full on the thumb, and the drawn
  ring, highlight, and glow clip to that same shape. A
  square outline under a rounded slab throws a square
  shadow past the gold hairline, the same break the
  radius mapping calls out for borders and content.

## Rules that travel

- Depth is black, light is gold, and the two never swap
  carriers. Black depth may be elevation; gold and green
  light under an offset element is a colored spot shadow,
  and gold light around an element is a drawn glow. A
  black glow or a gold drop under a surface is a token
  that escaped its job.
- One shadow per element, named whole. A call site picks
  a recipe from the table and applies all of it,
  elevation, spot, ring, highlight, glow; it never sets a
  raw elevation, a raw shadow color, or a highlight of its
  own. The exceptions are the component state marks
  above, which live in the component spec.
- Ambient stays transparent and tonal elevation stays 0,
  on every surface, including the platform's own dialog,
  sheet, and snackbar when the app styles them. Both
  defaults exist to make light themes read; on this
  ground they only grey the obsidian and double the drop.
- A depth that is not in the table is a question, not a
  value. It is answered by an existing recipe, by the
  component's spec, or by a new token in its own
  iteration, never by an elevation literal one screen
  knows about. In particular, items inside a surface, the
  cards and rows, carry no shadow token at rest on either
  platform; their edge is the hairline and the item
  gradient, and elevation begins when a card is picked up.

## Not in this mapping

Motion is the remaining token set and its own mapping
step: the Dark Luxe and Honey Bubble presets, their
durations, easings, blur, and overshoot, and how each is
spelled in Compose and Views animation. It is not
improvised here. Component behaviour does not travel by
token: a component is ported by its README, not by this
table.
