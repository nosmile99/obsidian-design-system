# CodeBlock

Code shown to be read or copied, never edited: a migration in
a card, a command in a runbook, a log excerpt in a comment.
JetBrains Mono already carries the system's numbers, dates,
and ids; CodeBlock is where mono carries whole lines. Input
and the composer own code you type; CodeBlock owns code you
take away.

- `.codeblock`, the block: `fill` ground, 1px `line-strong`
  border, `radius-12`, `overflow: hidden`. It is an item, not
  a surface — it sits on a surface or on `bg`, carries no
  `shadow-surface`, and never nests another codeblock.
- `.code-head`, the head row: flex, `align-items: center`,
  8px gap, padding 8px 12px, a 1px `line` rule below it.
  `.code-file` is the filename, mono 12px in `muted` —
  "migrasi-017.sql", "deploy.sh". `.code-lang` is the
  language, `type-overline` in `faint` — "SQL", "BASH" — and
  is omitted when the filename already says it. The head
  exists only when there is a filename or a copy button; a
  bare snippet renders no head at all, never an empty row.
- `.code-copy`, the copy button: the quiet "Salin" text
  button from PropertyList (12px, `gold-pale`, no fill),
  `margin-left: auto` in the head. Clicking copies the
  source exactly as the consumer provided it — never the
  line numbers, never a trailing blank line — the label
  morphs to "Disalin" for `--confirm-hold`, and a
  `role="status"` line names what was copied. A block that
  is only read in place (a log excerpt) omits it.
- `.code-body`, the code: a real `<pre><code>`, margin 0,
  padding 14px 16px, `overflow-x: auto`, JetBrains Mono
  12.5px/1.65 in `text-soft`, `tab-size: 2`. Long lines
  scroll sideways; the font never shrinks to fit, and lines
  never wrap unless the wrap form is chosen. At most 24
  lines are shown; a longer file is excerpted by the
  consumer with the omitted span named in a comment line,
  never scrolled internally.
- `.code-lines`, the numbered form: each line is a
  `.code-line` span and the number is a CSS counter in
  `faint`, right-aligned in a 2ch gutter, so numbers are
  presentation only and never enter a copy or a selection
  of the source. Numbering is for code someone will point
  at ("baris 4"); a command to paste stays unnumbered.
- `.code-line.is-hl`, the highlighted line: `item-hover-fill`
  ground with a 2px `accent` bar inset at its left edge
  (`box-shadow: inset 2px 0 0 var(--accent)`), gold as a
  point of light, the same selected bar as Sidebar and
  TreeView. At most three lines per block; highlighting
  everything highlights nothing, and the reason for the
  highlight is named in the text around the block, never
  by colour alone.
- Syntax colour is four tokens and no theme: `.tok-k`
  keywords in `accent`, `.tok-s` strings in `label-docs`,
  `.tok-n` numbers and literals in `label-dev`, `.tok-c`
  comments in `faint` italic. Everything else stays
  `text-soft`. Status hues never appear in code, a token
  class is optional — plain code is always acceptable —
  and the consumer wraps tokens in markup; the component
  never parses or highlights on its own.
- `.code-wrap`, the wrapping form: `white-space: pre-wrap`
  with `overflow-wrap: anywhere`, for logs and error output
  whose lines have no meaningful breaks. Source code never
  wraps; if a line must be seen whole, it scrolls.
- `.code-inline`, code inside a sentence: a `<code>` in
  `fill` with a 1px `line` border, `radius-6`, padding
  1px 5px, mono 12.5px in `text-soft` — "Jalankan
  `npm run build` lalu muat ulang." One command or one
  name; anything with a space and a flag that matters
  belongs in a block where it can be copied whole.

**Behaviour:** the block is static — it shows code and never
owns it. The one moving part is `.code-copy`: the consumer
provides the exact source string and the handler writes it
to the clipboard; the label morph and the status line are
the component's. Code that changes (a streaming log) is
re-rendered by the consumer in place, and the scroll
position of `.code-body` is the consumer's to keep. Under
`prefers-reduced-motion: reduce` the label morph resolves
instantly; nothing else moves.

**Consumer provides:** the source text exactly as it should
be copied, the filename and language when the head is shown,
the line spans and highlighted lines when numbering, the
token spans when colouring, and the copy string when it
differs from the visible text (it should not).

**Accessibility:** the block is a `<figure>` or a plain
`<div>` with `role="region"` and an `aria-label` naming the
code ("Kode: migrasi-017.sql"); `.code-body` carries
`tabindex="0"` so a keyboard user can scroll long lines,
with focus as a 2px solid `accent` outline at 2px offset.
The copy button's `aria-label` names the file ("Salin kode
migrasi-017.sql"), never just "Salin", and the result is
announced through the `role="status"` line. Line numbers
are counters, so assistive tech reads the code, not the
gutter. Highlight and token colour are never the only
signal; the surrounding text names what matters.

**Do not:** use CodeBlock for editable code (that is Input
or the composer); render an empty block (that is
EmptyState, or omit it); add a rainbow syntax theme or a
fifth token colour; highlight more than three lines; wrap
source code to avoid scrolling; number a command meant to
be pasted; or put a gold fill anywhere in the block — gold
here is the keyword, the highlight bar, and the copy label,
light only.
