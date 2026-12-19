# ConfirmDialog

The small dialog that stands between a destructive click and
the thing it destroys: "Hapus kartu ini", "Arsipkan sprint",
"Hapus workspace". Button already says never use `.danger`
without a confirming context; ConfirmDialog is that context.
Modal owns the card detail; ConfirmDialog owns the one
question that has to be answered before anything irreversible
happens, and nothing else — no form, no list, no second
question.

- `.confirm-wrap`, the layer: fixed, inset 0, `z-layer`,
  flex, centred, padding 16px. `.confirm-backdrop` fills it
  with `backdrop`; clicking it cancels, the same as Escape.
  One confirm at a time, never stacked on another confirm,
  and never opened from inside a Toast or a Menu item that
  could have asked inline.
- `.confirm`, the dialog itself, a `v-obsidian-surface`:
  width min(420px, 100%), `radius-18`, `shadow-modal`,
  padding 24px. It is a surface, so it carries the gold
  hairline and the black depth; it never nests another
  surface.
- `.confirm-ic`, an optional 40px tile (`fill`, 1px
  `line-strong`, `radius-10`) holding one icon from the
  17-icon set at 20px in `muted` — `trash` for a delete,
  `checksq` for an archive. In `.confirm-danger` the tile
  takes a `danger-line` border and the icon turns `danger`.
  No icon is also fine; a dialog with no honest icon omits
  the tile rather than inventing a drawing.
- `.confirm-title`, `type-block-title` (Space Grotesk
  16px/600) in `text`, margin 14px 0 0 when the tile is
  present, 0 without it. The title is the question, verb
  first, naming the object: "Hapus kartu ini", "Arsipkan
  Sprint 14". Never "Apakah kamu yakin" — that asks about
  the user, not about the action.
- `.confirm-body`, `type-body` in `muted`, margin 8px 0 0:
  one or two plain sentences naming what happens next and
  whether it can be undone — "Kartu Migrasi database ke
  PostgreSQL 17 dihapus dari Done. Tindakan ini tidak bisa
  dibatalkan." The object name sits in `<strong>` (600,
  `text-soft`) so the eye lands on what is at stake. A
  consequence the body cannot state plainly is a sign the
  action is not ready to confirm.
- `.confirm-actions`, flex, 8px gap, `justify-content:
  flex-end`, margin-top 20px. Exactly two buttons, cancel
  first, confirm last and rightmost: `.btn-2` "Batal", then
  the confirm. A non-destructive confirm takes the gold
  `.v-obsidian-btn` ("Arsipkan"); a destructive one takes
  `.btn-2.danger` with the `trash` icon ("Hapus kartu") —
  gold is light for the action the view is for, never paint
  on a delete. The confirm label repeats the verb and the
  object, never "Ya" or "OK", so the button reads correctly
  out of context.
- `.confirm-type`, the type-to-confirm form for the rare
  irreversible, wide-blast action (deleting a workspace, a
  project): an Input `.field` under the body — label
  `type-field-label` in `muted`, "Ketik Kasir Pro untuk
  melanjutkan", an `.inp` — and the danger button stays
  `disabled` until the typed value matches the name exactly,
  trimmed. The match is case-sensitive; a near miss keeps
  the button disabled and says nothing, because the label
  already stated the rule. Ordinary deletes never ask for
  typing; the friction is reserved for what cannot come
  back.

**Behaviour:** the dialog enters with `Obsidian.appear`
(Honey Bubble enter, sharpening out of blur) over the
backdrop and leaves with `Obsidian.vanish`; the consumer
removes the layer after the exit. Opening moves focus to
"Batal", the safe choice, so Enter on reflex cancels rather
than destroys; in `.confirm-type` focus goes to the input
instead, because typing is the deliberate act. Escape and a
backdrop click cancel, exactly as "Batal" does. Confirming
closes the dialog and hands the action to the consumer; the
result is reported where results live — a Toast ("Kartu
dihapus") — never inside the dialog. Closing returns focus
to the element that opened it. The dialog shows the question
and never owns the answer: the consumer provides the title,
the body with its object, the confirm label, and the two
handlers.

**Consumer provides:** the title question, the body naming
the object and the consequence, the confirm label and its
handler, the cancel handler, and, for `.confirm-type`, the
exact name to be typed.

**Accessibility:** the dialog is `role="alertdialog"` with
`aria-modal="true"`, `aria-labelledby` on the title and
`aria-describedby` on the body, so the question and the
consequence are announced together. Focus is trapped inside
while it is open (Tab cycles between the two buttons, and
the input when present) and returns to the opener on close.
The icon tile is `aria-hidden="true"`; the title already
names the action. Focus is `:focus-visible` as a 2px solid
`accent` outline at 2px offset around both buttons and the
input's `focus-line` border. Under
`prefers-reduced-motion: reduce` the enter and the exit
resolve instantly.

**Do not:** stack two confirms; ask "Apakah kamu yakin"
without naming the object; put gold on a destructive
confirm; label the confirm "Ya" or "OK"; focus the
destructive button on open; put a form, a menu, or a second
question inside one (that is Modal); use type-to-confirm for
an ordinary delete; or confirm an action that a Toast with
undo would have covered — if it can be undone, do it and
offer the undo instead of asking first.
