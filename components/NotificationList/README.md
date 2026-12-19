# NotificationList

A panel of notifications: what changed, who changed it, and
whether you have seen it yet. It exists for the one case
ActivityFeed does not cover: attention, not history. The feed
shows how the board got here; the list shows what still needs
your eyes. A mention, a card moved to your column, a sprint
closed — each is one row, newest first, with an unread mark
that clears when you open it.

- `.notif`: the panel, a `v-obsidian-surface`, padding 20.
  The consumer sets the width (360px in the preview).
- `.notif-head`: the head row — `.notif-title`, a
  `type-overline` in `faint` reading "NOTIFIKASI", the unread
  count as a `.badge` (hidden at zero), and a quiet
  `.btn-2.btn-sm` "Tandai semua dibaca" at the right (hidden
  when nothing is unread).
- `.notif-list`: the list, a `<ul role="list">`, 6px gap.
- `.notif-item`: one notification, an `<li>`. The row itself
  is a real `<button type="button" class="notif-row">` — the
  whole row is the click target, so the object inside it is a
  `<span class="notif-object">`, never a nested button.
- `.notif-row`: a grid of 24px marker, text, and a right
  column (12px gap). Padding 10px 12px, `radius-12`, the item
  gradient; hover takes `item-hover-fill` with an
  `item-hover-line` border.
- `.notif-marker`: the 24px marker. A person notification
  shows the actor's plain `.avatar`; a system notification
  (sprint closed, import finished) shows a `fill` circle with
  a `line-chip` border and an 8px tone dot in its centre —
  the same marker as ActivityFeed's system event.
- `.notif-text`: 12.5px/1.45, `text-soft` for the verb, the
  actor name in `<strong>` (600, `text`), the object as
  `.notif-object` (12px/600 `muted`, `gold-pale` on row
  hover).
- `.notif-tone`: a 6px tone dot (`--tone`) before a
  destination column or label name, the same dot as
  ActivityFeed's `.feed-dot` — the state is named in words
  beside it, so the row reads without colour.
- `.notif-time`: a real `<time datetime="...">` in mono
  11.5px `faint`. Times are "20:58" for today, "Kemarin" for
  yesterday, "12 Nov" for older days — the list has no day
  heads, so the time carries the day itself. (ActivityFeed
  never says "Kemarin" because its day head already does.)
- `.notif-dot`: the unread mark, an 8px `accent` dot in the
  right column under the time. Gold as a point of light,
  never a fill.
- `.notif-item.is-unread`: the unread row — `item-hover-fill`
  ground with an `item-hover-line` border, so an unread row
  reads as lit even before the dot is noticed. The text
  weight never changes between read and unread: the ground
  and the dot carry the state, the text never moves.
- `.notif-foot`: the footer, a 1px `line` rule on top,
  padding-top 12: `.notif-status` (mono 12px `faint`,
  `role="status"`) — "2 belum dibaca", "1 belum dibaca",
  "Semua sudah dibaca" while nothing is unread.
- `.notif-compact`: the dense variant (padding 8px 10px, text
  12px) for a narrow panel or a side sheet.
- Cap rule: at most 20 notifications are shown. Older ones
  page with Pagination — the list never grows its own pager
  and never scrolls internally. A list with no notifications
  is not rendered at all; the panel shows EmptyState instead.

**Behaviour:** clicking a row marks it read and opens the
object it names — one click, both. The dot vanishes on Dark
Luxe timing, the row loses its unread ground, the badge count
morphs and pops, and at zero the badge and the "Tandai semua
dibaca" button hide. "Tandai semua dibaca" marks every row
read with a stagger, then the status becomes "Semua sudah
dibaca". A new notification is prepended at the top with
`Obsidian.appear` (Honey Bubble enter, brief gold glow) and
the count pops.

**Consumer provides:** notifications `{id, actor, hue, time,
datetime, verb, object, objectKind, tone, unread}` in
newest-first order, the handler that opens an object, and the
handler that marks a notification read. The consumer also
owns the 20-item cap: it passes only the newest 20 and
renders Pagination when more exist.

**Accessibility:** each row is a real `<button>` with an
`aria-label` naming the notification in words including its
read state ("Aulia memindahkan Migrasi database ke
PostgreSQL 17 ke Done, 20:58, belum dibaca"), kept in sync
when the state changes. Avatars and dots are `aria-hidden="true"`
because the actor and the state are already named in words.
The time is a real `<time>` with a `datetime` attribute. The
status is a `role="status"` live region. Focus is
`:focus-visible` as a 2px solid `accent` outline at 2px
offset around the row. Under `prefers-reduced-motion: reduce`
the enter, the stagger, the morph, and the pop resolve
instantly.

**Do not:** use the list for history (that is ActivityFeed);
put a second button or link inside a row; show more than 20
notifications without Pagination; use a status hue anywhere
but a dot; render an empty list — an empty panel is
EmptyState; or bold the unread text (the ground and the dot
carry the state, the text never moves).
