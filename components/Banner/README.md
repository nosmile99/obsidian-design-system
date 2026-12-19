# Banner

The full-width strip at the top of a view: what is true about
this whole view right now, "Pemeliharaan Sabtu 02.00–04.00",
"Mode baca saja", "Sinkronisasi gagal". TopBar owns the app
chrome; PageHead owns the top of a view; Banner owns the one
line above them both that the whole view has to know. It exists
so a view-wide fact stops being improvised as a Notice inside
the first panel, or left unsaid until the user hits it.

- `.banner`, a real `<div>`: flex, `align-items: center`,
  12px gap, wrapping, padding 10px 28px — the page gutter, so
  the strip runs edge to edge — `fill` ground, a 1px `line`
  rule at the bottom, no radius, no shadow. It reads as a
  strip, never as a surface. One per view, directly under
  TopBar and above PageHead, never inside a panel (that is
  Notice), never stacked two in one view — a second message
  waits its turn.
- `.banner-dot`, an 8px dot in `--tone`
  (`aria-hidden="true"`), the first thing in the row. No icon:
  the dot carries the tone the way the Notice dot does.
- `.banner-info`, `.banner-success`, `.banner-warning`,
  `.banner-error` — the tone classes. They only set `--tone`:
  info `status-doing`, success `status-done`, warning
  `accent`, error `status-blocked`. The tone appears as a dot
  and nothing else — never as a tint, never as a large fill,
  never as gold paint.
- `.banner-text`, `type-body` 14px in `text-soft`: one short
  sentence, the fact named in words so it reads the same
  without colour, the key fact in `<strong>` (600, `text`) —
  "Pemeliharaan terjadwal <strong>Sabtu 02.00–04.00</strong>".
  A banner has one sentence; a second sentence belongs in the
  action's destination, not in the strip.
- `.banner-action`, at most one quiet action, a small
  secondary button (`.btn-2.btn-sm`, `margin-left: auto`). It
  performs the fix or opens the detail ("Lihat jadwal",
  "Coba lagi"), never opens a menu. A banner with no action
  omits it; the close button, when shown, stays at the right
  end after it.
- `.banner-close`, an optional 28px dismiss button (the `x`
  icon at 16px, `muted`, brightening to `text` on hover) with
  `aria-label="Tutup pengumuman"`. Shown only when the message
  can be dismissed without losing anything; an error with an
  unresolved cause keeps no close button, the same rule as
  Notice.

**Behaviour:** a banner appears with `Obsidian.appear` on the
Dark Luxe enter and, when dismissed, leaves with
`Obsidian.vanish`; the consumer removes the element after the
exit. A banner never appears on its own timer and never
replaces another banner — it is added by the view that owns
the state it reports. The banner shows state and never owns
it: the consumer provides the tone class, the one-sentence
copy, the optional action and its handler, and the dismiss
behaviour for `.banner-close` when shown.

**Consumer provides:** the tone class, the text with its
`<strong>` fact, the optional action and its handler, and the
dismiss behaviour when the banner can be closed.

**Accessibility:** an error banner carries `role="alert"`;
info, success and warning carry `role="status"`. The tone is
never the only signal: the text names the state in words. The
dismiss button is a real `<button>` with an accessible label;
the action button keeps its verb-first label. Focus is
`:focus-visible` as a 2px solid `accent` outline at 2px offset
around the action and the close button. Below 760px the
padding drops to the phone gutter (10px 16px) and the action
wraps below the text; the strip never clips. Under
`prefers-reduced-motion: reduce` the appear and the vanish
resolve instantly.

**Do not:** put a banner inside a panel or a modal (that is
Notice); stack two banners in one view; use a banner for a
transient confirmation (that is Toast); put a form, a menu, or
a second action inside one; use gold as a fill or a status hue
as a large fill; or show a close button on an error the user
still needs to act on.
