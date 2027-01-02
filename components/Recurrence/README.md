# Recurrence

How a card comes back. Deadline owns the one date this card
is due and Calendar owns the month; Recurrence owns the
pattern behind the next copy, so a weekly report stops
wearing a fresh hand-typed date every Monday and says
"Setiap Senin" with the next one named beside it.

- The pattern is said in words, never as a code: "Setiap
  hari", "Tiap 3 hari", "Setiap Senin, Rabu, dan Jumat",
  "Setiap hari kerja", "Tiap 2 minggu pada Senin dan
  Kamis", "Tanggal 1 tiap bulan", "Tanggal 15 tiap 3
  bulan". Weekdays read Monday first, the week the team
  plans in, whatever order they arrived in. The full form
  adds the next occurrence in mono, "berikutnya 4 Jan",
  inside a real `<time datetime>`, because a pattern
  without its next date is a promise nobody can check.
- Three states, computed from the rule, never set by hand:
  none, active, and ended. The next occurrence is the
  first one after today: today's instance is the card
  itself, and Deadline already owns it. A rule with an
  `ends` day whose next occurrence would fall past it is
  ended, and the full form keeps the pattern in words,
  "Setiap Senin, sudah berakhir", beside the day it
  ended, because a finished rhythm is history, not an
  absence. None says "Tidak berulang" in `faint` at 400
  with a hollow dot, the missing value voice.
- The anchor is part of the rule. `start` fixes the phase
  of every interval above one, which week a two-week
  rhythm lands in and which month a quarterly one does,
  so two cards both "tiap 2 minggu" can honestly fall on
  opposite weeks. A monthly day past the month's end
  clamps to its last day, tanggal 31 landing on 28
  Februari, never skipping the month and never spilling
  into March: a monthly bill that vanishes in February
  is a bug wearing a calendar.
- The tone stays quiet, because recurrence is rhythm, not
  heat: the word in `muted`, one `accent` dot for active,
  gold as a small light and nothing more. Red is never
  spent here and green is never earned; a pattern that
  ended is `faint`, not an alarm. `cfg.compact` on the
  card face shortens the pattern, "Tiap Senin", "Tgl 1
  tiap bulan", with the full sentence in `title`, and
  renders nothing at all for none, hidden, because most
  cards happen once and the face stays clean. Ended still
  shows on the face, "Berulang selesai", so nobody waits
  for a copy that is not coming.

**Behaviour:** `Obsidian.recurrence(root, cfg)` renders the
`.recur` root and returns `{ state, pattern, next, label,
rule, set }`. The rule arrives as `{ freq, interval, start,
ends, weekdays, monthDay }` with `freq` `daily`, `weekly`,
or `monthly`, `interval` 1 to 12, `weekdays` 0 to 6 as
`Date` counts them for weekly, and `monthDay` 1 to 31 for
monthly; `start` defaults to today, `weekdays` to the
start day, and `monthDay` to the start date. An invalid
rule at install falls back to none; `set(rule)` refuses an
invalid rule whole and keeps the old one, `set(null)`
clears on purpose, and setting the rule already held is a
silent no-op. A change pops the root once and morphs the
status ("Status: Kartu berulang, setiap Senin, berikutnya
Senin, 4 Januari 2027", "Status: Pengulangan dihapus",
"Status: Pengulangan selesai, berakhir 28 Desember
2026"), and `onChange(state, next)` fires with the next
occurrence as an ISO day or `null`. `cfg.today` is
injectable for tests, whole calendar days so time of day
never moves a boundary, and the component never re-renders
itself at midnight; the consumer re-calls `set()` when the
day rolls. It reports the pattern and the next day; it
never creates the next card, moves a deadline, or copies
assignees, because what a recurrence spawns is the
product's rule.

**Consumer provides:** the rule per card, stored however
the product stores it, and the spawning itself when an
occurrence lands. Whether completing a card creates its
successor, whether a missed occurrence stacks or is
skipped, and who the copy is assigned to are the product's
rules, never the component's. Recurrence says when the
next one falls; it never makes it.

**Accessibility:** both forms are `role="img"` labelled
with the whole sentence ("Pengulangan: Setiap Senin,
berikutnya Senin, 4 Januari 2027", "Pengulangan: Tanggal
1 tiap bulan, berikutnya Senin, 1 Februari 2027",
"Pengulangan: Tidak berulang"), so the pattern is never
dot color or a shortened face word alone. The status line
is `aria-live="polite"` in the consumer's markup, the same
contract as the other hooks, and only an actual rule
change speaks.

**Do not:** show a raw rule code ("FREQ=WEEKLY") where the
words fit; count today as the next occurrence, that
instance is this card; let tanggal 31 skip February or
spill into March, clamp it; drop the anchor and let every
two-week rhythm drift onto the same week; paint an ended
pattern red or hide it from the face; or spawn the next
card from this component, it reports the rhythm and the
product does the copying.
