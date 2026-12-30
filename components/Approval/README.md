# Approval

Whose decision this card is still waiting for. BlockedBy
owns the cards this one waits on and StatusPill owns the
column; Approval owns the people, so a card that cannot move
until Nadia and Bima agree stops wearing a bare Blocked pill
and says whose word it is waiting for.

- An approver is a person, not a checkbox: every peninjau is
  named, with their own state beside the name, "Menunggu",
  "Menyetujui", "Menolak", or "Minta revisi". The head counts
  in words and figures together, "Menunggu persetujuan"
  beside "1/3 menyetujui", and the list caps at five rows
  with a "+N orang lagi" remainder, because a detail panel
  is not an org chart.
- Five states, computed from the approver list, never set by
  hand: none, pending, approved, rejected, and changes. The
  precedence is the rule: one rejection decides the whole
  card, even while others are still waiting, and their rows
  then say "Tidak lagi ditunggu" so nobody chases a decision
  that is already made. A request for changes outranks
  pending but not rejection, because revisi sends the card
  back to its author while a rejection ends the question.
  Approved is every approver, never a majority: a quorum is
  the product's rule to model by shortening the list, not a
  second state hiding inside this one.
- The tone is the heat scale Priority and Deadline
  established: pending `gold-pale`, attention without alarm,
  since waiting on a person is normal work; changes
  `accent`, gold earned because the card comes back to you;
  approved `status-done`, the one moment the component earns
  green; rejected `status-blocked`, red spent only on the
  final no. Row dots carry the same tones per person, a
  hollow dot for still waiting.
- The two forms split the missing value. The full form names
  none, "Tidak perlu persetujuan" in `faint` at 400 with a
  hollow dot, so the absence reads as checked. `cfg.compact`
  on the card face renders dot plus word for the four decided
  and waiting states and nothing at all for none, hidden,
  because most cards need no approval and the face stays
  clean. The full label rides in the aria-label either way.

**Behaviour:** `Obsidian.approval(root, cfg)` renders the
`.appr` root and returns `{ state, approved, waiting, total,
label, approvers, set, decide }`. Approvers arrive as
`{ id, name, state }` with state `waiting`, `approved`,
`rejected`, or `changes`; duplicate ids after the first and
entries without an id or a name are dropped, and an unknown
state reads as `waiting`, the safe reading, so a dirty list
renders the clean subset. `set(list)` refuses a non-array
whole and keeps the old list; `decide(id, state)` flips one
approver, returns false for an unknown id or state, and is a
silent no-op when the approver already holds that state.
Crossing into approved, rejected, or changes pops the head
once and morphs the status ("Status: Persetujuan lengkap, 3
dari 3 menyetujui", "Status: Ditolak oleh Nadia", "Status:
Perlu revisi, diminta oleh Bima"); crossing back to pending
morphs the recovery, so a reopened decision is announced,
not only the verdict. Moves that change no state stay
silent, and `onChange(state, approved, total)` fires on
every accepted change. The component reports the decision;
it never moves the card, locks editing, or nags the waiting
approvers, because what a rejection triggers is the
product's rule.

**Consumer provides:** the approver list per card, who must
agree before it moves, and their current states, updated
through `decide()` as each person answers; the compact form
on the card face, the full form in the detail panel. Who
belongs on the list, whether the author may approve their
own card, and what happens after a rejection are the
product's rules, never the component's. Approval reports
whose word is missing; it never asks for it.

**Accessibility:** the full form is `role="group"` and the
compact form `role="img"`, both labelled with the whole
sentence ("Persetujuan: Menunggu persetujuan, 1 dari 3
menyetujui, menunggu Nadia dan Bima", "Persetujuan: Ditolak
oleh Nadia"), so the state is never dot color alone, and
each row names its person and their state in text. The
status line is `aria-live="polite"` in the consumer's
markup, the same contract as the other hooks, and only
crossings into a verdict, and the way back to pending,
speak.

**Do not:** let a majority read as approved while one
approver still waits, shorten the list instead; keep chasing
the waiting rows after a rejection, they are no longer
waited on; color pending red or changes green, heat is
earned in order; show "0/0 menyetujui" for none, the absence
has words; or make a row a button that approves on someone
else's behalf, a decision belongs to the person named, in
the open.
