# StatusBar

The bottom strip of a view: whether the work is saved, what the
view holds, and which keys do something, "Tersimpan · 20:58",
"24 kartu · 6 anggota", "Ctrl K Cari". PageHead owns the top of
a view; TopBar owns the app chrome; StatusBar owns the bottom
line, the one place a view says, in words, that nothing is lost.
It exists so a view never ends at its last card with no word
about sync, and so each view stops improvising its own footer
line, or leaving the bottom bare.

- `.statusbar`, a real `<footer>`: flex, `align-items: center`,
  16px gap, wrapping, a 1px `line` rule on top, padding 12px 0 0,
  `margin-top: 28px` so it sits clear of the content above it.
  One per view, always the last element of the view, never
  inside a panel (a panel footer is Divider's rule plus its own
  actions) and never stacked two in one view.
- `.sb-sync`, the sync state, first on the left: an 8px dot in
  `--tone` (`aria-hidden="true"`) and a `type-mono-meta` line in
  `faint`, the state named in words so it reads the same without
  colour. Four states, one at a time:
  - `.sb-saved`, tone `status-done`: "Tersimpan · 20:58", the
    time of the last save in the view's own clock.
  - `.sb-saving`, tone `status-doing`: "Menyimpan", the dot
    pulsing on Dark Luxe timing while the save is in flight.
  - `.sb-error`, tone `status-blocked`: "Sinkronisasi gagal",
    the failure named, never "Error" alone. The bar carries no
    retry button, the fix lives in Notice, the bar only reports.
  - `.sb-offline`, tone `status-backlog`: "Luring · perubahan
    tersimpan di perangkat", so offline reads as safe, not
    broken.
- `.sb-counts`, `type-mono-meta` in `faint`, dot-separated facts
  about the view in the same order as PageHead's meta, counts
  first: "24 kartu · 6 anggota · Sprint 14". A count of zero is
  written out ("0 kartu"), never hidden, the bar is the place
  the view's totals are checked.
- `.sb-right`, the right group (`margin-left: auto`, flex,
  16px gap, wrapping): `.sb-keys`, the shortcut hints, and
  `.sb-ver`, the build label.
- `.sb-keys`, at most two hints, each a `type-mono-meta`
  `faint` label beside a Kbd `.kbd-sm` combo: "Cari" with
  "Ctrl K", "Kartu baru" with "N". A hint names a shortcut the
  app actually has; a hint never invents one, and the `+`
  between keys is `aria-hidden="true"` the way Kbd does it.
- `.sb-ver`, `type-mono-meta` in `faint`, the build the user is
  looking at: "v0.1.0-dev.20261210". Optional; a view with no
  build to name omits it, never renders a placeholder.
- A bar with no hints omits `.sb-keys`; a bar with no version
  omits `.sb-ver`; a bar with no counts omits `.sb-counts`. The
  sync state is the one part that is never omitted, a view
  that cannot say whether its work is saved has no bottom line.

**Behaviour:** static. The bar shows state and never owns it:
the consumer sets the sync class and text, the counts, the
hints, and the version, and updates them when the state
changes. The sync text is a `role="status"` live region, so
"Menyimpan" becoming "Tersimpan · 20:58" is announced without
the user watching the dot. The saving dot pulses; under
`prefers-reduced-motion: reduce` the pulse resolves to a steady
dot. Nothing in the bar animates on its own, and no click
inside the bar does anything, the bar holds no buttons, no
links, no menus.

**Consumer provides:** the sync state (one of the four classes)
and its text, the counts in order, at most two shortcut hints
that exist in the app, and the build label when there is one.

**Accessibility:** the sync state is named in words in a
`role="status"` live region, the dots are `aria-hidden="true"`
because the state is already in the text, and the kbd combos
are real `<kbd>` elements with `aria-hidden` separators. Focus
never lands on the bar: it holds no focusable element. Below
760px the hints hide (`.sb-keys` is `display: none`) so the
sync state and the counts keep the full width; the bar wraps
instead of clipping.

**Do not:** put a button, a link, or a menu inside the bar (that
is PageHead's actions slot); use gold as a fill or a status hue
as a large fill, the dot is the only colour; put two status
bars in one view; use the bar inside a panel or a modal; show
a shortcut the app does not have; or render the bar with no
sync state.
