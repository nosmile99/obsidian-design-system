# Workload

How much of one person's capacity the sprint has already
spent. Estimate owns the size of one card and WipLimit owns
the ceiling of one column; Workload owns the person, so a
board stops assigning by feel, one member quietly carrying
26 points while the next carries 4, both looking the same
in the member list.

- Load is used against capacity, in the consumer's unit:
  estimate points by default ("13/20 poin"), hours or cards
  when `cfg.unit` says so. The bar is volume, so the full
  form says the percent beside the figures ("13/20 poin ·
  65%") and the rest underneath ("Sisa 7 poin"), because
  the next assignment is decided by what is left, not by
  what is taken. The compact form, for a member row, is a
  56px bar plus the bare figures; the word rides in
  `title` and the aria-label.
- Six states, computed from the ratio, never set by hand:
  none, empty (nothing assigned), light (under half),
  balanced (half to under 85%), full (85% to capacity),
  and over. The tone is the heat scale Priority and
  Deadline established: empty and light `muted`, balanced
  `gold-pale`, full `accent`, over `status-blocked`, gold
  earned as the capacity fills and red spent only past it.
  Full starts at 85% because the last 15% is headroom, not
  room: one medium card lands there, and a person at 18 of
  20 is full for planning even though the bar is not.
  The words say so in order: "Belum ada beban", "Ringan",
  "Seimbang", "Hampir penuh", "Penuh" at exactly capacity,
  and over counts the excess, "Lewat 6 poin".
- Over is drawn as excess, not as a longer bar. The track
  rescales to the used total: the capacity portion keeps
  its gold and the part past capacity is a
  `status-blocked` segment, so 26 of 20 reads as a full
  bar plus a red tail, the same reading WipLimit's excess
  slots established. A bar clamped at 100% would hide how
  far past the person is; a bar past 100% would break the
  row it sits in.
- None splits the two absences. No capacity says
  "Kapasitas belum diatur" with the load still counted
  beside it, because a person without a capacity is a
  choice, never a zero that would read as unavailable.
  Capacity without a recorded load says "Beban belum
  tercatat", the missing value voice, in `faint` at 400
  behind a dashed track, so the absence reads as checked
  rather than as empty.

**Behaviour:** `Obsidian.workload(root, cfg)` renders the
`.load` root and returns `{ state, used, capacity, ratio,
remaining, label, set }`. Values come from `cfg.used` /
`cfg.capacity` or `data-used` / `data-capacity`, the unit
from `cfg.unit` or `data-unit`, and `cfg.name` names the
person in the aria-label and the status line ("Beban kerja
Nadia: Seimbang, 13 dari 20 poin, sisa 7 poin"). Used is a
finite number from 0, capacity a finite number above 0,
either `null` for none; decimals are kept and shown with a
comma ("7,5 jam"). An invalid initial value falls back to
none; `set({ used, capacity, unit, name })` takes any
field alone, refuses an invalid value whole and keeps the
old set, and clears a field on `null`. Crossing into full
or over pops the track once and morphs the status line
("Status: Beban Nadia hampir penuh, 18 dari 20 poin",
"Status: Beban Nadia lewat kapasitas, 26 dari 20 poin");
crossing back under morphs the recovery, so relief is
announced, not only breach. Moves that change no state
stay silent, and `onChange(state, used, capacity)` fires on
every accepted change. The hook never sums the board
itself; the consumer calls `set()` when a card is assigned
or released, the same contract as WipLimit's count.

**Consumer provides:** the used total per person, summed
from Estimate points or whatever the unit counts, the
capacity per person per sprint, and the name; the compact
form in member rows and assignment menus, the full form in
the sprint summary and the member detail. What a full or
over person triggers, a rebalance, a refusal, a smaller
next card, is the product's rule, never the component's.
Workload reports the load; it never blocks an assignment,
because the urgent card still has to land somewhere and
the team decides where.

**Accessibility:** both forms are one `role="img"` whose
aria-label carries the state, the figures, and the rest in
words ("Beban kerja Nadia: Lewat 6 poin, 26 dari 20 poin"),
with bar, word, and figures `aria-hidden` under it, so
load is never bar length or color alone. The status line
is `aria-live="polite"` in the consumer's markup, the same
contract as the other hooks, and only crossings into full
or over, and the way back under, speak. Under
`prefers-reduced-motion: reduce` the bar transition
resolves instantly through the shared variables.

**Do not:** block assigning to a full or over person, the
signal is not a lock; color balanced green or light gold,
heat is earned in order; clamp the over bar at 100% and
hide the excess, or stretch it past the track; show a
capacity of 0 for none, zero reads as unavailable; compare
people in different units on one list; or make the bar a
button that edits capacity, changing a person's capacity
belongs in sprint settings, in the open.
