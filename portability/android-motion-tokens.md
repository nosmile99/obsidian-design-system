# Android motion token mapping

How the Obsidian motion presets are named and valued on
Android, so the movement survives the platform change:
Dark Luxe for the small things under the finger, Honey
Bubble for layout, slow and viscous and sharpening out
of blur. This file is a mapping, not an implementation.
Nothing here is applied to any Android project
automatically; a project adopts it on Ryuki's word, the
same gate as every port.

Source of truth stays the web preset block at the top of
`components/bundle.css` and the runtime that reads it,
`components/bundle.js`. Motion is not a token family in
`tokens.json`; the custom properties there are the
tokens. If a value changes there, this table changes in
the same iteration; the Android names never change,
because call sites will depend on them. Color, type,
spacing, radius, and shadow naming and values are the
previous steps, `portability/android-color-tokens.md`,
`portability/android-type-tokens.md`,
`portability/android-spacing-tokens.md`,
`portability/android-radius-tokens.md`, and
`portability/android-shadow-tokens.md`. This is the step
those files left open, and the last token set: after it,
every set has an Android spelling.

## Why this set needs a decision, not a conversion

The numbers convert trivially, milliseconds stay
milliseconds and a CSS cubic-bezier is the same curve in
Compose and in Views. What does not convert is the
temptation around them. Android ships its own motion
language, Material springs and emphasized easings and a
ripple, and a port that reaches for those keeps the
colors and the type and moves like every other app. Two
of the web values also have no direct Android spelling:
the blur an element sharpens out of exists only from
API 31, and reduced motion is not a media query but a
system animator scale the platform applies itself. So
the decisions are: the curves travel as curves, never
as springs; the blur degrades by disappearing, never
by being faked; and the platform scale is respected,
never multiplied a second time.

Honey Bubble is not a spring. Its overshoot lives in
the easing, a y control point above 1, and its duration
is fixed at 616ms whether the card travels 40dp or
400dp. A spring has no fixed duration, settles when
physics says so, and answers a fling with velocity the
web preset never had. Replacing the tween with
`spring()` because both overshoot changes when every
layout animation ends and breaks the stagger arithmetic
below. The one place physics belongs is the finger: a
dragged card follows the touch one to one with no
animation spec at all, and the moment it is released
the flight is the moved tween again. System motion
stays system motion for the same reason in reverse:
activity transitions, predictive back, and the keyboard
are the platform's, and a 616ms Honey Bubble navigation
transition would fight all three. Obsidian motion is
in-view motion.

## Naming

One token, three spellings, the token name is the
identity:

- Web: kebab-case custom property,
  `var(--hb-dur)`, `var(--hb-ease)`.
- Compose: PascalCase on one object,
  `ObsidianMotion.HoneyBubbleMs` for a duration,
  `ObsidianMotion.HoneyBubbleEasing` for a curve, a
  `CubicBezierEasing` with the web control points
  unchanged, y above 1 included. Specs are built from
  the pair, `tween(ObsidianMotion.HoneyBubbleMs,
  easing = ObsidianMotion.HoneyBubbleEasing)`, never
  from Material motion tokens renamed onto the presets.
- Views: durations as integer resources,
  `@integer/obsidian_motion_honey_bubble_ms`, curves as
  interpolator resources, `@interpolator/obsidian_honey_bubble`,
  a `pathInterpolator` with the same four control
  points. The blur is a dimen,
  `@dimen/obsidian_motion_blur`. The unitless factors
  have no resource spelling and live as constants beside
  the durations, the way the web keeps them beside the
  durations in one `:root` block.

## The mapping

Durations are milliseconds, unchanged. The three
derived durations are the web factors applied and
rounded to the nearest millisecond, because Android
specs take whole milliseconds; the factor is the
identity, so if `--hb-dur` ever changes, the derived
values are recomputed from it, not edited by hand.

| Token | Web | Value | Compose | Views resource | Used for |
| --- | --- | --- | --- | --- | --- |
| `--dl-dur` | 161ms | 161 | `ObsidianMotion.DarkLuxeMs` | `obsidian_motion_dark_luxe_ms` | hovers, presses, field borders, label morphs |
| `--dl-enter` | 175ms | 175 | `ObsidianMotion.DarkLuxeEnterMs` | `obsidian_motion_dark_luxe_enter_ms` | menus, popovers, toasts entering |
| `--dl-exit` | 137ms | 137 | `ObsidianMotion.DarkLuxeExitMs` | `obsidian_motion_dark_luxe_exit_ms` | menus, popovers, toasts leaving |
| `--hb-dur` | 616ms | 616 | `ObsidianMotion.HoneyBubbleMs` | `obsidian_motion_honey_bubble_ms` | layout: appear, reflow, expanders, rollers, bars |
| `--hb-moved` | 616ms × 1.08 | 665 | `ObsidianMotion.MovedMs` | `obsidian_motion_moved_ms` | a card flying between columns, count pops |
| stagger | 616ms × 0.07 | 43 | `ObsidianMotion.StaggerMs` | `obsidian_motion_stagger_ms` | delay between staggered siblings |
| `--toast-hold` | 3200ms | 3200 | `ObsidianMotion.ToastHoldMs` | `obsidian_motion_toast_hold_ms` | how long a toast stays |
| `--confirm-hold` | 1600ms | 1600 | `ObsidianMotion.ConfirmHoldMs` | `obsidian_motion_confirm_hold_ms` | how long a confirmed button stays |

