# BlockedBy

Which other cards this card is waiting on. Priority owns
urgency, Deadline owns time, Estimate owns size, WipLimit
owns the column ceiling; BlockedBy owns the relation
between cards, so a blocked card names what it waits for
instead of wearing a bare Blocked pill that sends the team
asking around.

- A blocker is a card, not a status. Every penahan is
  named by its title, with its own state beside it,
  "Selesai" or "Belum", because "menunggu sesuatu" is not
  information anyone can act on. Done blockers stay in the
  list, struck through in `faint`, until the consumer
  clears them: the history of what held the card is part
  of why it starts when it starts, and a list that silently
  empties itself teaches nobody anything.
- Three states, computed from the blocker list, never set
  by hand: none (no blockers), waiting (at least one
  blocker open), and clear (blockers exist and all are
  done). Waiting is `gold-pale`, attention without alarm,
  because waiting on another card is normal work, and red
  stays spent on breach, overdue, and Mendesak. Clear is
  `status-done` and says "Bisa jalan", the one moment the
  component earns green. The head counts in words and
  figures together, "Menunggu 2 kartu" beside the mono
  "1/3 selesai", and the list shows at most five blockers
  with a "+N kartu lagi" remainder, because a detail panel
  is not a dependency graph.
- The two forms split the missing value. In the card
  detail, none is named, "Tidak ada penahan" in `faint`
  at 400 with a hollow dot, so the absence reads as
  checked, not forgotten. On the card face, `cfg.compact`
  renders dot plus word for waiting and clear, and renders
  nothing at all for none, hidden, because most cards wait
  on nothing and the face stays clean. Clear stays visible
  on the face until the consumer clears the list with
  `set([])`; the unblocking is worth seeing once, then it
  is the consumer's call when the news is old.
- A card cannot wait on itself, and the component enforces
  the part it can see: a blocker whose id equals
  `cfg.selfId` is dropped, duplicate ids are dropped after
  the first, and entries without an id or a title are
  dropped, so a dirty list renders the clean subset instead
  of breaking the card. Cycles longer than one card are
  the product's graph to police; BlockedBy shows one
  card's penahan, it does not walk the board.

**Behaviour:** `Obsidian.blockedby(root, cfg)` renders the
`.dep` root and returns `{ state, waiting, total, label,
blockers, set, resolve }`. Blockers come from
`cfg.blockers` as `{ id, title, done }` objects; ids are
compared as strings. `set(list)` replaces the list and
refuses a non-array whole, keeping the old list;
`resolve(id, done)` flips one blocker (done defaults to
true) and returns false for an unknown id. Crossing from
waiting to clear pops the head once and morphs the status
line ("Status: Semua penahan selesai, kartu bisa jalan");
crossing back from clear to waiting morphs it again
("Status: Menunggu 2 kartu lagi"), so a reopened blocker
is announced, not just the release. Moves that change no
state stay silent. `onChange(state, waiting, total)` fires
on every accepted change. With `cfg.onOpen`, each blocker
row is a button and clicking it calls `onOpen(blocker)`;
without it the rows are plain list items. The hook never
fetches card state itself; the consumer calls `resolve()`
or `set()` when a penahan lands in Done, the same contract
as WipLimit's count.

**Consumer provides:** the blocker list with current done
flags, the card's own id as `selfId`, the compact form on
the card face and the full form in the card detail, and
the navigation behind `onOpen`. Which dependencies may be
created, whether a waiting card may still move columns,
and when a clear list gets cleared are the product's
rules, never the component's. BlockedBy reports the wait;
it never refuses a move, because a team may legitimately
start the unblocked half of a card.

**Accessibility:** the full form is one `role="group"`
labelled in words ("Ketergantungan: Menunggu 2 dari 3
kartu"), and each row carries its state as text, "Selesai"
or "Belum", so done is never strikethrough or dot color
alone. The compact form is one `role="img"` with the same
label and its dot and word `aria-hidden` under it; it is
never a button, opening the detail belongs to the card.
The status line is `aria-live="polite"` in the consumer's
markup, the same contract as the other hooks, and only
state crossings speak. Under
`prefers-reduced-motion: reduce` the row transition
resolves instantly through the shared variables and the
pop is skipped by the runtime's own scaling.

**Do not:** show a bare Blocked pill with no named
penahan; color waiting red, waiting is normal and red is
spent elsewhere; delete done blockers from the list the
moment they finish, or keep a clear list on the card face
forever; draw the whole dependency graph in the detail
panel past five rows; make the compact form clickable; or
block dragging a waiting card, the component reports the
wait and the team decides what it means today.
