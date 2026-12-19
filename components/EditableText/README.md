# EditableText

Text that reads as plain text and becomes a field when clicked,
for the one moment the question is "judulnya apa, diubah jadi
apa": a card title on the board, a column title, the modal title
in place. It owns the whole edit: the text at rest, the field it
turns into, and the commit and revert rules. It composes what
already exists: the edit field is Input's `.inp`, the commit
morph is Button's label morph through `Obsidian.morph`, and the
empty value reads "Belum diatur" the way every missing value
does. EditableText adds only what none of them owns: the
click-to-edit turn itself, as a reusable pattern. Modal owns
the one editable title inside the detail modal (its
`contenteditable` `h2.m-title`); no component owned inline
editing anywhere else, so each surface that wanted a rename in
place would have improvised its own field swap and commit rule,
or fallen back to a form field with a visible label where the
board wants plain text.

- `.editable`: the wrapper, `inline-block`, `max-width: 100%`.
  One editable per heading, one heading per wrapper.
- `.edit-text`: the text at rest, a `<span>` with `tabindex="0"`
  and `role="button"`, labelled "Ubah \<nama bidang\>" ("Ubah
  judul kartu"). By default it is `type-card-title` (14px/1.35,
  600, `text`) — the card title, the checklist line, any short
  heading on the board. Padding 2px 6px with a -2px -6px margin
  so the hover shape never moves the line, `radius-8`,
  `cursor: text`. At rest it has no border and no fill: it
  reads as text, not as a field. Hover takes `item-hover-fill`
  with an `item-hover-line` border, the quiet hint that the
  text can change. A value that is empty shows "Belum diatur"
  in `faint` at 400, never a blank line.
- `.edit-lg`: the large size, `type-modal-title` (24px/1.25,
  700) with 4px 8px padding — the card title inside the detail
  modal, a page heading renamed in place.
- `.edit-display`: the display size, `type-column-title`
  (Space Grotesk 14px/600) — a column title, a block title.
- `.edit-inp`: the field it turns into, Input's `.inp` with its
  height freed — `fill`, 1px `line-strong`, `radius-10`,
  padding matching the display size (2px 6px, 4px 8px for
  `.edit-lg`), the font of the size it replaces, so the text
  never jumps size when the field opens. Focus takes the
  `focus-line` border, the way a focused Input does. Its width
  follows the text: the script sizes it to the display width
  (at least 120px, at most the wrapper width), so a short title
  opens a short field and a long one a long field.
- `.edit-status`: the line under the field, mono 12px `faint`,
  `role="status"` — "Judul: Migrasi database ke PostgreSQL 17"
  for the current value, "Belum diatur" while empty. It names
  the value in words, so the edit is checkable without opening
  it.
- A disabled editable (`.editable.is-disabled`, `muted`, the
  display `tabindex="-1"` and `aria-disabled="true"`, reason in
  the note slot, "Terkunci · butuh paket tim") never opens and
  shows no hover.

**Motion:** the field enters on Dark Luxe timing
(`Obsidian.appear`, kind `dl`); a commit morphs the label
through `Obsidian.morph`, the way a Button label morphs, so
the new text blurs in where the old one was. Both resolve
instantly under `prefers-reduced-motion: reduce`.

**Behaviour:** the consumer provides the current text, the
save handler, and the field name for the aria-label, and owns
the state after the change; the component shows state and
never owns it. Clicking the text, or pressing Enter or Space
while it holds focus, opens the field with the current value
selected, so typing replaces it at once. Enter commits and
returns focus to the text; Escape reverts to the previous
value and returns focus to the text; leaving the field
(blur, Tab) commits the way Enter does. A commit of an empty
value reverts instead — Modal's title rule, "Enter commits,
empty reverts" — so the field can never be left blank; an
empty value stays "Belum diatur". Values are trimmed and
stored as typed ("Riset pasar" keeps its space and its
capitals). A commit that changes nothing still closes the
field, quietly.

**Consumer provides:** the current text, the save handler,
and the field name for the aria-label ("judul kartu", "judul
kolom"). An optional empty text overrides "Belum diatur".

**Accessibility:** the text at rest is a `role="button"` with
an `aria-label` naming the field it edits ("Ubah judul
kartu"), so the action is announced in words; the input
carries the same label; the status is a `role="status"` live
region. Focus is `:focus-visible` as a 2px solid `accent`
outline at 2px offset around the text at rest, and the field
shows the `focus-line` border while it holds focus, the way
Input does. Under `prefers-reduced-motion: reduce` the enter
and the morph resolve instantly and focus still moves as
above.

**Do not:** use for long body text (that is Modal's
auto-growing textarea, or Input's textarea); use where a
labelled form field belongs (that is Input, with its label
over the control); let a commit leave the text empty (empty
reverts); put gold on the text at rest except the focus
outline; or put two editables on one heading.
