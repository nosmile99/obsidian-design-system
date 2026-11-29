# Drawer

Side sheet docked to the right edge: a full-height panel that
opens beside the board instead of over it, for the one place a
centred dialog hides too much — card detail kept open while the
board stays visible, panel settings, a filter panel, a member
list. No component owned it: Modal grows out of a card and
covers the board, so each surface that wanted a persistent side
panel would have improvised its own width, edge, and close
behaviour.

- `.drawer`: the sheet. Fixed to the right edge, full height
  (`100dvh`), 400px wide, `max-width: calc(100vw - 32px)` so it
  never covers the whole screen on a phone. Obsidian surface
  material with `shadow-modal`, a 1px `surface-line` border on
  the left edge only, `radius-18` on the two left corners and 0
  on the right — the sheet is part of the page edge, not a
  floating card. Flex column: head, scrollable body, foot.
- `.drawer-sm`: 320px, for a narrow filter or member panel.
  `.drawer-lg`: 480px, for a detail panel with sections.
- `.drawer-backdrop`: the dim behind it, `backdrop` token,
  fixed inset 0. Clicking it closes the drawer.
- `.drawer-head`: 20px padding, the eyebrow overline
  ("DETAIL KARTU") above a `type-block-title` title, and the
  `x` close button at the trailing edge. The head never scrolls.
- `.drawer-body`: the scrollable middle, 20px padding, sections
  (`.drawer-sec`) separated by a 1px `line` rule, each with an
  overline head — the same section rhythm as Modal's `.m-sec`.
- `.drawer-foot`: the pinned bottom bar, a 1px `line` rule on
  top, 16px padding, actions right-aligned: one quiet button
  and at most one primary button. One gold button per view
  still holds — the foot holds the view's primary action only
  while the drawer is open.

**Motion:** the sheet slides in from the right on Honey Bubble
timing (`--hb-dur` / `--hb-ease`), starting 48px out with
`--hb-blur` and sharpening as it lands; the backdrop fades in on
Dark Luxe timing. Close reverses: the sheet drifts 48px right
and blurs out on `--dl-exit`, the backdrop fades. The body
content enters staggered at half the stagger step, after the
sheet lands. Under `prefers-reduced-motion: reduce` the slide
and the blur resolve instantly.

**Behaviour:** open moves focus into the drawer (to the close
button or the first field) and returns focus to the opener on
close; Escape, the backdrop click, and the close button all
close. Focus stays inside while the drawer is open. One drawer
open at a time — opening a second closes the first. The drawer
is a view, not a confirm: it never asks "yakin", it just closes,
and unsaved changes inside it follow the same progressive label
rule as any other form ("Simpan perubahan" → "Menyimpan" →
"Tersimpan").

**Consumer provides:** the trigger that opens it, the title,
the sections, and the close behaviour. The drawer owns the
frame, the backdrop, and the focus; the consumer owns what is
inside.

**Accessibility:** `role="dialog"` with `aria-modal="true"` and
`aria-labelledby` pointing at the title. The close button is
labelled ("Tutup panel"). The backdrop is `aria-hidden="true"`.
Under `prefers-reduced-motion: reduce` the slide and blur
resolve instantly and focus still moves as above.

**Do not:** use for a confirm or an alert — that is Notice or a
confirmed button; open a drawer inside a modal, or a modal
inside a drawer; give it a full-width footer button; use the
gold gradient anywhere except the one primary action in the
foot; let it cover the whole screen (that is a page, not a
sheet); or keep two drawers open at once.
