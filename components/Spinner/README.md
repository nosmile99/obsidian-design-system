# Spinner

An indeterminate loading indicator: a thin gold arc turning on a
faint ring. It exists for the one moment no other loading pattern
covers: an action already sent whose result has not come back
yet. ProgressBar is determinate only and says so in its contract;
Skeleton holds a layout's place while content loads but never
moves and never sits inside a control. Spinner is the small,
moving sign that something is in flight right now: a button in
its "Menyimpan" state, a field syncing, a card refreshing. It
never fills a whole view and never replaces a skeleton.

- `.spinner`: the ring: 16px square, 2px border, the track in
  `line` (white at 8%) and the arc in `accent` gold, turning
  360° in 0.8s linear, infinite. The arc is one quarter of the
  ring, so the turn reads as movement, not as a solid disc.
  The ring is `aria-hidden="true"`; it never speaks for itself.
- `.spinner-sm`: 13px, for inline use inside a card meta line
  or beside a 12.5px label. Same 2px stroke.
- `.spinner-lg`: 20px, for a panel-level wait such as a modal
  body loading. It is the largest spinner; anything bigger is
  a Skeleton's job.
- `.spinner-on-gold`: the same ring recoloured for use on a
  gold fill: the track in `on-gold` at 30% and the arc in solid
  `on-gold`. A gold arc on a gold button is invisible, so a
  spinning primary button uses this variant and no other.
- `.spin-line`: the inline row: `display: flex`, `align-items:
  center`, gap 8px, spinner plus a label in `muted` at 12.5px
  (`type-small`). The label names what is happening in the
  progressive form: "Menyimpan", "Memuat kartu",
  "Menyinkronkan". Never a bare spinner with no words next
  to it in a panel.
- Reduced motion: under `prefers-reduced-motion: reduce` the
  rotation stops and the ring shows a static gold arc. The
  label still says what is happening, so the state is readable
  without movement.

**Behaviour:** the spinner appears when the request starts and
is removed whole when the result arrives. It never slows down,
never morphs into a check, and never stays on screen after the
result is shown. In a button it replaces the leading icon, the
button is disabled while it spins, and the label switches to
the progressive form ("Simpan perubahan" → "Menyimpan"); when
the result lands, the label moves to the past form
("Tersimpan") or the confirmed state takes over. The spinner
itself has no JavaScript; the consumer starts and stops it.

**Consumer provides:** where the spinner sits (inside a button,
at the head of a status line, in a card meta row), the size
class, and the label text in the progressive form. The label
is the contract: a spinner without words is a decoration.

**Accessibility:** the ring is `aria-hidden="true"` and the
state is announced through the label, which sits in a
`role="status"` live region so a screen reader hears
"Menyimpan" once when the wait starts and the new state when
it ends. Inside a button the button's `disabled` state is the
announcement; the spinner adds nothing. Under
`prefers-reduced-motion: reduce` the static arc plus the label
carry the whole meaning. The gold arc on the faint ring is
`accent` 11.5:1 against `bg`; the on-gold variant is `on-gold`
7.7:1 against `gold-deep`.

**Do not:** use a spinner as a page loader (Skeleton holds the
layout, the page loads behind it); put more than one spinner
in a single view; spin a status hue. The arc is always gold,
or `on-gold` on a gold fill; leave a spinner running after the
result arrived; show a spinner with no label in a panel; or
use it for a wait the user cannot cancel and cannot see
progress for; if the wait is long and unbounded, say so in
the label ("Menyimpan, mungkin butuh waktu").
