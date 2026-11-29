# Kbd

Keyboard shortcut keycap: the small key a shortcut names, for the
one place a shortcut must be seen, not just pressed — the trailing
hint in a menu item, the "Ctrl K" hint inside a search box, a
shortcut list in a help panel. No component owned it: menus show
actions with no hint of their keys, and each surface that wanted
one would have improvised its own cap, size, and separator.

- `.kbd`: one key, a real `<kbd>` element. Inline-flex, 20px tall,
  min-width 20px, padding 0 6px, mono 11px/600 in `text-dim`,
  `fill` ground, 1px `line-strong` border with a 2px bottom edge
  for the keycap depth, `radius-6`. Quiet by design: no gold, no
  status hue, the same restraint as Tooltip.
- `.kbd-sm`: 18px tall, mono 10px, padding 0 5px, for menu rows
  and the search box, where the default 20px would crowd the
  row.
- `.kbd-combo`: a sequence of keys, `.kbd` elements joined by a
  `+` in mono 11px `faint` at a 4px gap — "Ctrl K", never the
  glued string "Ctrl+K". The `+` is `aria-hidden="true"` so the
  combo reads as keys, not as "plus".
- `.kbd.is-down`: pressed. Text brightens to `text`, border to
  `item-hover-line`, translateY(1px). Set by the consumer that
  tracks real key presses, such as a shortcut-help demo; the
  component itself has no behaviour.
- Key names are the names printed on the key: Ctrl, Shift, Alt,
  Esc, Enter, Tab, Space, single letters as capitals. Arrow keys
  use the printed arrows (↑ ↓ ← →). Never the symbol glyphs
  (⌘ ⌥), never lowercase, never a word the key does not print.

**Behaviour:** none. The cap is a static label; `.is-down`
changes only while the physical key is held.

**Consumer provides:** the key names, and a shortcut that exists
in the app. A kbd shows a real shortcut; it never invents one.

**Accessibility:** a real `<kbd>` element, so the key name is
announced as text. The kbd is never hidden from assistive tech:
in a menu row the label names the action, not the shortcut, so
the kbd carries information of its own; in a shortcut list the
kbd is the content. The combo `+` separators are
`aria-hidden="true"`. Under `prefers-reduced-motion: reduce` the
press translate resolves instantly.

**Do not:** use for non-keyboard text — it is not a tag, a chip,
or a counter; use gold or a status hue on a cap; use a kbd as
the only label of a control (the action is always named in
words beside it); show a shortcut the app does not have; write
a combo as one glued string; or put a kbd inside a button label.