The half stagger for menu items and modal details is
22ms, half of 43.12 rounded, and the expander's opacity
runs 524ms, 0.85 of 616 rounded; both are derived at
the call site from the factor, never new tokens. The
two holds are not motion: they are how long a state
stays readable, they do not shrink under reduced
motion, and no animation spec ever takes them as a
duration.

| Token | Web curve | Compose | Views interpolator | Used for |
| --- | --- | --- | --- | --- |
| `--v-ease` | cubic-bezier(0.25, 1.08, 0.35, 1) | `ObsidianMotion.DarkLuxeEasing` | `obsidian_dark_luxe` | Dark Luxe movement and state changes |
| `--dl-exit-ease` | cubic-bezier(0.3, 0, 0.6, 1) | `ObsidianMotion.ExitEasing` | `obsidian_exit` | every exit, both presets |
| `--hb-ease` | cubic-bezier(0.22, 1.38, 0.36, 1) | `ObsidianMotion.HoneyBubbleEasing` | `obsidian_honey_bubble` | layout movement, reflow, the flight |
| `--hb-ease-pop` | cubic-bezier(0.3, 1.34, 0.5, 1) | `ObsidianMotion.PopEasing` | `obsidian_pop` | expanders, rollers, switch thumbs, chevrons |
| `--hb-ease-soft` | cubic-bezier(0.3, 0.6, 0.3, 1) | `ObsidianMotion.SoftEasing` | `obsidian_soft` | opacity, blur, and color, the non-overshooting pair |

| Token | Web | Compose | Meaning |
| --- | --- | --- | --- |
| `--hb-blur` | 12px | `ObsidianMotion.BlurDp` = 12.dp | the blur an element enters from and exits to |
| `--hb-swell` | 1.1 | `ObsidianMotion.Swell` = 1.1f | press scale, with opacity 0.86 |
| `--hb-overshoot` | 1.38 | `ObsidianMotion.Overshoot` = 1.38f | the y control point inside HoneyBubbleEasing |
| `--hb-pop` | 1.34 | `ObsidianMotion.Pop` = 1.34f | the y control point inside PopEasing |
| `--hb-moved-k` | 1.08 | `ObsidianMotion.MovedFactor` = 1.08f | moved duration over Honey Bubble duration |
| `--hb-stagger-k` | 0.07 | `ObsidianMotion.StaggerFactor` = 0.07f | stagger delay over Honey Bubble duration |
| `--speed-multiplier` | 1 | none | the platform animator scale, see below |

The overshoot and pop scalars are named so nobody
re-derives them from the curves, but they are not
applied separately: they already live inside the
easings, and scaling an element by 1.38 because a token
says overshoot is a misreading the table exists to
prevent.

## Overshoot belongs to movement, never to alpha

A y control point above 1 makes the animated value pass
its target and come back. On a translation or a scale
that is the Honey Bubble settle. On alpha it is a value
above 1 that clamps and then sits still, on a blur
radius it is a negative radius, and on a color it
extrapolates past the token. The web runtime already
splits the pair: in `appear`, the transform runs the
overshooting curve while opacity and blur run
`--hb-ease-soft` over the same duration. That split
travels exactly. Translation, scale, rotation, and
size take the preset's own easing; alpha, blur radius,
and color take SoftEasing on the way in and ExitEasing
on the way out, over the same duration as their
movement pair, so the element is sharp when it lands
and gone when it leaves. Dark Luxe's 1.08 is a slight
overshoot of the same kind, so a border or background
color tweened on DarkLuxeEasing clamps its fraction to
0..1 rather than extrapolating the gold.

## The recipes

- Appear is scale 0.92 and a -10dp vertical offset
  settling to scale 1 at offset 0, opacity 0 to 1, blur
  12dp to 0, with the gold glow of `shadow-glow` fading
  out on things the user just created. Honey Bubble
  kind runs 616ms for cards, the modal, and layout;
  Dark Luxe kind runs 175ms for menus, popovers, and
  toasts, without the glow. Transform origin is the
  centre, except a popover, which grows from its anchor
  edge the way the web menu does.
