# EmptyState

A panel-level empty state: the centred content of a panel, tab, or
search result that has nothing to show yet. It is not the in-column
empty box — a board column that is empty uses `.col-empty` (see
BoardColumn); this component is for everything wider than one column.

- `.empty` — lives inside a surface or panel, never a surface itself
  (surfaces never nest). Centred text, padding 28px vertical and
  20px horizontal, content stacked with an 8px gap, max content
  width 380px.
- `.empty-title` — `type-block-title`: Space Grotesk 16px/600,
  `text`. Names what is missing, plainly: “Belum ada kartu”,
  “Tidak ada hasil”.
- `.empty-body` — 14px/1.45, `muted`. One sentence that says what
  to do, with a full stop: “Buat kartu pertama untuk memulai
  sprint ini.”, “Ubah kata kunci atau reset filter untuk melihat
  semua kartu.”
- `.empty-action` — at most one action, a `.btn-2` secondary
  button (amber-outlined, `gold-pale` label). Use the primary gold
  button only when this is the view's only action. The action does
  the thing the body promises: “Tambah kartu”, “Reset filter”.
- When an empty state appears because of a user action (a filter
  that matches nothing, a cleared list), show it with the Dark Luxe
  enter (`Obsidian.appear`); when it is the initial state of a
  panel, render it statically with no animation.
- Copy follows the empty-state voice: say what is missing, then
  say what to do. No emoji, no exclamation marks, no second
  button, no illustration. Missing values elsewhere still read
  “Belum diatur” and “Tanpa label”.

**Consumer provides:** title, guidance sentence, and optionally
one action label with its handler. A guidance-only variant (no
action) is valid when there is nothing sensible to offer yet.

**Do not:** use it inside a board column (that is `.col-empty`),
stack two empty states in one panel, or put a destructive action
here.
