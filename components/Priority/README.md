# Priority

How much a card matters, as four rising bars and a word.
StatusPill owns the column, Tag owns the label, the due date
owns the deadline; Priority owns urgency, so a board stops
encoding it as a red label on one card, three exclamation
marks in a title on the next, and nothing at all on the rest.

- Four levels plus none, in order: 0 Belum diatur, 1 Rendah,
  2 Sedang, 3 Tinggi, 4 Mendesak. The level is a count of lit
  bars, so the shape carries the meaning before the color
  does. There is no level 5 and no custom name: five states
  are the whole scale, and a team that needs finer grain
  needs a second board, not a sixth bar.
- `.prio` is the read-only form, an inline-flex span: gap 6px,
  `.prio-bars` four 3px bars on a shared floor, heights 5, 8,
  11, 14px, 2px apart, 1px ends (component geometry, like the
  progress bar's 3px end, never a radius token). Lit bars
  (`.is-on`) take `--tone`; unlit bars are `line-chip`, present
  but quiet, so the scale's ceiling is always visible.
  `.prio-word` is 12px/600 in the tone. The tone is heat, not
  a status hue per level: Rendah `faint`, Sedang `muted`,
  Tinggi `accent`, Mendesak `status-blocked`. Gold is earned
  at Tinggi; red is spent only where it means act now.
- The word rides whenever there is room: table rows, property
  lists, the modal. Bars alone are allowed only in a card meta
  row, where the hook sets `role="img"` and an `aria-label`
  ("Prioritas: Sedang") and the same words as `title`.
  Mendesak is never bars alone, in any row: the one level
  that must interrupt also says its name. Belum diatur shows
  four unlit bars and the words in `faint` at 400, the missing
  value voice, never an empty gap that reads as Rendah.
- `.prio-pick` is the picker form for the modal and the
  property list: five `.prio-opt` pills (`fill` ground, 1px
  `line-strong`, `radius-full`, padding 5px 10px, 12px/600 in
  `text-dim`), each holding its own bars and word, Belum
  diatur first so clearing is a choice, not a hidden gesture.
  The selected option is the quiet-control selection, amber
  outline on `amber-fill` with a `gold-pale` word, never the
  gold gradient: a gold fill would swallow the tone bars the
  option exists to show, and one gold button per view stays
  the rule. Hover is `fill-hover` with the word at `text`.

**Behaviour:** `Obsidian.priority(root, cfg)` renders and
wires either form and returns `{ level, name, set }`. The
level comes from `cfg.level` or `data-level`; anything that
is not an integer 0 to 4 falls back to 0, and `set()` refuses
an invalid level and keeps the old one. On `.prio` the hook
draws the bars, adds the word when `cfg.word` is set or the
level is Mendesak, and keeps the `aria-label` in sync. On
`.prio-pick` it builds the five options (or wires existing
`.prio-opt[data-level]` markup), gives the root
`role="radiogroup"`, each option `role="radio"` with
`aria-checked` and a roving tabindex; Left, Right, Up, and
Down move and select, Home and End jump to the ends, click
selects. A user change pops the highest lit bar once, morphs
the status line ("Prioritas diubah ke Tinggi", or "Prioritas
dihapus" for none), and reports `onChange(level, name)`;
`set()` is the consumer's own move, so it updates the UI and
reports `onChange` without morphing the status. A disabled
picker (`cfg.disabled`, `.is-disabled`, or
`aria-disabled="true"`) dims to 45%, takes no focus, and
refuses clicks and keys, while `set()` still works, because
disabled binds the user, not the data.

**Consumer provides:** the level, and where it sits: bars
alone only in card meta, the word everywhere else, the picker
only where the level can change. Sorting by priority, aging
a Sedang card into Tinggi, and notifying on Mendesak are the
product's rules, never the component's.

**Accessibility:** the read-only form is one `role="img"` with
the level in words, so bars are never shape or color alone;
the bars themselves are `aria-hidden`. The picker is a real
radiogroup: one tab stop, arrows move within it, the checked
option is announced with its name. Focus is `:focus-visible`
as a 2px solid `accent` outline at 2px offset. The status
line is `aria-live="polite"` in the consumer's markup, the
same contract as the other hooks. Under
`prefers-reduced-motion: reduce` the bar fill resolves
instantly through the shared variables and the pop is
skipped by the runtime's own scaling.

**Do not:** invent a fifth level or rename one; color Rendah
green or Sedang blue to make a rainbow, heat is grey, gold,
then red; show Mendesak as bars alone; use the gold gradient
on a selected option; encode priority in the card title or a
label tag once this exists; or make the read-only form a
button that cycles levels on click, changing priority is the
picker's job, in the open.