- Vanish is scale 0.9 with a -16dp horizontal drift,
  opacity and blur out, on ExitEasing: 616ms for layout
  kind, 137ms for Dark Luxe kind. The element is removed
  after the exit, never before, and a rapid re-show
  cancels the exit and retargets from the current
  values, the `toggleShown` rule. Every animation
  retargets from where the element is, never from where
  the previous animation started; an interrupted settle
  does not jump.
- Press swells to 1.1 at opacity 0.86 on Dark Luxe
  timing, and never blurs. There is no Material ripple
  on an Obsidian control: the ripple paints, and the
  swell is the feedback. A finger press does not lift,
  the shadow mapping's rule; hover and keyboard focus
  keep the web lift where the hardware has them.
- Reflow is placement only: siblings that move because
  something entered, left, or changed size translate to
  their new position on Honey Bubble timing, never
  blur, and the container's height animates with them.
  Size changes of the thing itself, an expander opening,
  a textarea growing, run PopEasing for the size and
  SoftEasing for the content's opacity and blur.
- Stagger delays siblings by 43ms each, 22ms for menu
  items and modal details, in reading order. Only
  siblings appearing together stagger; an item scrolled
  into view later, or already on screen when its data
  refreshes, does not. Never animate what is hidden:
  a panel is built on first open and animates then.
- Numbers roll on PopEasing over 616ms, a changed count
  pops to scale 1.28 at a quarter of the 665ms moved
  duration and settles back, and a label morphs on Dark
  Luxe enter timing with its width easing alongside.
- A moved card flies in an overlay above the board for
  665ms, peaks at scale 1.045 carrying `shadow-lift`,
  squashes to 1.05 by 0.95 on landing, and the
  destination column flashes its status tone while its
  count rolls at the landing moment, not at the release.

## Blur, and where it is absent

The blur is a real blur of the element itself:
`Modifier.blur` in Compose, a `RenderEffect` blur on
the view in Views, radius animated 12dp to 0 with
SoftEasing, edge treatment unbounded so the blur bleeds
past the element's bounds the way CSS filter blur does,
and a parent that does not clip where the bleed must
fall. Both spellings exist only from API 31. Below
API 31 the modifier and the effect are ignored by the
platform, and that is the fallback, accepted whole: the
same appear and vanish, minus the blur, scale and
opacity carrying it. It is never faked with a scaled
translucent copy or a pre-blurred snapshot, which would
cost more than the blur and read as a smear. Because a
blur renders the element into its own layer, it belongs
to the one or two elements entering or leaving, never
to a scrolling list, never to press, and never to
reflow; a list item sharpening out of blur while the
list scrolls is the cost and the look both wrong.

## Reduced motion and the platform scale

Android has no `prefers-reduced-motion`; it has the
animator duration scale, set by Remove animations in
accessibility settings and by developer options.
Compose animations and View animators already follow
it: at scale 0 they resolve to their end state, and at
0.5 or 2 they stretch or shrink. That scale is the
Android spelling of `--speed-multiplier`, and it is
never applied a second time by hand, because a duration
multiplied in code and again by the platform is wrong
in both directions. What the platform does not collapse
is the values Obsidian sets itself, so at scale 0,
read through `ValueAnimator.areAnimatorsEnabled()` or
`Settings.Global.ANIMATOR_DURATION_SCALE`, three values
change and the rest of the system does not branch: the
blur is 0dp, the press swell is 1, and stagger delays
are 0. The holds stay 3200ms and 1600ms, because a
toast that vanishes instantly is not reduced motion,
it is a missing message. Durations are milliseconds,
never frames, so a 120Hz display changes nothing in
this table.

## Rules that travel

- Two presets, named whole. A call site picks Dark Luxe
  or Honey Bubble by what is moving, small state or
  layout, and takes duration and easing from the table;
  it never sets a raw duration, a raw curve, or a
  Material motion token. A duration that is not in the
  table is a question, answered by a preset, by a
  component's own spec, or by a new token in its own
  iteration.
- Overshoot is for movement. Alpha, blur, and color
  run SoftEasing in and ExitEasing out, paired with
  their movement over the same duration.
- Blur sharpens, it does not decorate. It appears on
  enter and exit only, one or two elements at a time,
  and below API 31 it is absent rather than faked.
- The platform owns its motion and its scale. System
  transitions, predictive back, and the keyboard are
  not restyled, and the animator scale is respected
  once, with blur, swell, and stagger zeroed at scale 0.
- Nothing hidden animates, nothing animating jumps.
  Panels build on first open, exits remove after they
  finish, and interruptions retarget from current
  values.

## Not in this mapping

Component behaviour does not travel by token: a
component is ported by its README, not by this table,
and a component's own timing, the expander's 0.85
opacity factor, the pop's quarter point, stays in its
spec. Haptics are not motion tokens and are not
decided here. With this step every token set, color,
type, spacing, radius, shadow, and motion, has an
Android spelling; the next portability question, if
one comes, is a new platform, and it starts from these
six files rather than from the web values again.
