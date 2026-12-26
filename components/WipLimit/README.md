# WipLimit

How full a column is allowed to get. BoardColumn owns the
lane and its count, Priority owns urgency, Estimate owns
size; WipLimit owns the ceiling, so a board stops showing a
bare count on one column, a red badge pasted on the next,
and nothing at all on the column that quietly holds
everything.

- A limit is a count of places, drawn as places: one slot
  per card the column may hold, filled slots solid, empty
  slots a `line-chip` outline on `fill`. Beside the slots
  the mono number says the same thing in figures, "3/5",
  because slots are read at a glance and figures are read
  exactly. Slots are drawn only while the larger of count
  and limit stays at 12 or under; past that the number and
  the word carry it alone, because a limit that big is a
  count, not a limit, and twelve ticks already say full.
- Five states, computed from count and limit, never set by
  hand: none (no limit), under, near (exactly one place
  left), full (count equals limit), and over. The tone is
  heat, the scale Priority and Deadline established: under
  `muted`, near `gold-pale`, full `accent`, over
  `status-blocked`. Gold is earned when the column fills,
  and red is spent only once the ceiling is broken, never
  on the way there. Slots past the limit are appended after
  a small gap in the blocked red while the places inside
  the limit keep their gold, so the eye sees which cards
  are the excess, not a column painted red whole.
- The word rides whenever there is something to say: near
  "Satu tempat tersisa", full "Penuh", over "Lewat 2" with
  the excess counted. Under with room to spare shows no
  word, the number is enough, and none says "Tanpa batas"
  in `faint` at 400 with the bare count and no slots, the
  missing value voice: a column without a limit is a
  choice, never a zero that would read as closed.
  `cfg.compact` drops the word for the column head, the
  full label riding in `title` and `aria-label`; the slots
  and the number stay, they are the compact form.
- The limit is a signal, never a lock. WipLimit reports
  full and over; it never refuses a card, disables the add
  button, or bounces a drop. A board that cannot take the
  urgent card is worse than a board over its limit, and
  the team, not the component, decides what an over column
  means today.

**Behaviour:** `Obsidian.wiplimit(root, cfg)` renders the
`.wip` span and returns `{ count, limit, state, label, set }`.
The values come from `cfg.count` / `cfg.limit` or
`data-count` / `data-limit`; count is an integer from 0,
limit an integer from 1 to 99 or `null` for none. An
invalid initial count falls back to 0 and an invalid limit
to none; `set({ count, limit })` takes either field alone,
refuses an invalid value whole and keeps the old pair, and
clears the limit on `limit: null`. `cfg.name` names the
column in the aria-label and the status line ("Batas WIP
In Progress: Penuh, 5 dari 5 kartu"). Crossing into full
or over pops the slots once and morphs the status line
("Status: In Progress penuh, 5 dari 5 kartu", "Status:
In Progress lewat batas, 7 dari 5 kartu"); crossing back
under the ceiling morphs it again ("Status: In Progress
di bawah batas, 4 dari 5 kartu"), so the recovery is
announced, not just the breach. Moves that change no state
stay silent. `onChange(state, count, limit)` fires on
every accepted change. The hook never re-counts the column
itself; the consumer calls `set()` when a card lands or
leaves, the same contract as Deadline's day roll.

**Consumer provides:** the count, the limit, and the column
name; the compact form in the column head beside the count
badge, the full form in the column settings and the board
summary. Whether a limit exists at all, what it is, and
what the team does when a column goes over are the
product's rules, never the component's. Done usually
carries no limit; a finished column with a ceiling is a
team choosing to say so.

**Accessibility:** the root is one `role="img"` whose
aria-label carries the state in words ("Batas WIP Blocked:
Lewat batas, 7 dari 5 kartu"), so full and over are never
color or slot shape alone; the slots, number, and word are
`aria-hidden` under it. The status line is
`aria-live="polite"` in the consumer's markup, the same
contract as the other hooks, and only state crossings
speak. Under `prefers-reduced-motion: reduce` the slot
transition resolves instantly through the shared variables
and the pop is skipped by the runtime's own scaling.

**Do not:** block a drop, disable adding, or hide the add
button at full; color near red or under green, heat is
earned in order; draw slots past 12 or shrink them to fit
a big limit; show a limit of 0 for none; put a percentage
next to the count, places are counted, not filled by
volume; or make the indicator a button that edits the
limit, changing the ceiling belongs in column settings, in
the open.
