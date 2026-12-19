# Android type token mapping

How the Obsidian type tokens are named and valued on
Android, so the voice survives the platform change: one
serif title, Space Grotesk for names of things, Plus
Jakarta Sans for everything else, JetBrains Mono for
numbers and overlines. This file is a mapping, not an
implementation. Nothing here is applied to any Android
project automatically; a project adopts it on Ryuki's
word, the same gate as every port.

Source of truth stays `tokens.json` (type set, 4 families,
16 styles). If a value changes there, this table changes
in the same iteration; the Android names never change,
because call sites will depend on them. Color naming and
values are the previous step,
`portability/android-color-tokens.md`.

## Naming

One token, three spellings, the token name is the identity:

- Web: kebab-case class, `.type-card-title`.
- Compose: PascalCase on one object,
  `ObsidianType.CardTitle`, a `TextStyle`. No Material
  type roles are renamed onto these; `bodyLarge` is not
  `type-body`, because the Obsidian scale is its own
  (14sp body, 11.5sp meta) and Material's defaults would
  quietly re-size every screen.
- Views: a text appearance per style,
  `@style/TextAppearance.Obsidian.CardTitle`, so the
  styles never collide with app or library styles.

Families follow the same rule: `ObsidianFonts.Body`,
`.Display`, `.Serif`, `.Mono` in Compose;
`@font/obsidian_body`, `obsidian_display`, `obsidian_serif`,
`obsidian_mono` in Views.

## Families travel as files, not fallbacks

The web stacks end in platform fallbacks (`Georgia`,
`ui-monospace`, `sans-serif`) that do not exist on Android
in any form that keeps the look: the generic `serif` and
`monospace` families are different drawings, and a title
set in the system serif is no longer Obsidian. So the
four families ship with the app as font resources:

- `obsidian_body`: Plus Jakarta Sans, weights 400, 600,
  700. The web import also loads 500 and 800; no token
  uses them, so they are not bundled until a token does.
- `obsidian_display`: Space Grotesk, weights 600, 700.
- `obsidian_serif`: Instrument Serif, weight 400, regular
  and italic. It has no other weight; the title is never
  faked bold.
- `obsidian_mono`: JetBrains Mono, weights 400, 600.

Bundle the files rather than fetching them at runtime: a
downloadable font that has not arrived yet renders the
first frame in a fallback, and the first frame is where
the signature is. Ship each family's licence notice with
the files. A weight a token names is a real file in the
family, never synthetic bold or oblique; if a future
token names a weight that is not bundled, the weight is
added to the bundle in the same iteration.

## Value conversion

Sizes convert from px to sp, never dp, with the number
unchanged: `type-body` is 14px on the web and 14sp on
Android. The unit is the point. sp follows the user's
font-size setting and dp does not, so a dp conversion
silently opts every Obsidian screen out of the system
font scale. Line height converts the same way, from the
unitless web ratio to an absolute sp value, size times
ratio: `type-body` 14 times 1.45 is 20.3sp. The table
below is already converted; nobody converts by hand.

Tracking needs no conversion, only the right field. Web
letter-spacing is in em, and both Android spellings are
too: Compose `letterSpacing = 0.16.em`, Views
`android:letterSpacing="0.16"`. Copying the em number
into a sp field is the trap: `type-eyebrow` tracked at
0.16sp instead of 0.16em loses almost all of its
tracking, and the overline stops reading as an overline.
Styles whose token names no tracking take 0, stated in
the table rather than left to a platform default.

Weight is the numeric token value: Compose
`FontWeight(600)`, Views `android:fontWeight="600"` in
the font family file (or a separate family per weight on
platforms too old for the attribute). The web words
normal and bold never appear; 400 and 700 do.

## The mapping

