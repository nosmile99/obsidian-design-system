# CardAge

How long a card has been sitting in its column. Deadline
owns the future, when a card is due; CardAge owns the
past, how long it has not moved, so a card quietly rotting
in In Progress says so instead of looking exactly like the
card that arrived this morning.

- Age is time in this column, never time since creation.
  Moving a card resets it, because the question the board
  asks is "how long has this been here", not "how old is
  this work"; a card that travelled three columns this
  week is moving, however old it is. The consumer passes
  the day the card entered the column as `cfg.since` (or
  `data-since`) and the column's name as `cfg.column`;
  without a name the words say "kolom ini".
- Seven states, computed from whole calendar days, never
  set by hand: none (no entry day recorded), fresh (entered
  today), recent (1 to 2 days), aging (3 to 6), stale (7 to
  13, a week without moving), stuck (14 or more, a whole
  sprint), and done. The tone is the heat scale Priority
  and Deadline established: fresh and recent `muted`, aging
  `gold-pale`, stale `accent`, stuck `status-blocked`, gold
  earned after a week and red spent only once a sprint has
  passed over the card. The words count the days and name
  the column, "6 hari di In Progress", fresh says "Baru
  masuk In Progress", and the full form adds the entry day
  in mono, "sejak 22 Des", so the count can be checked.
- The two forms split the quiet states. In the card
  detail, every state is named, and none says "Belum
  tercatat" in `faint` at 400 with a hollow dot, the
  missing value voice, so the absence reads as checked.
  On the card face, `cfg.compact` renders dot plus the
  bare count, "6 hari", only from aging up, and renders
  nothing at all for none, fresh, recent, and done,
  hidden, because most cards are young and the face only
  speaks when a card has sat too long. Done mutes
  everything the way Deadline's done does: a finished
  card shows its days in `faint` however long it sat,
  because age in the Done column is history, not debt.
- A `since` day in the future reads as fresh, never as a
  negative age: clock skew and imported boards produce
  tomorrow's entry day, and "-2 hari di In Progress" is
  noise nobody can act on. An impossible day like
  "2026-02-30" is not skew, it is no record, and falls
  back to none at install.

**Behaviour:** `Obsidian.cardage(root, cfg)` renders the
`.age` root and returns `{ state, days, label, set }`.
`cfg.today` is injectable for tests; time of day never
moves a boundary. `set(next, opts)` takes the new entry
day (ISO, `Date`, or `null` to clear) and optionally
`{ done, column }`; it refuses an invalid day whole and
keeps the old one, and reports `onChange(state, days)` on
every accepted change. Crossing into stale or stuck pops
the root once and morphs the status line ("Status: Sudah 14
hari di In Progress"); crossing back to fresh from stale
or stuck, the move that resets the age, morphs the
recovery ("Status: Kartu bergerak lagi"). Moves that change no state stay silent.
The hook never re-renders itself at midnight and never
moves, escalates, or reassigns the card; the consumer
re-calls `set()` when the day rolls or the card moves.

**Consumer provides:** the entry day per card, kept
current when a card changes column, the column name, the
done flag, the compact form on the card face and the full
form in the card detail. What a stale card triggers, a
nudge, a standup question, a reassignment, is the
product's rule, never the component's. CardAge reports
the sit; it never refuses a move and never ages a card
that is being worked on into an accusation, the words
count days, they do not blame anyone.

**Accessibility:** both forms are one `role="img"` whose
aria-label carries the sentence and the entry day in full
("Umur kartu: 6 hari di In Progress, sejak 22 Desember
2026"), with dot and words `aria-hidden` under it, so age
is never dot color alone. The entry day renders inside a
real `<time datetime>` in the full form and rides in
`title` on the compact form. The status line is
`aria-live="polite"` in the consumer's markup, the same
contract as the other hooks, and only crossings into
stale or stuck, and the move back to fresh, speak. Under
`prefers-reduced-motion: reduce` the pop resolves
instantly through the shared variables.

**Do not:** count from creation instead of column entry;
show the compact form on a young card, the face speaks
only from aging up; color aging red, three quiet days are
normal and red is spent at a sprint; keep shouting age in
the Done column; render a negative age from a future
entry day; or let the component move, escalate, or blame,
it counts days and the team decides what they mean today.
