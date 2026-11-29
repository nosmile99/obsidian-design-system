# Notice

A persistent note inside a panel: the quiet way a surface says
something is off, done, or needs a decision — "Sinkronisasi
gagal, coba lagi", "Sprint ditutup kemarin", "3 kartu tanpa
penanggung jawab". It exists so a panel can hold a message in
place while the user keeps working. Toast already owns the
transient confirmation (one line, bottom stack, gone in 3200ms,
no actions); Notice owns the message that stays until it is
resolved or dismissed.

- `.notice` — the in-flow box: item gradient fill, `radius-12`,
  padding 12×14, a 1px border and a tinted fill from `--tone`
  (the same `color-mix()` rule as `.tag` and `.pill`: tint at
  12%, border at 32%). One notice per panel; a second message
  waits its turn instead of stacking.
- `.notice-info`, `.notice-success`, `.notice-warning`,
  `.notice-error` — the tone classes. They only set `--tone`:
  info `status-doing`, success `status-done`, warning `accent`,
  error `status-blocked`. The tone appears as a dot, a tint and
  a hairline — never as a large fill, never as gold paint.
- `.notice-dot` — an 8px solid dot in `--tone`, the first thing
  in the row. No icon: the dot carries the tone the way the
  Toast dot does.
- `.notice-title` — one short line, `type-label` 13px/600 in
  `text`. The title states the fact; it never asks a question.
- `.notice-body` — one sentence, `type-body` 14px in
  `text-soft`. It says what happened or what to do next. A
  notice has a title, a body, or both — never neither.
- `.notice-action` — at most one quiet action, a small
  secondary button (`fill` ground, `amber-line` border,
  `gold-pale` label, `radius-10`, 12.5px/600). It sits on the
  right of the row on wide panels and drops below the body on
  narrow ones. It performs the fix ("Coba lagi", "Lihat kartu"),
  never opens a menu.
- `.notice-close` — an optional 28px dismiss button (the `x`
  icon, `muted`, brightening to `text` on hover) with
  `aria-label="Tutup pemberitahuan"`. Shown only when the
  message can be dismissed without losing anything; an error
  with an unresolved cause keeps no close button.

**Behaviour:** a notice appears with `Obsidian.appear` on the
Dark Luxe enter and, when dismissed, leaves with
`Obsidian.vanish`; the consumer removes the element after the
exit. A notice never appears on its own timer and never
replaces another notice — it is added by the panel that owns
the state it reports.

**Consumer provides:** the tone class, the title and/or body
copy, the optional action and its handler, and the dismiss
behaviour for `.notice-close` when shown. The component is
markup plus scoped styles; no bundle.js behaviour.

**Accessibility:** an error notice carries `role="alert"`;
info, success and warning carry `role="status"`. The tone is
never the only signal: the title names the state in words, so
the message reads the same without colour. The dismiss button
is a real `<button>` with an accessible label; the action
button keeps its verb-first label.

**Do not:** use a notice for a transient confirmation (that is
Toast), stack two notices in one panel, put a form or a menu
inside one, use gold as a fill, use a status hue as a large
fill, or show a close button on an error the user still needs
to act on.
