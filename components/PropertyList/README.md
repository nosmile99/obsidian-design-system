# PropertyList

The label and value rows of a detail view: what this thing is,
who owns it, when it is due. The bundle already carries the
row shape from the card modal (`.props`, `.prop`, `.pk`,
`.pv`); PropertyList names that assembly as its own component
and adds the rules the modal never needed — the empty value,
the mono value, the copyable value, and the stacked form for
narrow panels. Table owns many rows of many things;
PropertyList owns the facts of one thing.

- `.props`, the list: a real `<dl>`, flex column, margin 0.
  One list per thing; a second thing gets a second list under
  its own heading, never more rows in the first.
- `.prop`, one row: grid, `116px minmax(0, 1fr)`, 10px gap,
  `align-items: center`, padding 6px 0, min-height 38px. The
  label column never grows; a long label wraps inside its
  116px rather than pushing the value.
- `.pk`, the label: a `<dt>`, inline-flex, 8px gap, 13px in
  `muted`. A label may carry one icon from the 17-icon set at
  14px in `faint` (`cal` for a date, `user` for an owner,
  `tag` for labels); a label with no honest icon carries none.
  Labels are nouns, sentence case — "Penanggung jawab",
  "Tenggat", "Sprint" — never questions, never verbs.
- `.pv`, the value: a `<dd>`, flex, 8px gap, wrapping,
  `min-width: 0`, margin 0, 13px in `text-soft`. The value
  slot holds whatever names the fact best: plain text, a
  StatusPill, a Tag row, an Avatar beside a name, an
  EditableText when the fact can change in place. One fact
  per row; two facts that always travel together (a date and
  its time) are one value, written "12 Nov · 20:58".
- `.pv-empty`, the missing value: "Belum diatur" in `faint`,
  never a blank row and never a dash. The row stays, so the
  shape of the thing does not change when a value arrives.
- `.pv-mono`, the tabular value: JetBrains Mono 12.5px in
  `text-soft` for ids, dates, and amounts — "KRT-2481",
  "12 Nov 2026", "Rp 1.250.000" — so digits line up down the
  list the way they do in Table.
- `.prop-copy`, the copyable value: a quiet text button after
  a mono value ("Salin", 12px, `gold-pale`, no fill), shown
  only for values a user pastes elsewhere — an id, a link, a
  key. Clicking copies the value exactly as shown, the label
  morphs to "Disalin" for `--confirm-hold`, and the status
  line names what was copied. A value that is only read never
  gets a copy button.
- `.props-lines`, the ruled form: a 1px `line` hairline under
  every row but the last, for long lists (settings summaries,
  invoices) where the eye needs a track across. The modal
  form stays unruled; ruling is opt-in, never both.
- `.props-stack`, the narrow form: one column, the label
  above the value (`type-overline` in `faint`, 2px below it),
  rows 10px apart, for panels under 300px and for print-like
  summaries. The same markup; only the class changes.

**Behaviour:** the list is static — it shows facts and never
owns them. The one moving part is `.prop-copy`: the consumer
provides the exact string to copy and the handler writes it to
the clipboard; the label morph and the status line are the
component's. A value that changes (a status pill after a move)
is re-rendered by the consumer in place; the row never
animates its own height. Under `prefers-reduced-motion:
reduce` the label morph resolves instantly.

**Consumer provides:** the label and value pairs in reading
order (identity first, then owner, then time, then the rest),
the value markup per row, the empty rows left in place, and
the copy string for any `.prop-copy`.

**Accessibility:** a real `<dl>` with `<dt>` and `<dd>`, so
each label is announced with its value. The copy button's
`aria-label` names the fact ("Salin ID kartu"), never just
"Salin", and the copied result is announced through a
`role="status"` line. Icons in `.pk` are `aria-hidden="true"`;
the label already names the fact. Focus is `:focus-visible`
as a 2px solid `accent` outline at 2px offset around the copy
button and any link or editable value.

**Do not:** use PropertyList for many things (that is Table);
hide a row because its value is empty; put a form field in a
value slot (that is Input, or EditableText for in-place
renames); give every value a copy button; write a label as a
question; or rule the modal form — hairlines are for long
lists, and a short list reads cleaner without them.
