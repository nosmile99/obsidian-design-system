# Obsidian changelog

All notable changes to the Obsidian design system, newest first.
One entry per daily iteration. The original export (README.md,
tokens.json, tokens.css, components/, assets/) is Ryuki's Claude
artifact export, imported 2026-11-02; entries below record what
changed after import, not the import's own contents.

## [1.58.0] - 2027-01-02

Fifty-eighth daily iteration after adoption. Added one
component: Recurrence (`components/Recurrence/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- How a card comes back (`.recur`, pattern in words plus the
  next occurrence in mono). The pattern is never a code:
  "Setiap hari", "Tiap 3 hari", "Setiap Senin, Rabu, dan
  Jumat", "Setiap hari kerja", "Setiap akhir pekan", "Tiap
  2 minggu pada Senin dan Kamis", "Tanggal 1 tiap bulan",
  "Tanggal 15 tiap 3 bulan", weekdays read Monday first
  whatever order they arrived in. Three states computed
  from the rule, never set by hand: none, active, and
  ended. The next occurrence is the first one after today,
  today's instance being the card itself and Deadline
  already owning it, and the full form names it beside the
  pattern, "berikutnya 4 Jan" inside a real
  `<time datetime>`, because a pattern without its next
  date is a promise nobody can check. The `start` day
  anchors the phase of every interval above one, so two
  cards both "tiap 2 minggu" can honestly fall on opposite
  weeks, and a monthly day past the month's end clamps to
  its last day, tanggal 31 landing on 28 Februari, never
  skipping the month and never spilling into March. A rule
  whose next occurrence would fall past its `ends` day is
  ended, the full form keeping the pattern in words,
  "Setiap Senin, sudah berakhir", beside the day it ended,
  a finished rhythm being history, not an absence. The
  tone stays quiet, recurrence being rhythm, not heat: the
  word in `muted`, one `accent` dot for active, gold as a
  small light and nothing more, red never spent and green
  never earned. The two forms split the missing value: the
  full form names none, "Tidak berulang" in `faint` at 400
  with a hollow dot, while `cfg.compact` on the card face
  shortens the pattern, "Tiap Senin", "Tgl 1 tiap bulan",
  renders nothing at all for none, hidden, and still shows
  ended, "Berulang selesai", so nobody waits for a copy
  that is not coming. `Obsidian.recurrence(root, cfg)`
  takes a rule `{ freq, interval, start, ends, weekdays,
  monthDay }`, interval 1 to 12, and returns `{ state,
  pattern, next, label, rule, set }`; an invalid rule at
  install falls back to none, `set()` refuses an invalid
  rule whole and keeps the old one, clears on `null`, and
  setting the rule already held is a silent no-op. A change
  pops the root and morphs the status ("Status: Kartu
  berulang, setiap Senin, berikutnya Senin, 4 Januari
  2027", "Status: Pengulangan dihapus", "Status:
  Pengulangan selesai, berakhir 28 Desember 2026"), and
  `onChange(state, next)` fires with the next occurrence
  as an ISO day or `null`. `cfg.today` is injectable for
  tests and it never re-renders itself at midnight. It
  reports the rhythm and never creates the next card,
  moves a deadline, or copies assignees: what a recurrence
  spawns is the product's rule.
- Rationale: Deadline owns the one date this card is due,
  Calendar owns the month, and CardAge owns how long it has
  sat, but nothing owned the pattern behind the next copy,
  so a weekly report wore a fresh hand-typed date every
  Monday, a monthly bill due tanggal 31 silently skipped
  February on one board and spilled into March on the
  next, and a rhythm that had ended looked exactly like a
  card that happened once. Recurrence names that pattern
  with the system's own materials, the missing value voice
  split by form, and two new rules, the next occurrence is
  after today and a monthly day clamps instead of
  skipping; it changes no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.recur` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.recurrence` added to
  `components/bundle.js` and typed in `index.d.ts`, and a
  live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 19 to 20, version shown v1.58.0, search finds it).
  No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script
  against a fixed today, Saturday 2 January 2027) passes
  37/37 checks across the smoke page, the preview with its
  demo buttons, and the docs site. Weekly Monday reads
  "Setiap Senin" with "berikutnya 4 Jan", the ISO day in
  `datetime` and `data-next`, and the full sentence in
  aria-label; a Saturday rule counts strictly after today
  to 9 January; daily interval 3 and monthly interval 3
  land on their anchors; two weekly interval-2 rules
  anchored a week apart fall on opposite weeks, 4 and 11
  January; tanggal 31 lands 31 January and clamps to 28
  Februari; unsorted duplicate weekdays render Monday
  first and deduped; hari kerja, akhir pekan, and all
  seven days say their words; omitted weekdays and
  monthDay default from the start day; ended keeps its
  pattern beside "berakhir 28 Des 2026" with no next, and
  compact ended still shows "Berulang selesai"; full none
  names "Tidak berulang" while compact none hides empty;
  compact shortens to "Tiap Senin" and "Tgl 1 tiap bulan"
  with the sentence in `title`; eleven invalid rules fall
  back to none at install; a future start is its own first
  occurrence, an `ends` day on the next occurrence stays
  active and one day earlier ends it; `set()` refuses an
  invalid rule whole, a same-rule set stays silent with no
  `onChange`, and changes to monthly, to none, and to
  ended morph the status in turn with `onChange` firing in
  order; the preview's four faces read weekly, monthly,
  daily, hidden, its six detail rows read daily to none,
  its demo switches to monthly, clears, and returns to
  weekly with all three announcements, and there is no
  horizontal overflow at 390px; the docs section, sidebar
  link, group count, version, search, faces, and demo all
  check out with no page errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.57.0] - 2026-12-30

Fifty-seventh daily iteration after adoption. Added one
component: Approval (`components/Approval/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- Whose decision this card is still waiting for (`.appr`,
  head word plus mono fraction, one named row per
  peninjau). Five states computed from the approver list,
  never set by hand: none, pending, approved, rejected,
  and changes. An approver is a person, not a checkbox:
  every peninjau is named with their own state beside it,
  "Menunggu", "Menyetujui", "Menolak", or "Minta revisi",
  the head counts in words and figures together,
  "Menunggu persetujuan" beside "1/3 menyetujui", and the
  list caps at five rows with a "+N orang lagi" remainder,
  because a detail panel is not an org chart. The
  precedence is the rule: one rejection decides the whole
  card even while others still wait, and their rows then
  say "Tidak lagi ditunggu" so nobody chases a decision
  already made; a request for changes outranks pending but
  not rejection, revisi sending the card back to its
  author while a rejection ends the question; approved is
  every approver, never a majority, a quorum being the
  product's rule to model by shortening the list. The tone
  is the heat scale Priority and Deadline established,
  pending `gold-pale`, changes `accent`, approved
  `status-done`, rejected `status-blocked`, gold earned
  when the card comes back to you and red spent only on
  the final no, row dots carrying the same tones per
  person. The two forms split the missing value: the full
  form names none, "Tidak perlu persetujuan" in `faint`
  at 400 with a hollow dot, while `cfg.compact` on the
  card face renders dot plus word and nothing at all for
  none, hidden, because most cards need no approval.
  `Obsidian.approval(root, cfg)` takes approvers as
  `{ id, name, state }`, drops duplicate ids and unnamed
  entries, reads an unknown state as waiting, and returns
  `{ state, approved, waiting, total, label, approvers,
  set, decide }`; `set(list)` refuses a non-array whole,
  `decide(id, state)` flips one approver and returns
  false for an unknown id or state. Crossing into
  approved, rejected, or changes pops the head and morphs
  the status ("Status: Persetujuan lengkap, 3 dari 3
  menyetujui", "Status: Ditolak oleh Nadia"), crossing
  back to pending morphs the recovery, moves that change
  no state stay silent, and `onChange(state, approved,
  total)` fires on every accepted change. It reports the
  decision and never moves the card or nags the waiting:
  what a rejection triggers is the product's rule.
- Rationale: BlockedBy owns the cards this one waits on
  and StatusPill owns the column, but nothing owned the
  people, so a card that could not move until Nadia and
  Bima agreed wore a bare Blocked pill and sent the team
  asking around for whose word was missing, while the
  card nobody needed to approve looked exactly the same.
  Approval names that pattern with the system's own
  materials, the heat scale, the missing value voice
  split by form, and one new rule, one rejection decides
  and the waiting rows stop being waited on; it changes
  no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.appr` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.approval` added to
  `components/bundle.js` and typed in `index.d.ts`, and
  a live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 18 to 19, version shown v1.57.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 46/46 checks across the smoke page, the preview
  with its demo buttons, and the docs site. Pending reads
  "Menunggu persetujuan" beside "1/3 menyetujui" with
  the waiting names in aria-label; approved, rejected,
  and changes land on their words, rejected outranking
  changes and its waiting row reading "Tidak lagi
  ditunggu" while the changes waiting row still says
  "Menunggu"; full none names the absence with no list,
  compact none hides empty; a dirty list with a duplicate
  id, an empty id, a blank name, and an unknown state
  renders the clean two with the unknown read as waiting,
  seven approvers cap at five rows behind "+2 orang
  lagi", three waiting names join as "Nadia, Bima, dan
  Raka", and markup in a name renders as text, never as
  elements; `decide()` refuses an unknown id and an
  invalid state, a same-state decide stays silent, one
  more approval stays pending without speaking, crossings
  into approved, rejected, back to pending, and changes
  morph the status in turn with `onChange` firing in
  order, `set()` refuses a non-array whole, clearing to
  none announces and returning to pending stays silent;
  the preview's four faces read pending, approved,
  rejected, hidden, its five detail rows read pending to
  none, its demo approves to complete, resets, and
  rejects with both announcements, and there is no
  horizontal overflow at 390px; the docs section, sidebar
  link, group count, version, search, and demo all check
  out with no page errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.56.0] - 2026-12-29

Fifty-sixth daily iteration after adoption. Added one
component: Workload (`components/Workload/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- How much of one person's capacity the sprint has already
  spent (`.load`, word plus mono figures over a 6px track,
  the rest underneath). Load is used against capacity in
  the consumer's unit, estimate points by default ("13/20
  poin"), hours or cards when `cfg.unit` says so, decimals
  kept and shown with a comma. Six states computed from
  the ratio, never set by hand: none, empty, light (under
  half), balanced (half to under 85%), full (85% to
  capacity), and over. The tone is the heat scale Priority
  and Deadline established, empty and light `muted`,
  balanced `gold-pale`, full `accent`, over
  `status-blocked`, gold earned as the capacity fills and
  red spent only past it. Full starts at 85% because the
  last 15% is headroom, not room: one medium card lands
  there, so 18 of 20 is "Hampir penuh" for planning even
  though the bar is not, "Penuh" at exactly capacity, and
  over counts the excess, "Lewat 6 poin". The full form
  says the percent beside the figures and "Sisa 7 poin"
  underneath, because the next assignment is decided by
  what is left; the compact form for a member row is a
  56px bar plus the bare figures, the word in `title` and
  the aria-label. Over rescales the track to the used
  total, the capacity portion keeping its gold and the
  part past capacity a `status-blocked` segment, so 26 of
  20 reads as a full bar plus a red tail, the reading
  WipLimit's excess slots established, never a bar clamped
  at 100% hiding the excess. None splits the two
  absences: no capacity says "Kapasitas belum diatur" with
  the load still counted, a choice never a zero that reads
  as unavailable, and capacity without a recorded load
  says "Beban belum tercatat" in `faint` at 400 behind a
  dashed track. `Obsidian.workload(root, cfg)` takes the
  values from cfg or `data-used`/`data-capacity`, the unit
  and name likewise, and returns `{ state, used, capacity,
  ratio, remaining, label, set }`; `set(next)` takes any
  field alone, refuses an invalid value whole and keeps
  the old set, clears on `null`, and reports
  `onChange(state, used, capacity)` on every accepted
  change. Crossing into full or over pops the track and
  morphs the status ("Status: Beban Nadia hampir penuh, 18
  dari 20 poin"), crossing back under morphs the recovery,
  and moves that change no state stay silent. It never
  sums the board and never blocks an assignment: what a
  full person triggers is the product's rule.
- Rationale: Estimate owns the size of one card and
  WipLimit owns the ceiling of one column, but nothing
  owned the person, so assignment ran on feel and one
  member quietly carrying 26 points looked exactly like
  the next carrying 4 in every member list. Workload names
  that pattern with the system's own materials, the heat
  scale, the excess segment, the missing value voice split
  by which absence it is, and one new rule, full starts at
  85% because headroom is not room; it changes no other
  component's contract.
- Bundle integration done in the same run, not pending:
  the `.load` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.workload` added to
  `components/bundle.js` and typed in `index.d.ts`, and
  a live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 17 to 18, version shown v1.56.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 38/38 checks across the smoke page, the preview
  with its demo buttons, and the docs site. Balanced reads
  "Seimbang" with "13/20 poin · 65%", "Sisa 7 poin", and
  the full sentence in aria-label; the boundaries land
  empty at 0, light under half, balanced at exactly half
  and at 84.5%, full at exactly 85% and "Penuh" at
  capacity, over counting "Lewat 6 poin" with the gold
  segment at 76.92% and the red excess at 23.08%; invalid
  `set()` values are refused whole and keep the old pair,
  a same-value set stays silent, crossings into over, back
  under, and into none morph the status in turn, and
  `onChange` fires in order; both none absences say their
  own words, `data-used`/`data-capacity`/`data-unit` are
  read with decimals shown as "7,5/10 jam · 75%", compact
  over shows the bare figures with the word in `title`,
  an invalid initial pair falls back to none, and markup
  in name and unit renders as text, never as elements;
  the preview's four member rows read balanced, over,
  light, none, its seven full rows read empty to none,
  its demo fills into full then over and releases back
  with all three announcements, and there is no horizontal
  overflow at 390px; the docs section, sidebar link, group
  count, version, search, rows, and demo all check out
  with no page errors. (The Google Fonts import cannot
  load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.55.0] - 2026-12-28

Fifty-fifth daily iteration after adoption. Added one
component: CardAge (`components/CardAge/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- How long a card has been sitting in its column (`.age`,
  dot plus words, the entry day in mono beside them).
  Age is time in this column, never since creation, so
  moving a card resets it: the board's question is how
  long this has been here, and a card that travelled
  three columns this week is moving however old it is.
  Seven states computed from whole calendar days, never
  set by hand: none, fresh (entered today), recent (1 to
  2 days), aging (3 to 6), stale (7 to 13, a week without
  moving), stuck (14 or more, a whole sprint), and done.
  The tone is the heat scale Priority and Deadline
  established, fresh and recent `muted`, aging
  `gold-pale`, stale `accent`, stuck `status-blocked`,
  gold earned after a week and red spent only once a
  sprint has passed over the card. The words count the
  days and name the column, "6 hari di In Progress",
  fresh says "Baru masuk In Progress", and the full form
  adds "sejak 22 Des" in mono so the count can be
  checked; without a column name the words say "kolom
  ini". The two forms split the quiet states: in the
  detail every state is named and none says "Belum
  tercatat" in `faint` at 400 with a hollow dot, the
  missing value voice, while `cfg.compact` on the card
  face renders dot plus the bare count, "6 hari", only
  from aging up and nothing at all, hidden, for none,
  fresh, recent, and done, because most cards are young
  and the face only speaks when a card has sat too long.
  Done mutes everything the way Deadline's done does, a
  finished card showing its days in `faint` however long
  it sat, age in the Done column being history, not
  debt. A `since` day in the future reads as fresh,
  never a negative age, clock skew being noise nobody
  can act on; an impossible day like "2026-02-30" is no
  record and falls back to none. `Obsidian.cardage(root,
  cfg)` takes the entry day from `cfg.since` or
  `data-since`, the column from `cfg.column` or
  `data-column`, `cfg.today` injectable for tests, and
  returns `{ state, days, label, set }`; `set(next,
  opts)` refuses an invalid day whole and keeps the old
  one, clears on `null`, takes `done` and `column`
  changes, and reports `onChange(state, days)` on every
  accepted change. Crossing into stale or stuck pops
  the root and morphs the status ("Status: Sudah 14
  hari di In Progress"), the move back to fresh morphs
  the recovery ("Status: Kartu bergerak lagi"), and
  moves that change no state stay silent. It never
  re-renders itself at midnight, and it counts days
  without blaming anyone: what a stale card triggers is
  the product's rule.
- Rationale: Deadline owns the future and BlockedBy owns
  the relation between cards, but nothing owned the
  past, so a card rotting in In Progress for two weeks
  looked exactly like the card that arrived this
  morning, and every board built on this system would
  have invented its own staleness badge, its own
  thresholds, and its own red. CardAge names that
  pattern with the system's own materials, the heat
  scale, the missing value voice split by form, and one
  new rule, age is time in the column and a move resets
  it; it changes no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.age` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.cardage` added to
  `components/bundle.js` and typed in `index.d.ts`, and
  a live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 16 to 17, version shown v1.55.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script
  against a fixed today) passes 43/43 checks across the
  smoke page, the preview with its demo buttons, and
  the docs site. Fresh reads "Baru masuk In Progress"
  with the long date in aria-label and the ISO day in
  `datetime`; recent, aging in `gold-pale`, stale at
  exactly 7, and stuck at exactly 14 land on their
  boundaries; done is `faint` behind its sentence; none
  says "Belum tercatat" with no `time` element; an
  impossible initial day falls back to none, a future
  entry day reads fresh at 0, a missing column name
  says "kolom ini", and `data-since`/`data-column` are
  read; compact recent, none, and done hide empty while
  compact aging shows "5 hari" with the full sentence
  in `title`; a column name carrying markup renders as
  text, never as elements; `set()` refuses an invalid
  day and keeps the old label, aging stays silent,
  stale and stuck crossings and the move back to fresh
  morph the status in turn, `set(null)` clears, the
  done and column options land, and `onChange` fires
  in order; the preview's four faces read aging, stuck,
  hidden, hidden, its seven detail rows read fresh to
  none, its demo waits into stale then stuck and moves
  back to fresh with both announcements, and there is
  no horizontal overflow at 390px; the docs section,
  sidebar link, group count, version, search, faces,
  rows, and demo all check out with no page errors.
  (The Google Fonts import cannot load in the sandbox;
  the failed font fetch is environmental and excluded
  from the error check.)

## [1.54.0] - 2026-12-27

Fifty-fourth daily iteration after adoption. Added one
component: BlockedBy (`components/BlockedBy/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- Which other cards this card is waiting on (`.dep`, head
  word plus mono fraction, one named row per penahan).
  Three states computed from the blocker list, never set
  by hand: none, waiting, and clear. A blocker is a card,
  not a status: every penahan is named by title with its
  own state beside it, "Selesai" or "Belum", and done
  blockers stay in the list struck through in `faint`
  until the consumer clears them, because the history of
  what held the card is part of why it starts when it
  starts. Waiting is `gold-pale`, attention without
  alarm, since waiting on another card is normal work and
  red stays spent on breach, overdue, and Mendesak;
  clear is `status-done` and says "Bisa jalan", the one
  moment the component earns green. The head counts in
  words and figures together, "Menunggu 2 kartu" beside
  "1/3 selesai", and the list caps at five rows with a
  "+N kartu lagi" remainder, because a detail panel is
  not a dependency graph. The two forms split the missing
  value: the full form names none, "Tidak ada penahan"
  in `faint` at 400 with a hollow dot, so the absence
  reads as checked, while `cfg.compact` on the card face
  renders dot plus word for waiting and clear and
  nothing at all for none, hidden, because most cards
  wait on nothing and the face stays clean. A card cannot
  wait on itself: a blocker matching `cfg.selfId` is
  dropped, as are duplicate ids after the first and
  entries without an id or a title, so a dirty list
  renders the clean subset; longer cycles are the
  product's graph to police. `Obsidian.blockedby(root,
  cfg)` takes blockers as `{ id, title, done }` and
  returns `{ state, waiting, total, label, blockers,
  set, resolve }`; `set(list)` refuses a non-array whole
  and keeps the old list, `resolve(id, done)` flips one
  blocker and returns false for an unknown id. Crossing
  waiting to clear pops the head and morphs the status
  ("Status: Semua penahan selesai, kartu bisa jalan"),
  crossing back morphs it again ("Status: Menunggu 2
  kartu lagi"), moves that change no state stay silent,
  and `onChange(state, waiting, total)` fires on every
  accepted change. With `cfg.onOpen` each row is a button
  that reports its blocker; without it the rows are plain
  list items. The component reports the wait and never
  refuses a move.
- Rationale: Priority owns urgency, Deadline owns time,
  Estimate owns size, and WipLimit owns the column
  ceiling, but nothing owned the relation between cards,
  so a blocked card would wear a bare Blocked pill and
  send the team asking around for what it waits on.
  BlockedBy names that pattern with the system's own
  materials, the missing value voice split by form, and
  one new rule, a blocker is a card, not a status; it
  changes no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.dep` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.blockedby` added
  to `components/bundle.js` and typed in `index.d.ts`,
  and a live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 15 to 16, version shown v1.54.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 34/34 checks across the smoke page, the preview
  with its demo buttons, and the docs site. A dirty list
  with a self reference, a duplicate id, an empty id,
  and a blank title renders the clean three; waiting
  reads "Menunggu 2 kartu" beside "1/3 selesai" with the
  full aria-label and `role="group"`; a title carrying
  markup renders as text, never as elements; row click
  reports the blocker through `onOpen`; resolving an
  unknown id returns false, resolving a done blocker is a
  silent no-op, resolving one of two stays waiting with
  the status untouched, resolving the last crosses to
  clear, `set()` refuses a non-array whole, reopening a
  blocker crosses back to waiting with the status morphed
  to the recovery, and seven blockers cap at five rows
  behind "+2 kartu lagi", with `onChange` firing in
  order; compact clear says "Bisa jalan" with its label,
  compact none hides empty, and full none names "Tidak
  ada penahan"; the preview's four faces read waiting,
  clear, waiting one, and hidden, its demo resolves to
  clear and reopens to waiting with both announcements,
  and there is no horizontal overflow at 390px; the docs
  section, sidebar link, group count, version, search,
  faces, detail rows, and demo all check out with no
  page errors.

## [1.53.0] - 2026-12-26

Fifty-third daily iteration after adoption. Added one
component: WipLimit (`components/WipLimit/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- How full a column is allowed to get (`.wip`, one slot
  per place beside the mono count over limit, "3/5").
  Five states computed from count and limit, never set by
  hand: none, under, near (exactly one place left), full,
  and over. Filled slots are solid, empty slots a
  `line-chip` outline on `fill`, and slots draw only
  while the larger of count and limit stays at 12 or
  under, past that the number and the word carry it
  alone, because a limit that big is a count, not a
  limit. The tone is the heat scale Priority and Deadline
  established: under `muted`, near `gold-pale`, full
  `accent`, over `status-blocked`, gold earned when the
  column fills and red spent only past the ceiling. The
  excess slots append after a small gap in the blocked
  red while the places inside keep their gold, so the
  eye sees which cards are the excess, not a column
  painted red whole. The word rides whenever there is
  something to say, near "Satu tempat tersisa", full
  "Penuh", over "Lewat 2" with the excess counted; under
  with room shows no word, and none says "Tanpa batas"
  in `faint` at 400 with the bare count and no slots,
  the missing value voice, never a zero that would read
  as closed. `cfg.compact` drops the word for the column
  head, the full label in `title` and `aria-label`. The
  limit is a signal, never a lock: it reports full and
  over and never refuses a card, disables adding, or
  bounces a drop. `Obsidian.wiplimit(root, cfg)` takes
  count and limit from cfg or `data-count`/`data-limit`
  (count an integer from 0, limit 1 to 99 or `null`),
  falls back to 0 and none on invalid initial values,
  and returns `{ count, limit, state, label, set }`;
  `set({ count, limit })` takes either field alone,
  refuses an invalid value whole and keeps the old pair,
  and clears the limit on `null`. Crossing into full or
  over pops the slots once and morphs the status
  ("Status: In Progress penuh, 5 dari 5 kartu", "Status:
  In Progress lewat batas, 7 dari 5 kartu"), crossing
  back under morphs the recovery, moves that change no
  state stay silent, and `onChange(state, count, limit)`
  fires on every accepted change. The aria-label carries
  the state in words ("Batas WIP Blocked: Lewat batas, 7
  dari 5 kartu"), so full and over are never color or
  slot shape alone.
- Rationale: BoardColumn owns the lane and its count,
  Priority owns urgency, and Estimate owns size, but
  nothing owned the ceiling, so every board built on
  this system would show a bare count on one column,
  paste a red badge on the next, and leave the column
  that quietly holds everything saying nothing. WipLimit
  names that pattern with the system's own materials,
  the heat scale, the missing value voice, and one new
  rule, a limit is a signal and never a lock; it changes
  no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.wip` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.wiplimit` added to
  `components/bundle.js` and typed in `index.d.ts`, and
  a live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 14 to 15, version shown v1.53.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 31/31 checks across the smoke page, the preview
  with its demo buttons, and the docs site. Under reads
  2/6 with six slots, two lit, no word, and the full
  aria-label; near says "Satu tempat tersisa"; full
  lights five slots in `accent` behind "Penuh"; over
  appends two red excess slots after the gap behind
  "Lewat 2"; none shows the bare count and "Tanpa batas"
  with no slots and no `data-limit`; a 14/20 limit drops
  the slots and keeps the number; compact drops the word
  and carries the label in `title`; invalid initial
  values fall back to 0 and none, `set()` refuses -1,
  2.5, 0, and 100 while keeping the pair, a same-value
  `set()` stays silent, crossings into full and over and
  back under fire `onChange` in order with the status
  morphed to the recovery, and `limit: null` clears; the
  preview's six rows read Backlog to Arsip, Tambah kartu
  crosses to full then over without refusal, Kurangi
  kartu returns under with the status morphed; the docs
  section, sidebar link, group count, version, search,
  rows, and demo all check out with no page errors and
  no horizontal overflow at 390px. (The Google Fonts
  import cannot load in the sandbox; the failed font
  fetch is environmental and excluded from the error
  check.)

## [1.52.0] - 2026-12-25

Fifty-second daily iteration after adoption. Added one
component: Estimate (`components/Estimate/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- How big a card is, in points (`.est` read-only, `.est-pick`
  picker; the scale is none, then 1, 2, 3, 5, 8, 13, and it
  stops there). There is no 4, no 21, and no hours: the gaps
  widen on purpose because a big card is harder to size than
  a small one, and a card that wants more than 13 gets split
  into cards that fit, never estimated harder. Bands name the
  size in words, 1 and 2 Kecil, 3 and 5 Sedang, 8 Besar, 13
  Sangat besar, so the full label is "5 poin · Sedang" and 13
  adds the only instruction the component gives, "pecah
  kartu". The number sits in a mono pill (`fill`, `line-chip`,
  `radius-full`) beside the words at 12px/600 in `muted`; at
  8 and 13 the pill takes the quiet amber outline, never red,
  because effort is size, not urgency, and red stays spent on
  Mendesak and overdue. Belum diatur is a dashed pill and the
  words in `faint` at 400, the missing value voice, never a
  zero that would read as free. `cfg.compact` drops the words
  for a card meta row, the full label riding in `title` and
  `aria-label`. The picker is seven `.est-opt` pills, Belum
  diatur first so clearing is a choice, the selected option
  the quiet-control amber selection, each option announced
  with its band. `Obsidian.estimate(root, cfg)` takes the
  value from `cfg.points` or `data-points` and returns
  `{ points, band, label, set }`; anything off the scale (4,
  21, 0, 2.5, "5") falls back to none at install and `set()`
  refuses it and keeps the old value, while `set(null)`
  clears on purpose. The picker is a real radiogroup, one
  tab stop, arrows move and select, Home and End jump to the
  ends; a user change pops the pill once, morphs the status
  ("Estimasi diubah ke 5 poin", "Estimasi dihapus"), and
  reports `onChange(points, band)`, while `set()` updates
  without the status morph. A disabled picker dims to 45%,
  takes no focus, and refuses clicks and keys, while `set()`
  still works: disabled binds the user, not the data.
  Summing a column is the consumer's arithmetic, with none
  counted as unestimated, never as zero.
- Rationale: Priority owns urgency, Deadline owns when, and
  Checklist owns the parts, but nothing owned size, so every
  board built on this system would write "besar" in one
  title, "2 hari" on the next card, and nothing on the rest,
  and the first team to sum a sprint would invent its own
  scale. Estimate names that pattern with the system's own
  materials, the quiet-control selection, the missing value
  voice, and one new rule, 13 says pecah kartu; it changes
  no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.est` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.estimate` added to
  `components/bundle.js` and typed in `index.d.ts`, and a
  live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 13 to 14, version shown v1.52.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 37/37 checks across the smoke page and the docs
  site, and the preview with its demo buttons passes 7/7
  with the bundle injected the way the preview harness
  loads it. Five points read "5 poin · Sedang" with the
  words in aria-label; 13 carries the amber pill and the
  pecah kartu label; none says Belum diatur with no points;
  an off-scale `data-points` of 4 falls back to none and
  `set()` refuses 4, 21, and "5" while keeping the old
  value, accepts 2 as Kecil, and clears on `null`; the
  compact pill drops its words and keeps the title; the
  picker builds seven radios with Belum diatur first and
  the band in each aria-label, click selects 8 with the
  status morphed and `onChange` fired, ArrowRight reaches
  13 and wraps to none with "Estimasi dihapus", End and
  Home jump with focus following; the disabled picker
  carries no tab stops, refuses clicks, and still accepts
  `set()`; the preview's rows read 1 to Belum diatur and
  both demo buttons land; the docs section, sidebar link,
  group count, version, search, picker, and demo all check
  out with no page errors and no horizontal overflow at
  390px. (The Google Fonts import cannot load in the
  sandbox; the failed font fetch is environmental and
  excluded from the error check.)

## [1.51.0] - 2026-12-24

Fifty-first daily iteration after adoption. Added one
component: Deadline (`components/Deadline/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- When a card is due, said as the distance from today
  (`.due`, with `.due-full` for the property list and
  `.due-pill` where the state must hold its shape). Seven
  states computed from the date, never set by hand: none,
  overdue, today, tomorrow, soon (2 to 6 days), later (7
  or more), and done. Inside a week the distance is the
  fact ("Lewat 2 hari", "Hari ini", "Besok", "3 hari
  lagi"); past a week the date is ("12 Nov", the year
  added when it is not this year), and overdue always
  counts days, the date itself riding in `title`. The
  tone is heat, the Priority scale applied to time: later
  and soon `muted` (400 and 600, the words carrying the
  difference), tomorrow `text-soft`, today `accent`,
  overdue `status-blocked`; gold is earned on the day
  itself and red is spent only once it has passed.
  Belum diatur shows the calendar icon and the words in
  `faint` at 400, the missing value voice. Done mutes
  everything: a finished card shows its date in `faint`
  behind the `check` icon however late it finished,
  because a red date in the Done column is a debt nobody
  can pay. The full form adds the long date ("Besok ·
  25 Desember 2026", done "Selesai · 20 Desember 2026");
  the pill is the tag tint rule, 12% fill and 32% border
  in the tone. `Obsidian.deadline(root, cfg)` takes the
  date from `cfg.date` or `data-date` (ISO or `Date`,
  `null` for none, a non-date like "2026-02-30" falling
  back to none at install), `cfg.today` injectable for
  tests, whole calendar days so time of day never moves
  a boundary; `set()` refuses an invalid date and keeps
  the old one, clears on `null`, takes `done` and `full`
  changes, and reports `onChange(state, days)`. The
  label renders inside a real `<time datetime>` and the
  aria-label carries the full sentence ("Tenggat lewat
  2 hari, 22 Desember 2026"), so the state is never color
  alone. It never re-renders itself at midnight; the
  consumer re-calls `set()` when the day rolls.
- Rationale: DatePicker owns choosing the day and
  Calendar owns the month, but nothing owned the distance
  from today, so every board built on this system would
  show a bare "12 Nov" for a card due yesterday, paint
  tomorrow red on the next board, and leave finished
  cards shouting in the Done column. Deadline names that
  pattern with the system's own materials, the heat scale
  Priority established, the missing value voice, and the
  tag tint; it changes no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.due` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.deadline` added to
  `components/bundle.js` and typed in `index.d.ts`, and a
  live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 12 to 13, version shown v1.51.0, search finds
  it). No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script
  against a fixed today) passes 34/34 checks across the
  smoke page, the preview with its demo buttons, and the
  docs site. Overdue reads "Lewat 2 hari" in
  `status-blocked` with the long date in aria-label and
  title and the ISO day in `datetime`; today is `accent`,
  tomorrow `text-soft`, soon names its days in `muted`,
  later shows the short date with the year only across a
  year boundary; none says Belum diatur with no `time`
  element; a done overdue card is `faint` behind the
  check icon; the full form appends the long date and
  drops the title; the pill carries its tint and border;
  an impossible initial date falls back to none,
  `data-date` is read, `set()` refuses "2026-13-01" and
  keeps the old label, a valid `set()` fires `onChange`
  with state and days, `set(null)` clears, and a `Date`
  object lands on Hari ini; the preview's seven rows read
  overdue to done and both demo buttons land; the docs
  section, sidebar link, group count, version, search,
  rows, and demo all check out with no page errors and
  no horizontal overflow at 390px. (The Google Fonts
  import cannot load in the sandbox; the failed font
  fetch is environmental and excluded from the error
  check.)

## [1.50.0] - 2026-12-23

Fiftieth daily iteration after adoption. Added one
component: Priority (`components/Priority/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- How much a card matters, as four rising bars and a word
  (`.prio` read-only, `.prio-pick` picker; levels 0 Belum
  diatur, 1 Rendah, 2 Sedang, 3 Tinggi, 4 Mendesak, the
  whole scale, no level 5 and no custom names). The lit-bar
  count is the level, four 3px bars at heights 5, 8, 11,
  14px on a shared floor, unlit bars in `line-chip` so the
  ceiling stays visible; the tone is heat, not a hue per
  level, Rendah `faint`, Sedang `muted`, Tinggi `accent`,
  Mendesak `status-blocked`, gold earned at Tinggi and red
  spent only where it means act now. `.prio-word` (12px/600
  in the tone) rides whenever there is room; bars alone are
  allowed only in a card meta row, with `role="img"`, an
  aria-label, and a title carrying the words, and Mendesak
  is never bars alone in any row, the one level that must
  interrupt also says its name. Belum diatur shows four
  unlit bars and the words in `faint` at 400, the missing
  value voice, never a gap that reads as Rendah. The picker
  is five `.prio-opt` pills (`fill`, `line-strong`,
  `radius-full`), Belum diatur first so clearing is a
  choice, not a hidden gesture; the selected option is the
  quiet-control selection, amber outline on `amber-fill`
  with a `gold-pale` word, never the gold gradient, which
  would swallow the tone bars the option exists to show.
  `Obsidian.priority(root, cfg)` renders either form from
  `cfg.level` or `data-level` and returns `{ level, name,
  set }`; an invalid level falls back to 0 and `set()`
  refuses one and keeps the old. The picker is a real
  radiogroup, one tab stop, arrows move and select, Home
  and End jump to the ends; a user change pops the highest
  lit bar once, morphs the status ("Prioritas diubah ke
  Tinggi", "Prioritas dihapus"), and reports `onChange`,
  while `set()` updates without the status morph. A
  disabled picker dims to 45%, takes no focus, and refuses
  clicks and keys, while `set()` still works: disabled
  binds the user, not the data.
- Rationale: StatusPill owns the column, Tag owns the
  label, and the due date owns the deadline, but nothing
  owned urgency, so every board built on this system would
  encode it as a red label on one card, exclamation marks
  in a title on the next, and nothing on the rest. Priority
  names the pattern with the system's own materials, the
  tone system, the quiet-control selection, the missing
  value voice, and one new rule, Mendesak always says its
  name; it changes no other component's contract.
- Bundle integration done in the same run, not pending:
  the `.prio` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.priority` added to
  `components/bundle.js` and typed in `index.d.ts`, and a
  live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 11 to 12, version shown v1.50.0, search finds it).
  No token changes, no system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 43/43 checks across the smoke page, the preview
  with its demo buttons, and the docs site. Rendah renders
  one lit bar with title and aria-label and no word;
  Mendesak forces its word, lights four bars in
  `status-blocked`, and drops the title; Tinggi's bars are
  `accent`; an invalid `data-level` falls back to Belum
  diatur and `set()` refuses 5 and 2.5 while keeping the
  old level; the picker builds five radios with Belum
  diatur first and empty, the checked option alone
  tabbable; click selects Mendesak with the status morphed
  and `onChange` fired; ArrowRight wraps from Mendesak to
  none with "Prioritas dihapus", End and Home jump with
  focus following; `set()` leaves the status alone; the
  disabled picker carries `aria-disabled`, no tab stops,
  refuses clicks, and still accepts `set()`; the preview's
  five rows read Rendah to Belum diatur, its meta row is
  bars alone, and both demo buttons land; the docs
  section, sidebar link, group count, version, search,
  picker, and status all check out with no page errors
  and no horizontal overflow at 390px. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch
  is environmental and excluded from the error check.)

## Docs catch-up - 2026-12-22 (no version bump)

Integration pass, not a new component: the head stays [1.49.0].
The public docs site (`index.html`, mirrored byte for byte in
`kitchen-sink.html`) still showed v1.27.0 and had no demo for 17
components. It now shows v1.49.0 and demos every component:
DateRangePicker, ColorPicker, TreeView, MemberPicker, TagInput,
Dropzone, EditableText, and NotificationList (v1.26.0-v1.33.0),
Reaction, Divider, Sidebar, PageHead, StatusBar, Banner,
ConfirmDialog, PropertyList, and CodeBlock (v1.34.0-v1.42.0).
Sidebar had no demo section before, only the docs navigation
word; Sparkline from today's iteration already had one.

- Each demo folds the component's own `preview.html` markup and
  script into a demo-first section, alphabetical with the rest,
  with preview-only scaffolding CSS scoped under its `#ks-`
  section id. Component styles come from the bundle, so bundle
  fixes are not reverted. Demos only, no Reference blocks.
- Sidebar entries sit in their groups with corrected counts
  (Fondasi 9, Formulir 16, Navigasi 11, Papan & Data 11,
  Tampilan & Gerak 9, Umpan Balik 12; 68 components plus
  Introduction). The right rail's Umpan Balik anchor moved from
  Drawer to Banner, the group's new first entry, matching how
  the scrollspy derives rail targets.
- One fold fix: Sidebar and StatusBar previews both used the
  `sbFull`/`sbStatus*` ids, so StatusBar's ids carry a
  `--statusbar` suffix in the docs. No preview file changed.
- Verified in headless Chromium over the local page: 69
  sections, all 17 new demos render with content, sidebar
  search finds each new component, zero JavaScript exceptions,
  no horizontal overflow at 390px mobile width. The only
  resource errors were the pre-existing favicon 404 and the
  Google Fonts import failing through the local proxy.

## [1.49.0] - 2026-12-22

Forty-ninth daily iteration after adoption. Added one
component: Sparkline (`components/Sparkline/`, README.md +
preview.html), folded into the bundle and the docs site in
the same run.

- The trend inside a number (`.spark`, a real `<figure>`,
  `--spark-h` 36px, `.spark-sm` 24px, `.spark-lg` 56px;
  values in `data-values` or `cfg.values`, point names in
  `data-labels` or `cfg.labels`, at most 24 points). The
  hook draws one inline SVG: straight segments only, never
  a smoothed curve, because a curve invents values between
  the points; `.spark-line` 2px in `--tone` (gold `accent`
  at rest, a `tone-*` class recolors it), `.spark-area`
  the same tone at a 14% tint, the tag tint rule, never a
  solid fill; a 1px `line` baseline; `.spark-last` the
  final point ringed in `bg`, "sekarang" against the line.
  `.spark-meta` carries `.spark-label` (`type-overline`,
  `faint`), `.spark-delta` in mono naming the move in
  words ("naik 38%", "turun 12%", "tetap", first to last;
  a first value of 0 names the absolute move with its unit
  instead of a percentage), and `.spark-read` at the right
  for the scrubbed point. The delta is colored by whether
  the move is good, not by its direction: `cfg.goodWhen`
  is `"up"` by default and `"down"` for counts that should
  fall, good `status-done`, bad `status-blocked`, flat
  `faint`, the word always carrying the meaning. Hover,
  touch, and arrow keys (Left, Right, Home, End, Escape)
  scrub one point, snapping a hollow cursor and dashed
  guide to it and writing it into the readout; no values
  draws the dashed baseline and "Belum ada data", one
  value its single dot with no delta, a flat series runs
  the midline, and `set()` refuses non-finite values and
  keeps the old series. The line draws itself in once on
  the Honey Bubble duration and `set()` redraws without
  replaying it; the figure's `aria-label` stays in sync
  ("Kartu selesai, 7 titik, naik 100 persen, terakhir 18
  kartu") so the trend is never shape or color alone.
- Rationale: Metric owns the tile and its progress bar and
  Table owns the exact rows, but nothing owned the shape
  of the last few values, so every dashboard tile that
  wanted "ke arah mana" would have improvised its own tiny
  chart, its own smoothing, and its own delta colors, most
  of them coloring a falling blocked count red for falling.
  Sparkline names that pattern without changing Metric's,
  ProgressBar's, or Table's contract; the tint is the tag
  rule, the tone is the tone system, and the goodWhen rule
  is new.
- Bundle integration done in the same run, not pending:
  the `.spark` rules folded into `components/bundle.css`
  before the tones section, `Obsidian.sparkline` added to
  `components/bundle.js` and typed in `index.d.ts`, and a
  live demo section added to the docs site
  (`kitchen-sink.html`, copied byte-identical to
  `index.html`; sidebar entry under Papan & Data, group
  count 8 to 9, search finds it). No token changes, no
  system-wide rule changed, so README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script)
  passes 29/29 checks plus 6/6 on the preview with its
  demo buttons. The hook exists; the gold series renders
  line, tinted area, and last dot with delta "naik 100%"
  in `is-good`, readout "Min · 18 kartu", the synced
  aria-label, focusability, and the accent stroke; the
  blocked series reads "turun 64%" in `is-good` under
  `goodWhen: "down"` with the blocked tone on the line;
  the flat series reads "tetap" on the midline with no
  good or bad class; the empty figure draws the dashed
  baseline and "Belum ada data" and is not focusable;
  ArrowLeft scrubs to "Sab · 15 kartu" and morphs the
  status, Home jumps to the first point, Escape clears
  back to the last, pointer hover scrubs the middle point
  and leaving clears it; `set()` refuses a non-finite
  series and keeps the old one, names an absolute move
  from zero ("naik 5 kartu"), caps at 24 points, and a
  single value draws its dot with no delta; the preview's
  data button flips the blocked delta to "naik 80%" in
  `is-bad` and its empty toggle swaps "Belum ada data"
  and "tetap"; the docs site section, sidebar link, group
  count, both wired demos, and sidebar search all check
  out with no page errors. (The Google Fonts import cannot
  load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## Bundle catch-up - 2026-12-21 (no version bump)

Integration pass, not a new component: the head stays [1.48.0].
Folded the last 9 pending components (v1.34.0-v1.42.0) into the
shippable single-file bundle `components/bundle.css` (1399 -> 1644
lines) and `components/bundle.js` (2678 -> 3318 lines), finishing
the catch-up that folded v1.26.0-v1.33.0 earlier the same day.
Bundle integration is no longer pending for any component: every
component through v1.42.0 is in the bundle, and v1.43.0-v1.48.0
added only the Android portability mappings, which carry no
component code.

- Styles: the nine components' scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. Preview-only scaffolding is not folded
  in, and rules that already exist (.props/.prop/.pk/.pv base rows,
  .btn-2, .btn-sm, .avatar, .menu, .menu-item, .tag, .pill, .inp,
  .field, .m-lab, .kbd) are not duplicated. Three rules adjusted
  to the READMEs over the previews: the Sidebar 760px rule hides
  the sidebar itself (the preview scoped it to its demo frame),
  `.props` takes margin 0 (the preview's 8px top margin was demo
  spacing), and `.codeblock` drops its 8px top margin the same
  way. A disabled Reaction row keeps the on-gold text on a mine
  pill instead of muted on gold, and a Banner close button sits
  at the right edge even without an action beside it. No token
  changes, no README changes.
- Behaviour: bundle.js gains `reaction`, `sidebar`, `pagehead`,
  `statusbar`, `banner`, `confirmdialog`, `propertylist`, and
  `codeblock` on `window.Obsidian`, typed in `index.d.ts`,
  mirroring the per-component preview scripts; Divider is static
  markup and gets a no-hook comment, the RadioGroup precedent.
  Preview bugs fixed during the fold: Reaction's menu promised
  role="menu" but had no arrow keys and Tab stranded it open, a
  vanishing pill was removed on a hardcoded 160ms timer instead
  of the vanish itself, and seed names could disagree with the
  mine flag the label reads; Sidebar let a disabled item's click
  fall through to its href, and collapsing hid the labels without
  naming the items, so the hook manages aria-labels across the
  collapse; PageHead only reported the gold action, so every
  action button now reports; StatusBar's cycle assumed the bar
  started saved, so the state is read from the markup; Banner
  never synced its role to its tone and dismissing stranded
  focus inside the hidden strip; ConfirmDialog listened for
  Escape and Tab on the dialog only, so both died when focus sat
  outside it, the type-to-confirm input kept its value across
  opens so a reopened dialog started armed, and nothing stopped
  two dialogs opening at once; PropertyList and CodeBlock
  claimed "Disalin" when the clipboard write was rejected
  (CodeBlock also after a 500ms timer), so both now share one
  copy path that falls back to a textarea and only claims
  success when the copy landed, with the label hold read from
  the confirm-hold token instead of a hardcoded 1600ms.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all 100 checks. The eight hooks exist; Reaction seeds pills
  with normalized names, toggles both kinds with counts, names,
  aria-pressed, status, and onToggle in sync, the menu opens
  focused, arrows move, Escape closes and refocuses, a menu pick
  toggles, an empty row gains a pill from the menu and loses it
  to the vanish, and a disabled row refuses toggles with its
  mine pill still readable; Divider plain, gold, labelled, and
  vertical rules measure as specified; Sidebar fills its icons,
  activates on click with aria-current and status, a disabled
  item neither navigates nor activates, collapse reaches 64px
  with labels hidden and aria-labels set, expanding removes
  them, and setActive works by label and refuses disabled items;
  PageHead reports its title, the back destination, and both
  action buttons; StatusBar reads its initial error state from
  the markup, swaps class, words, dot pulse, and status on set,
  refuses an unknown state, and rewrites the counts; Banner
  corrects a mismatched role to alert, setTone syncs role and
  status, the action reports, dismiss hides without stranding
  focus, and show restores; ConfirmDialog focuses Batal on open,
  Tab wraps both ways and pulls outside focus back in, Escape
  and backdrop cancel with focus returned to the trigger, the
  confirm button confirms, type-to-confirm stays disabled on a
  case mismatch, enables on a trimmed match, Enter confirms,
  reopening resets the input, and opening a second dialog closes
  the first; PropertyList copies the mono value and a data-copy
  value to the real clipboard, morphs the status, restores the
  Salin label after the hold, and a forced clipboard failure
  reports Gagal menyalin instead of claiming success; CodeBlock
  joins its lines as the copy source, copies them exactly,
  counts them in the status, and numbers, highlights, and wraps
  as specified; no page or console errors, and the docs site
  and kitchen sink still load clean on the enlarged bundle.
  (The Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error check.)

## Bundle catch-up — 2026-12-21 (no version bump)

Integration pass, not a new component: the head stays [1.48.0].
Folded the next 4 pending components (v1.30.0–v1.33.0) into the
shippable single-file bundle `components/bundle.css` (1268 → 1399
lines) and `components/bundle.js` (2141 → 2678 lines), continuing
the catch-up that folded v1.26.0–v1.29.0 earlier the same day.
Bundle integration is no longer pending for TagInput, Dropzone,
EditableText, or NotificationList; the remaining pending set is
v1.34.0–v1.42.0 (9 components).

- Styles: the four components' scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. Preview-only scaffolding is not folded
  in, and rules that already exist (.field-label, .field-err-wrap,
  .field-err, .tag, .tags, .btn-2, .btn-sm, .attach-list and the
  .attach rows, .progress, .inp, .badge, .avatar, .empty) are not
  duplicated. No token changes, no README changes.
- Behaviour: bundle.js gains `taginput`, `dropzone`,
  `editabletext`, and `notificationlist` on `window.Obsidian`,
  typed in `index.d.ts`, mirroring the per-component preview
  scripts. Preview bugs fixed during the fold: TagInput's hint
  timer was never reset, so after the first duplicate note the
  hint stopped tracking the eight-label limit, and the duplicate
  note was never announced, so the hint is now `aria-live` as the
  README states; Dropzone let a drop on a disabled zone fall
  through to the browser (which would navigate to the file), the
  picker click bubbled from the hidden input back into the zone
  handler, cancelling an upload left its progress timer running,
  removing one of two same-name files removed the first record
  instead of the clicked row's, finished rows carried no
  `data-act` for the consumer's download/remove handlers, and
  file and tag names reached `innerHTML` unescaped in both
  Dropzone's note and TagInput's status; NotificationList kept a
  hand-counted unread total that a double "Tandai semua dibaca"
  (or a row click during the stagger) decremented twice, never
  hid the badge and read-all button when a panel started all-read,
  and its prepend crashed on the empty panel, so the count now
  reads from the DOM, the head renders at install, and prepend
  returns null without a list.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all 59 checks — the four hooks exist and their scoped styles
  apply; TagInput seeds chips with known tones, box click focuses
  the typing input, Enter and comma add, a duplicate is refused
  with the hint announced, Escape clears the draft, Backspace
  removes the last tag, the hash tone is stable across re-render,
  the remove button refocuses the input, adding clears the error,
  a disabled field refuses adds, and the eighth label disables
  the input until one is removed; Dropzone shows the seeded count
  and total, a mixed receive accepts one and names the first
  refusal, the uploading row settles with download/remove actions,
  accepting clears the error, cancelling mid-upload removes the
  row for good, drag-over shows and clears, a real drop lands,
  zone click, pick button, and Enter each open the picker exactly
  once, name and download clicks reach their handlers without
  navigating, seeded and duplicate-name removals drop the right
  record, and a disabled zone ignores drag, drop, and picker;
  EditableText derives its value from the markup, click and Space
  open with the value selected, Enter and blur commit with
  onCommit and the label morph, Escape and empty commits revert,
  the empty state fills, and a disabled editable never opens;
  NotificationList tracks the unread count and badge, an all-read
  panel starts with badge and read-all hidden, a row click marks
  read with the aria-label in sync and the dot gone, a read row
  only opens, prepend lands unread at the top, a double read-all
  zeroes the count once and hides badge and button, and prepend
  on the empty panel returns null; no page or console errors.
  (The Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error check.)

## Bundle catch-up — 2026-12-21 (no version bump)

Integration pass, not a new component: the head stays [1.48.0].
Folded the next 4 pending components (v1.26.0–v1.29.0) into the
shippable single-file bundle `components/bundle.css` (1121 → 1268
lines) and `components/bundle.js` (1525 → 2141 lines), which had
frozen at v1.25.0 since the 2026-11-27 pass while the daily
iterations added components and then the six Android portability
mappings. Bundle integration is no longer pending for
DateRangePicker, ColorPicker, TreeView, or MemberPicker; the
remaining pending set is v1.30.0–v1.42.0.

- Styles: the four components' scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. Preview-only scaffolding is not folded
  in, and rules that already exist (.field-label, .btn-2, .btn-sm,
  .field-err, .avatar, .menu, .menu-item, .menu-n, .inp, .ic) are
  not duplicated. One rule added beyond the preview:
  `.member-list` now caps at 348px with its own scroll, the
  eight-members-before-scrolling limit the MemberPicker README
  states and the preview never enforced. No token changes, no
  README changes.
- Behaviour: bundle.js gains `daterange`, `colorpicker`,
  `treeview`, and `memberpicker` on `window.Obsidian`, typed in
  `index.d.ts`, mirroring the per-component preview scripts. The
  three pickers share one popover wire (detach at install, place
  with `Obsidian.popover`, outside pointerdown and Escape close,
  one of the three open at a time) and clear the previews' inline
  `position:relative` once at install, the same fix the TimePicker
  fold needed. Two preview bugs fixed during the fold:
  DateRangePicker arrowing past the two visible months left focus
  stranded because the target day was not rendered, so the hook
  shifts the view to the focused day's month and then focuses it;
  MemberPicker ArrowDown from the search (and Home/End in the
  list) could land on a disabled member, so keyboard navigation
  now skips disabled options the way the README states. Enter and
  Space picks preventDefault before confirming, so returning focus
  to the trigger cannot reopen the popover, the TimePicker lesson.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all 34 checks — the four hooks exist and detach their popovers
  at install; DateRangePicker opens fixed with 84 days and the
  start, end, and in-range span marked, first pick stays open,
  hover previews the span, second pick confirms, closes, and
  fires onPick, arrowing ten days left past the view shifts the
  months and keeps focus, Escape closes with focus back on the
  trigger, the Bulan ini preset confirms, and Hapus clears while
  staying open; ColorPicker renders six options with the picked
  tone selected, arrows move, Enter picks and closes without
  reopening, and Tanpa warna clears to the empty state;
  MemberPicker focuses the search on open, typing filters by
  role, ArrowDown enters the list, Enter picks and closes,
  reopening shows the cleared search and full list, a disabled
  member cannot be picked, and opening ColorPicker closes
  MemberPicker; TreeView selects on click, arrows move over
  visible rows only, End skips the disabled leaf, ArrowRight
  expands and then enters the first child, Enter selects, and
  type-ahead jumps; no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.48.0] - 2026-12-20

Forty-eighth daily iteration after adoption. Added one
portability mapping step: the Android motion token
mapping (`portability/android-motion-tokens.md`), the
sixth portability item, following color, type, spacing,
radius, and shadow, and the last token set: every set
now has an Android spelling.

- How the two motion presets are named and valued on
  Android, where the numbers convert trivially and the
  decisions are everything around them. Durations stay
  milliseconds, unchanged (Dark Luxe 161, enter 175,
  exit 137, Honey Bubble 616, toast hold 3200, confirm
  hold 1600), and the derived durations are the web
  factors applied and rounded to the nearest
  millisecond, moved 665 from 616 times 1.08, stagger
  43 from 616 times 0.07, half stagger 22 for menu
  items and modal details, expander opacity 524 from
  0.85 of 616, the factor being the identity so a
  changed `--hb-dur` recomputes them rather than anyone
  editing them by hand. One token, three spellings:
  web `var(--hb-dur)`, Compose
  `ObsidianMotion.HoneyBubbleMs` with
  `ObsidianMotion.HoneyBubbleEasing` a
  `CubicBezierEasing` carrying the web control points
  unchanged, y above 1 included, Views
  `@integer/obsidian_motion_honey_bubble_ms` with
  `@interpolator/obsidian_honey_bubble` a
  `pathInterpolator` of the same four points; all five
  curves and all eight durations are tabled with both
  names, and the unitless scalars (blur 12dp, swell
  1.1, overshoot 1.38, pop 1.34, the two factors) are
  named so nobody re-derives them, with the warning
  that overshoot already lives inside the easing and is
  never applied as a scale. Honey Bubble is not a
  spring: its overshoot is a y control point and its
  duration is fixed at 616ms at any distance, so
  `spring()` and Material motion tokens are never
  substituted, physics belonging only to the finger
  during a drag, the release returning to the moved
  tween, and system transitions, predictive back, and
  the keyboard staying the platform's. Overshoot
  belongs to movement, never to alpha: translation,
  scale, rotation, and size take the preset easing,
  while alpha, blur radius, and color take
  `SoftEasing` in and `ExitEasing` out over the same
  duration, the split the web runtime already makes in
  `appear`, because an overshooting alpha clamps, an
  overshooting blur radius goes negative, and an
  overshooting color extrapolates past its token. The
  recipes travel whole: appear scale 0.92 at -10dp
  sharpening from 12dp blur with the gold glow on
  created things, vanish scale 0.9 drifting -16dp and
  removed only after the exit, interruptions
  retargeting from current values, press swell 1.1 at
  opacity 0.86 with no Material ripple and no blur,
  reflow as placement only, stagger 43ms for siblings
  appearing together and never for items scrolled into
  view, numbers rolling on pop easing, a changed count
  popping to 1.28 at a quarter of the moved duration,
  and the flight at 665ms peaking at 1.045 under
  `shadow-lift`, squashing 1.05 by 0.95 on landing,
  the column flash and count roll at the landing
  moment. The blur is a real blur of the element,
  `Modifier.blur` or a `RenderEffect`, unbounded edge
  treatment, one or two elements entering or leaving,
  never a scrolling list, and it exists only from
  API 31; below that the platform ignores it and that
  absence is the fallback, accepted whole, never faked
  with a scaled copy or a snapshot. Reduced motion is
  the animator duration scale, the Android spelling of
  `--speed-multiplier`, already applied by Compose and
  View animators and never multiplied a second time by
  hand; at scale 0, read through
  `ValueAnimator.areAnimatorsEnabled()` or
  `Settings.Global.ANIMATOR_DURATION_SCALE`, only the
  values Obsidian sets itself change, blur 0dp, swell
  1, stagger delays 0, while the holds stay 3200ms and
  1600ms because a toast vanishing instantly is a
  missing message, not reduced motion. Durations are
  milliseconds, never frames, so a 120Hz display
  changes nothing. Haptics are not motion tokens and
  stay undecided.
- Rationale: color was the identity, type the voice,
  spacing the rhythm, radius the silhouette, and shadow
  the light, and motion is the temperament, the set a
  port is most tempted to replace wholesale because
  Android ships a complete motion language of its own
  and every default, spring, emphasized easing, ripple,
  moves like every other app. The mapping keeps the
  curves as curves and decides the three things that
  have no web spelling, blur below API 31, the platform
  scale, and overshoot on alpha, before a port
  improvises them screen by screen. It changes nothing
  about Obsidian's dark web look and implements into no
  project: it is a document under this home, adopted by
  an Android project only on Ryuki's word.
- Bundle untouched: `components/bundle.css` and
  `components/bundle.js` carry the web presets and a
  mapping document adds no classes to fold in. No
  system-wide web rule changed, so README.md is
  untouched.
- Verified against the source by script and in a real
  browser: a checker compares the mapping with
  `bundle.css` and `bundle.js`, 79/79, every duration,
  derived rounding, curve control point (leading zeros
  normalised), scalar, and recipe constant exact, every
  Compose name present, the not-a-spring, API 31 blur,
  animator scale, holds-unchanged, and
  not-an-implementation rules all stated, no
  exclamation marks; a headless Chromium smoke page
  loading tokens.css, bundle.css, and bundle.js passes
  11/11, `Obsidian.motion()` returning 616, moved
  665.28, stagger 43.12, blur 12px, swell 1.1, Dark
  Luxe 161, 175, and 137, holds 3200 and 1600, and the
  overshoot, pop, soft, and Dark Luxe curves as
  tabled. (The Google Fonts import cannot load in the
  sandbox; the failed font fetch is environmental.)

## [1.47.0] - 2026-12-19

Forty-seventh daily iteration after adoption. Added one
portability mapping step: the Android shadow token
mapping (`portability/android-shadow-tokens.md`), the
fifth portability item, following color, type, spacing,
and radius, and the step those four files left open.

- How the shadow token set is named and valued on
  Android, where it cannot be converted, only decided.
  A web shadow is a list of layers with offset, blur,
  spread, and inset; an Android shadow is one shadow
  derived from the outline and one elevation, with no
  spread, no inset, and no second layer. So each token
  is decomposed and every part gets exactly one carrier:
  the offset drop is platform elevation, the elevation
  being the web layer's vertical offset with the number
  unchanged (surface 24dp, modal 40dp, gold 8dp, thumb
  2dp), the platform deriving a blur in the same roughly
  two-to-one relation the web values already hold, and
  the negative spread dropped rather than faked; the
  drop's color is the spot shadow color, converted
  alpha-first as in the color mapping (`#000000bf` is
  `0xBF000000`), with the ambient shadow color always
  transparent, because the token names one shadow and
  the platform ambient would double the drop and grey
  the gold; a centered glow is drawn, never elevated,
  `shadow-glow`, `shadow-dropline`, and the gold halo
  layer of drag and lift as a blurred copy of the shape
  behind the element, since elevation always falls
  downward and would smear light under the element
  instead of around it; the modal's outer ring and the
  inset top highlight are drawn on the shape, the
  highlight a 1dp line along the inside of the top edge
  clipped to the corner, never a four-sided border.
  One token, three spellings, the token name is the
  identity: web `var(--shadow-surface)`, Compose
  `ObsidianShadow.Surface` as a recipe value holding
  elevation, spot, ring, highlight, and glow, not a `Dp`
  and not a Material elevation level, Views
  `@style/Obsidian.Shadow.Surface` carrying elevation and
  from API 28 the outline shadow colors, with ring and
  highlight in the background layer list, applied
  together or not at all, and below API 28 the platform
  ambient accepted rather than worked around. The table
  lists all 11 tokens with web drop, elevation, spot,
  both names, and what is drawn besides. On the
  near-black ground a black drop is close to invisible,
  so the order of importance travels: hairline, surface
  gradient, and top highlight exact, elevation the
  approximation; Material tonal elevation stays 0 so it
  cannot wash the gradient grey, and framework dialog,
  sheet, and snackbar depths are replaced by the token
  for the kind. State marks (the error halo, a focus
  ring, the column flash) stay component geometry, never
  promoted into the table. `shadow-gold-hover` is a
  pointer and keyboard state, a finger press keeps
  `shadow-gold`; a confirmed button swaps the whole
  recipe to `shadow-confirm` at the same elevation;
  elevation and alpha animate with a flight, blur radius
  never does, and reduced motion resolves to the end
  state; a parent does not clip where a child's shadow
  must fall, and the outline follows the radius rung.
  The rules that travel: depth is black and light is
  gold and the two never swap carriers, one named recipe
  applied whole with no raw elevation at a call site,
  ambient transparent and tonal elevation 0 everywhere,
  an unlisted depth is a question rather than a literal,
  and items inside a surface carry no shadow at rest on
  either platform. Motion is the remaining set and its
  own step.
- Rationale: color was the identity, type is the voice,
  spacing is the rhythm, and radius is the silhouette,
  and shadow is the light, the one set where a port that
  copies numbers keeps the invisible part, the black
  drop on a near-black ground, and loses the visible
  ones, the gold around the action and the white line
  along the top edge, because Android has no inset and
  no second layer to copy them into. The decomposition
  is the decision the previous four mappings deferred,
  made before a port improvises it screen by screen. It
  changes nothing about Obsidian's dark web look and
  implements into no project: it is a document under this
  home, adopted by an Android project only on Ryuki's
  word.
- Bundle untouched: `components/bundle.css` and
  `components/bundle.js` carry the web kit and a mapping
  document adds no classes to fold in. No system-wide
  web rule changed, so README.md is untouched.
- Verified by script against the source: a checker
  parses the mapping table and compares every row with
  `tokens.json`, 91/91, 11 rows for 11 shadow tokens in
  source order, every web drop exact, every elevation
  equal to the layer's vertical offset, every spot color
  alpha-first exact with none on the two glow-only
  tokens, every Compose and Views name exact, and every
  drawn part, top highlight, ring, and glow with its
  radius and alpha-first color, matching its source
  layer; the transparent ambient, tonal elevation 0,
  API 28, reduced motion, glow never elevated, items
  unshadowed at rest, motion left as its own step, the
  not-an-implementation gate, the top-edge-not-border
  rule, and the press-does-not-lift rule all stated; no
  exclamation marks.

## [1.46.0] - 2026-12-18

Forty-sixth daily iteration after adoption. Added one
portability mapping step: the Android radius token
mapping (`portability/android-radius-tokens.md`), the
fourth portability item, following color, type, and
spacing.

- How the radius token set is named and valued on
  Android, so the nested corners survive the platform
  change. One token, three spellings, the token name is
  the identity and the number stays in it: web
  `var(--radius-12)`, Compose `ObsidianRadius.Radius12`
  (a `Dp` in `RoundedCornerShape`, no Material shape
  scale renamed onto the steps, which would collapse 9,
  10, and 11 into one bucket), Views
  `@dimen/obsidian_radius_12`. Values convert px to dp
  with the number unchanged, both units being
  density-independent. The spacing traps repeat: never
  sp, because a corner growing with the font scale
  rounds a control the layout did not grow; never raw
  px, a physical-pixel corner that renders at a third of
  its size on a high-density phone. `radius-full` is not
  a distance and does not convert as one: 999px means
  half the element's height, so Compose takes
  `RoundedCornerShape(percent = 50)` as
  `ObsidianRadius.Full`, with `CircleShape` for the
  square cases (avatar, switch thumb), and Views keeps
  the clamped oversize in one resource,
  `obsidian_radius_full` at 999dp, referenced and never
  retyped. The table lists all 9 tokens already
  converted with their jobs. Component geometry (the
  progress bar's 3dp end, the card bar's 2dp end, the
  status dot) converts the same way, stays in the
  component's own spec, and is never promoted into the
  table. The ladder steps down by kind, surface 18, menu
  and track 14, item and button 12, small control 10,
  tag 8, checkbox 6, and a rung is picked by what the
  element is, not computed from its parent: a card in a
  column is 12 because it is an item, not 18 minus the
  column's 14dp padding. The one arithmetic case is the
  flush lens, inner radius equals outer minus inset, as
  the segmented control already does (track 14, inset 4,
  lens 10); a menu item keeps the item rung, 12, because
  it is a thing in its own right, not a lens tracing the
  menu. Borders follow the corner they outline, border
  and clip taking the same shape, and content is clipped
  to its corner so nothing square pokes past the gold
  hairline. The rules that travel: the stepped ladder is
  identity as much as the gold, platform surfaces the app
  styles itself (bottom sheet, dialog, snackbar) take
  the 18 or 14 rung and not the framework corner;
  corners never shrink a touch target and the 48dp
  target never inflates a corner, the pressed state
  clipped to the tile; call sites name tokens, never raw
  corners; 9 and 11 are real rungs, the logo tile and
  the icon button, never rounded to 8 or 12 to shorten
  the table. Shadow and motion are separate sets and
  separate steps; shadow still needs its own decision
  and is not improvised here.
- Rationale: color was the identity, type is the voice,
  and spacing is the rhythm, and radius is the
  silhouette, the set a port is most tempted to replace
  with a platform shape scale or one uniform corner,
  because every framework ships a default and the
  difference between 9, 10, and 11 looks like noise
  until the small controls stop being told apart. The
  mapping also kills the one silent trap in the set,
  `radius-full` copied as a 999dp distance that only
  looks right by clamping. It changes nothing about
  Obsidian's dark web look and implements into no
  project: it is a document under this home, adopted by
  an Android project only on Ryuki's word.
- Bundle untouched: `components/bundle.css` and
  `components/bundle.js` carry the web kit and a mapping
  document adds no classes to fold in. No system-wide
  web rule changed, so README.md is untouched.
- Verified by script against the source: a checker
  parses the mapping table and compares every row with
  `tokens.json`, 22/22 — 9 rows for 9 radius tokens in
  source order, every px value, dp value, Compose name,
  and Views resource name exact, `radius-full` as 50
  percent rather than a distance; the never-sp and
  never-raw-px rules, the `CircleShape` square case, the
  ladder-by-kind rule with the card-in-column example,
  the concentric lens case, the 48dp touch target, the
  not-an-implementation gate, and the shadow decision
  left open all stated; no exclamation marks.

## [1.45.0] - 2026-12-17

Forty-fifth daily iteration after adoption. Added one
portability mapping step: the Android spacing token
mapping (`portability/android-spacing-tokens.md`), the
third portability item, following color and type.

- How the spacing token set is named and valued on
  Android, so the rhythm survives the platform change.
  One token, three spellings, the token name is the
  identity and the number stays in it: web
  `var(--space-12)`, Compose `ObsidianSpacing.Space12`
  (a `Dp`, no Material scale renamed onto the steps),
  Views `@dimen/obsidian_space_12`. Values convert px
  to dp with the number unchanged, both units being
  density-independent, so no density bucket gets its
  own copy of the table. Two unit traps named in
  opposite directions: never sp, because spacing must
  not follow the user's font-size setting the way type
  does, a gutter that grows with the font scale squeezes
  the content it frames; never raw px, a physical-pixel
  distance that renders at a third of its size on a
  high-density phone. The steps are not snapped to a 4
  or 8 grid on the way across: 6, 10, 14, 18, and 22
  are real steps with real jobs, and rounding them
  collapses distinctions the source made on purpose.
  The 1px hairline is not a spacing token: borders and
  dividers are 1dp, named by their color token, never
  by a `space-1` that does not exist. The table lists
  all 12 tokens already converted with their jobs.
  Component dimensions (a 240dp sidebar, a 420dp confirm
  dialog, the modal's 26dp side padding) convert the
  same way, stay in the component's own spec, and are
  never rounded to the nearest token or promoted into
  the table. A gap has one owner: repeated sibling gaps
  belong to the parent (`Arrangement.spacedBy`), padding
  belongs to the thing, a one-off distance is declared
  once on one side, because Android margins do not
  collapse and a gap declared twice is a gap doubled.
  The page gutter swaps `space-28` to `space-16` under
  a 760dp window width, the web phone breakpoint as dp,
  a token swap with no interpolation and no change to
  the vertical rhythm; system insets add to the gutter,
  never replace it, and the toast's `space-22` offset
  is measured from above the navigation bar and the
  keyboard. Spacing is start and end, never left and
  right, so a right-to-left locale mirrors without a
  second set of values. The rules that travel: the
  dense unsnapped rhythm is identity as much as the
  gold; spacing never shrinks a touch target, a
  touchable row is at least 48dp tall and a touchable
  icon at least 48dp square with the visual tile centred
  and the token gaps kept; call sites name tokens, never
  raw distances, the exceptions being component
  dimensions and the 1dp hairline. Radius, shadow, and
  motion are separate sets and separate steps; shadow
  still needs its own decision and is not improvised
  here.
- Rationale: color was the identity and type is the
  voice, and spacing is the rhythm, the set most likely
  to be silently normalised by a port, because every
  platform convention pushes toward an 8dp grid, sp
  units copied from the type table, and margins on
  every child. Each of those keeps the colors and the
  type and still produces a screen that is not
  Obsidian. The mapping kills those before a port
  starts, and it changes nothing about Obsidian's dark
  web look and implements into no project: it is a
  document under this home, adopted by an Android
  project only on Ryuki's word.
- Bundle untouched: `components/bundle.css` and
  `components/bundle.js` carry the web kit and a mapping
  document adds no classes to fold in. No system-wide
  web rule changed, so README.md is untouched.
- Verified by script against the source: a checker
  parses the mapping table and compares every row with
  `tokens.json`, 19/19 — 12 rows for 12 spacing tokens
  in source order, every px value, dp value, Compose
  name, and Views resource name exact; the never-sp,
  never-raw-px, and unsnapped rules, the 1dp hairline,
  the component-dimension boundary, the one-owner gap
  rule, the 760dp gutter swap, insets adding to the
  gutter, the toast offset above the keyboard, the
  start-and-end rule, the 48dp touch target, and the
  not-an-implementation gate all stated; no exclamation
  marks.

## [1.44.0] - 2026-12-16

Forty-fourth daily iteration after adoption. Added one
portability mapping step: the Android type token mapping
(`portability/android-type-tokens.md`), the second
portability item, following yesterday's color mapping.

- How the type token set is named and valued on Android,
  so the voice survives the platform change. One token,
  three spellings, the token name is the identity: web
  kebab-case class (`.type-card-title`), Compose
  PascalCase on one object (`ObsidianType.CardTitle`, a
  `TextStyle`, no Material type roles renamed onto the
  tokens, `bodyLarge` is not `type-body`), Views a text
  appearance per style
  (`@style/TextAppearance.Obsidian.CardTitle`); families
  follow the same rule (`ObsidianFonts.Body` and
  `@font/obsidian_body`, and likewise display, serif,
  mono). The families travel as files, not fallbacks: the
  web stacks end in `Georgia`, `ui-monospace`, and
  `sans-serif`, none of which keeps the look on Android,
  so all four families ship as bundled font resources,
  only the weights tokens name (Plus Jakarta Sans 400,
  600, 700, not the imported 500 and 800; Space Grotesk
  600, 700; Instrument Serif 400 regular and italic, its
  only weight, never faked bold; JetBrains Mono 400,
  600), bundled rather than fetched so the first frame
  already carries the signature, licence notices shipped
  with the files, and no synthetic bold or oblique.
  Values convert with two traps named: size px to sp,
  never dp, number unchanged, because sp follows the
  user's font-size setting and dp silently opts every
  screen out of it; line height from the unitless ratio
  to absolute sp, size times ratio (`type-body` 14 times
  1.45 is 20.3sp); tracking stays em in both Android
  spellings (Compose `0.16.em`, Views
  `android:letterSpacing="0.16"`), copying the em number
  into a sp field would strip the eyebrow of almost all
  its tracking; weight is the numeric token, never the
  words normal and bold. The table lists all 16 styles
  already converted, nobody converts by hand. Two styles
  stay fluid: `type-display` keeps its clamp as a
  formula over window width (6 percent, floored at 38sp
  on a 360dp phone, 48sp at 800dp, capped at 60sp from
  1000dp, line height equal to size throughout, the
  table's 60sp is the cap, not a phone size), and
  `type-metric` drops 30sp to 24sp under a 760dp window,
  line height 28.8sp at the same ratio. The rules that
  travel: one serif title per screen with the product
  noun italic in `accent` as a span, never a second text
  view; each family keeps its one job, tabular duty
  belongs to the mono styles; eyebrows and overlines
  uppercase with their tracking; the font scale is
  respected with minimum heights and wrapping, checked
  at a large font scale before shipping; call sites name
  styles, never raw sizes. Spacing, radius, shadow, and
  motion are separate sets and separate steps; shadow
  still needs its own decision and is not improvised
  here.
- Rationale: color was the identity and type is the
  voice, and it is the set with the most silent failure
  modes on a port: a dp conversion that ignores the
  user's font setting, an em tracking copied into a sp
  field, a Georgia fallback that does not exist, a 60sp
  title hardcoded onto a phone. The mapping kills those
  before a port starts, and it changes nothing about
  Obsidian's dark web look and implements into no
  project: it is a document under this home, adopted by
  an Android project only on Ryuki's word.
- Bundle untouched: `components/bundle.css` and
  `components/bundle.js` carry the web kit and a mapping
  document adds no classes to fold in. No system-wide web
  rule changed, so README.md is untouched.
- Verified by script against the source: a checker
  parses the mapping table and compares every row with
  `tokens.json`, 16/16 styles in source order, every
  family, size, computed line height, weight, tracking,
  Compose name, and Views style name exact; the fluid
  display figures (38sp floor, 48sp at 800dp, 60sp cap
  from 1000dp), the metric breakpoint (24sp under
  760dp, 28.8sp line height), the em tracking spelling,
  the sp-never-dp rule, and the not-an-implementation
  gate all stated; no exclamation marks.

## [1.43.0] - 2026-12-15

Forty-third daily iteration after adoption. Added one
portability mapping step: the Android color token mapping
(`portability/android-color-tokens.md`), the first
portability item and the first file under `portability/`.

- How the color token set is named and valued on Android,
  so the signature survives the platform change. One
  token, three spellings, the token name is the identity:
  web kebab-case (`var(--surface-line)`), Compose
  PascalCase on one object (`ObsidianColors.SurfaceLine`,
  no Material roles renamed onto the tokens, `primary` is
  not `accent`), Views snake_case with the `obsidian_`
  prefix (`@color/obsidian_surface_line`). Values are
  converted, not copied: web writes alpha last
  (`#RRGGBBAA`), Android writes alpha first
  (`#AARRGGBB`), and 20 of the 50 color tokens carry
  alpha, so an unconverted copy silently swaps the color
  with its transparency (`surface-line` `#e5c15840` is
  `0x40E5C158`, gold at 25 percent); opaque tokens gain an
  `FF` alpha, and the table lists all 50 tokens already
  converted, nobody converts by hand. Gradients are
  recipes over the stops and travel with them: the gold
  gradient (and the confirmed green) CSS 135deg is
  top-left to bottom-right, `Brush.linearGradient` corner
  to corner in Compose and `android:angle="315"` in
  Views, text on either fill `on-gold`, never white; the
  surface radial (`surface-top` 0 percent to
  `surface-bottom` 70 percent, centred 50 percent across,
  0 percent down, radius 120 percent) has no percentage
  centre in Views, so a Views surface sets
  `android:gradientRadius` per size or falls back to flat
  `surface-bottom` with the `surface-line` border, never
  a linear substitute; the item and lens gradients run
  top to bottom, `android:angle="270"`; the page glows
  stay ambient, `glow-blue` never a UI color. Tone tints
  lose `color-mix` and gain alpha replacement: the tone
  at 12 to 14 percent fill and 30 to 35 percent border is
  `copy(alpha = ...)` in Compose and a precomputed
  resource per tone and step in Views (alpha byte
  `round(percent * 255)`), the tone still only as dots,
  tags, and pills. The rules that travel: dark only, one
  set, no `values-night` split and a declared dark theme
  so system surfaces do not arrive light; dynamic color
  stays off, Material You would recolor the gold from
  the wallpaper and the gold is the signature; gold is
  light, not paint, one gold fill per view, quiet
  controls keep the amber outline; contrast carries over
  unchanged because values and grounds are the same
  (`text` 18:1, `accent` 11.5:1 on `bg`, `on-gold` 7.7:1
  on `gold-deep`, pills and tags at least 4.6:1 on their
  tint), a new pairing gets checked before it ships;
  call sites name tokens, never hex. Type, spacing,
  radius, shadow, and motion are separate sets and
  separate steps; shadow needs its own decision (Android
  elevation is one shadow, Obsidian depth is a black
  drop plus a 1px white inner highlight) and is not
  improvised here.
- Rationale: 42 iterations built the web kit and none
  touched portability, while the standing requirement is
  that the system become usable across many app and web
  types as a signature identity; the color set is the
  first mapping because it is the identity itself, and
  its one real trap, alpha position, is exactly the kind
  of silent wrongness a mapping exists to kill before a
  port starts. The mapping changes nothing about
  Obsidian's dark web look, and it implements into no
  project: it is a document under this home, adopted by
  an Android project only on Ryuki's word.
- Bundle untouched: `components/bundle.css` and
  `components/bundle.js` carry the web kit and a mapping
  document adds no classes to fold in. No system-wide web
  rule changed, so README.md is untouched.
- Verified by script against the source: a checker
  parses the mapping table and compares every row with
  `tokens.json`, 8/8 — 50 rows for 50 color tokens in
  source order with no duplicates; every web value, every
  `AARRGGBB` conversion, every Compose name, and every
  Views resource name exact; the `surface-line` alpha
  example present in both spellings; the 20-alpha-token
  count, both gradient angles, the dark-only and
  dynamic-color rules, and the not-an-implementation gate
  all stated; no exclamation marks.

## [1.42.0] - 2026-12-14

Forty-second daily iteration after adoption. Added one
component: CodeBlock (`components/CodeBlock/`, README.md +
preview.html).

- Code shown to be read or copied, never edited
  (`.codeblock`, `fill` ground, 1px `line-strong` border,
  `radius-12`, `overflow: hidden`; an item on a surface or
  on `bg`, no `shadow-surface`, never nested), for the one
  moment the question is "jalankan apa, persisnya": a
  migration in a card, a command in a runbook, a log
  excerpt in a comment. `.code-head` is the head row (flex,
  8px gap, padding 8px 12px, a 1px `line` rule below)
  holding `.code-file` (mono 12px in `muted`,
  "migrasi-017.sql"), `.code-lang` (`type-overline` in
  `faint`, "SQL", omitted when the filename already says
  it), and `.code-copy`, the quiet "Salin" text button from
  PropertyList (12px, `gold-pale`, no fill,
  `margin-left: auto`); the head exists only when there is
  a filename or a copy button, a bare snippet renders no
  head at all. Clicking Salin copies the source exactly as
  provided, never the line numbers and never a trailing
  blank line, the label morphs to "Disalin" for
  `--confirm-hold`, and a `role="status"` line names what
  was copied; a block only read in place omits the button.
  `.code-body` is a real `<pre><code>`, margin 0, padding
  14px 16px, `overflow-x: auto`, JetBrains Mono 12.5px/1.65
  in `text-soft`, `tab-size: 2`; long lines scroll
  sideways, the font never shrinks to fit, and at most 24
  lines are shown, a longer file excerpted by the consumer
  with the omitted span named in a comment line, never
  scrolled internally. `.code-lines` is the numbered form,
  each line a `.code-line` span with the number a CSS
  counter in `faint` in a 2ch gutter, presentation only,
  never in a copy; numbering is for code someone will
  point at, a command to paste stays unnumbered.
  `.code-line.is-hl` is the highlighted line,
  `item-hover-fill` ground with a 2px `accent` bar inset at
  its left edge, the same selected bar as Sidebar and
  TreeView, at most three lines per block, the reason named
  in the surrounding text, never by colour alone. Syntax
  colour is four tokens and no theme: `.tok-k` keywords in
  `accent`, `.tok-s` strings in `label-docs`, `.tok-n`
  numbers in `label-dev`, `.tok-c` comments in `faint`
  italic, everything else `text-soft`; status hues never
  appear in code, plain code is always acceptable, and the
  consumer wraps tokens, the component never parses.
  `.code-wrap` is the wrapping form (`white-space:
  pre-wrap`, `overflow-wrap: anywhere`) for logs and error
  output; source code never wraps. `.code-inline` is code
  inside a sentence (`fill`, 1px `line`, `radius-6`,
  padding 1px 5px, mono 12.5px in `text-soft`) for one
  command or one name; anything that must be copied whole
  belongs in a block. The block is static and never owns
  the code: the consumer provides the exact source, the
  filename and language, the line and token spans, and the
  copy string. The block is `role="region"` with an
  `aria-label` naming the code ("Kode: migrasi-017.sql"),
  `.code-body` carries `tabindex="0"` so long lines scroll
  by keyboard, the copy button's `aria-label` names the
  file ("Salin kode migrasi-017.sql"), line numbers are
  counters so assistive tech reads the code not the
  gutter, focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset, and under
  `prefers-reduced-motion: reduce` the label morph
  resolves instantly.
- Rationale: JetBrains Mono already carries the system's
  numbers, dates, and ids, and Input and the composer own
  code you type, but no component owned code you take
  away, so each surface that showed a command or a
  migration would have improvised its own ground, its own
  copy button, its own syntax colours, or pasted code as
  body text where spaces and flags break. CodeBlock names
  that block without changing Input's, PropertyList's,
  Sidebar's, or EmptyState's contract; the copy button is
  PropertyList's, the highlight bar is Sidebar's, the
  empty case is EmptyState's, and the four-token colour
  rule, the counter gutter, and the wrap-only-for-logs
  rule are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  and a small wiring script until a bundle pass folds the
  `.codeblock` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, assertions run
  in-page in headless Chromium) passes 23/23 — three
  blocks render, the first a region labelled "Kode:
  migrasi-017.sql" with filename, SQL language, five
  counter-numbered lines, exactly one highlighted line at
  line 4, keyword in accent, string in label-docs green,
  comment italic, body mono 12.5px with `tabindex="0"` and
  `radius-12`; the bare command block carries no head;
  the inline code reads "npm run build"; the log block
  wraps with a head and no copy button; clicking Salin
  morphs the label to "Disalin" with the status naming
  the file and its 5 lines; at 480px nothing overflows
  horizontally. (The Google Fonts import cannot load in
  the sandbox; the failed font fetch is environmental.)

## [1.41.0] - 2026-12-13

Forty-first daily iteration after adoption. Added one
component: PropertyList (`components/PropertyList/`,
README.md + preview.html).

- The label and value rows of a detail view: what this
  thing is, who owns it, when it is due (`.props`, a real
  `<dl>`, flex column, margin 0; one list per thing, a
  second thing gets a second list under its own heading),
  for the one moment the question is "fakta benda ini apa
  saja": a card detail, a workspace summary, an invoice.
  `.prop` is one row, grid `116px minmax(0, 1fr)`, 10px
  gap, `align-items: center`, padding 6px 0, min-height
  38px, the label column never growing. `.pk` is the
  label, a `<dt>`, inline-flex, 8px gap, 13px in `muted`,
  optionally one 17-icon-set icon at 14px in `faint`
  (`cal`, `user`, `tag`), nouns in sentence case —
  "Penanggung jawab", "Tenggat", "Sprint" — never
  questions. `.pv` is the value, a `<dd>`, flex, 8px gap,
  wrapping, `min-width: 0`, margin 0, 13px in `text-soft`,
  holding whatever names the fact best: plain text, a
  StatusPill, a Tag row, an Avatar beside a name, an
  EditableText; one fact per row. `.pv-empty` is the
  missing value, "Belum diatur" in `faint`, never a blank
  row and never a dash, so the shape of the list does not
  change when a value arrives. `.pv-mono` is the tabular
  value, JetBrains Mono 12.5px in `text-soft` for ids,
  dates, and amounts — "KRT-2481", "12 Nov 2026",
  "Rp 1.250.000". `.prop-copy` is the copyable value, a
  quiet "Salin" text button (12px, `gold-pale`, no fill)
  after a mono value, only for values pasted elsewhere;
  clicking copies the value exactly as shown, the label
  morphs to "Disalin" for `--confirm-hold`, and a
  `role="status"` line names what was copied.
  `.props-lines` is the ruled form, a 1px `line` hairline
  under every row but the last, for long lists where the
  eye needs a track across; the modal form stays unruled.
  `.props-stack` is the narrow form, one column, the
  label above the value in `type-overline` `faint`, for
  panels under 300px; the same markup, only the class
  changes. The list is static and never owns the facts:
  the consumer provides the pairs in reading order, the
  value markup, the empty rows left in place, and the
  copy string; a changed value is re-rendered in place.
  A real `<dl>` announces each label with its value, the
  copy button's `aria-label` names the fact ("Salin ID
  kartu"), label icons are `aria-hidden="true"`, focus
  is `:focus-visible` as a 2px solid `accent` outline at
  2px offset, and under `prefers-reduced-motion: reduce`
  the label morph resolves instantly.
- Rationale: the bundle already carries the row shape
  from the card modal (`.props`, `.prop`, `.pk`, `.pv`),
  and Table owns many rows of many things, but no
  component owned the facts of one thing, so each detail
  surface improvised its own label width, its own empty
  value, its own date format, or hid the empty row and
  changed the list's shape. PropertyList names that
  assembly without changing Modal's, Table's,
  StatusPill's, Tag's, Avatar's, or EditableText's
  contract; the row shape is the modal's, the values are
  theirs, and the empty rule, the mono value, the copy
  button, the ruled form, and the stacked form are new.
- Bundle integration pending: `components/bundle.css`
  and `components/bundle.js` are hand-written single
  files, not generated from the component folders, so
  they are left untouched and the preview carries its
  own scoped styles and a small wiring script until a
  bundle pass folds the `.pv-empty`, `.pv-mono`,
  `.prop-copy`, `.props-lines`, and `.props-stack`
  classes in. No system-wide rule changed, so README.md
  is untouched.
- Verified in a real browser: a smoke page (tokens.css
  + bundle.css + bundle.js + the preview, driven by a
  Playwright script) passes 22/22 — the card list is a
  `<dl>` of five `.prop` rows with five `dt.pk` labels
  in the 116px column and five `dd.pv` values, the Done
  pill, the avatar beside Aulia, the mono tenggat, two
  tags, four label icons from the sprite, and the copy
  button labelled "Salin ID kartu"; clicking Salin
  morphs the label to "Disalin" with the status naming
  KRT-2481 and the label returning after the hold; the
  stacked list renders one column with uppercase
  overline labels naming Kasir Pro and Rp 1.250.000; the
  ruled list shows two "Belum diatur" empty values with
  a 1px `line` rule under every row but the last while
  the card list stays unruled; at 480px nothing
  overflows horizontally; and no page or console errors.
  (The Google Fonts import cannot load in the sandbox;
  the failed font fetch is environmental and excluded
  from the error check.)

## [1.40.0] - 2026-12-12

Fortieth daily iteration after adoption. Added one component:
ConfirmDialog (`components/ConfirmDialog/`, README.md +
preview.html).

- The small dialog between a destructive click and the thing
  it destroys (`.confirm-wrap`, fixed, inset 0, `z-layer`,
  centred, 16px padding; `.confirm-backdrop` in `backdrop`,
  a click on it cancels like Escape), for the one moment the
  question is "yakin, dan apa akibatnya": deleting a card,
  archiving a sprint, deleting a workspace. One confirm at a
  time, never stacked, never opened from a Toast or a Menu
  item that could have asked inline. `.confirm` is a
  `v-obsidian-surface`, width min(420px, 100%), `radius-18`,
  `shadow-modal`, padding 24px. `.confirm-ic` is an optional
  40px tile (`fill`, 1px `line-strong`, `radius-10`, one
  17-icon-set icon at 20px in `muted` — `trash` for a
  delete, `checksq` for an archive); `.confirm-danger`
  turns its border `danger-line` and its icon `danger`, and
  a dialog with no honest icon omits the tile.
  `.confirm-title` is `type-block-title` in `text`, the
  question verb-first naming the object — "Hapus kartu
  ini", "Arsipkan Sprint 14" — never "Apakah kamu yakin",
  which asks about the user instead of the action.
  `.confirm-body` is `type-body` in `muted`, one or two
  sentences naming what happens next and whether it can be
  undone, the object in `<strong>` (600, `text-soft`) —
  "Kartu <strong>Migrasi database ke PostgreSQL 17</strong>
  dihapus dari Done. Tindakan ini tidak bisa dibatalkan."
  `.confirm-actions` is flex, 8px gap, right-aligned,
  margin-top 20px, exactly two buttons, cancel first: `.btn-2`
  "Batal", then the confirm last and rightmost — gold
  `.v-obsidian-btn` for a non-destructive confirm
  ("Arsipkan"), `.btn-2.danger` with the `trash` icon for a
  destructive one ("Hapus kartu"), because gold is light
  for the action the view is for, never paint on a delete.
  The confirm label repeats the verb and the object, never
  "Ya" or "OK". `.confirm-type` is the type-to-confirm form
  for the rare irreversible, wide-blast action: an Input
  `.field` under the body ("Ketik Kasir Pro untuk
  melanjutkan") and the danger button `disabled` until the
  typed value matches the name exactly, trimmed and
  case-sensitive; ordinary deletes never ask for typing.
  The dialog enters with `Obsidian.appear` and leaves with
  `Obsidian.vanish`, the consumer removing the layer after
  the exit; opening focuses "Batal", the safe choice, so
  Enter on reflex cancels, except in `.confirm-type`, where
  focus goes to the input because typing is the deliberate
  act. Escape and a backdrop click cancel exactly as
  "Batal" does; confirming closes the dialog and hands the
  action to the consumer, and the result is reported where
  results live, a Toast ("Kartu dihapus"), never inside the
  dialog. Closing returns focus to the opener. The dialog
  is `role="alertdialog"`, `aria-modal="true"`,
  `aria-labelledby` on the title, `aria-describedby` on the
  body, focus trapped inside while open, the icon tile
  `aria-hidden="true"`, focus `:focus-visible` as a 2px
  solid `accent` outline at 2px offset; under
  `prefers-reduced-motion: reduce` the enter and exit
  resolve instantly. The dialog shows the question and
  never owns the answer: the consumer provides the title,
  the body with its object, the confirm label, the two
  handlers, and the exact name for `.confirm-type`. An
  action a Toast with undo would cover is not confirmed at
  all: do it and offer the undo instead of asking first.
- Rationale: Button already carries the rule — never use
  `.danger` without a confirming context — and Modal's
  Hapus button, Sidebar's locked items, and every delete in
  the kit lean on it, but no component owned that context,
  so each surface would have improvised its own question,
  its own button order, its own focus target, or skipped
  the question and deleted on the first click.
  ConfirmDialog names that context without changing
  Button's, Modal's, Input's, or Toast's contract; the
  danger button is Button's, the field is Input's, the
  result line is Toast's, and the question shape, the
  safe-focus rule, and type-to-confirm are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  and a small wiring script until a bundle pass folds the
  `.confirm` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a
  Playwright script) passes 24/24 — the delete dialog is a
  420px `alertdialog` labelled and described by its title
  and body, the body naming the card in `<strong>`, Batal
  first and the danger "Hapus kartu" last with its `trash`
  icon and no gold class; cancelling hides it with the
  status following and focus back on the opener, reopening
  focuses Batal, Escape cancels, and confirming reports
  "Kartu dihapus"; the archive dialog carries the gold
  confirm and reports the sprint archived; the
  type-to-confirm button starts disabled, a case-mismatched
  name keeps it disabled, the exact "Kasir Pro" enables it
  with the status following, and confirming reports the
  workspace deleted; at 480px the dialog fits the phone
  gutter; and no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch
  is environmental and excluded from the error check.)

## [1.39.0] - 2026-12-11

Thirty-ninth daily iteration after adoption. Added one component:
Banner (`components/Banner/`, README.md + preview.html).

- The full-width strip at the top of a view: what is true
  about this whole view right now (`.banner`, a real `<div>`,
  flex, `align-items: center`, 12px gap, wrapping, padding
  10px 28px — the page gutter, so the strip runs edge to edge
  — `fill` ground, a 1px `line` rule at the bottom, no radius,
  no shadow), for the one moment the question is "apa yang
  berlaku untuk seluruh tampilan ini": a scheduled maintenance
  window, read-only mode, a closed sprint, a failed sync. One
  per view, directly under TopBar and above PageHead, never
  inside a panel (that is Notice), never stacked two in one
  view — a second message waits its turn. `.banner-dot` is an
  8px dot in `--tone` (`aria-hidden="true"`), the first thing
  in the row; no icon, the dot carries the tone the way the
  Notice dot does. `.banner-info`, `.banner-success`,
  `.banner-warning`, `.banner-error` are the tone classes and
  only set `--tone` (info `status-doing`, success
  `status-done`, warning `accent`, error `status-blocked`); the
  tone appears as a dot and nothing else, never as a tint,
  never as a large fill, never as gold paint. `.banner-text`
  is `type-body` 14px in `text-soft`, one short sentence, the
  fact named in words so it reads the same without colour,
  the key fact in `<strong>` (600, `text`) — "Pemeliharaan
  terjadwal <strong>Sabtu 02.00–04.00</strong>"; a banner has
  one sentence, a second sentence belongs in the action's
  destination, not in the strip. `.banner-action` is at most
  one quiet action, a small secondary button
  (`.btn-2.btn-sm`, `margin-left: auto`), performing the fix
  or opening the detail ("Lihat jadwal", "Coba lagi"), never
  opening a menu; a banner with no action omits it, and the
  close button, when shown, stays at the right end after it.
  `.banner-close` is an optional 28px dismiss button (the `x`
  icon at 16px, `muted`, brightening to `text` on hover) with
  `aria-label="Tutup pengumuman"`, shown only when the message
  can be dismissed without losing anything; an error with an
  unresolved cause keeps no close button, the same rule as
  Notice. A banner appears with `Obsidian.appear` on the Dark
  Luxe enter and, when dismissed, leaves with
  `Obsidian.vanish`; the consumer removes the element after
  the exit, and a banner never appears on its own timer and
  never replaces another banner. An error banner carries
  `role="alert"`; info, success and warning carry
  `role="status"`. Focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset around the action and the
  close button. Below 760px the padding drops to the phone
  gutter (10px 16px) and the action wraps below the text; the
  strip never clips. Under `prefers-reduced-motion: reduce`
  the appear and the vanish resolve instantly. The banner
  shows state and never owns it: the consumer provides the
  tone class, the one-sentence copy with its `<strong>` fact,
  the optional action and its handler, and the dismiss
  behaviour when the banner can be closed.
- Rationale: Notice owns the persistent message inside a
  panel and Toast owns the transient confirmation, but no
  component owned the view-wide fact — the one line above
  PageHead that the whole view has to know — so each view
  improvised its own strip as a Notice inside the first
  panel, or left the fact unsaid until the user hit it.
  Banner names that strip without changing Notice's, Toast's,
  TopBar's, or PageHead's contract; the dot is Notice's, the
  close rule is Notice's, the placement is above PageHead's,
  and the full-width strip, the page-gutter padding, and the
  one-sentence rule are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.banner` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 22/22 — the info banner is a `<div>` with
  `role="status"`, a 1px `line` rule at the bottom, `fill`
  ground with no radius, spanning its wrapper edge to edge,
  its dot status-doing blue, its text naming "Pemeliharaan
  terjadwal Sabtu 02.00–04.00" with the time in `<strong>`,
  holding one "Lihat jadwal" action and one close button with
  the `x` icon from the sprite; clicking the action morphs
  the status to "Aksi terakhir: Lihat jadwal", closing the
  banner hides it with the status following to "Pengumuman
  ditutup", and restoring brings it back; the tone cycle
  walks warning (gold dot) to success (green) to error (red
  dot, `role="alert"`) to info (blue, `role="status"`); the
  error banner carries `role="alert"`, names "Sinkronisasi
  gagal · coba lagi dari pemberitahuan", and holds no button
  at all; at 480px the padding drops to the 16px phone gutter
  with text and action still visible; and no page or console
  errors. (The Google Fonts import cannot load in the sandbox;
  the failed font fetch is environmental and excluded from the
  error check.)

## [1.38.0] - 2026-12-10

Thirty-eighth daily iteration after adoption. Added one component:
StatusBar (`components/StatusBar/`, README.md + preview.html).

- The bottom strip of a view: whether the work is saved, what
  the view holds, and which keys do something (`.statusbar`, a
  real `<footer>`, flex, `align-items: center`, 16px gap,
  wrapping, a 1px `line` rule on top, padding 12px 0 0,
  `margin-top: 28px`), for the one moment the question is
  "aman tidak kerjaan ini": opening the board, a project, a
  settings page, after a save or a lost connection. One per
  view, always the last element of the view, never inside a
  panel (a panel footer is Divider's rule plus its own
  actions) and never stacked two in one view. `.sb-sync` is
  the sync state, first on the left: an 8px dot in `--tone`
  (`aria-hidden="true"`) and a `type-mono-meta` line in
  `faint`, the state named in words so it reads the same
  without colour. Four states, one at a time: `.sb-saved`
  (tone `status-done`, "Tersimpan · 20:58", the time of the
  last save in the view's own clock); `.sb-saving` (tone
  `status-doing`, "Menyimpan", the dot pulsing on Dark Luxe
  timing while the save is in flight); `.sb-error` (tone
  `status-blocked`, "Sinkronisasi gagal", the failure named,
  never "Error" alone, the bar carries no retry button, the
  fix lives in Notice, the bar only reports); `.sb-offline`
  (tone `status-backlog`, "Luring · perubahan tersimpan di
  perangkat", so offline reads as safe, not broken).
  `.sb-counts` is `type-mono-meta` in `faint`, dot-separated
  facts about the view in the same order as PageHead's meta,
  counts first, "24 kartu · 6 anggota · Sprint 14", and a
  count of zero is written out ("0 kartu"), never hidden,
  because the bar is the place the view's totals are checked.
  `.sb-right` is the right group (`margin-left: auto`, flex,
  16px gap, wrapping) holding `.sb-keys`, the shortcut hints,
  and `.sb-ver`, the build label. `.sb-keys` holds at most two
  hints, each a `type-mono-meta` `faint` label beside a Kbd
  `.kbd-sm` combo, "Cari" with "Ctrl K", "Kartu baru" with
  "N", a hint names a shortcut the app actually has and
  never invents one, the `+` between keys `aria-hidden="true"`
  the way Kbd does it. `.sb-ver` is `type-mono-meta` in
  `faint`, the build the user is looking at
  ("v0.1.0-dev.20261210"), optional; a view with no build to
  name omits it, never renders a placeholder. A bar with no
  hints omits `.sb-keys`, a bar with no version omits
  `.sb-ver`, a bar with no counts omits `.sb-counts`; the sync
  state is the one part never omitted, a view that cannot say
  whether its work is saved has no bottom line. The bar is
  static: it shows state and never owns it, the consumer
  sets the sync class and text, the counts, the hints, and
  the version, and updates them when the state changes, and
  nothing in it is focusable, because it holds no buttons, no
  links, no menus. The sync text is a `role="status"` live
  region, so "Menyimpan" becoming "Tersimpan · 20:58" is
  announced without the user watching the dot, and under
  `prefers-reduced-motion: reduce` the saving pulse resolves
  to a steady dot. Below 760px the hints hide (`.sb-keys` is
  `display: none`) so the sync state and the counts keep the
  full width; the bar wraps instead of clipping.
- Rationale: PageHead owns the top of a view and TopBar owns
  the app chrome, but no component owned the bottom line, so
  each view ended at its last card with no word about sync,
  or improvised its own footer line, its own counts, its own
  shortcut hints, with no shared shape for the four sync
  states. StatusBar names that strip without changing
  PageHead's, TopBar's, Notice's, Divider's, or Kbd's
  contract; the meta order is PageHead's, the retry is
  Notice's, the panel footer is Divider's, the caps are Kbd's,
  and the four sync states, the zero-count rule, and the
  never-omit sync line are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.statusbar` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 22/22, the full bar is a `<footer>` with a
  1px `line` rule on top, its sync text reads "Tersimpan ·
  20:58" in a `role="status"` live region with a
  `status-done` green dot, its counts read "24 kartu · 6
  anggota · Sprint 14" in faint mono, it carries two shortcut
  hints with three real kbd caps and the version
  "v0.1.0-dev.20261210"; the demo cycle walks all four sync
  states with the dot colour and the status line following
  each step and returns to Tersimpan; the error bar names
  "Sinkronisasi gagal" with no button and no version; the
  offline bar writes "0 kartu · 1 anggota" with no right
  group at all; at 480px the hints hide while the sync state
  and the counts stay visible; and no page or console errors.
  (The Google Fonts import cannot load in the sandbox; the
  failed font fetch is environmental and excluded from the
  error check.)

## [1.37.0] - 2026-12-09

Thirty-seventh daily iteration after adoption. Added one component:
PageHead (`components/PageHead/`, README.md + preview.html).

- The top of a view: one eyebrow, one display title, one sub
  line, one meta line, and the view's actions, in that order
  (`.ph`, a `<header>`, flex, `align-items: flex-end`,
  `justify-content: space-between`, 24px gap, wrapping,
  `margin-bottom: 22px`), for the one moment the question is
  where am I, what is this view for, and what can I do here:
  opening the board, a project, a settings page. `.ph-main`
  is the left column (`min-width: 0`, a flex column) holding
  eyebrow, title, sub, and meta in that order, and
  `.ph-actions` is the right column (flex, 8px gap, wrapping,
  `margin-left: auto`). `.ph-back` is the back link above the
  eyebrow, optional — a real `<a>` in `type-label` 600
  `muted`, 6px gap, the `arrow` icon at 14px rotated 180° so
  it points left, 10px of space below it, naming where back
  goes in words ("Kembali ke Papan"); hover brightens the
  label to `text` and the icon to `accent`. `.ph-eyebrow` is
  `type-eyebrow` in `accent`, uppercase, margin 0 0 8px —
  "SPRINT 14 · 2–13 NOV 2026" — short dot-separated facts
  only, never a sentence. `.ph-title` is the view's one `h1`,
  `type-display` (Instrument Serif, `clamp(38px, 6vw, 60px)`,
  line-height 1), margin 0, the product noun in `<em>` to
  turn it `accent` — "Peluncuran <em>Kasir Pro</em>". `.ph-sub`
  is `type-body` in `muted`, `max-width: 46ch`, margin 12px 0
  0 — one plain sentence saying what the view is for. `.ph-meta`
  is mono 11.5px `faint`, margin 10px 0 0, uppercase with
  .12em tracking — "24 KARTU · 6 ANGGOTA · TERAKHIR DIUBAH
  20:58" — facts about the view, dot-separated, counts first,
  then the last change. A head with no sub or no meta omits
  the line; it never renders empty. The actions slot holds at
  most one `.v-obsidian-btn` (one gold button per view, last
  and rightmost); everything else is `.btn-2` or quiet, and a
  head with no actions omits the slot entirely. `.ph-compact`
  is the compact form for a detail or nested view — the title
  drops to `type-modal-title` (24px/1.25/700, Plus Jakarta
  Sans), `margin-bottom: 16px`, no sub (a compact head never
  carries one), meta margin-top 6px, the eyebrow staying so a
  small head never reads as a section title. The head is
  static: it shows the view and never owns it — the actions
  are the consumer's buttons with the consumer's handlers,
  the back link is the consumer's href, nothing in the head
  animates on its own, and the title never morphs. Below 760px
  the actions drop below the title column (the head wraps,
  `.ph-actions` takes the full width) and the bottom margin
  drops to 16px. The title is the page's single `h1`; the
  eyebrow, sub, and meta are plain `<p>` elements, never
  headings; the icon is `aria-hidden="true"`; focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the back link. Under `prefers-reduced-motion:
  reduce` there is nothing to resolve — the head has no motion
  of its own. The component shows state and never owns it:
  the consumer provides the eyebrow, the title with its
  `<em>` noun, the sub, the meta segments in order, the
  actions with the primary last, and the back href.
- Rationale: the bundle already carries the pieces — the
  `.page-head` layout and the `.eyebrow`, `.page-title`, and
  `.page-sub` type classes — and the kit's intro page uses
  them, but no component owned the assembly, so each view
  improvised its own eyebrow, its own title size, its own
  actions row, or skipped the meta line entirely. PageHead
  names that assembly without changing the bundle's type
  classes or any other component's contract; the eyebrow, the
  display title, and the sub are theirs, and the meta line,
  the back link, the actions slot, and the compact form are
  new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the `.ph`
  classes in. No system-wide rule changed, so README.md is
  untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 25/25 — the full head renders its eyebrow in
  accent uppercase, its title as the one `h1` at 60px serif
  with the `em` noun in accent, its sub in muted capped at
  46ch, and its meta in faint mono uppercase with counts
  first, the back link naming Papan with its arrow from the
  sprite, and exactly one gold button beside one quiet
  "Bagikan"; clicking the primary action morphs the status to
  "Aksi terakhir: Kartu baru" and the back link to "Kembali ke
  Papan"; the compact head renders its title at 24px in Plus
  Jakarta Sans with no sub and no gold button; the plain head
  has no actions slot; the settings head has no meta with a
  gold "Simpan perubahan" that morphs its own status; at 480px
  the actions wrap below the title column and the title clamps
  to 38px; and no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.36.0] - 2026-12-08

Thirty-sixth daily iteration after adoption. Added one component:
Sidebar (`components/Sidebar/`, README.md + preview.html).

- The app navigation rail: one column of where you can go,
  pinned to the left of the workspace shell, under the TopBar
  (`.sidebar`, a `<nav aria-label="Navigasi utama">`, 240px
  wide, the full height of its shell), for the one moment the
  question is "ke mana saja bisa pergi": the board, the
  calendar, the activity, the teams, the projects. It is a
  shell slot, not a surface — `bg` ground, a 1px
  `surface-line` rule down its right edge (the same hairline
  TopBar puts under itself), padding 16px 12px, no
  `shadow-surface`, no `radius-18`. `.side-section` groups
  the items (16px top margin from the second section on) under
  a `.side-head` in `type-overline` `faint` — "MENU", "TIM",
  "PROYEK" — and `.side-list` is a grid of items, 2px gap.
  Each `.side-item` is a real `<a>` (a link, because it
  navigates), 36px, `radius-10`, padding 0 10px, 10px gap, a
  16px icon in `muted` and a label in `type-label` `text-dim`,
  its border 1px transparent at rest so hover never shifts the
  row; hover takes `item-hover-fill` with an
  `item-hover-line` border and the label brightens to `text`.
  `.side-item.is-active` is the one current destination per
  sidebar — `item-hover-fill` ground, `item-hover-line`
  border, the label in `text` at 600, the icon in `accent`,
  and a 2px `accent` bar inset at its left edge
  (`box-shadow: inset 2px 0 0 var(--accent)`), gold as a
  point of light, never a fill, the same selected bar as
  TreeView, carrying `aria-current="page"`. `.side-count` is
  a count at the right (mono 11px/600 `faint`,
  `margin-left: auto`) — the cards in a project, the unread
  in a discussion — and `.side-count.is-alert` is the
  attention form in `amber-fill` with `gold-pale` text
  (Badge's treatment); a count of zero is never rendered.
  `.side-foot` is pinned to the bottom with `margin-top:
  auto`, a 1px `line` rule on top (Divider's `.divider`),
  padding-top 12px, holding the user row and the collapse
  toggle. `.side-user` is a `<button>` opening the account
  menu (the consumer's Menu): a 28px `.avatar` on the user's
  hue, the name in `type-label` `text` over the role in mono
  11.5px `faint`, a trailing `chev` in `muted`, its
  `aria-label` naming the person ("Akun: Aulia, Desainer").
  `.side-collapse` is a `<button>` in the foot — the `chev`
  icon, pointing left while expanded, rotating 180° on Dark
  Luxe timing when the rail collapses, `aria-expanded` in
  sync and its label naming the action in both states
  ("Ciutkan navigasi" / "Bentangkan navigasi").
  `.sidebar.is-collapsed` is 64px wide: labels, counts,
  section heads, and the user text hide, items centre their
  icons, the user row becomes the avatar alone, and the
  width change runs on `--dl-dur` with `--v-ease`. A
  collapsed item with no visible label carries its own
  `aria-label` ("Diskusi, 3 belum dibaca"). `.side-item.is-disabled`
  is `muted` with no hover, `cursor: not-allowed`,
  `aria-disabled="true"`, skipped by the keyboard
  (`tabindex="-1"`), reason in the note slot, "Terkunci ·
  butuh paket tim" — a disabled item never becomes active.
  Clicking an item moves the active state, the
  `aria-current`, and the `role="status"` line naming the
  destination; the active item never moves on collapse. Icons
  come from the 17-icon set only: Papan `checksq`, Kalender
  `cal`, Aktivitas `status`, Anggota `user`, Diskusi `msg`, a
  project `tag` — a destination with no honest icon takes
  `tag` rather than a new drawing. Below 760px the sidebar is
  hidden and the consumer opens it inside a Drawer; the brand
  stays in TopBar and the sidebar never carries the logo.
  Focus is `:focus-visible` as a 2px solid `accent` outline
  at 2px offset around items, the user row, and the toggle,
  and under `prefers-reduced-motion: reduce` the collapse and
  the chev rotation resolve instantly. The sidebar shows state
  and never owns it: the consumer provides the sections and
  items in order, the active href, the current user, and the
  navigation handler.
- Rationale: TopBar owns the app name and the current view,
  Tabs own switching within a view, and Menu owns transient
  lists, but no component owned the persistent map of the
  app — the destinations a workspace returns to all day —
  so each shell would have improvised its own rail, active
  mark, counts, and collapse, or left the destinations
  scattered across the TopBar. Sidebar names that pattern
  without changing TopBar's, Tabs', Menu's, TreeView's, or
  Drawer's contract; the selected bar is TreeView's, the
  alert count is Badge's, the foot rule is Divider's, the
  mobile home is Drawer's, and the rail, the collapse, and
  the one-active rule are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  and a small wiring script until a bundle pass folds the
  `.sidebar` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 25/25 — the full sidebar renders 240px wide
  with three sections and seven items, Papan active with
  `aria-current="page"`, Diskusi carrying the alert count 3
  and Kasir Pro the count 12, the user row naming Aulia the
  Desainer, the collapse toggle starting expanded, and all
  seven icons rendered from the sprite; clicking Kalender
  moves the active state with the status following to "Aktif:
  Kalender"; the collapse toggle shrinks the rail to 64px
  with the toggle label flipping to "Bentangkan navigasi",
  the status reading "Diciutkan · Aktif: Kalender", and the
  labels hidden, and expanding restores 240px with Kalender
  still active; the collapsed panel renders 64px wide with
  hidden labels, per-item aria-labels, and an icon-only click
  moving the active state; the disabled item carries
  `aria-disabled="true"` with `tabindex="-1"` and a forced
  click changes nothing; and no page or console errors. (The
  Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error
  check.)

## [1.35.0] - 2026-12-07

Thirty-fifth daily iteration after adoption. Added one component:
Divider (`components/Divider/`, README.md + preview.html).

- One thin rule between two things (`.divider`, a real
  `<hr>`), for the one moment the question is where one
  section ends and the next begins: between the head and the
  body of a panel, above a footer, between two choices. The
  rule is a 1px `line` hairline, full width, 1px tall, margin
  0 — it carries no spacing of its own, the gap of the stack
  it sits in is its spacing, so a divider never moves the
  things around it. `.divider-gold` is the same rule in
  `surface-line`, gold as light, for the one major break in
  a view — under a page head, above a summary footer — at
  most one per view, a minor break always stays the plain
  `line` rule. `.divider-label` is a labelled break, a flex
  row of two `.divider-line` spans (`flex: 1`, the same 1px
  rule, `aria-hidden="true"`) around a `.divider-text` in
  `type-overline` `faint` — "ATAU", "LANJUTAN",
  "SELENGKAPNYA" — the wrapper a `<div role="separator">`,
  so only the label text is announced and the lines stay
  hidden from assistive tech. `.divider-v` is the vertical
  form for inline groups — a toolbar, a footer row — 1px
  wide, `align-self: stretch`, a `border-left` in `line`,
  `aria-hidden="true"` inside a group that already has its
  own label; `.divider-v.divider-gold` is its gold form
  under the same one-per-view rule, and
  `.divider-label.divider-gold` is a labelled break with
  gold lines. A divider is static: no hover, no press, no
  enter, and no reduced-motion rule, because there is nothing
  to animate. It never sits inside a button or a link, never
  as the only child of a panel, never stacked two with
  nothing between them, and never as a surface border —
  surfaces carry their own `surface-line`. A plain `<hr>`
  carries the implicit `separator` role, so the break is
  named without any attribute, and focus never lands on a
  divider. The component shows state and never owns it: the
  consumer places the divider in markup and supplies the
  label word when the break needs one.
- Rationale: NotificationList, MemberPicker, ColorPicker,
  and the modal actions each drew their own 1px `line` rule
  above a footer, and every one of them had to decide the
  token, the spacing, and whether the break carried a word —
  the same decision made four different ways, with no shared
  shape for the labelled break or the vertical one. Divider
  names that rule once without changing any of those
  components' contracts; the token is `line`, the gold form
  is `surface-line`, and the labelled break, the vertical
  form, and the no-margin rule are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  until a bundle pass folds the `.divider` classes in. No
  system-wide rule changed, so README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 23/23 — the plain divider is a 1px `<hr>` in the
  `line` token with no margin and full width, the gold
  divider is 1px in `surface-line`, the labelled divider
  carries `role="separator"` with two `aria-hidden` lines and
  the text "Atau" in faint uppercase overline, the gold
  labelled divider has gold lines with the text
  "Selengkapnya", the toolbar holds two vertical dividers
  1px wide stretching with the row in the `line` token with
  `aria-orientation="vertical"`, and no page or console
  errors. (The Google Fonts import cannot load in the
  sandbox; the failed font fetch is environmental and
  excluded from the error check.)

## [1.34.0] - 2026-12-06

Thirty-fourth daily iteration after adoption. Added one component:
Reaction (`components/Reaction/`, README.md + preview.html).

- A row of toggleable reaction pills under a comment or on a
  card (`.reacts`, flex, 6px gap, wrapping), for the one
  moment the question is "aku juga" without writing a reply:
  a quick acknowledgement on a comment, a nod on a card.
  The system defines exactly two kinds, both from the
  17-icon set: Suka (`heart`) and Setuju (`check`). No custom
  kinds, no third icon, no free text — a reaction is a tap,
  not a message — so the row never grows past two pills plus
  the add pill. Each `.react` is a real `<button
  type="button">` — `fill` ground, 1px `line-chip`,
  `radius-full`, padding 4px 10px, 6px gap, the icon at 14px
  in `muted` and the count (`.react-count`, a `Roller` host)
  in mono 12px/600 `text-dim`; hover takes
  `item-hover-fill` with an `item-hover-line` border and the
  label brightens to `text`. `.react.is-mine` is your
  reaction — the gold gradient with `on-gold` icon and count
  and a `gold-edge` border, the same selected treatment as
  Chip, and the heart fills, the way CommentThread's pressed
  like fills; a pressed pill stays legible on hover (no hover
  override). `.react-add` is the add pill, a dashed
  `line-chip` border with the `plus` icon and the label
  "Tambah reaksi" in `muted`; it opens the kind menu and is
  not a reaction itself. `.react-menu` is a
  `.menu.v-obsidian-surface` placed with `Obsidian.popover`
  6px below the add pill, flipping above on overflow, with
  two `.menu-item` rows — Suka, Setuju — each with its icon,
  its name, and a trailing `check` in `accent` while it is
  yours. `.react-status` (mono 12px `faint`,
  `role="status"`) is the row summary — "3 suka · 2 setuju",
  "1 suka", "Belum ada reaksi" while empty. A kind with zero
  reactions is not rendered: un-reacting the last reactor
  removes the pill with `Obsidian.vanish` on Dark Luxe
  timing, and the add menu can bring it back.
  `.reacts.is-disabled` is `muted`, pills `disabled`, the
  add pill `disabled`, reason in the note slot, "Terkunci ·
  butuh paket tim" — a disabled row never toggles and never
  opens the menu. Clicking a pill toggles your reaction for
  that kind: the count rolls, the icon pops on Dark Luxe
  timing, `aria-pressed` flips, and the status morphs.
  Clicking a kind in the menu toggles your reaction for that
  kind and closes the menu, the same confirm shape as
  ColorPicker's option pick — picking a kind you already
  have removes your reaction, picking one you do not have
  adds it, and if the kind was not on the row it enters with
  `Obsidian.appear` (Honey Bubble enter, brief gold glow).
  Escape or an outside click closes the menu without picking
  and focus returns to the add pill. The row shows state and
  never owns it: the consumer provides the reactions in kind
  order (`{kind, count, mine, names}`, names newest first,
  starting with "Kamu" when it is yours) and the toggle
  handler. Each pill's `aria-label` names the kind, the
  count, the reactors, and your state in words — "Suka, 3
  reaksi, Kamu, Aulia, dan 1 lainnya, kamu sudah menyukai" —
  kept in sync when the state changes; names are written out
  (one name, two joined with "dan", three or more as "Aulia,
  Bagas, dan 1 lainnya"), so the count never has to be read
  off colour or position. The status is a `role="status"`
  live region, the menu is a `role="menu"` with `menuitem`
  rows, and focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset around each pill and each
  menu item. Under `prefers-reduced-motion: reduce` the roll,
  the pop, the enter, the vanish, and the morph resolve
  instantly.
- Rationale: CommentThread owns the single inline like on a
  comment — one button, one kind, no grouping, no way to add
  a kind — but no component owned the grouped, multi-kind
  reaction row with its names and its add menu, so each
  surface that wanted a quick acknowledgement — a comment,
  a card — would have improvised its own pills, counts, and
  add flow, or fallen back to the one-kind like where two
  kinds belong. Reaction names that pattern without changing
  CommentThread's, Chip's, Menu's, or Roller's contract; the
  pill is Chip's shape, the menu is Menu's popover, the count
  is Roller's, the pressed heart is CommentThread's like,
  and the fixed two-kind set, the names in words, and the
  zero-count removal are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.react` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 44/44 — the comment panel renders Suka
  pressed at count 3 with its aria-label naming Kamu, Aulia,
  and 1 lainnya and status "3 suka · 2 setuju", toggling
  Setuju presses it with the count rolling to 3 and the
  status to "3 suka · 3 setuju", toggling Suka off drops the
  count to 2 with the aria-label losing Kamu, the empty card
  panel shows "Belum ada reaksi", the add menu opens with two
  kinds and no check, picking Suka adds a pressed pill at
  count 1 with the menu closing and focus back on the add
  pill, un-reacting the only reactor removes the pill and
  restores "Belum ada reaksi", picking Setuju adds it and
  reopening the menu shows the check on the owned kind,
  Escape closes the menu with focus back on the add pill,
  the disabled panel renders two disabled pills with status
  "2 suka · 1 setuju" and a forced click changes nothing,
  and no page or console errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.33.0] - 2026-12-05

Thirty-third daily iteration after adoption. Added one component:
NotificationList (`components/NotificationList/`, README.md +
preview.html).

- A panel of notifications — what changed, who changed it,
  and whether you have seen it yet (`.notif`, a
  `v-obsidian-surface`, padding 20, width set by the
  consumer, 360px in the preview), for the one moment the
  question is "apa yang masih perlu dilihat": a mention, a
  card moved to your column, a sprint closed. `.notif-head`
  holds `.notif-title` (`type-overline` in `faint`,
  "NOTIFIKASI"), the unread count as a `.badge` (hidden at
  zero), and a quiet `.btn-2.btn-sm` "Tandai semua dibaca"
  at the right (hidden when nothing is unread). `.notif-list`
  is a `<ul role="list">` of `.notif-item` rows, 6px gap.
  Each row is a real `<button type="button" class="notif-row">`
  — the whole row is the click target — so the object inside
  it is a `<span class="notif-object">`, never a nested
  button: a grid of 24px marker, text, and a right column
  (12px gap), padding 10px 12px, `radius-12`, the item
  gradient, hover taking `item-hover-fill` with an
  `item-hover-line` border. `.notif-marker` is the 24px
  marker: a person notification shows the actor's plain
  `.avatar`, a system notification (sprint closed, import
  finished) shows a `fill` circle with a `line-chip` border
  and an 8px tone dot in its centre, the same marker as
  ActivityFeed's system event. `.notif-text` is 12.5px/1.45,
  `text-soft` for the verb, the actor name in `<strong>` (600,
  `text`), the object as `.notif-object` (12px/600 `muted`,
  `gold-pale` on row hover); `.notif-tone` is a 6px tone dot
  (`--tone`) before a destination column or label name, the
  same dot as ActivityFeed's `.feed-dot`, the state named in
  words beside it. `.notif-time` is a real
  `<time datetime="...">` in mono 11.5px `faint`: "20:58" for
  today, "Kemarin" for yesterday, "12 Nov" for older days —
  the list has no day heads, so the time carries the day
  itself, where ActivityFeed never says "Kemarin" because its
  day head already does. `.notif-dot` is the unread mark, an
  8px `accent` dot in the right column under the time, gold
  as a point of light, never a fill. `.notif-item.is-unread`
  takes an `item-hover-fill` ground with an
  `item-hover-line` border, so an unread row reads as lit
  even before the dot is noticed; the text weight never
  changes between read and unread, the ground and the dot
  carry the state and the text never moves. `.notif-foot` (a
  1px `line` rule on top, padding-top 12) holds
  `.notif-status` (mono 12px `faint`, `role="status"`) —
  "2 belum dibaca", "1 belum dibaca", "Semua sudah dibaca"
  while nothing is unread. `.notif-compact` is the dense
  variant (padding 8px 10px, text 12px) for a narrow panel or
  a side sheet. Cap rule: at most 20 notifications are shown;
  older ones page with Pagination, the list never grows its
  own pager and never scrolls internally, and a list with no
  notifications is not rendered at all — the panel shows
  EmptyState instead. Clicking a row marks it read and opens
  the object it names in one click: the dot vanishes on Dark
  Luxe timing, the row loses its unread ground, the badge
  count morphs and pops, and at zero the badge and the "Tandai
  semua dibaca" button hide. "Tandai semua dibaca" marks
  every row read with a stagger, then the status becomes
  "Semua sudah dibaca". A new notification is prepended at
  the top with `Obsidian.appear` (Honey Bubble enter, brief
  gold glow) and the count pops. The list shows state and
  never owns it: the consumer provides the notifications
  (id, actor, hue, time, datetime, verb, object, objectKind,
  tone, unread) in newest-first order, the open handler, and
  the mark-read handler. Each row is a real `<button>` with
  an `aria-label` naming the notification in words including
  its read state ("Aulia memindahkan Migrasi database ke
  PostgreSQL 17 ke Done, 20:58, belum dibaca"), kept in sync
  when the state changes; avatars and dots are
  `aria-hidden="true"` because the actor and the state are
  already named in words; the status is a `role="status"`
  live region; focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset around the row; under
  `prefers-reduced-motion: reduce` the enter, the stagger,
  the morph, and the pop resolve instantly.
- Rationale: ActivityFeed owns history — a chronological log
  of events, newest first, with no notion of seen or unseen —
  and Toast owns the transient moment, but no component owned
  attention: the list of what still needs the user's eyes,
  with an unread mark that clears on open. Each surface that
  needed one — the bell in TopBar, a notification drawer —
  would have improvised its own rows, unread dot, count, and
  mark-all-read rule, or fallen back to ActivityFeed, where
  nothing ever clears. NotificationList names that pattern
  without changing ActivityFeed's, Badge's, Avatar's, or
  EmptyState's contract; the marker is ActivityFeed's, the
  count is Badge's, the empty panel is EmptyState's, and the
  unread state, the one-click mark-and-open, and the
  mark-all-read stagger are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.notif` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 37/37 — the mixed panel renders four items
  with two unread, badge "2", status "2 belum dibaca", and a
  visible "Tandai semua dibaca" button, the first row's
  aria-label names its read state and its time carries a
  `datetime`, the system row carries its tone dot and
  yesterday reads "Kemarin", clicking the first unread row
  marks it read with the badge morphing to "1", the status to
  "1 belum dibaca", the aria-label to "sudah dibaca", and the
  dot gone, simulating a new notification prepends a Dimas
  mention at the top with the badge back to "2", "Tandai
  semua dibaca" clears all unread with the badge and button
  hiding and the status reading "Semua sudah dibaca",
  clicking a read row changes nothing, the all-read panel
  renders three items with no badge, no button, and the same
  status, the empty panel renders no list and shows
  EmptyState's "Belum ada notifikasi" in the compact variant,
  and no page or console errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.32.0] - 2026-12-04

Thirty-second daily iteration after adoption. Added one component:
EditableText (`components/EditableText/`, README.md + preview.html).

- Text that reads as plain text and becomes a field when clicked
  (`.editable` wrapper, `inline-block`, `max-width: 100%`), for
  the one moment the question is "judulnya apa, diubah jadi
  apa": a card title on the board, a column title, the modal
  title in place. `.edit-text` is the text at rest (a `<span>`
  with `tabindex="0"` and `role="button"`, labelled "Ubah
  \<nama bidang\>"), by default `type-card-title` (14px/1.35,
  600, `text`) with 2px 6px padding on a -2px -6px margin and
  `radius-8`, so the hover shape never moves the line; at rest
  it has no border and no fill, it reads as text, not as a
  field, and hover takes `item-hover-fill` with an
  `item-hover-line` border, the quiet hint that the text can
  change. An empty value shows "Belum diatur" in `faint` at
  400, never a blank line. `.edit-lg` is the large size
  (`type-modal-title`, 24px/1.25/700, 4px 8px padding) for the
  card title inside the detail modal, and `.edit-display` is
  the display size (`type-column-title`, Space Grotesk 14px/600)
  for a column title. `.edit-inp` is the field it turns into,
  Input's `.inp` with its height freed — `fill`, 1px
  `line-strong`, `radius-10`, padding matching the display
  size, the font of the size it replaces, so the text never
  jumps size when the field opens, and focus takes the
  `focus-line` border the way a focused Input does; the script
  sizes it to the display width (at least 120px, at most the
  wrapper width), so a short title opens a short field and a
  long one a long field. Clicking the text, or pressing Enter
  or Space while it holds focus, opens the field with the
  current value selected, so typing replaces it at once. Enter
  commits and returns focus to the text, Escape reverts to the
  previous value and returns focus to the text, and leaving
  the field (blur, Tab) commits the way Enter does. A commit
  of an empty value reverts instead — Modal's title rule,
  "Enter commits, empty reverts" — so the field can never be
  left blank. Values are trimmed and stored as typed. A commit
  morphs the label through `Obsidian.morph`, the way a Button
  label morphs, and the field enters on Dark Luxe timing
  (`Obsidian.appear`, kind `dl`); both resolve instantly under
  `prefers-reduced-motion: reduce`. `.edit-status` (mono 12px
  `faint`, `role="status"`) names the value in words under the
  field — "Judul: Migrasi database ke PostgreSQL 17", "Belum
  diatur" while empty — so the edit is checkable without
  opening it. A disabled editable (`.editable.is-disabled`,
  `muted`, the display `tabindex="-1"` and
  `aria-disabled="true"`, reason in the note slot, "Terkunci ·
  butuh paket tim") never opens and shows no hover. Focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the text at rest. The component shows state
  and never owns it: the consumer provides the current text,
  the save handler, and the field name for the aria-label.
- Rationale: Modal owns the one editable title inside the
  detail modal (its `contenteditable` `h2.m-title`), but no
  component owned inline editing as a reusable pattern, so
  each surface that wanted a rename in place — a column title,
  a card title on the board, a checklist line — would have
  improvised its own field swap and commit rule, or fallen
  back to a form field with a visible label where the board
  wants plain text. EditableText names that pattern without
  changing Modal's, Input's, or Button's contract; the field
  is Input's, the commit morph is Button's, the empty rule is
  Modal's, and the click-to-edit turn is new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.editable` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 43/43 — the card title renders in
  `type-card-title` with role button and aria-label "Ubah
  judul kartu" and the status naming its value, clicking it
  opens the field with the value selected and focused while
  the display hides, typing a new value and pressing Enter
  commits it with the status following and focus back on the
  display, Escape reverts to the committed value with the
  status unchanged, leaving the field commits the way Enter
  does, an empty commit reverts to the previous value, Enter
  or Space on the focused display opens the field, the large
  panel renders at 24px with its input matching, the column
  panel renders in Space Grotesk with status "Kolom: In
  Progress", the empty panel shows "Belum diatur" and accepts
  a value that clears `is-empty`, the disabled panel keeps its
  reason with `tabindex="-1"` and `aria-disabled="true"` and
  ignores a click and an Enter, and no page or console errors.
  (The Google Fonts import cannot load in the sandbox; the
  failed font fetch is environmental and excluded from the
  error check.)

## [1.31.0] - 2026-12-03

Thirty-first daily iteration after adoption. Added one component:
Dropzone (`components/Dropzone/`, README.md + preview.html).

- One place to add files to a card, a panel, or a thread by
  dropping them or picking them from the file picker
  (`.dropzone`, a `<div>` with `role="button"` and `tabindex="0"`,
  wrapping a hidden `<input type="file" multiple>`), for the one
  moment the question is "file apa saja yang dilampirkan": the
  documents for a card, the screenshots for a bug report, the
  sheets for a sprint. The surface is a 1px dashed `line-chip`
  border, `radius-12`, `fill` ground, padding 20px, min-height
  132px, content centred with an 8px gap; clicking anywhere on
  it, or pressing Enter or Space while it holds focus, opens the
  file picker, and dropping files on it takes them the same way.
  `.drop-ic` is a 40px tile (`fill`, 1px `line-strong`,
  `radius-10`) holding the `plus` icon at 20px in `muted` — the
  17-icon set has no upload icon, so the plus is the mark, the
  same plus as Attachment's add button, not a new drawing.
  `.drop-title` is `type-label` 600 in `text-dim` ("Seret file ke
  sini"); `.drop-hint` is mono 12px `faint` and states the
  accepted types and the per-file limit in words ("PDF, PNG, JPG
  · maks 10 MB per file"), so the limits are stated on the
  surface, not discovered by trial; a quiet `.btn-2.btn-sm`
  "Pilih file" (`.drop-pick`) sits at the bottom of the zone for
  the click that does not drag. Hover takes an `item-hover-line`
  border. `.dropzone.is-over`, while a drag hovers the zone,
  turns the border solid `focus-line` on an `item-hover-fill`
  ground, takes the gold gradient on the icon tile with the plus
  in `on-gold` — gold as light on the one moment the drop is
  invited — and swaps the hint for `.drop-over` ("Lepaskan untuk
  mengunggah", mono 12px `gold-pale`); a drag that leaves without
  dropping returns the zone to rest. The files it receives land
  as Attachment rows in `.drop-list`, Attachment's `.attach-list`
  reused, not redrawn: a dropped or picked file appears at once
  as an `.attach.is-uploading` row with its ProgressBar, enters
  with `Obsidian.appear`, and settles into a finished row at
  100%. `.drop-status` (mono 12px `faint`, `role="status"`) is the
  whole summary under the zone — "Belum ada file" while empty,
  "2 file · 3,0 MB" once files land, "1 diterima · 1 ditolak"
  when a drop is partly refused. Validation is per file, at the
  moment it arrives: a type outside the accepted list is refused
  with "Catatan.txt bukan jenis yang diterima.", a file over the
  limit with "Ringkasan.pdf terlalu besar (maks 10 MB)."; the
  accepted files still land and only the refused ones are named.
  The refusal reuses Input's pattern (`.dropzone.is-err` puts an
  `error-line` border on the zone with the 3px halo, `.field-err`
  12px/600 `danger` in the fixed-height `.field-err-wrap`,
  cleared as soon as a file is accepted), so the form never
  jumps. `.drop-compact` is the dense variant for a narrow panel
  or a side sheet (min-height 64px, one row: a 32px icon tile,
  the title and hint stacked at the left, the "Pilih file"
  button at the right); it drops the same way, only the shape is
  smaller. A disabled zone (`.dropzone.is-disabled`, `muted`,
  reason in the note slot, "Terkunci · butuh paket tim") never
  opens the picker and ignores drops. The zone shows state and
  never owns it: the consumer provides the accepted types, the
  per-file size limit, and the upload handler that reports
  progress and failure. Files arrive in the order they were
  dropped or picked; the same file dropped twice lands twice,
  because two copies are two files, not a duplicate — TagInput's
  duplicate rule does not apply here — and the hidden input is
  reset after every pick so the same file can be picked again.
  Keyboard: Enter or Space on the zone opens the picker the way
  a click does. The zone is a `role="button"` with an
  `aria-label` naming both ways in, the status is a
  `role="status"` live region and a refusal is announced through
  it as well as shown in the error line, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px offset
  around the zone and the pick button. Under
  `prefers-reduced-motion: reduce` the drag-over change, the
  hint swap, and the row enter resolve instantly.
- Rationale: Attachment owns showing an attached file — its row,
  its download and remove actions, its uploading and failed
  states — and even carries an add button that opens the file
  picker, but no component owned the drop surface itself, so
  each panel that wanted drag-and-drop would have improvised
  its own dashed area, drag-over state, type and size rules,
  and received-files summary, or fallen back to a plain button
  with no way to drop. Dropzone names that pattern without
  changing Attachment's, Input's, or ProgressBar's contract;
  the received files are Attachment's rows, the error shape is
  Input's, and the drag-over light, the validation, and the
  count are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.dropzone` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 38/38 — the filled panel renders two
  Attachment rows with status "2 file · 3,0 MB" and the note
  naming both files, the empty panel shows "Belum ada file",
  the compact zone is 64px tall, the error panel shows
  "Ringkasan.pdf terlalu besar (maks 10 MB)." and the disabled
  panel its reason, dragenter adds `.is-over` with the over
  text visible and dragleave clears it, dropping a .txt file is
  refused with "Catatan.txt bukan jenis yang diterima." and
  status "0 diterima · 1 ditolak" with no row landing, dropping
  a PDF adds an uploading row that finishes with a download
  button and status "1 file · 2 KB", an 11 MB file picked
  through the input is refused as too big, a picked PDF
  finishes on the compact zone, Enter on the focused zone opens
  the picker, the disabled zone ignores a drag, a drop, and a
  click, removing a row drops the count to "1 file · 2,4 MB"
  with the note following, and no page or console errors. (The
  Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error check.)

## [1.30.0] - 2026-12-02

Thirtieth daily iteration after adoption. Added one component:
TagInput (`components/TagInput/`, README.md + preview.html).

- A label list edited inside a form field (`.tag-input` field
  wrapper, label over control, 6px gap, the same shape as
  Input's `.field`), for the one moment the question is "label
  apa saja": the labels on a card, the tags on a task, the
  topics of a change. The box (`.tag-box`, Input's `.inp`
  grown to hold chips — `fill`, 1px `line-strong`, `radius-10`,
  padding 5px 6px, 6px gap) starts at 38px tall and grows
  downward as tags wrap, never scrolling and never clipping a
  tag; clicking anywhere in it focuses the typing input, and
  `:focus-within` takes the `focus-line` border, the way a
  focused Input does. Each chip is Tag's `.tag` (20px,
  `radius-8`, 11px/700) with its remove button inside it
  (`.tag-x`, a 16px square, the `x` icon at 12px in `muted`,
  `danger` on hover, a real `<button type="button">` with an
  `aria-label` naming the tag it removes, "Hapus label
  Desain"). The tone is fixed by the word, not chosen by the
  user: the five known label words keep their canonical tone
  (Desain → `tone-desain`, Riset → `tone-riset`, Dev →
  `tone-dev`, Konten → `tone-konten`, Docs → `tone-docs`),
  and any other word takes a tone from a hash of its lowercased
  letters (sum of code points, mod 5, over dev, desain, riset,
  konten, docs in that order), so the same word always reads in
  the same tone wherever it appears, and no sixth tone is ever
  invented. The typing input (`.tag-type`, borderless,
  transparent, 14px `text`, at least 120px wide, placeholder
  "Tambah label") adds the word on Enter or comma and clears
  itself; a duplicate (case-insensitive) is refused quietly
  and the hint says so for a moment ("Desain sudah ada."),
  Backspace on an empty input removes the last tag, Escape
  clears the draft without touching the tags, and words are
  stored as typed ("Riset pasar" keeps its space and its
  capitals). `.tag-hint` (mono 12px `faint`) holds the hint at
  the left ("Enter menambah · Backspace menghapus label
  terakhir") and `.tag-count` at the right (`role="status"`,
  "3 label", "Belum ada label" while empty); at eight labels
  the typing input disables and the hint becomes "Maksimal 8
  label." — the limit is stated in the field, not discovered
  by trial. Error reuses Input's pattern (`.tag-input.is-err`
  puts an `error-line` border on the box, `.field-err` 12px/600
  `danger` in the fixed-height `.field-err-wrap`, cleared as
  soon as a tag is added), so the form never jumps. A disabled
  field (`.tag-input.is-disabled`, `muted`, remove buttons
  hidden, typing input `disabled`, reason in the note slot,
  "Terkunci · butuh paket tim") never accepts typing. Added
  tags pop in on Dark Luxe timing and removed tags vanish the
  same way; both resolve instantly under
  `prefers-reduced-motion: reduce`. The field shows state and
  never owns it: the consumer provides the tags in order, the
  add and remove handlers, and an optional error message.
  Keyboard: Enter or comma adds, Backspace on an empty input
  removes the last tag, Escape clears the draft, Tab moves
  from the typing input through each tag's remove button in
  order. The box is `role="group"` labelled by the field
  label, the tag list is `role="list"` with each tag a
  `role="listitem"`, the count is a `role="status"` live
  region, and focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset around each remove button.
- Rationale: Tag owns showing a label in its tone and Chip
  owns multi-value toggles shown as chips, but no component
  owned editing a label list inside a form, so each form that
  needed card labels would have improvised its own chips,
  typing input, duplicate rule, and remove buttons, or fallen
  back to a free text field with no shared shape. TagInput
  names that pattern without changing Tag's, Chip's, or
  Input's contract; the chip is Tag's drawing, the box is
  Input's field, and the typing, the duplicate rule, and the
  Backspace removal are new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.tag-input` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 35/35 — the filled panel renders Desain,
  Riset, and Docs in their canonical tones with count "3
  label" and a 38px box, clicking the box focuses the typing
  input, Enter adds Konten with the count going to "4 label"
  and the input clearing, a duplicate "desain" is refused with
  the hint "desain sudah ada.", the remove button drops Riset,
  Backspace on an empty input removes the last tag, a comma
  adds QA in `tone-dev` from the hash, Escape clears the draft,
  the empty panel shows "Belum ada label" with the "Tambah
  label" placeholder and keeps "Riset pasar" as one
  multi-word tag, adding up to eight tags disables the input
  with the hint "Maksimal 8 label." and removing one
  re-enables it, the error panel shows "Tambah minimal satu
  label." and adding Dev clears it, the disabled panel renders
  two tags with no visible remove buttons and a disabled input,
  and no page or console errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.29.0] - 2026-12-01

Twenty-ninth daily iteration after adoption. Added one component:
MemberPicker (`components/MemberPicker/`, README.md + preview.html).

- One team member, picked from a searchable popover list
  (`.member-picker` field wrapper, label over control, 6px
  gap, the same shape as Input's `.field` and Select's
  `.select`), for the one moment the question is "siapa
  penanggung jawabnya": the owner of a card, the assignee
  of a task, the reviewer of a change. The trigger
  (`.member-btn`, Input's `.inp` as a `<button>`, 38px,
  `fill`, 1px `line-strong`, `radius-10`) carries a leading
  24px `.avatar` on the member's hue with two initials and
  an `.ml` name in `type-label` `text`, plus a trailing
  `chev` that points down while closed and up while open,
  rotating 90 degrees to -90 degrees on Dark Luxe timing;
  a field with no member shows "Pilih anggota" in `faint`
  (`.is-empty`) and the avatar slot is an empty dashed
  circle with the `user` icon in `faint`, and an open
  trigger takes the `focus-line` border, the way Select's
  open trigger does. The popover (`.member-pop`, a
  `.menu.v-obsidian-surface`, 288px wide, padding 12,
  `role="dialog"`, `aria-label="Pilih anggota"`) is placed
  with `Obsidian.popover` 6-8px below the trigger, flipping
  above on overflow, and holds the search, the list, and a
  footer. `.member-search` is Input's `.inp` at 34px with
  the `search` icon in `muted` and the placeholder "Cari
  anggota"; typing filters the list at once (name or role,
  case-insensitive, substring), so "des" finds Aulia the
  designer and "back" finds Bagas, and clearing the search
  restores the full list. `.member-list` is a
  `role="listbox"` of `.member-opt` rows (40px, building on
  Menu's `.menu-item`): a leading 28px `.avatar`, the name
  in `type-label` `text` over the role in mono 11.5px
  `faint`, and a trailing `check` in `accent` when picked;
  `.is-selected` is Select's treatment, the accent-tinted
  fill with an `item-hover-line` border, and hover takes
  `item-hover-fill` with an `item-hover-line` border. At
  most eight members show before the list scrolls; a team
  bigger than that is searched, not scrolled. A disabled
  member (`.member-opt.is-disabled`, `muted`, no hover,
  `aria-disabled="true"`) carries its reason in the
  trailing `.menu-n` slot ("Cuti"), skipped by the keyboard
  and never selectable, but still matches the search: it is
  visible and unpickable, never hidden. `.member-empty` is
  the no-match line ("Tidak ada anggota yang cocok.", mono
  12px `faint`, centred), so the list never renders empty
  without saying so. `.member-foot` (a 1px `line` rule on
  top) holds one `.btn-2.btn-sm` "Hapus" at the left and
  `.member-status` at the right (mono 12px `faint`,
  `role="status"`, "Anggota: Aulia" for the picked member,
  "Belum dipilih" while empty); "Hapus" clears the value to
  no member and stays open. The pick rule is the one state
  no other popover owns in one place: one click picks,
  confirms, and closes, the same confirm shape as Select's
  option pick, morphing the trigger label to the name,
  swapping the avatar's hue and initials, and returning
  focus to the trigger; picking the member already selected
  leaves the value and closes, and the search text clears
  on pick, so reopening always shows the full list. A
  disabled picker (`.member-picker.is-disabled`, `muted`,
  trigger `disabled`, reason in the note slot, "Terkunci
  · butuh paket tim") never opens. Error reuses Input's
  pattern (`.member-picker.is-err` puts an `error-line`
  border on the trigger, `.field-err` 12px/600 `danger` in
  the fixed-height `.field-err-wrap`, cleared as soon as a
  member is picked), so the form never jumps. The picker
  shows state and never owns it: the consumer provides the
  members (id, name, role, initials, hue, optional
  disabled reason), the current value (a member id, or
  none), and the pick handler. Keyboard: Down, Up, Enter,
  or Space on the trigger opens the list and focus moves
  to the search field; ArrowDown from the search moves
  focus into the first visible option, ArrowUp / ArrowDown
  move within the visible options with disabled options
  skipped, Home / End jump to the first / last visible
  option, Enter or Space picks the focused option the way
  a click does, Escape closes without picking; focus
  returns to the trigger on close. Each option is a
  `role="option"` with `aria-selected` in sync, disabled
  options carry `aria-disabled="true"`, avatars, the chev,
  the search icon, and the check are `aria-hidden="true"`
  because the name and role already name the member in
  words, the status is a `role="status"` live region, and
  focus is `:focus-visible` as a 2px solid `accent`
  outline at 2px offset around the trigger, the search,
  and the focused option. Under
  `prefers-reduced-motion: reduce` the enter, the stagger,
  the pop, the rotation, and the morph resolve instantly.
- Rationale: Select owns picking one value from a short
  list and even carries an avatar on its options, but its
  own rule says a list long enough to need its own search
  is a different component, and a team list is exactly
  that list: it grows past what fits on sight, it needs
  filtering by name or role, and its unit is the person
  (avatar, name, and role together), not a text label. So
  each form that needed a card owner would have improvised
  its own search, its own member rows, and its own pick
  rule, or fallen back to a plain Select whose list grows
  without a search. MemberPicker names that pattern
  without changing Select's, Menu's, Avatar's, or Input's
  contract; the trigger, the list, the selected mark, the
  error, and the disabled shapes are theirs, and the
  search inside the list plus the person as the value are
  new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  and a small wiring script until a bundle pass folds the
  `.member-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 58/58: the picked panel renders five
  options with Aulia selected (`aria-selected` true) and the
  trigger reading "Aulia" with its avatar on hue 42 and
  initials AU, status "Dipilih: Aulia · Desain" and footer
  "Anggota: Aulia", Citra disabled with its reason "Cuti",
  option rows 40px with name and role, the empty picker
  reads "Pilih anggota" with a user icon in the avatar slot
  and no option selected, searching "cit" leaves only Citra
  and "back" only Bagas, "xyz" shows "Tidak ada anggota
  yang cocok." and clearing the search restores all five,
  picking Bagas confirms in one click with the trigger
  morphing to "Bagas", its avatar on hue 212 with initials
  BA, `aria-expanded` false and focus back on the trigger
  and the search cleared, clicking disabled Citra keeps
  Bagas picked, "Hapus" clears back to empty, the trigger
  click focuses the search field, ArrowDown enters the list
  at Aulia and skips disabled Citra to Dimas, Home and End
  jump to the first and last visible options, Enter picks
  Kamu, Escape keeps the value with focus back on the
  trigger, the error field shows "Pilih penanggung jawab
  dulu.", the disabled field is disabled with its reason,
  and no page or console errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.28.0] - 2026-11-30

Twenty-eighth daily iteration after adoption. Added one component:
TreeView (`components/TreeView/`, README.md + preview.html).

- A nested, collapsible hierarchy of folders and files — or
  sections and pages (`.tree`, a `<ul role="tree">` with an
  `aria-label` naming it), for the one moment a flat list
  cannot say where a thing lives: a docs sidebar, a file
  browser, a nested task list. Each `.tree-item` is an `<li
  role="treeitem">` carrying `aria-level` and, for a parent,
  `aria-expanded` in sync with its children; a parent with
  no children is a leaf, never a folder. `.tree-row` is the
  visible row (32px, `radius-10`, a 24px marker column, an
  8px gap, then the label and an optional trailing
  `.tree-meta` in mono 11.5px `faint` — a file size, a count,
  or a disabled reason); hover takes `item-hover-fill` with
  an `item-hover-line` border, the whole row is the click
  target for selection and the marker column the target for
  expand and collapse. The folder marker (`.tree-toggle`, a
  24px button) holds the 16px `chev` icon in `muted`, pointing
  right while collapsed and rotating 90° down on Dark Luxe
  timing when the node opens; it is `tabindex="-1"` and
  `aria-hidden="true"`, so the row owns focus and the tree
  keeps one tab stop, and clicking it expands or collapses
  without selecting. The file marker (`.tree-ext`, 24×20px)
  is Attachment's kind tile shrunk to the row — the
  extension as mono 9px/700 `muted`, uppercase, at most four
  letters ("JS", "CSS", "MD", "ENV") on `fill` ground with a
  1px `line` border and `radius-6` — while a page leaf
  carries an empty 24px `.tree-spacer` in the same column,
  so every label starts at the same offset. Folder labels
  are `type-label` 600 in `text`; file and page labels are
  400, so containers read heavier than leaves. `.tree-children`
  is the nested `<ul role="group">`, indented one marker
  column per level with a 1px `line` guide rail down its
  left edge, sitting under the parent's toggle centre; children
  enter and leave with `Obsidian.toggleShown` on Dark Luxe
  timing, and collapsing hides them whole, so the keyboard
  never lands on a hidden node. `.tree-item.is-selected` is
  the one selected node per tree — its row takes
  `item-hover-fill` with an `item-hover-line` border and a
  2px `accent` bar inset at its left edge, gold as a point
  of light, never a fill, and its label goes to 600;
  picking a second node moves the selection, never adds
  one. `.tree-item.is-disabled` is `muted` with no hover
  and `cursor: not-allowed`, skipped by the keyboard and by
  type-ahead, its reason in the meta slot ("Terkunci"); a
  disabled parent still expands, but a disabled leaf never
  selects. `.tree-compact` is the dense variant (28px rows,
  12.5px labels, a 22px marker column) for a narrow panel or
  a side sheet. The tree shows state and never owns it: the
  consumer provides the nodes (id, label, kind — folder,
  file, or page — optional meta, optional disabled reason),
  the selected id, the expanded ids, and the select and
  toggle handlers. Keyboard is the WAI-ARIA treeview
  contract with roving tabindex: ArrowDown / ArrowUp move
  to the next / previous visible node, ArrowRight expands a
  collapsed parent or moves into its first child, ArrowLeft
  collapses an expanded parent or moves to its parent, Home
  / End jump to the first / last visible node, Enter or
  Space selects the focused node, and typing a letter jumps
  to the next visible node starting with it, the way
  Select's type-ahead does. A tree with no nodes is not
  rendered — the panel shows EmptyState instead, the same
  rule as ActivityFeed — and trees stay at most four levels
  deep. Focus is `:focus-visible` as a 2px solid `accent`
  outline at 2px offset around the row, and under
  `prefers-reduced-motion: reduce` the rotation and the
  enter resolve instantly.
- Rationale: Accordion owns one-level expand and collapse of
  content sections, Menu owns flat listboxes, and
  BoardColumn owns flat columns, but no component owned a
  nested hierarchy — which docs page sits under which
  section, which file under which folder — so each sidebar
  or file browser would have improvised its own indent,
  rail, toggle, and tree keyboard, or fallen back to a flat
  list with no nesting at all. TreeView names that pattern
  without changing Accordion's, Menu's, Attachment's, or
  EmptyState's contract; the row is an item, the file marker
  is Attachment's tile, and the expand is
  `Obsidian.toggleShown`.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.tree` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 36/36 — the docs tree renders 4 top-level
  items and 12 nodes with 10 visible rows while Arsip stays
  collapsed, Aturan main selected with the status reading
  "Dipilih: Aturan main", toggling Arsip opens it with the
  chev rotated and 12 visible rows, picking Token moves the
  selection and the status, collapsing Spesifikasi keeps the
  selection on Token, ArrowDown moves focus to Aturan main
  and Enter selects it, ArrowLeft returns to the parent
  Panduan, ArrowRight on the expanded parent moves to the
  first child, Home and End jump to the first and last
  visible rows, type-ahead "s" jumps to Spesifikasi and
  ArrowDown to Token, the files tree shows JS / CSS / MD /
  ENV tiles with "2,1 KB" on board.js, clicking the disabled
  rahasia.env keeps the selection, the docs folder stays
  collapsed, main rows are 32px and compact rows 28px,
  picking Demo updates the compact tree's status, and no
  page or console errors. (The Google Fonts import cannot
  load in the sandbox; the failed font fetch is environmental
  and excluded from the error check.)

## [1.27.0] - 2026-11-29

Twenty-seventh daily iteration after adoption. Added one component:
ColorPicker (`components/ColorPicker/`, README.md + preview.html).

- One tone for a label, picked from a small palette in a popover
  (`.color-picker` field wrapper, label over control, 6px gap, the
  same shape as Input's `.field` and TimePicker's `.time-picker`),
  for the one moment the question is "warna label apa": the colour
  of a new label, the tone of a card's tag, the accent of a column.
  The trigger (`.color-btn`, Input's `.inp` as a `<button>`, 38px,
  `fill`, 1px `line-strong`, `radius-10`) carries a 16px
  `.color-dot` at the left and an `.ml` label naming the tone in
  words — "Desain", "Dev", "Riset", "Konten", "Docs" — in
  `type-label` `text`; a field with no tone shows "Pilih warna" in
  `faint` (`.is-empty`) and the dot is an empty dashed circle, and
  an open trigger takes the `focus-line` border, the way Select's
  open trigger does. The popover (`.color-pop`, a
  `.menu.v-obsidian-surface`, 288px wide, padding 12,
  `role="dialog"`, `aria-label="Pilih warna label"`) is placed
  with `Obsidian.popover` 6–8px below the trigger, flipping above
  on overflow, and holds the grid and a footer. `.color-grid` is
  a `role="listbox"` of six `.color-opt` buttons in 3 columns and
  2 rows (12px gap); each option is a 32px `.color-sw` circle
  above its name (`.color-name`, mono 11px `faint`) — the five
  label tones at full strength (`label-dev`, `label-desain`,
  `label-riset`, `label-konten`, `label-docs`, set through
  `--tone` from the token, never a hex in the markup) plus
  "Tanpa warna", a dashed `line-strong` circle on `fill` ground
  with the `minus` icon in `faint`. Hover swells the circle to
  1.1 on Dark Luxe timing and brightens the name to `text`. The
  picked tone (`.color-opt.is-selected`) takes a 2px `accent`
  ring at 2px offset around the circle — gold as a point of
  light around the colour, never a fill over it — with its name
  in `text` at 600, popping on Dark Luxe timing when the
  selection moves. `.color-foot` (a 1px `line` rule on top)
  holds one `.btn-2.btn-sm` "Hapus" at the left and
  `.color-status` at the right (mono 12px `faint`,
  `role="status"`, "Warna: Desain" for the picked tone, "Tanpa
  warna" while empty); "Hapus" clears the value to no tone and
  stays open. The pick rule is the one state no other popover
  owns in one click: one click picks, confirms, and closes —
  the same confirm shape as Select's option pick — morphing
  the trigger label to the tone name and returning focus to
  the trigger; picking the tone already selected leaves the
  value and closes. A disabled picker
  (`.color-picker.is-disabled`, `muted`, trigger `disabled`,
  reason in the note slot, "Terkunci · butuh paket tim") never
  opens. Error reuses Input's pattern (`.color-picker.is-err`
  puts an `error-line` border on the trigger, `.field-err`
  12px/600 `danger` in the fixed-height `.field-err-wrap`,
  cleared as soon as a tone is picked), so the form never
  jumps. The picker shows state and never owns it: the
  consumer provides the current value (a tone id — `dev`,
  `desain`, `riset`, `konten`, `docs` — or none) and the pick
  handler. Keyboard: ArrowLeft / ArrowRight move one option,
  ArrowUp / ArrowDown one row of three, Home / End jump to the
  first / last option, Enter or Space picks the focused option
  the way a click does, Escape closes without picking; focus
  moves to the selected swatch (or the first option) on open
  and returns to the trigger on close. Each option is a
  `role="option"` with `aria-selected` in sync and an
  `aria-label` naming the tone ("Desain", "Tanpa warna"), the
  status is a `role="status"` live region, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the trigger and the focused swatch. Under
  `prefers-reduced-motion: reduce` the enter, the pop, the
  swell, and the morph resolve instantly.
- Rationale: Tag owns showing a label in its tone and
  StatusPill owns showing a status, but no component owned
  picking a tone, so each form that needed a label colour
  would have improvised its own swatches, selected ring, and
  confirm rule, or fallen back to a free text field with no
  shared palette. ColorPicker names that pattern without
  changing Tag's, StatusPill's, Select's, or Menu's contract;
  the palette is the five label tones plus no colour by
  design, the tone is an id and the token owns the hex, and
  the field, trigger, popover, and footer are Input's,
  Select's, Menu's, and DatePicker's shapes, reused.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.color-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 40/40 — the picked panel renders six options
  with Desain selected (`aria-selected` true) and the trigger
  reading "Desain" with its dot on `var(--label-desain)`,
  status "Dipilih: Desain" and footer "Warna: Desain", the
  none option carries the `minus` icon, the empty picker reads
  "Pilih warna" with "Tanpa warna" and the none option
  selected, picking Konten confirms in one click with the
  trigger morphing to "Konten", its dot on
  `var(--label-konten)`, `aria-expanded` false and focus back
  on the trigger, "Hapus" clears back to empty, the trigger
  click focuses the first option, ArrowRight moves to Desain,
  ArrowDown one row to Docs, End to Tanpa warna, Home back to
  Dev, Enter picks Dev, Escape keeps the value with focus back
  on the trigger, the error field shows "Pilih warna label
  dulu.", the disabled field is disabled with its reason, and
  no page or console errors. (The Google Fonts import cannot
  load in the sandbox; the failed font fetch is environmental
  and excluded from the error check.)

## [1.26.0] - 2026-11-28

Twenty-sixth daily iteration after adoption. Added one component:
DateRangePicker (`components/DateRangePicker/`, README.md +
preview.html).

- One start date and one end date, picked in a popover with two
  month grids side by side (`.range-picker` field wrapper, label
  over control, 6px gap, the same shape as Input's `.field` and
  TimePicker's `.time-picker`), for the one moment the question
  is "dari kapan sampai kapan": a sprint's dates, a release
  week, a reporting window. The trigger (`.range-btn`, Input's
  `.inp` as a `<button>`, 38px, `fill`, 1px `line-strong`,
  `radius-10`, the `cal` icon in `muted`) shows the range in
  mono 13px/600 `text` in short form — "2–13 Nov 2026" inside
  one month, "28 Nov–5 Des 2026" across months, "28 Des 2026–
  5 Jan 2027" across years, a single day as "12 Nov 2026" —
  and "Pilih rentang" in `faint` when empty (`.is-empty`); an
  open trigger takes the `focus-line` border, the way Select's
  open trigger does. The popover (`.range-pop`, a
  `.menu.v-obsidian-surface`, 604px wide, padding 12,
  `role="dialog"`, `aria-label="Pilih rentang tanggal"`) is
  placed with `Obsidian.popover` 6–8px below the trigger,
  flipping above on overflow, and holds two months, a preset
  row, and a footer. `.range-months` lays the two
  `.range-month` grids side by side (12px gap), stacking into
  one column under 760px while the popover narrows to 292px
  and scrolls; each month is DatePicker's month, reused, not
  redrawn — one shared `.range-head` (two 30px
  `.btn-2.icon-btn.range-nav` chevrons, the left one `.flip`,
  around `.range-title`, Space Grotesk 14/600, a `.ml` that
  morphs "November – Desember 2026"), `.range-dow` (Sen Sel
  Rab Kam Jum Sab Min, mono 10.5px `faint`, weeks start
  Monday), and a 7×6 `.range-grid` of `.range-day`
  (`.no-swell`, `radius-10`, 13px/600). The left month is the
  view month, the right one the month after; the nav moves
  both together, and changing month slides the old grids out
  14px and blurs the new ones in, the same as DatePicker's
  month change. `.is-out` is the other month (`faint`, 500),
  `.is-today` is the `focus-line` ring with `gold-pale` text,
  and `.is-start` / `.is-end` take the gold gradient with
  `on-gold` text — DatePicker's selected day, reused — popping
  on Dark Luxe timing when set, while the days between them
  take `.is-in-range`, a quiet gold wash (`item-hover-fill`)
  with no border, so the span reads as one band and the two
  ends read as its edges. While a start is set and no end yet,
  hovering a day previews the would-be span with the same wash
  (`.is-preview`), following the hovered day on either side of
  the start. `.range-presets` is a row of quiet
  `.btn-2.btn-sm` buttons — "Minggu ini" (Monday to Sunday of
  the current week) and "Bulan ini" (the 1st to the last day of
  the current month) — each setting the range and confirming at
  once, the same as a second pick; the row holds only presets
  the picker can compute itself. `.range-foot` (a 1px `line`
  rule on top) holds one `.btn-2.btn-sm` "Hapus" at the left
  and `.range-count` at the right (mono 12px `faint`,
  `role="status"`, "12 hari" for the picked span, "Pilih
  tanggal akhir." while a start is pending, "—" while empty,
  inclusive: a single day is "1 hari"); "Hapus" clears the
  value and stays open. The pick rule is the one state no
  other popover owns: the first click sets the start and the
  popover stays open, the second click sets the end, morphs
  the trigger label to the range, and closes — the same
  confirm shape as TimePicker's minute pick. Clicking a day
  before the start restarts the range from that day, clicking
  the start day again while only a start is set clears it, and
  clicking any day while a complete range is set starts a new
  range from that day. A disabled picker
  (`.range-picker.is-disabled`, `muted`, trigger `disabled`,
  reason in the note slot, "Terkunci · butuh paket tim")
  never opens. Error reuses Input's pattern
  (`.range-picker.is-err` puts an `error-line` border on the
  trigger, `.field-err` 12px/600 `danger` in the
  fixed-height `.field-err-wrap`, cleared as soon as a range
  is picked), so the form never jumps. The picker shows state
  and never owns it: the consumer provides the current value
  (a `{start, end}` pair of dates, or none) and the pick
  handler. Keyboard: ArrowLeft / ArrowRight move one day,
  ArrowUp / ArrowDown one week, Home / End jump to Monday /
  Sunday of the focused week, Enter picks the focused day the
  way a click does, Escape closes without picking; focus moves
  to the start day (or today) on open and returns to the
  trigger on close. Each day button's `aria-label` names the
  date and its range state ("12 Nov 2026, awal rentang",
  "dalam rentang", "akhir rentang"), the count is a
  `role="status"` live region, and focus is `:focus-visible`
  as a 2px solid `accent` outline at 2px offset around the
  trigger and the focused day. Under
  `prefers-reduced-motion: reduce` the enter, the slide, the
  pop, and the morph resolve instantly.
- Rationale: DatePicker owns picking one date in a popover and
  Calendar owns the month as a view, but a sprint's dates are
  a range — the README's own eyebrow example is "SPRINT 14 ·
  2–13 NOV 2026" — and no component owned picking a start and
  an end date together, so each form that needed one would
  have improvised its own two grids, span highlight, and
  confirm rule, or fallen back to two DatePickers with no
  shared state. DateRangePicker names that pattern without
  changing DatePicker's or Calendar's contract; each month
  grid is DatePicker's month, the start and end are
  DatePicker's selected day, and the footer is DatePicker's
  "Hari ini" / "Hapus" pair, renamed for a range.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.range-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 49/49 — the sprint panel renders two month
  grids with 84 day buttons titled "November – Desember
  2026", 2 Nov is the gold start, 13 Nov the gold end, 10
  days wash in range, the trigger reads "2–13 Nov 2026" with
  status "2–13 Nov 2026 · 12 hari" and footer count "12
  hari", today (28 Nov) carries the today ring, the empty
  picker reads "Pilih rentang" with count "—", picking 5 Nov
  sets the start with the popover staying open and the count
  reading "Pilih tanggal akhir.", hovering 12 Nov previews
  6 days, a second click confirms "5–12 Nov 2026 · 8 hari"
  with `aria-expanded` false and focus back on the trigger,
  clicking 20 Nov starts a new range, clicking 18 Nov
  restarts from that day, clicking the start again clears it,
  "Bulan ini" sets 1–30 Nov 2026 with "30 hari", "Minggu ini"
  sets 23–29 Nov 2026 with "7 hari", "Hapus" clears back to
  empty, the trigger click focuses today, ArrowLeft moves
  focus to 27 Nov and Enter picks it as the start, month nav
  moves to "Desember 2026 – Januari 2027" and back, the error
  field shows "Tanggal akhir harus setelah tanggal mulai.",
  the disabled field is disabled with its reason, the months
  stack under 760px, and no page or console errors. (The
  Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error
  check.)

## [1.25.0] - 2026-11-27

Twenty-fifth daily iteration after adoption. Added one component:
Table (`components/Table/`, README.md + preview.html).

- The table shell around TableRow's rows (`.tbl`, a
  `v-obsidian-surface` panel, padding 10, 6px gap — TableRow's
  container, now owned here), for the one moment the board's
  cards must be scanned as a list and worked on in bulk:
  triage a sprint, pick cards to move or delete, compare due
  dates at a glance. The row itself stays TableRow's (`.trow`
  in a `.tgrid`: title, StatusPill, tags, due date, owner).
  `.tbl-head` is TableRow's static `.thead` grown into an
  interactive head — the same mono 10.5px, .12em tracking,
  `faint`, uppercase labels ("KARTU · STATUS · LABEL · TENGGAT
  · PEMILIK") — with `.tbl-sort` buttons on the sortable
  columns: click cycles naik → turun → tanpa urutan, rows
  reorder with a FLIP move (transform only, never a re-render
  flash), the chev rests at 50% opacity pointing right and
  rotates −90° for naik and 90° for turun on Dark Luxe timing,
  `aria-sort` stays in sync on the columnheader, and a column
  with no order ("LABEL") is a plain span, never a disabled
  button. Only one column sorts at a time; clearing the sort
  returns the rows to the consumer's default order.
  `.tbl-select` adds a leading 36px column (`.tgrid-sel`) with
  one `.tbl-check` per row and one in the head — the box is
  Checkbox's `.check-box`, reused, not redrawn: a 20px square,
  `fill` ground, 1px `line-strong` border, `radius-6`, wrapping
  a real `<input type="checkbox">`, checked it takes the gold
  gradient with a `gold-edge` border and the `check` icon in
  `on-gold`, popping in on Honey Bubble timing. The head box is
  the "Pilih semua" parent: some-but-not-all shows the gold
  gradient with an `on-gold` minus bar (Checkbox's
  indeterminate, reused), clicking it checks all visible rows
  when unchecked or indeterminate and clears all when checked.
  A checked row takes `item-hover-fill` with an
  `item-hover-line` border, and clicking the box never opens
  the row. `.tbl-bar` is the selection bar, shown only while at
  least one row is selected, in flow between head and body: the
  count (a `.ml` morphing "3 dipilih", mono 12px `text`) and at
  most two quiet `.btn-2.btn-sm` actions the consumer provides
  ("Pindah", "Hapus") plus "Batalkan" to clear; it enters and
  leaves with `Obsidian.appear` / `vanish` on Dark Luxe timing.
  The bar is state, not action: it reports the selection and
  the consumer owns what the buttons do. `.tbl-foot` is the
  footer (a 1px `line` rule on top, padding 10px 14px 4px):
  `.tbl-count` (mono 12px `faint`, `role="status"`, "12 dari 48
  kartu", FilterBar's line, reused) at the left and the
  consumer's Pagination slotted at the right, which Table never
  renders itself; zero rows show EmptyState in the body, never
  a count alone. `.tbl-sticky` is the sticky-head variant: head
  and body sit inside `.tbl-scroll` (`max-height` set by the
  consumer, 320px in the preview, `overflow-y: auto`) and the
  head sticks to the top with the surface ground under it and a
  1px `line` rule below, while the bar and footer stay outside
  the scroll region. `.tbl-dense` is the dense variant (32px
  fixed-height rows, title 13px, due and owner 11px, avatar
  20px, status pill 11px with 2px padding, tag 18px, check box
  16px with a 10px check — Checkbox's `.check-sm`, reused).
  Breakpoints from TableRow, unchanged: under 900px the due
  column drops, under 760px only title and status remain and
  the header hides, and with selection the 36px check column
  stays beside them. The shell is `role="table"` with a
  `role="rowgroup"` body; sort buttons carry an `aria-label`
  naming the column and its next direction, each check box an
  `aria-label` naming its row, the head box "Pilih semua kartu
  yang terlihat", the bar count is `aria-live="polite"`, and
  focus is `:focus-visible` as a 2px solid `accent` outline at
  2px offset around sort buttons and check boxes. The table
  shows state and never owns it: the consumer provides the rows
  with a stable id and a sortable value per sortable column,
  the sort and selection handlers, the bar actions, and the
  footer count.
- Rationale: TableRow owns the row — its container, header,
  grid, and breakpoints — but no component owned the table
  itself, so each surface that needed a sortable, selectable
  list would have improvised its own sort header, select-all
  parent, selection bar, sticky head, and footer count, or
  fallen back to a static header with no way to work on rows
  in bulk. Table names that pattern without changing
  TableRow's, Checkbox's, FilterBar's, Pagination's, or
  EmptyState's contract; the box is Checkbox's drawing, the
  count is FilterBar's line, the empty body is EmptyState.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.tbl-head` / `.tbl-sort` / `.tbl-check` / `.tbl-bar` /
  `.tbl-foot` / `.tbl-sticky` / `.tbl-dense` classes in. No
  system-wide rule changed, so README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 31/31 — the main table renders 6 rows with 4
  sort buttons and the bar hidden, sorting by due date asc
  puts 30 Okt first and 13 Nov last with `aria-sort` ascending
  and `is-asc` on the button, a second click reverses to desc,
  a third restores the default order with `aria-sort` none,
  sorting by title asc puts Audit first, picking one row shows
  the bar with "1 dipilih" and the head box indeterminate,
  select-all checks all 6 rows with "6 dipilih", "Batalkan"
  clears the selection and hides the bar, a row click reports
  opening while a box click selects without opening, "Hapus"
  removes the row leaving 5, the dense variant renders 3 rows
  at exactly 32px, the sticky variant renders 8 rows with the
  head staying at the scroll box top, and no page or console
  errors. (The Google Fonts import cannot load in the sandbox;
  the failed font fetch is environmental and excluded from the
  error check.)

## Bundle catch-up — 2026-11-27 (no version bump)

Integration pass, not a new component: the head stays [1.25.0].
Folded the 3 post-catch-up components (v1.23.0–v1.25.0) into the
shippable single-file bundle `components/bundle.css` (1006 → 1121
lines) and `components/bundle.js` (1074 → 1525 lines), which had
frozen at v1.22.0 since the 2026-11-24 pass. Bundle integration
is no longer pending for any of them.

- Styles: Checkbox, TimePicker, Table — scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. No token changes, no README changes;
  tokens.css and tokens.json are byte-identical (untouched since
  import).
- Behaviour: bundle.js gains `checkbox`, `timepicker`, and `table`
  on `window.Obsidian`, mirroring the per-component preview
  scripts. One collision resolved as purely additive: the new
  Table's rules never redefine an adoption-era board-table rule
  (`.tbl`, `.tgrid`, `.thead`, `.tbody`, `.trow`); the old board
  `.tbl` shell is the new Table's shell by design, and the new
  `.tgrid-sel` media rules sit later in the file so they win for
  `.tgrid.tgrid-sel` elements while the old `.tgrid` rules keep
  governing plain board tables. One bug found and fixed during
  the fold: the TimePicker preview authors the popover with
  inline `position:relative`, which would override `.menu`'s
  `position:fixed` and break `Obsidian.popover` placement — the
  hook clears `pop.style.position` once at init. A second bug
  surfaced in browser verification: confirming a time with Enter
  closed the popover, returned focus to the trigger, and the
  browser's Enter default action then clicked the newly focused
  trigger and reopened it at once — the hook now calls
  `preventDefault()` on Enter (and Escape) in the popover's
  keydown handler.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all 34 checks — Checkbox renders with a checked label and a
  disabled one, checking updates the status line, Space toggles
  natively, a checked box paints the gold gradient with the
  check scaled in, the parent starts indeterminate with the
  dash and checks all children on click, unchecking one child
  returns it to indeterminate, saving without the agreement
  shows the error and checking it clears it, and the 16px small
  box stays ungolded when disabled; TimePicker starts empty
  with the popover detached, the trigger opens a fixed popover
  with 24 hours and 12 minutes, an hour pick selects without
  confirming, a minute pick confirms and closes, Hapus clears,
  Sekarang rounds to the current time, ArrowDown plus Enter
  confirms from the keyboard, Escape closes with focus back on
  the trigger, the coarse variant offers 4 minute options, and
  the error and disabled fields behave; Table renders 6 rows
  with select-all and 4 sort buttons and the bar hidden,
  sorting by title cycles asc/desc/reset, sorting by due date
  syncs `aria-sort` and `is-asc`, select-all checks all 6 rows
  with "6 dipilih", unchecking one row makes the head
  indeterminate with "5 dipilih", a row click opens while a box
  click selects without opening, Batalkan clears the selection,
  Hapus removes 2 rows leaving 4, the dense variant renders 3
  rows at 32px, the sticky variant renders 8 rows with a sticky
  head, and the old adoption-era board table still renders on
  its old rules (5 columns, 10px row padding, no new Table
  classes inside); no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.24.0] - 2026-11-26

Twenty-fourth daily iteration after adoption. Added one component:
TimePicker (`components/TimePicker/`, README.md + preview.html).

- One time of day, 24-hour, picked in a popover opened from a
  field trigger (`.time-picker` field wrapper, label over
  control, 6px gap, the same shape as Input's `.field` and
  Select's `.select`), for the one moment the question is
  "jam berapa": a due time on a card, a meeting start, a
  reminder time. The trigger (`.inp.time-btn`, 38px, `fill`,
  1px `line-strong`, `radius-10`) shows the value in mono
  13px/600 `text` ("20:58", 24-hour, no seconds) and "Pilih
  jam" in `faint` when empty (`.is-empty`); an open trigger
  takes the `focus-line` border, the way Select's open
  trigger does. There is no icon on the trigger: the 17-icon
  set has no clock, so the time itself is the label. The
  popover (`.menu.time-pop.v-obsidian-surface`, 232px wide,
  padding 12, `role="dialog"`, `aria-label="Pilih jam"`)
  is placed with `Obsidian.popover` 6–8px below the trigger
  at the trigger's width, flipping above on overflow, and
  holds two columns and a footer. `.time-cols` lays the
  columns side by side (8px gap); each `.time-col` has an
  overline head (mono 10.5px `faint`, "JAM" / "MENIT") over
  a `<ul role="listbox">` `.time-list` — 180px tall (five
  36px rows visible), scrolling, never paging. The hour
  column lists 00–23; the minute column lists 00–55 in
  5-minute steps. Each `.time-opt` is a 36px row, mono
  13px/600, `radius-10`, `role="option"` with `aria-selected`
  in sync; hover takes `item-hover-fill` with an
  `item-hover-line` border, the same treatment as a Menu
  item, and the selected row takes the gold gradient (135°,
  `gold-light → gold-deep`) with `on-gold` text — DatePicker's
  selected day, reused, not redrawn. `.time-coarse` is the
  coarse variant, for times that only need quarter hours
  (meeting slots, sprint ceremonies): the minute column
  lists 00, 15, 30, 45 and nothing else. The footer
  (`.time-foot`, a 1px `line` rule on top) holds two
  `.btn-2.btn-sm` buttons — "Sekarang" sets both columns to
  the current time and confirms, "Hapus" clears the value —
  DatePicker's "Hari ini" / "Hapus" pair, renamed for time.
  The confirm rule is the one state no other popover owns:
  an hour pick never closes the popover, because the time is
  not complete without minutes, while a minute pick confirms
  the time, morphs the trigger label to it, and closes; Escape
  closes without picking and focus returns to the trigger on
  any close. A disabled picker (`.time-picker.is-disabled`,
  `muted`, trigger `disabled`, reason in the note slot,
  "Terkunci · butuh paket tim") never opens. Error reuses
  Input's pattern (`.time-picker.is-err` puts an `error-line`
  border on the trigger, `.field-err` 12px/600 `danger` in
  the fixed-height `.field-err-wrap`, cleared as soon as a
  time is picked), so the form never jumps. The popover
  enters on Dark Luxe timing, the selected row pops on Dark
  Luxe timing when the selection moves, and the trigger label
  morphs through `.ml`; all three resolve instantly under
  `prefers-reduced-motion: reduce`. Keyboard: ArrowUp /
  ArrowDown move within the focused column and wrap,
  ArrowLeft / ArrowRight move between the columns, Home / End
  jump to the ends, typing digits jumps to the nearest matching
  value in the focused column ("1" then "7" for 17), Enter
  confirms and closes, Escape closes without picking, one
  popover open at a time; focus moves to the selected hour on
  open and returns to the trigger on close, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the trigger and the focused option. The
  picker shows state and never owns it: the consumer provides
  the current value (or none), the step (fine 5-minute by
  default, coarse 15-minute with `.time-coarse`), and the pick
  handler.
- Rationale: DatePicker owns picking a date in a popover and
  Calendar owns the month as a view, but a time of day had no
  component, so each form that needed a due time, a meeting
  start, or a reminder time would have improvised its own
  columns, step, and confirm rule — or fallen back to a free
  text field with no shared format. TimePicker names that
  pattern without changing DatePicker's or Calendar's
  contract; it pairs with DatePicker ("Tanggal" and "Jam")
  when both are needed, and stays out of durations, which
  are Slider's.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.time-picker` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js + the preview, driven by a Playwright
  script) passes 24/24 — the hour list holds 24 options and
  the minute list 12 at the 5-minute step (4 at the coarse
  15-minute step), the empty trigger reads "Pilih jam", an
  hour click selects without confirming, a minute click
  confirms 20:45 on the trigger and in the status line,
  "Hapus" clears back to "Pilih jam", "Sekarang" sets the
  current time rounded down to 5 minutes, ArrowDown moves
  within the hour column and Enter confirms from the keyboard,
  ArrowRight moves focus to the minute column, Escape returns
  focus to the trigger, typing "1" then "7" jumps to hour 17,
  the error field shows "Jam selesai harus setelah jam mulai.",
  the disabled field is disabled with its reason, the
  selected row paints the gold gradient, and no page or
  console errors. (The Google Fonts import cannot load in the
  sandbox; the failed font fetch is environmental and excluded
  from the error check.)

## [1.23.0] - 2026-11-25

Twenty-third daily iteration after adoption. Added one component:
Checkbox (`components/Checkbox/`, README.md + preview.html).

- Zero or more picks from a short list, always visible, inside a
  form (`.check-group` field wrapper, label over options, 6px gap,
  the same shape as Input's `.field` and RadioGroup's
  `.radio-group`), for the one moment the choice must be seen to
  be weighed and more than one may be picked: labels on a card,
  columns to include, notification options — plus the single
  explicit agreement ("Saya setuju dengan aturan tim") that must
  be ticked rather than toggled. Options stack in `.check-stack`
  (8px gap) or sit side by side in `.check-row` (12px gap,
  wrapping under 760px, never scrolling horizontally) for two or
  three short options. Each `.check` is a 40px `<label>` row
  wrapping a real `<input type="checkbox">` — visually hidden but
  focusable, so Space toggles and Tab moves through the options
  with no script — a `.check-box` 20px square, a `type-label`
  label, and an optional `.check-note` (mono 11.5px `faint`,
  "Hanya anggota tim"). The box is Checklist's `.ck-box`,
  reused, not redrawn: `fill` ground, 1px `line-strong` border,
  `radius-6`; checked it takes the gold gradient with a
  `gold-edge` border and the `check` icon in `on-gold`, popping
  in on Honey Bubble timing (`--hb-dur`, `--hb-ease-pop`), the
  same done treatment as a Checklist row. `.check-sm` shrinks
  the box to 16px with a 10px check for dense subordinate rows.
  The one state none of the other controls owns is
  indeterminate: the parent row of a "Pilih semua" group shows
  the gold gradient with an `on-gold` minus bar instead of the
  check when some — not all, not none — of its children are
  checked, and clicking it checks all children when it is
  unchecked or indeterminate and clears all when it is checked.
  A disabled option (`.check.is-disabled`, `muted`, no hover,
  input `disabled` so keyboard and pointer both skip it)
  carries its reason in the trailing note slot ("Terkunci ·
  butuh paket tim"). Error reuses Input's pattern
  (`.check-group.is-err` puts an `error-line` border on every
  box, `.field-err` 12px/600 `danger` in the fixed-height
  `.field-err-wrap`, cleared as soon as a value is picked), so
  the form never jumps. The group is a `<fieldset>` with a
  `<legend>` carrying the label, one shared input `name` per
  multi-pick group, and focus is `:focus-visible` as a 2px solid
  `accent` outline at 2px offset around the box; the native
  input keeps its checkbox semantics, so a screen reader
  announces "checkbox, checked, 1 of 3" and an indeterminate
  parent announces as mixed, with no ARIA on the row. The box,
  check, dash, and notes are `aria-hidden="true"` only where the
  label already names the value in words; the note that explains
  a disabled option stays readable. Under
  `prefers-reduced-motion: reduce` the check pop and the dash
  resolve instantly.
- Rationale: RadioGroup owns the always-visible single choice,
  Switch owns a single on/off setting, Chip owns multi-value
  toggles shown as chips, and Checklist owns sub-tasks inside a
  card with a running count, a progress bar, and an add row, but
  a form field whose few options may all be picked — or a single
  agreement that must be explicitly ticked — had no component,
  and the partial-pick parent had no pattern at all, so each
  form that needed one would have improvised its own box, row,
  and indeterminate state. Checkbox names that pattern without
  changing any of their contracts; the box is Checklist's
  drawing, the field around it is new.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.check-group` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 13/13 — the label group renders with Desain checked
  and Arsip disabled with its reason, checking Dev moves the
  status to 2 labels, unchecking all shows "Belum ada label
  dipilih.", Space toggles the focused checkbox natively, the
  checked box paints the gold gradient with the check scaled
  in, the "Semua kolom" parent starts indeterminate with the
  dash shown, clicking it checks all three children, unchecking
  one child returns it to indeterminate, clicking it again from
  indeterminate checks all, saving without the agreement shows
  "Centang persetujuan dulu." and checking it clears the error,
  the small box is 16px and the disabled box stays ungolded,
  and no page or console errors. (The Google Fonts import
  cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.22.0] - 2026-11-24

Twenty-second daily iteration after adoption. Added one component:
Calendar (`components/Calendar/`, README.md + preview.html).

- A month grid that shows the board by due date (`.calendar`,
  a `v-obsidian-surface` panel, padding 20), for the one moment
  the question is "what is due when": the sprint's due dates,
  a release week, a month of deadlines. `.cal-view-head` holds
  two 30px `.btn-2.icon-btn` chevrons (the left one `.flip`)
  around `.cal-view-title` (Space Grotesk 16/600, a `.ml` that
  morphs "November 2026" → "Desember 2026") and a `.btn-2.btn-sm`
  "Hari ini" at the right end. `.cal-view-grid` is a real
  `<table>`, 7 columns, `border-spacing: 6px`, weekday heads in
  mono 10.5px `faint` (weeks start Monday); each `td` is a day
  cell (1px `line` border, `radius-12`, min-height 84px,
  padding 8px, top aligned) and the whole cell is one
  `<button class="cal-day">`. The day number is a 26px circle,
  mono 12px/600 `muted`; today takes a `focus-line` ring with
  `gold-pale` text and the selected day takes the gold gradient
  with `on-gold` text — DatePicker's today and selected day,
  reused. A day outside the month is a plain span, `faint`
  number, no cards, no click. Each cell shows at most two
  `.cal-card` rows (a 6px tone dot set with `--tone`, status
  hues only, plus a `type-small` title with ellipsis) and then
  `.cal-more` (mono 11.5px `faint`, "+1 lagi"); rows carry no
  fill, the cell is the item. `.calendar-compact` is the dense
  variant (56px cells, at most three tone dots and a mono
  count, no titles) for a small panel or a side sheet.
  `.cal-day-list` below the grid renders the selected day's
  cards — an overline ("KARTU · 12 NOV 2026") and one row per
  card (tone dot, title, mono `faint` label name), or the one
  quiet line "Belum ada kartu tanggal ini." Changing month
  slides the grid on Honey Bubble timing (old grid out 14px
  and blurred, new one in, the same as DatePicker's month
  change); selecting a day pops the number circle on Dark Luxe
  timing and the day list enters with `Obsidian.appear`. The
  calendar shows state and never owns it: the consumer provides
  the month and the cards keyed by date, moves the month on
  nav, and renders the selected day's cards. The grid is a
  real `<table>` with an `aria-label` naming the month, each
  day button carries an `aria-label` naming the date and its
  card count ("12 Nov 2026, 3 kartu"), today carries
  `aria-current="date"`, the selected day `aria-pressed="true"`,
  dots and the "+N lagi" line are `aria-hidden="true"`, the day
  list is an `aria-live="polite"` region, and focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the cell; under `prefers-reduced-motion: reduce`
  the slide and the pop resolve instantly.
- Rationale: DatePicker owns picking one date in a popover and
  BoardColumn owns columns by status, but no component owned
  the month as a view — which cards fall on which day — so each
  surface that wanted a due-date overview would have improvised
  its own grid, cell, and overflow rule. Calendar names that
  pattern without changing DatePicker's or BoardColumn's
  contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.calendar` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 26/26 — the November 2026 grid renders 42 cells with
  30 day buttons and 12 out-of-month days, today (24 Nov) is
  selected with its card listed, 12 Nov shows two titles plus
  "+1 lagi" and lists three cards on click, an empty day shows
  "Belum ada kartu tanggal ini.", next/prev move months with
  Dec 2 showing its card and October showing none, "Hari ini"
  returns to November with the 24th selected, the compact
  variant shows dots only, and no page or console errors. (The
  Google Fonts import cannot load in the sandbox; the failed
  font fetch is environmental and excluded from the error
  check.)

## Bundle catch-up — 2026-11-24 (no version bump)

Integration pass, not a new component: the head stays [1.22.0].
Folded the 3 post-catch-up components (v1.20.0–v1.22.0) into the
shippable single-file bundle `components/bundle.css` (858 → 1006
lines) and `components/bundle.js` (762 → 1074 lines), which had
frozen at v1.19.0 since the 2026-11-21 pass. Bundle integration
is no longer pending for any of them.

- Styles: Slider, Stepper, Calendar — scoped rules folded into
  bundle.css in version order, before the tones section so tones
  still win over defaults. No token changes, no README changes;
  tokens.css and tokens.json are byte-identical (untouched since
  import).
- Behaviour: bundle.js gains `slider`, `stepper`, and `calendar`
  on `window.Obsidian`, mirroring the per-component preview
  scripts. One collision resolved by scoping: `.cal-day` is also
  DatePicker's small square day button, so every Calendar
  day-button rule is scoped under `.calendar`, and the DatePicker
  paint on a selected/today button is neutralised inside a
  `.calendar` (only the number circle is gold there).
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + bundle.js, driven by a Playwright script) passes
  all checks — Slider renders and the value, fill, and
  aria-valuetext track the thumb; Stepper advances and goes back
  with done steps as buttons; Calendar renders the November 2026
  grid, month navigation works, picking a day selects it and
  lists its cards; no page or console errors. (The Google Fonts
  import cannot load in the sandbox; the failed font fetch is
  environmental and excluded from the error check.)

## [1.21.0] - 2026-11-23

Twenty-first daily iteration after adoption. Added one component:
Stepper (`components/Stepper/`, README.md + preview.html).

- A linear sequence of steps with its progress shown (`.stepper`,
  a real `<ol>`, flex, steps sharing the width), for the one
  moment a task must be done in order and the user must see
  where they are in it: creating a project, setting up a
  sprint, an onboarding flow. Each `.step` is a grid with a
  30px `.step-mark` circle centred above its label stack
  (`.step-text`: `.step-label` in `type-label` and an optional
  `.step-note`, mono 11.5px `faint`, "3 ditambahkan",
  "Opsional"), 8px gap, centred text. The connector is a 1px
  line drawn through the markers, not a separate element:
  each step draws the half leading into it (`::before`, left
  edge to marker) and the half leading out of it (`::after`,
  marker to right edge), so the line stays continuous across
  steps of any width; the segment is `line` until the step it
  leads into is done or current, then it is the gold gradient
  (90°, `gold-light → gold-deep`) — the path already walked
  is gold, the path ahead stays quiet. A done step
  (`.is-done`) takes the gold gradient marker with a
  `gold-edge` border and the number swapped for the `check`
  icon in `on-gold`, the same done treatment as ProgressRing
  at 100%; a current step (`.is-current`) keeps its `fill`
  ground with an `accent` border, the number in `accent`, and
  a 3px gold halo at 12% — gold as a point of light, the same
  restraint as RadioGroup's dot. A done step is a button
  (`.step-go`) when the flow lets the user go back to it, with
  hover brightening the label and the marker taking
  `shadow-gold`; the current step is never a button and an
  upcoming step never takes a click. `.stepper-v` is the
  vertical variant (markers left, labels right, 12px gap,
  connector down the marker column) for a narrow panel or a
  side sheet; `.stepper-sm` is the dense variant (24px
  markers, 12.5px labels) for a card header or a compact
  panel. At most five steps per flow. The marker pops on
  Dark Luxe timing when its state changes and the connector
  changes colour instantly; the stepper shows state and never
  advances itself — the consumer moves `.is-done` and
  `.is-current` (and `aria-current="step"`) and owns the
  back behaviour. The sequence carries an `aria-label` naming
  the flow, done-step buttons carry an `aria-label` naming
  the step and its state ("Detail proyek, selesai"), markers,
  numbers, and connectors are `aria-hidden="true"`, focus is
  `:focus-visible` as a 2px solid `accent` outline at 2px
  offset around the marker, and the swell resolves instantly
  under `prefers-reduced-motion: reduce`.
- Rationale: Tabs owns sections inside one view that can be
  visited in any order, Breadcrumb owns a path between pages,
  and Pagination owns pages of a list, but a task that must
  be done in order — with a visible done, current, and ahead
  — had no component, so each wizard would have improvised
  its own markers, connector, and state rules. Stepper names
  that pattern without changing Tabs', Breadcrumb's, or
  Pagination's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.stepper` classes in. No system-wide rule changed, so
  README.md is untouched.
- Verified in a real browser: a smoke page (tokens.css +
  bundle.css + the preview, driven by a Playwright script)
  passes 17/17 — three steppers render, Lanjut advances the
  current step and turns the previous one into a gold check,
  clicking a done step returns to it, Kembali disables at
  step 1, the vertical and small variants hold their
  structure, connectors render, and no page or console errors.

## [1.20.0] - 2026-11-22

Twentieth daily iteration after adoption. Added one component:
Slider (`components/Slider/`, README.md + preview.html).

- One continuous numeric value inside a form (`.slider` field
  wrapper, label over control, 6px gap, the same shape as
  Input's `.field` and Select's `.select`), for the one moment
  the position itself is the answer: estimasi jam, bobot
  prioritas, batas WIP per kolom. The label row
  (`.slider-head`) holds the label left and the value
  (`.slider-val`, mono 12px `text`, "8 jam") right, so the
  track shows the position and the value shows the number.
  The 20px hit area (`.slider-track`) carries a 4px `line`
  track, `radius-full`, with `.slider-fill` on top — the gold
  gradient (90°, `gold-light → gold-deep`) at the width the
  value says. The thumb is a real `<input type="range">`
  stretched over the track, so arrows move one step,
  PageUp / PageDown ten steps, and Home / End jump to the
  ends with no script: an 18px circle, `surface-top` ground
  with a 6px `accent` centre dot and a 1px `item-hover-line`
  border with `shadow-thumb` — gold as a point of light,
  never a fill, the same restraint as RadioGroup's dot.
  Hover brightens the border, dragging swells the thumb to
  1.15 on Dark Luxe timing. Optional `.slider-ticks` (mono
  11.5px `faint`, at most three labels, "0", "8", "16 jam")
  mark the ends and the middle; `.slider-sm` shrinks the
  thumb to 14px on a 3px track for dense rows; `.slider-note`
  (mono 11.5px `faint`) holds the one sentence the value
  needs ("0 berarti tanpa batas"). A disabled slider
  (`.slider.is-disabled`, `muted`, grey fill, no gold dot,
  input `disabled`) carries its reason in the note slot
  ("Terkunci · butuh paket tim"). Error reuses Input's
  pattern (`.slider.is-err` puts an `error-line` border on
  the thumb, `.field-err` 12px/600 `danger` in the
  fixed-height `.field-err-wrap`, cleared as soon as the
  value moves back into range), for the one rule the range
  alone cannot express ("Estimasi minimal 1 jam"). The fill
  moves on Honey Bubble timing when the value is set
  programmatically and follows the thumb instantly while
  dragging; the input keeps native slider semantics, the
  label is a real `<label for>`, the value is a real
  `<output>`, `aria-valuetext` carries the value with its
  unit ("8 jam"), the track, fill, ticks, and dot are
  `aria-hidden="true"`, and focus is `:focus-visible` as a
  2px solid `accent` outline at 2px offset around the thumb.
  Under `prefers-reduced-motion: reduce` the fill and the
  swell resolve instantly.
- Rationale: Input owns text, Select owns the single choice
  whose options hide behind a trigger, RadioGroup owns the
  visible single choice from a short list, and Switch owns
  on/off, but a value along a range had no component, so
  each form that needed an estimate, a weight, or a limit
  would have improvised its own track, thumb, and value
  display. Slider names that pattern without changing any
  of their contracts.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.slider` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.19.0] - 2026-11-21

Nineteenth daily iteration after adoption. Added one component:
RadioGroup (`components/RadioGroup/`, README.md + preview.html).

- One value from a short list, always visible, inside a form
  (`.radio-group` field wrapper, label over options, 6px gap,
  the same shape as Input's `.field` and Select's `.select`),
  for the one moment the choice must be seen to be weighed:
  visibility, priority, sprint mode. Options stack in
  `.radio-stack` (8px gap) or sit side by side in `.radio-row`
  (12px gap, wrapping under 760px, never scrolling
  horizontally) for two or three short options. Each `.radio`
  is a 40px `<label>` row wrapping a real `<input
  type="radio">` — visually hidden but focusable, so arrow
  keys move within the group and Tab enters and leaves it
  with no script — a `.radio-dot` 18px circle (`fill`, 1px
  `line-strong`, `radius-full`; `.radio-sm` 16px for dense
  rows), a `type-label` label, and an optional `.radio-note`
  (mono 11.5px `faint`, "Hanya anggota tim"). The checked dot
  takes an `item-hover-line` border and an 8px inner dot in
  `accent` — gold as a point of light, never a fill. Hover
  takes `item-hover-fill` with an `item-hover-line` border.
  A disabled option (`.radio.is-disabled`, `muted`, no hover,
  input `disabled` so keyboard and pointer both skip it)
  carries its reason in the trailing note slot ("Terkunci ·
  butuh paket tim"). Error reuses Input's pattern
  (`.radio-group.is-err` puts an `error-line` border on every
  dot, `.field-err` 12px/600 `danger` in the fixed-height
  `.field-err-wrap`, cleared as soon as a value is picked),
  so the form never jumps. The group is a `<fieldset>` with a
  `<legend>` carrying the label, one shared input `name` per
  group, and focus is `:focus-visible` as a 2px solid `accent`
  outline at 2px offset around the dot. The inner dot pops in
  on Dark Luxe timing (`--dl-dur`, `--v-ease`) and resolves
  instantly under `prefers-reduced-motion: reduce`.
- Rationale: Input owns text, Select owns the single choice
  whose options hide behind a trigger, Switch owns on/off,
  Chip owns multi-value toggles, and SegmentedControl owns
  switching views of the same data, but a form field whose
  few options must stay visible had no component, so each
  form that needed one would have improvised its own radio
  row, dot, and error state. RadioGroup names that pattern
  without changing any of their contracts.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.radio-group` classes in. No system-wide rule changed, so
  README.md is untouched.

## Bundle catch-up — 2026-11-21 (no version bump)

Integration pass, not a new component: the head stays [1.19.0].
Folded the 4 post-catch-up components (v1.16.0–v1.19.0) into the
shippable single-file bundle `components/bundle.css` (723 → 858
lines) and `components/bundle.js` (526 → 762 lines), which had
frozen at v1.15.0 since the 2026-11-17 pass. Bundle integration
is no longer pending for any of them.

- Styles: Drawer, CommandPalette, FilterBar, RadioGroup — scoped
  rules folded into bundle.css in version order, before the
  tones section so tones still win over defaults. No token
  changes, no README changes; tokens.css and tokens.json are
  byte-identical (untouched since import).
- Behaviour: bundle.js gains `drawer`, `palette`, and
  `filterbar` on `window.Obsidian`, mirroring the per-component
  preview scripts. RadioGroup gains no hook by design — picking
  is native, no script. `components/index.d.ts` gains the
  matching signatures.
- Collisions resolved by exclusion, not renaming: the previews'
  demo-only rules were dropped — `.btn` / `.btn-primary`
  triggers (consumers use Button's `.v-obsidian-btn` /
  `.btn-2`), CommandPalette's `.kbd` and `.toast` (already in
  the bundle), FilterBar's `.chip` (Chip already owns it; the
  generic `.dot` covers the tone dot), RadioGroup's
  `.field-err` (Input already owns it) and `.btn-2` demo
  button, plus the `.dr-` / `.cp-` / `.fb-` / `.rg-` demo
  surfaces. FilterBar's bar reports `{query, chips}` through
  `onChange` and the consumer filters the list, per its README
  ("the bar is state, not data"); the count morphs through the
  existing `Obsidian.morph`, with the count host seeded once so
  no stale text node survives.
- Verified by content and in a real browser: all 4 distinctive
  class families present in bundle.css, all 3 new behaviour
  hooks present in bundle.js, `node --check` passes, and a
  smoke page (`bundle-verify/bundle-catchup-2026-11-21.html`,
  driven by `verify-catchup-2026-11-21.js` in headless
  Chromium) passes 13/13 — drawer opens on trigger with focus
  on close and closes on Escape, palette opens on Ctrl K,
  filters to one match and runs it on Enter, filter bar
  reports query/chips, morphs the count and resets clean, and
  the radio dot shows gold on pick with the required-group
  error clearing on change. Backup of the pre-pass bundle at
  `components/.backup-2026-11-21/`.

## [1.18.0] - 2026-11-20

Eighteenth daily iteration after adoption. Added one component:
FilterBar (`components/FilterBar/`, README.md + preview.html).

- The filter row above a board, a table, or a search result
  (`.filter-bar`, flex, wrapping, 10px gap, in page flow under
  TopBar and above the columns), for the one moment a list is
  too long to scan by eye. The search box leads
  (`.filter-search`, Input's `.search` grown to fill the free
  width up to 320px, placeholder "Cari kartu"), the chips
  follow (`.filter-chips`, a `role="group"` row of Chip
  toggles labelled "Filter"), and the count and the reset sit
  at the right end (`.filter-count`, mono 12px `faint`,
  "12 dari 48 kartu", in a `role="status"` live region;
  `.filter-reset`, a quiet `.btn-2.btn-sm` "Reset filter",
  shown only while any filter is active and hidden otherwise,
  revealed with `Obsidian.toggleShown`). On a narrow screen
  the chips wrap below the search and the count moves to its
  own line — the bar never scrolls horizontally and never
  clips a chip. The bar is state, not data: it reports what
  the user typed and which chips are on, and the consumer
  filters the list. Pressing reset clears the query,
  deselects every chip, restores the full count, and returns
  focus to the search box; Escape in the search clears the
  query when one is typed and moves focus out when it is
  already empty. When the count reaches zero the bar shows
  "0 dari 48 kartu" and the list below it shows EmptyState —
  the bar never renders the empty state itself. Filtering is
  live as you type, rows appear and vanish instantly with no
  re-animation of the bar; chips toggle on Dark Luxe timing,
  the reset appears and vanishes with `Obsidian.appear` /
  `vanish`, the count morphs to its new value, and all three
  resolve instantly under `prefers-reduced-motion: reduce`.
- Rationale: Input owns the search box, Chip owns the toggles
  and already names the "Reset filter" reveal, and Pagination
  owns the page status line, but no component owned the row
  that composes them — what order they sit in, when the reset
  appears, what the count says — so each board would have
  improvised its own filter row. FilterBar names that pattern
  without changing Input's, Chip's, or Pagination's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.filter-bar` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.17.0] - 2026-11-19

Seventeenth daily iteration after adoption. Added one component:
CommandPalette (`components/CommandPalette/`, README.md +
preview.html).

- Keyboard-first quick-action overlay (`.palette`, fixed,
  top-anchored at `12vh`, centred, 560px wide, `max-width:
  calc(100vw - 32px)`, `max-height: calc(100dvh - 160px)`),
  for the one moment the pointer is too slow: jump to a card,
  run an action, switch a view, without leaving the keyboard.
  Obsidian surface material with `shadow-modal`, a 1px
  `surface-line` border, `radius-18` — a floating panel, not a
  page edge like Drawer and not a centred dialog growing out of
  a card like Modal. `.palette-lg` 640px for a palette that
  also shows card meta on each row. `.palette-backdrop` dims
  the board behind it (`backdrop` token) and closes on click.
  `.palette-input` is a 52px search row (16px `search` icon,
  borderless input, trailing Kbd "Esc" hint) above a 1px `line`
  rule; `.palette-list` scrolls groups (`.palette-group`) with
  overline heads ("AKSI", "KARTU", "MENUJU") in `faint`; each
  `.palette-item` is a 40px row with a 16px icon, a `type-label`
  label, and a trailing mono 11.5px `faint` meta ("Sprint 14",
  "12 Nov") or Kbd hint. The active row (`.is-active`) takes
  `item-hover-fill` with an `item-hover-line` border, the same
  selection treatment as a selected Menu item, with no gold on
  rows. `.palette-foot` pins the keyboard hints ("↑↓ Pindah",
  "Enter Jalankan", "Esc Tutup") with Kbd caps and holds no
  buttons. `.palette-empty` is the no-result state ("Tidak ada
  hasil." / "Coba kata lain."), shown when no item matches,
  with empty groups hidden whole. The panel enters on Honey
  Bubble timing (`--hb-dur` / `--hb-ease`), starting 10px up
  at scale .98 with `--hb-blur` and sharpening as it lands,
  while the backdrop fades on Dark Luxe timing; close reverses
  on `--dl-exit`. Contract: Ctrl K (or Cmd K) opens from
  anywhere and focuses the input, typing filters every group
  at once, ArrowUp / ArrowDown move the active row and wrap,
  Enter runs the active action and closes, Escape closes
  without running, focus returns to the opener on close, one
  palette open at a time; the panel is `role="dialog"` with
  `aria-modal="true"`, the input is `role="combobox"` with
  `aria-controls` and `aria-activedescendant`, the list is
  `role="listbox"` with `role="option"` rows carrying
  `aria-selected`, and icons, meta, and Kbd hints are
  `aria-hidden="true"` because the label names the action or
  the card in words; under `prefers-reduced-motion: reduce`
  the enter and the blur resolve instantly.
- Rationale: Kbd already documents the "Ctrl K" hint inside
  Input's search, and Menu owns the listbox fragments while
  Modal owns the centred dialog, but the palette that the
  shortcut opens had no component, so each surface that wanted
  quick actions would have improvised its own panel, grouping,
  and keyboard handling. CommandPalette names that pattern
  without changing Kbd's, Menu's, or Modal's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.palette` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.16.0] - 2026-11-18

Sixteenth daily iteration after adoption. Added one component:
Drawer (`components/Drawer/`, README.md + preview.html).

- Side sheet docked to the right edge (`.drawer`, fixed, full
  height, 400px wide, `max-width: calc(100vw - 32px)`),
  for the one place a centred dialog hides too much: card
  detail kept open while the board stays visible, panel
  settings, a filter panel. Obsidian surface material with
  `shadow-modal`, a 1px `surface-line` border on the left edge
  only, `radius-18` on the two left corners and 0 on the
  right — the sheet is part of the page edge, not a floating
  card. Sizes: `.drawer-sm` 320px and `.drawer-lg` 480px.
  `.drawer-backdrop` dims the board behind it (`backdrop`
  token) and closes on click. `.drawer-head` (20px padding,
  eyebrow overline + `type-block-title` title + `x` close
  button) and `.drawer-foot` (1px `line` rule on top, one
  quiet button and at most one primary button) never scroll;
  only `.drawer-body` scrolls, in sections (`.drawer-sec`)
  with overline heads, the same section rhythm as Modal's
  `.m-sec`. The sheet slides in from the right on Honey
  Bubble timing (`--hb-dur` / `--hb-ease`), starting 48px out
  with `--hb-blur` and sharpening as it lands, while the
  backdrop fades on Dark Luxe timing; close reverses on
  `--dl-exit`. Contract: `role="dialog"` with
  `aria-modal="true"` and `aria-labelledby` on the title,
  focus moves into the drawer on open and returns to the
  opener on close, Escape, backdrop click, and the close
  button all close, focus stays inside while open, one drawer
  open at a time, and the slide and blur resolve instantly
  under `prefers-reduced-motion: reduce`.
- Rationale: Modal owns the centred dialog that grows out of
  a card and covers the board, but a detail panel that must
  stay open beside the board had no component, so each
  surface that wanted a side sheet would have improvised its
  own width, edge, and close behaviour. Drawer names that
  pattern without changing Modal's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.drawer` classes in. No system-wide rule changed, so
  README.md is untouched.

## Bundle catch-up — 2026-11-17 (no version bump)

Integration pass, not a new component: the head stays [1.15.0].
Folded the 15 post-adoption components (v1.1.0–v1.15.0) into the
shippable single-file bundle `components/bundle.css` (388 → 723
lines) and `components/bundle.js` (254 → 526 lines), which had
frozen at adoption v1.0.0. Bundle integration is no longer
pending for any of them.

- Styles: EmptyState, ProgressBar, Skeleton, Breadcrumb, Notice,
  Tooltip, Tabs, Pagination, Spinner, AvatarStack, ActivityFeed,
  Select, Attachment, ProgressRing, Kbd — scoped rules folded
  into bundle.css in version order, before the tones section so
  tones still win over defaults. No token changes, no README
  changes; tokens.css is byte-identical.
- Behaviour: bundle.js gains `tabs`, `select`, `progress`,
  `pagination`, `pring`, `notice`, `breadcrumb`, and `kbd` on
  `window.Obsidian`, mirroring the per-component preview scripts;
  the existing appear/vanish runtime is untouched.
  `components/index.d.ts` gains the matching signatures.
- Collisions resolved by scoping, not renaming: Select's 22px
  avatar, block label, trigger label, and option note live under
  `.select` / `.sel-trigger` / `.sel-option`, so the adoption
  `.avatar`, `.m-lab`, `.ml`, and `.menu-n` keep theirs;
  Attachment's `.attach.progress` overrides the base `.progress`
  by specificity; the ProgressRing gold gradient def
  (`#pring-gold`) ships with the markup that uses `.pring`.
- Verified by content: all 15 distinctive classes present in
  bundle.css, all 8 new behaviour hooks present in bundle.js,
  `node --check` passes, and a smoke page ("Obsidian Bundle
  Smoke Test", artifact `obsidian-bundle-smoke-test`) renders one
  instance of each component from tokens.css + bundle.css +
  bundle.js only. Backup of the pre-pass bundle at
  `components/.backup-2026-11-17/`.

## [1.15.0] - 2026-11-17

Fifteenth daily iteration after adoption. Added one component:
Kbd (`components/Kbd/`, README.md + preview.html).

- Keyboard shortcut keycap (`.kbd`, a real `<kbd>` element, 20px
  tall, mono 11px/600 `text-dim`, `fill` ground, 1px
  `line-strong` border with a 2px bottom edge for the keycap
  depth, `radius-6`; `.kbd-sm` 18px for menu rows and the search
  box), for the one place a shortcut must be seen, not just
  pressed: the trailing hint in a menu item, the "Ctrl K" hint
  inside Input's `.search`, a shortcut list in a help panel.
  `.kbd-combo` joins keys with a `+` in mono 11px `faint` at a
  4px gap ("Ctrl K", never the glued string "Ctrl+K"), the
  separator `aria-hidden="true"` so the combo reads as keys.
  `.kbd.is-down` marks a held key (`text`, `item-hover-line`
  border, translateY(1px)) for consumers that track real key
  presses. Key names are the names printed on the key (Ctrl,
  Shift, Alt, Esc, Enter, Tab, Space, capitals for letters;
  arrow keys use the printed arrows), never symbol glyphs.
  Quiet by design: no gold, no status hue, the same restraint
  as Tooltip. The cap is a static label with no behaviour of
  its own, and it is never hidden from assistive tech — in a
  menu row the label names the action, not the shortcut, so the
  kbd carries information of its own; under
  `prefers-reduced-motion: reduce` the press translate resolves
  instantly.
- Rationale: menus show actions with no hint of their keys and
  the search box names no shortcut, but no component owned the
  keycap itself, so each surface that wanted one would have
  improvised its own cap, size, and separator. Kbd names that
  pattern without changing Menu's or Input's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.kbd` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.14.0] - 2026-11-16

Fourteenth daily iteration after adoption. Added one component:
ProgressRing (`components/ProgressRing/`, README.md + preview.html).

- Determinate circular progress (`.pring`, default 40px, 4px
  stroke, `role="progressbar"` with `aria-valuenow` in sync and
  `aria-label` naming what it measures), for the one place a bar
  does not fit: a compact tile, a sprint header, a card meta row.
  The track is a circle stroked `line`; the arc is the gold
  gradient (`gold-light → gold-deep`, 135°) with a round linecap,
  starting at the top and sweeping clockwise; both circles use
  `pathLength="100"`, so the dash math is the value itself
  (`stroke-dasharray: 100`, `stroke-dashoffset: 100 - value`).
  The centre label (`.pring-val`, mono 11px/600 `text`) shows the
  percentage, and at 100% the ring takes `.is-done` and the label
  swaps to the `check` icon in `accent`. Sizes: `.pring-sm` 28px
  (3px stroke, mono 9px) and `.pring-lg` 56px (5px stroke, mono
  13px). `.pring-row` pairs the ring with a text label ("Checklist
  3/4", "Sprint 14 · 62%") at a 10px gap, so the number always
  says what it is of. The arc references `url(#pring-gold)`, one
  hidden gradient def per page, the same once-per-page pattern as
  the icon sprite. Value changes move the arc on Honey Bubble
  timing (`--hb-dur` / `--hb-ease`); the SVG and the centre label
  are `aria-hidden="true"` so the value is announced once through
  the progressbar role, and the arc transition resolves instantly
  under `prefers-reduced-motion: reduce`.
- Rationale: ProgressBar owns the determinate value as a bar and
  Spinner owns the indeterminate ring, but a compact tile or a
  card meta row has no room for a bar plus a label, so each
  surface that needed a circular value would have improvised its
  own arc, size, and done state. ProgressRing names that pattern
  without changing ProgressBar's or Spinner's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.pring` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.13.0] - 2026-11-15

Thirteenth daily iteration after adoption. Added one component:
Attachment (`components/Attachment/`, README.md + preview.html).

- One file attached to a card, panel, or thread (`.attach`
  row in an `.attach-list` stack, 8px gap), for the
  "Lampiran" section Tabs names but no component owned: a
  32px kind tile (`.attach-ic`) showing the extension as
  mono 10px/700 `muted`, uppercase, at most four letters
  ("PDF", "PNG", "XLSX") — the 17-icon set has no file icon,
  so the extension is the kind marker, with no status hue
  and no gold; a name (`.attach-name`, `type-card-title`,
  ellipsis, an `<a>` when downloadable, the only download
  control in the row) and a mono 11.5px `faint` meta line
  (`.attach-meta`, "2,4 MB · 12 Nov · Aulia": size, short
  date, uploader); trailing 32px icon buttons
  (`.attach-actions`) — download is the `arrow` icon rotated
  90° down, remove is `trash` turning `danger` on hover,
  each labelled with the file name. Uploading
  (`.attach.is-uploading`) shows "Mengunggah · 62%" plus a
  ProgressBar gold track under the body with
  `role="progressbar"` and `aria-valuenow` in sync, and a
  single cancel (`x`) button; a failed upload
  (`.attach.is-failed`) takes the `error-line` border with a
  12px/600 `danger` "Gagal diunggah." and a quiet "Coba lagi"
  button that restarts the upload. `.attach-add` is a
  full-width 40px dashed `line-chip` button, "Tambah
  lampiran", under the list. Contract: list `role="list"`
  with rows `role="listitem"`, tile extension
  `aria-hidden="true"` because the name already carries it,
  remove runs `Obsidian.vanish` then the toast "Lampiran
  dihapus", a long list pages with Pagination, and a panel
  with no files shows EmptyState instead of an empty list;
  under `prefers-reduced-motion: reduce` the progress
  transition and the row enter resolve instantly.
- Rationale: Tabs names "Lampiran" as a card-modal section
  and CommentThread and Modal imply files exist, but no
  component owned the file row itself, so each surface that
  needed attachments would have improvised its own tile,
  meta order, upload state, and failure state. Attachment
  names that pattern without changing Tabs', ProgressBar's,
  or EmptyState's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.attach` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.12.0] - 2026-11-14

Twelfth daily iteration after adoption. Added one component:
Select (`components/Select/`, README.md + preview.html).

- The whole form-select field (`.select` wrapper with label
  over control, 6px gap, like Input's `.field`), for one
  value from a short list: assignee, priority, label,
  sprint. The trigger (`.sel-trigger`) builds on Input's
  `.inp` with Menu's `.sel-btn` treatment — 38px, `fill`,
  1px `line-strong`, `radius-10`, leading avatar or 8px
  tone `.dot`, morphing `.ml` value label, trailing `chev`
  rotating 90° to −90° on open; a field with no value
  shows the placeholder "Belum diatur" in `faint`
  (`.is-empty`), and an open trigger takes the
  `focus-line` border. The list (`.sel-list`) is Menu's
  `.sel-menu`, placed with `Obsidian.popover` 6–8px below
  the trigger at the trigger's width, flipping above on
  overflow, opening on the Dark Luxe enter with items
  staggered at half a step. Options (`.sel-option`, 38px
  rows on Menu's `.menu-item`) show a trailing `accent`
  check when selected; `.sel-group` groups options under a
  `.sel-group-head` overline; `.is-disabled` options are
  `muted` with the reason ("Cuti") in the trailing
  `.menu-n` slot and are skipped by keyboard and
  type-ahead. Error reuses Input's pattern
  (`.sel-trigger.is-err` with the 3px red halo plus
  `.field-err` in the fixed-height `.field-err-wrap`,
  cleared as soon as a value is picked); a disabled field
  (`.select.is-disabled`) never opens. Contract: trigger
  `aria-haspopup="listbox"` with `aria-expanded` in sync,
  list `role="listbox"` labelled by the field label,
  options `role="option"` with `aria-selected`, groups
  `role="group"`; ArrowUp / ArrowDown cycle, Home / End
  jump, typing jumps to the next matching option, Enter
  or Space picks and closes, Escape closes without
  picking, Tab closes; focus moves to the selected option
  on open and returns to the trigger on close; picking
  morphs `.ml` to the new value; one list open at a time.
  Avatars and dots are `aria-hidden="true"` because the
  option label names the person or state in words, and
  the enter animation and morph resolve instantly under
  `prefers-reduced-motion: reduce`.
- Rationale: tokens.json already names the select
  (`focus-line` is "open select", `option-fill` is the
  native option background, `space-6` is the
  "select-to-anchor offset"), and Menu owns the listbox
  fragments (`.sel-menu`, `.sel-btn`) while Input owns
  the trigger base — but no component owned the field
  itself, so each form that needed a dropdown would have
  improvised its own label, placeholder, groups, disabled
  options, and error state. Select names that pattern
  without changing Menu's or Input's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.select` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.11.0] - 2026-11-13

Eleventh daily iteration after adoption. Added one component:
ActivityFeed (`components/ActivityFeed/`, README.md + preview.html).

- Chronological log of what happened (`.feed` list with
  `role="log"`, `.feed-day` groups, `.feed-day-head` overline
  "HARI INI · 13 NOV 2026", `.feed-item` rows of 24px marker,
  text, and mono time), for the board's "how it got there":
  a card moved, a member added, a label changed, a sprint
  closed. A person event shows the actor's plain `.avatar`;
  a system event shows a `fill` circle with an 8px tone dot;
  a 1px `line` rail runs down the marker column behind the
  markers. Status and label hues appear only as 6px
  `.feed-dot` dots before a column or label name set with
  `--tone`. Cap rule: at most 20 events shown, older events
  page with Pagination; a feed with no events is not rendered
  and the panel shows EmptyState instead. Contract: new
  events prepend with `Obsidian.appear` (a new day opens a
  new group above), the object name is the only control in a
  line and opens the card it names, avatars and dots are
  `aria-hidden="true"` because actor and state are named in
  words, times are real `<time>` elements, and the enter
  animation is removed under `prefers-reduced-motion: reduce`.
- Rationale: CommentThread owns discussion and Pagination
  already names an activity log as a consumer, but no
  component owned the event log itself, so each surface that
  needed "who did what, when" would have improvised its own
  row, grouping, and cap. ActivityFeed names that pattern
  without changing CommentThread's or Pagination's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.feed` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.10.0] - 2026-11-12

Tenth daily iteration after adoption. Added one component:
AvatarStack (`components/AvatarStack/`, README.md + preview.html).

- Group of overlapping avatars (`.avatar-stack` row of plain
  `.avatar` circles, 8px overlap, 2px `--stack-ring` ring
  defaulting to `bg` so neighbouring hues stay separable;
  `.avatar-stack-lg` 28px variant), for a card, row, or panel
  header that shows several people at once. Cap rule: at most
  3 avatars are shown and the rest collapse into
  `.avatar-more`, a `fill` circle with a `line-chip` border
  and mono 11px `muted` "+N"; three or fewer people show no
  count, and the count never reads "+0". Hover lifts the one
  avatar under the pointer 2px above its neighbours on Dark
  Luxe timing; a newly added avatar enters with
  `Obsidian.appear`. Contract: the stack carries
  `role="group"` (or is a real `<button class="avatar-stack">`
  when it opens a member list) with an `aria-label` naming
  every person including the hidden ones; each avatar and the
  count are `aria-hidden="true"`, the avatar `title` stays for
  sighted hover, and the stack is not focusable unless it is
  the button variant. Under `prefers-reduced-motion: reduce`
  the hover lift is removed.
- Rationale: Avatar owns one person and KanbanCard and
  TableRow each show at most one owner, so a card with three
  assignees or a thread with five participants had no shared
  pattern and each surface would have improvised its own
  overlap, spacing, and overflow rule. AvatarStack names
  that pattern without changing Avatar's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.avatar-stack` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.9.0] - 2026-11-11

Ninth daily iteration after adoption. Added one component:
Spinner (`components/Spinner/`, README.md + preview.html).

- Indeterminate loading indicator (`.spinner` 16px ring, 2px
  stroke, faint `line` track with a gold `accent` arc turning
  360° in 0.8s linear; `.spinner-sm` 13px and `.spinner-lg`
  20px; `.spinner-on-gold` recoloured for use on a gold fill;
  `.spin-line` inline row with a label in the progressive
  form, "Menyimpan", "Memuat kartu"), for the one moment no
  other loading pattern covers: an action already sent whose
  result has not come back yet. In a button it replaces the
  leading icon, the button is disabled while it spins, and
  the label switches to the progressive form. Contract: the
  ring is `aria-hidden="true"` and the state is announced
  through the label inside a `role="status"` live region;
  under `prefers-reduced-motion: reduce` the rotation stops
  and the static gold arc plus the label carry the meaning.
- Rationale: ProgressBar is determinate only and says so in
  its contract, and Skeleton holds a layout's place but never
  moves and never sits inside a control, so a button awaiting
  a response or a field syncing had no loading representation
  and would have improvised one per surface. Spinner names
  that pattern without changing either contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.spinner` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.8.0] - 2026-11-10

Eighth daily iteration after adoption. Added one component:
Pagination (`components/Pagination/`, README.md + preview.html).

- Page controls for a long list shown a slice at a time
  (`.pagination` row, optional `.page-status` mono line
  "Menampilkan 81–100 dari 168 kartu", `.page-list` controls,
  `.page-btn` 34px square buttons, `.page-prev` / `.page-next`
  icon-only step buttons, `.page-ellipsis` "…" between hidden
  runs), for a table of cards, a search result, or an activity
  log that holds more rows than one screen. The current page
  is the only gold element: the gold gradient (135°,
  `gold-light → gold-deep`) with an `on-gold` label and a
  `gold-edge` border; every other page is a quiet `fill`
  button in mono `text-dim`. Collapse rule: at most 7 page
  buttons — first, last, current ±1, "…" where a run is
  hidden; seven or fewer pages show every number. Contract:
  `<nav aria-label="Pagination">`, current page
  `aria-current="page"`, step buttons labelled ("Halaman
  sebelumnya", "Halaman berikutnya") because they show no
  text, ellipsis `aria-hidden`, prev disabled on page 1 and
  next disabled on the last page, and the new page content
  entering with `Obsidian.appear`.
- Rationale: TableRow owns the row but no component owned
  paging a long list, so each table, search result, or log
  would have improvised its own pager — with its own collapse
  rule and its own way of marking the current page. Pagination
  names that pattern without changing TableRow's contract,
  and it stays out of the board: kanban columns scroll, they
  do not page.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles and
  a small wiring script until a bundle pass folds the
  `.pagination` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.7.0] - 2026-11-09

Seventh daily iteration after adoption. Added one component:
Tabs (`components/Tabs/`, README.md + preview.html).

- Section switching inside one view (`.tabs` bar with a 1px
  `line` bottom rule, `.tab` buttons, `.tab-count` optional
  mono count pill, `.tab-panel` content panels), for panels
  with several sections — card detail (Detail / Aktivitas /
  Lampiran), project settings (Ringkasan / Anggota /
  Pengaturan) — that should show one section at a time
  without growing taller or opening another view. The
  selected tab is marked only by a 2px gold-gradient
  underline (`gold-light → gold-deep`, 90°) and a `text`
  label; the bar scrolls horizontally instead of wrapping.
  Contract: `role="tablist"` with `role="tab"` tabs linked
  to `role="tabpanel"` panels via `aria-controls` /
  `aria-labelledby`, roving tabindex, automatic activation
  on ArrowLeft / ArrowRight / Home / End, a disabled tab
  (`aria-disabled="true"`) skipped by keyboard and with no
  hover state, and panels entering with `Obsidian.appear`.
- Rationale: SegmentedControl switches views of the same
  data and Breadcrumb navigates between pages, but no
  component owned switching sections inside one view, so
  each multi-section panel would have improvised its own
  tab bar. Tabs names that pattern without changing
  SegmentedControl's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles
  and a small wiring script until a bundle pass folds the
  `.tabs` classes in. No system-wide rule changed, so
  README.md is untouched.

## [1.6.0] - 2026-11-08

Sixth daily iteration after adoption. Added one component:
Tooltip (`components/Tooltip/`, README.md + preview.html).

- Short label on hover and keyboard focus (`.tip-wrap` relative
  wrapper, `.tooltip` bubble, `.tip-top` / `.tip-bottom` /
  `.tip-left` / `.tip-right` placements), for icon-only buttons
  and terse controls that need to say what they do without
  taking up layout space. The bubble is the obsidian surface
  gradient with a `surface-line` border, `shadow-surface`,
  `radius-10`, mono 12px in `text`, a rotated-square pointer,
  no gold and no status hue. It shows on `:hover` and
  `:focus-within` with the Dark Luxe enter and a 350ms show
  delay, hides immediately on leave or blur, and is gated to
  `@media (hover: hover)` so touch taps never leave a stuck
  tooltip. Contract: the trigger keeps its own `aria-label`,
  the tooltip carries `role="tooltip"` and is referenced by
  `aria-describedby`, the copy is one short line matching the
  label in meaning, and the tooltip never holds interactive
  content or appears on a disabled control.
- Rationale: icon-only controls (the move button, the dismiss
  `x`, the drag grip) already carry `aria-label`s, but the only
  visible label available was the native `title` attribute —
  unstyled, slow, and unreachable by keyboard — so each
  control would have improvised its own hint. Tooltip names
  that pattern without changing any existing control.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.tooltip` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.5.0] - 2026-11-07

Fifth daily iteration after adoption. Added one component:
Notice (`components/Notice/`, README.md + preview.html).

- Persistent inline notice inside a panel (`.notice` box with a
  `.notice-dot` tone dot, `.notice-title`, `.notice-body`,
  at most one `.notice-action` quiet button and an optional
  `.notice-close` dismiss button), for messages that stay until
  resolved or dismissed. Four tone classes set `--tone` only
  (info `status-doing`, success `status-done`, warning
  `accent`, error `status-blocked`); the tone appears as a dot,
  a 12% `color-mix()` tint and a 32% hairline, never as a large
  fill. Contract: one notice per panel, title and/or body but
  never neither, error carries `role="alert"`, the other tones
  `role="status"`, the title names the state in words so the
  message reads without colour, and an error with an unresolved
  cause keeps no close button.
- Rationale: Toast owns only the transient confirmation (one
  line, bottom stack, gone in 3200ms, no actions), so a panel
  that needed to hold a message in place — a failed sync, an
  unassigned-card warning, a closed sprint — had no component
  and would have improvised its own box per panel. Notice
  names that pattern without touching Toast's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.notice` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.4.0] - 2026-11-06

Fourth daily iteration after adoption. Added one component:
Breadcrumb (`components/Breadcrumb/`, README.md + preview.html).

- Path navigation (`.crumbs` list, `.crumb-link` ancestor links,
  `.crumb-sep` "/" separator, `.crumb-current` page with
  `aria-current="page"`, `.crumb-more` "…" control that reveals
  collapsed middle levels), in mono 12px, `muted` links that
  brighten to `text` on hover, no gold. Collapse rule: paths
  longer than four levels keep the first level and the last two
  and hide the rest behind `.crumb-more`; the current page is
  never a link and never collapsed. Contract:
  `<nav aria-label="Breadcrumb">` with an `<ol>`, separators
  `aria-hidden`, one breadcrumb per view above the panel title.
- Rationale: tokens.json already names breadcrumbs in the
  `faint` usage and TopBar carries a single non-link `.crumb`
  label, but no component owned the full multi-level path, so
  each deep panel or settings page would have improvised its
  own. Breadcrumb names that pattern without changing TopBar's
  crumb.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.crumbs` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.3.0] - 2026-11-05

Third daily iteration after adoption. Added one component:
Skeleton (`components/Skeleton/`, README.md + preview.html).

- Loading placeholder (`.skel` base shape, `.skel-line`,
  `.skel-title`, `.skel-avatar`, `.skel-block`, `.skel-row`,
  `.skel-card`), holding a layout's place while real content
  loads. Shapes use `fill` only, never gold, and breathe on a
  slow 1.6s pulse that is removed under
  `prefers-reduced-motion: reduce`. Contract: the skeleton is
  `aria-hidden`, the loading region carries `aria-busy="true"`
  until the swap, and the skeleton is replaced whole by the real
  content (which enters with `Obsidian.appear`); no fake text,
  no fake numbers, no interaction.
- Rationale: ProgressBar deliberately has no indeterminate
  state, so surfaces that cannot report a percentage had no
  loading representation at all and would have improvised one
  per surface. Skeleton names that pattern without touching
  ProgressBar's contract.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.skel` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.2.0] - 2026-11-04

Second daily iteration after adoption. Added one component:
ProgressBar (`components/ProgressBar/`, README.md + preview.html).

- Determinate progress bar (`.progress` track, `.progress-fill`
  gold gradient, optional `.progress-meta` label row), pinning
  the bar pattern that already appears ad hoc in Checklist
  (`.ck-bar`) and Metric (`.bar`): 4px track on `line`, gold
  gradient 90deg `gold-light → gold-deep`, width transition on
  Honey Bubble timing (`--hb-dur` / `--hb-ease`), so reduced
  motion resolves it instantly through the same variables.
  Contract: `role="progressbar"` with `aria-valuenow` kept in
  sync with the fill width, value always shown as text, gold
  the only fill (status hues never become large fills), no
  indeterminate state.
- Rationale: the README already names progress bars as a gold
  gradient surface and two components already render their own
  copies, but no component owned the pattern, so each new
  surface would have improvised a third copy. The component
  names the shared pattern without changing the two existing
  usages yet.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.progress` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.1.0] - 2026-11-03

First daily iteration after adoption. Added one component:
EmptyState (`components/EmptyState/`, README.md + preview.html).

- Panel-level empty state (centred title, one guidance sentence,
  at most one secondary action), distinct from the in-column
  `.col-empty` box that already exists in BoardColumn. Covers
  empty panels, tabs, and no-result searches, which previously
  had no component of their own.
- Rationale: the content voice already specified empty states
  ("say what to do") but no component owned that pattern, so
  each panel would have improvised its own. The component pins
  the pattern to existing tokens and the one-action rule.
- Bundle integration pending: `components/bundle.css` and
  `components/bundle.js` are hand-written single files, not
  generated from the component folders, so they are left
  untouched and the preview carries its own scoped styles until
  a bundle pass folds the `.empty` classes in. No system-wide
  rule changed, so README.md is untouched.

## [1.0.0] - 2026-11-02

Adopted as the main design system, on Ryuki's word ("Jadikan
Obsidian sistem utama", 2026-11-02 21:29 WIB). Replaces PERFORASI,
which is parked, not deleted, at workspace/design-system-perforasi/.

- Imported state: dark-only, gold-lit workspace UI, kanban for a
  product team, Indonesian content voice, no emoji. 25 components:
  Accordion, Avatar, Badge, BoardColumn, Button, Checklist, Chip,
  CommentThread, Cover, DatePicker, Input, KanbanCard, Menu,
  Metric, Modal, MorphingLabel, Roller, SegmentedControl,
  StatusPill, Surface, Switch, TableRow, Tag, Toast, TopBar.
- Tokens: tokens.json and tokens.css (bg #08090C, accent gold
  #E5C158, Instrument Serif / Space Grotesk / Plus Jakarta Sans /
  JetBrains Mono, nested radii, gold hairlines, black depth).
- Motion: Dark Luxe (161/175/137ms) and Honey Bubble (616ms,
  blur 12px, overshoot) presets, vanilla bundle.js/css runtime
  (window.Obsidian), 17-icon SVG set.
- Standing requirement carried over from PERFORASI: the system
  must, over time, become usable across many app/web types so it
  is our signature. Portability mapping items (for example, an
  Android token mapping for one token set, documented separately)
  count as valid daily iterations. They never change Obsidian's
  own dark web look, and never implement into an existing project
  automatically.
- Evolution: daily cron, one item per iteration, progress reported
  to the Design System side chat, no changes to OP-01, Astryx,
  PERFORASI, or any Android client code.
