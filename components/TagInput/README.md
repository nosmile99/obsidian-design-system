# TagInput

A label list edited inside a form field, for the one moment the
question is "label apa saja": the labels on a card, the tags on a
task, the topics of a change. It owns the whole field: the label,
the box with its tags and its typing input, the hint and count,
and the error. It composes what already exists: the box is
Input's `.inp` grown to hold chips, each chip is Tag's `.tag` in
one of the five label tones with a remove button, and the error
and disabled shapes are Input's. TagInput adds only what none
of them owns: adding a tag by typing it, and removing one by
button or by Backspace.

- `.tag-input`: the field wrapper, the same shape as Input's
  `.field` and Select's `.select`, label over control, 6px gap.
  One field per label list, at most eight labels per field.
- `.tag-box`: the control, Input's `.inp` as a wrapping box —
  `fill`, 1px `line-strong`, `radius-10`, padding 5px 6px, a
  6px gap between its tags and its typing input. It starts at
  38px tall and grows downward as tags wrap; it never scrolls
  and never clips a tag. Clicking anywhere in the box moves
  focus to the typing input. `:focus-within` takes the
  `focus-line` border, the way a focused Input does. Hover:
  `fill-hover`.
- `.tag-box .tag`: Tag's `.tag` (20px, `radius-8`, 11px/700),
  one tone per word. The tone is fixed by the word, not chosen
  by the user: the five known label words keep their canonical
  tone (Desain → `tone-desain`, Riset → `tone-riset`, Dev →
  `tone-dev`, Konten → `tone-konten`, Docs → `tone-docs`), and
  any other word takes a tone from a hash of its lowercased
  letters (sum of code points, mod 5, over dev, desain, riset,
  konten, docs in that order), so the same word always reads
  in the same tone wherever it appears, and no sixth tone is
  ever invented. The chip carries its remove button inside it,
  so the tag and its `x` read as one unit.
- `.tag-x`: the remove button, a 16px square inside the tag,
  the `x` icon at 12px in `muted`, `radius-6`. Hover takes
  `danger` on the icon. It is a real `<button type="button">`
  with an `aria-label` naming the tag it removes ("Hapus label
  Desain"), so it is reachable by Tab and announced in words.
- `.tag-type`: the typing input inside the box — borderless,
  transparent, `type-body` 14px `text`, at least 120px wide,
  growing to fill the row, placeholder "Tambah label" in
  `faint`. It takes no Enter key of its own: typing a word and
  pressing Enter or comma adds it as a tag and clears the
  input, the way a form field confirms a value. A word already
  on the list (case-insensitive) is not added twice; the
  duplicate is refused quietly and the hint says so for a
  moment ("Desain sudah ada."). Backspace on an empty input
  removes the last tag; Escape clears the draft text without
  touching the tags.
- `.tag-hint`: the line under the box, mono 12px `faint`: the
  hint at the left ("Enter menambah · Backspace menghapus
  label terakhir") and `.tag-count` at the right (`role="status"`,
  "3 label", "Belum ada label" while empty). At eight labels
  the typing input disables and the hint becomes "Maksimal 8
  label." — the limit is stated in the field, not discovered
  by trial.
- Error reuses Input's pattern (`.tag-input.is-err` puts an
  `error-line` border on the box, `.field-err` 12px/600
  `danger` in the fixed-height `.field-err-wrap`, cleared as
  soon as a tag is added), so the form never jumps. A disabled
  field (`.tag-input.is-disabled`, `muted`, remove buttons
  hidden, typing input `disabled`, reason in the note slot,
  "Terkunci · butuh paket tim") never accepts typing.

**Motion:** a tag that is added pops in on Dark Luxe timing
(scale .9 to 1 with `--v-ease`), a tag that is removed
vanishes the same way; both resolve instantly under
`prefers-reduced-motion: reduce`.

**Behaviour:** the consumer provides the current tags (words,
in order), the add and remove handlers, and an optional error
message, and owns the state after the change; the field shows
state and never owns it. Tag order is the order they were
added; the newest tag lands at the end of the box, next to
the typing input. Words are trimmed and stored as typed
("Riset pasar" keeps its space and its capitals); matching
for duplicates is case-insensitive. Clicking the box focuses
the typing input; Tab moves from the typing input through
each tag's remove button in order. One field edits one list.

**Consumer provides:** the tags, the add and remove handlers,
and an optional error message. The five label tones are the
only tones a tag may take; the word-to-tone rule is fixed —
the five known label words keep their canonical tone and any
other word takes its tone from the hash (sum of the lowercased
word's code points, mod 5, over dev, desain, riset, konten,
docs in that order) — so a word never changes tone between
fields.

**Accessibility:** the box is `role="group"` labelled by the
field label (`aria-labelledby`); the tag list is `role="list"`
with each tag a `role="listitem"`; the typing input carries
`aria-label="Tambah label"`; each remove button is labelled
"Hapus label <word>"; the count is a `role="status"` live
region and the duplicate note is announced through it; the
`x` icon is `aria-hidden="true"` because the button label
already names the action in words. Focus is `:focus-visible`
as a 2px solid `accent` outline at 2px offset around each
remove button, and the box shows the `focus-line` border
while the typing input holds focus. Under
`prefers-reduced-motion: reduce` the pop, the vanish, and
the growth resolve instantly and focus still moves as above.

**Do not:** use for picking from a fixed list (that is Select,
or Chip for toggles); use for a single value (that is Input);
let the box scroll or clip tags (it grows); invent a tone
outside the five label tones; add a tag on blur (only Enter
or comma adds, so a half-typed word never becomes a label);
hide the limit (state it in the hint at eight); or put gold
on the box except the focus border.
