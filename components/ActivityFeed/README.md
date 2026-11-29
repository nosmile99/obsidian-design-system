# ActivityFeed

A chronological log of what happened: who did what, to which
card, and when. It exists for the one case CommentThread does
not cover: events, not discussion. A card moved, a member
added, a label changed, a sprint closed — each is one line in
the feed, grouped under its day, newest first. The board shows
the current state; the feed shows how it got there.

- `.feed`: the list, an `<ol role="log">`. One feed per panel.
  Day groups are `.feed-day` sections inside it, newest day
  first; inside a day the newest event is first.
- `.feed-day-head`: the day label, `type-overline` in `faint`,
  uppercase mono with a middle dot — "HARI INI · 13 NOV 2026",
  "KEMARIN · 12 NOV 2026", older days "RAB, 11 NOV 2026".
  The head is the only date in the feed; events carry times
  only.
- `.feed-item`: one event, a grid of 24px marker, text, and
  time (12px gap). The text is 12.5px/600 for the actor name
  (`<strong>`), `text-soft` for the verb, and the object as a
  `.feed-object` link-button (12px/600 `muted`, hover
  `gold-pale`, the CommentThread `.link-btn` treatment). The
  time is `<time datetime="...">` in mono 11.5px `faint`
  ("20:58", "Kemarin" never appears here — the day head
  already says which day it is).
- `.feed-marker`: the 24px marker. A person event shows the
  actor's plain `.avatar`; a system event (sprint closed,
  import finished) shows a `fill` circle with a `line-chip`
  border and an 8px tone dot in its centre. A 1px `line` rail
  runs down the centre of the marker column, behind the
  markers, from the first item of the day to the last — never
  gold, never a status hue.
- Status and label hues appear only as dots: a 6px
  `.feed-dot` before a destination column name ("ke
  In Progress" with the `status-doing` dot) or a label name
  ("label Desain" with the `label-desain` dot), set with
  `--tone` like `.tag` and `.pill`. The dot names the state
  in words beside it, so the line reads without colour.
- Cap rule: at most 20 events are shown. Older events page
  with Pagination — the feed never grows its own pager and
  never scrolls internally. A feed with no events is not
  rendered at all; the panel shows EmptyState instead.

**Behaviour:** a new event is prepended at the top of its
day group with `Obsidian.appear` (Honey Bubble enter, brief
gold glow on the new line). When the event belongs to a new
day, a new day group appears above the rest with the same
enter. The object link opens the card it names and does
nothing else; there are no other controls inside an event
line. The feed is a `role="log"`, so new events are announced
politely without moving focus.

**Consumer provides:** events `{actor, hue, time, verb,
object, objectKind, tone}` in newest-first order, already
grouped by day, and the handler that opens an object. System
events provide `tone` instead of an actor. The consumer also
owns the 20-event cap: it passes only the newest 20 and
renders Pagination when more exist.

**Accessibility:** the feed's `role="log"` is the only live
region: avatars inside event lines are `aria-hidden="true"`
because the actor's name is visible text beside them, and
the tone dot is `aria-hidden="true"` because the state is
named in words. The time is a real `<time>` with a
`datetime` attribute. The object is a real `<button>` with a
visible `:focus-visible` outline. Under
`prefers-reduced-motion: reduce` the enter animation is
removed and new events simply appear.

**Do not:** use the feed for discussion (that is
CommentThread); put a status hue anywhere but a dot; show
more than 20 events without Pagination; put actions, menus,
or a second link inside an event line; nest a feed inside
another feed; use gold for the rail or the day head; or
render an empty feed — an empty panel is EmptyState.