| Token | Family | Size | Line height | Weight | Tracking | Compose | Views style |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `type-display` | serif | 60sp | 60sp | 400 | -0.01em | `ObsidianType.Display` | `TextAppearance.Obsidian.Display` |
| `type-brand` | display | 16sp | 23.2sp | 700 | 0.01em | `ObsidianType.Brand` | `TextAppearance.Obsidian.Brand` |
| `type-block-title` | display | 16sp | 23.2sp | 600 | 0 | `ObsidianType.BlockTitle` | `TextAppearance.Obsidian.BlockTitle` |
| `type-column-title` | display | 14sp | 20.3sp | 600 | 0.01em | `ObsidianType.ColumnTitle` | `TextAppearance.Obsidian.ColumnTitle` |
| `type-modal-title` | body | 24sp | 30sp | 700 | -0.005em | `ObsidianType.ModalTitle` | `TextAppearance.Obsidian.ModalTitle` |
| `type-body` | body | 14sp | 20.3sp | 400 | 0 | `ObsidianType.Body` | `TextAppearance.Obsidian.Body` |
| `type-card-title` | body | 14sp | 18.9sp | 600 | 0 | `ObsidianType.CardTitle` | `TextAppearance.Obsidian.CardTitle` |
| `type-label` | body | 13sp | 15.6sp | 600 | 0 | `ObsidianType.Label` | `TextAppearance.Obsidian.Label` |
| `type-small` | body | 12.5sp | 18.125sp | 600 | 0 | `ObsidianType.Small` | `TextAppearance.Obsidian.Small` |
| `type-field-label` | body | 12sp | 17.4sp | 700 | 0.02em | `ObsidianType.FieldLabel` | `TextAppearance.Obsidian.FieldLabel` |
| `type-meta` | body | 11.5sp | 16.675sp | 400 | 0 | `ObsidianType.Meta` | `TextAppearance.Obsidian.Meta` |
| `type-tag` | body | 11sp | 19.8sp | 700 | 0.01em | `ObsidianType.Tag` | `TextAppearance.Obsidian.Tag` |
| `type-metric` | mono | 30sp | 36sp | 600 | 0 | `ObsidianType.Metric` | `TextAppearance.Obsidian.Metric` |
| `type-eyebrow` | mono | 11sp | 15.95sp | 400 | 0.16em | `ObsidianType.Eyebrow` | `TextAppearance.Obsidian.Eyebrow` |
| `type-overline` | mono | 10.5sp | 15.225sp | 400 | 0.14em | `ObsidianType.Overline` | `TextAppearance.Obsidian.Overline` |
| `type-mono-meta` | mono | 11.5sp | 16.675sp | 400 | 0 | `ObsidianType.MonoMeta` | `TextAppearance.Obsidian.MonoMeta` |

Two styles are fluid on the web and stay fluid here:

- `type-display` is `clamp(38px, 6vw, 60px)`: 6 percent
  of the window width, floored at 38 and capped at 60.
  On Android the same formula runs over the window width
  in dp, and the result is taken in sp, so a 360dp phone
  sits on the 38sp floor, an 800dp window gets 48sp, and
  60sp arrives at 1000dp and wider. The table's 60sp is
  the cap, not a phone size; hardcoding it on a phone
  breaks the one-title rule by crowding the view.
  Line height stays equal to the size at every step.
- `type-metric` drops from 30sp to 24sp under a 760dp
  window width, the web's 760px breakpoint carried over
  as dp. Line height follows at the same 1.2 ratio,
  28.8sp.

## Rules that travel

- One serif title per screen, and it is `type-display`.
  The product noun inside it is italic and in `accent`,
  the web `<em>` treatment; on Android that is a span
  with the serif italic and the accent color, never a
  second text view and never gold paint on the whole
  title.
- Each family keeps its one job: serif for the title,
  display for names of things, body for everything else,
  mono for numbers, counts, dates, times, and overlines.
  A number set in body to match its sentence is a token
  that escaped; tabular duty belongs to the mono styles.
- Eyebrows and overlines are uppercase with their
  tracking, set in the string or with all-caps styling,
  never typed in lowercase and left. The middle-dot
  separator and the Indonesian voice are content rules
  and travel unchanged.
- The font scale is respected, not fought. Because sizes
  are sp, a user at a large font setting gets larger
  Obsidian type; layouts that hold type use minimum
  heights and wrap, never fixed heights that clip at a
  1.3 font scale. A screen is checked at a large font
  scale before it ships, the same gate as a new color
  pairing.
- Call sites name styles, never raw sizes. A `14.sp` or
  `android:textSize="14sp"` in a layout is a token that
  escaped, even when the number happens to match.

## Not in this mapping

Spacing, radius, shadow, and motion are separate token
sets and separate mapping steps. Shadow still needs its
own decision, because Android elevation is a single
shadow where Obsidian depth is a black drop plus a 1px
white inner highlight; that mapping is not improvised
here. Component behaviour does not travel by token: a
component is ported by its README, not by this table.
