# Deadline

When a card is due, said the way a person would say it.
DatePicker owns choosing the day and Calendar owns the month;
Deadline owns the distance from today, so a board stops
showing a bare "12 Nov" for a card that was due yesterday and
painting every near date red on the next board over.

- Seven states, computed from the date, never set by hand:
  none, overdue, today, tomorrow, soon (2 to 6 days out),
  later (7 or more), and done. The wording follows the
  distance: "Lewat 2 hari", "Hari ini", "Besok", "3 hari
  lagi", then the date itself, "12 Nov", with the year added
  when it is not this year, "12 Jan 2027". Inside a week the
  distance is the fact; past a week the date is. Overdue
  always counts days, however far back, because "Lewat 21
  hari" is the pressure and the date is in the title.
- `.due` is an inline-flex span: the `cal` icon at 13px, a
  5px gap, and `.due-text` at 12px in the tone. The tone is
  heat, the Priority scale applied to time: later and soon
  `muted`, tomorrow `text-soft`, today `accent`, overdue
  `status-blocked`. Gold is earned on the day itself; red is
  spent only once the day has passed. Tomorrow brightens
  without taking gold, so today still stands alone. Soon and
  later share `muted` at 600 and 400: the words carry the
  difference, not a second color.
- Belum diatur shows the calendar icon and the words in
  `faint` at 400, the missing value voice, never an empty
  gap that reads as no deadline pressure. In a card meta row
  the consumer may omit the component entirely; where the
  row or property exists, the words stay.
- Done mutes everything: a finished card shows its date in
  `faint` at 400 with the `check` icon instead of the
  calendar, however late it finished. A red date in the Done
  column is a debt nobody can pay, and the board's red is
  reserved for what can still be acted on. How late it was
  is ActivityFeed's fact, not this component's.
- `.due-full` is the property-list and modal form: the
  relative words plus the long date, "Besok · 25 Desember
  2026", "Lewat 2 hari · 22 Desember 2026"; later shows the
  long date alone and done reads "Selesai · 20 Desember
  2026". `.due-pill` is the tinted form for a modal head or
  a table cell that needs the state to hold its shape:
  padding 3px 9px, `radius-full`, the tone at a 12% tint
  with a 32% border, the tag rule. The bare form is the
  default everywhere else; a pill on every card turns the
  meta row into confetti.

**Behaviour:** `Obsidian.deadline(root, cfg)` renders the
state and returns `{ state, days, label, set }`. The date
comes from `cfg.date` or `data-date`, an ISO `yyyy-mm-dd`
string or a `Date`; `null` and the empty string mean none,
and anything that is not a real calendar date (including
"2026-02-30") falls back to none at install. `cfg.today`
injects the reference day for tests and previews; without
it the local today is used, and the distance is whole
calendar days, so the time of day and daylight saving never
move a card across a boundary. `cfg.done` or
`data-done="true"` marks the card finished. `set(date,
opts)` moves the deadline: a valid date or `null` to clear,
`opts.done` and `opts.full` when those change too; an
invalid date is refused, returns `false`, and keeps the old
one, because a typo must not silently clear a deadline.
`set()` reports `onChange(state, days)`; the first render
does not. The hook keeps `data-date` and `data-state` in
sync, renders the label inside a real `<time datetime>`,
and sets `title` to the long date whenever the compact form
shows relative words. It never re-renders itself at
midnight: the consumer re-calls `set()` with the same date
when the day rolls, the same way it re-renders the board.

**Consumer provides:** the date, whether the card is done,
and where it sits: bare in card meta and table rows, full
in the property list, pill only where the state must hold
its shape. Reminders, aging rules, and notifying on overdue
are the product's rules, never the component's.

**Accessibility:** the visible words are the meaning, never
color alone: overdue, today, and tomorrow say their names,
and the tone only heats them. The root carries an
`aria-label` with the full sentence ("Tenggat lewat 2 hari,
22 Desember 2026", "Tenggat belum diatur") and the icon is
`aria-hidden`. The component is read-only text, never a
button and never a tab stop; changing the date is
DatePicker's job, in the open. Under
`prefers-reduced-motion: reduce` the tone change resolves
instantly through the shared variables.

**Do not:** set a state class by hand to make a card look
urgent, the date is the only input; color tomorrow gold or
soon red, the heat scale has one gold day and red starts
after it; show a bare date for an overdue card or relative
words past a week; keep an overdue card red once it is
done; write the deadline into the card title or a label tag
once this exists; or make the read-only form open a picker
on click.
