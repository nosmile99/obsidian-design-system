# Sidebar

The app navigation rail: one column of where you can go,
pinned to the left of the workspace shell, under the TopBar.
It exists for the one case no other component covers: the
persistent map of the app — the board, the calendar, the
activity, the teams, the projects — where TopBar names the
app and the current view, Tabs switch within a view, and
Menu opens a transient list. A workspace without a sidebar
makes every destination a hunt through the TopBar; the
sidebar puts the map where the eye already looks.

- `.sidebar`: a `<nav class="sidebar"
  aria-label="Navigasi utama">`, 240px wide, the full height
  of its shell, `bg` ground, a 1px `surface-line` rule down
  its right edge — the same hairline TopBar puts under
  itself — padding 16px 12px, a flex column. It is a shell
  slot, not a surface: no `shadow-surface`, no `radius-18`
  — it is the frame the surfaces sit beside, not a slab
  itself.
- `.side-section`: a group of items; the second and later
  sections take 16px of top margin. `.side-head` is the
  section name in `type-overline` `faint`, padding 0 10px
  6px — "MENU", "TIM", "PROYEK". A section with one item
  still gets its head; a head without items is never
  rendered.
- `.side-list`: a grid of items, 2px gap.
- `.side-item`: a real `<a class="side-item" href="…">` —
  a link, because it navigates — 36px tall, `radius-10`,
  padding 0 10px, 10px gap, a 16px icon in `muted` and a
  label in `type-label` `text-dim`. Its border is 1px
  transparent at rest, so hover never shifts the row. Hover
  takes `item-hover-fill` with an `item-hover-line` border
  and the label brightens to `text`.
- `.side-item.is-active`: the one current destination per
  sidebar — `item-hover-fill` ground, `item-hover-line`
  border, the label in `text` at 600, the icon in `accent`,
  and a 2px `accent` bar inset at its left edge
  (`box-shadow: inset 2px 0 0 var(--accent)`), gold as a
  point of light, never a fill — the same selected bar as
  TreeView. It carries `aria-current="page"`.
- `.side-count`: a count at the right, `margin-left: auto`,
  mono 11px/600 `faint` — the cards in a project, the unread
  in a discussion. `.side-count.is-alert` is the attention
  form: `amber-fill` ground, `gold-pale` text, `radius-full`,
  padding 1px 6px — Badge's treatment, for the count that
  needs eyes. A count of zero is never rendered.
- `.side-foot`: pinned to the bottom with `margin-top:
  auto`, a 1px `line` rule on top — Divider's `.divider` —
  padding-top 12px, holding the user row and the collapse
  toggle.
- `.side-user`: a `<button class="side-user">` — it opens
  the account menu, the consumer's Menu — a 28px `.avatar`
  on the user's hue, the name in `type-label` `text` over
  the role in mono 11.5px `faint`, and a trailing `chev` in
  `muted`. Hover is the item hover. Its `aria-label` names
  the person: "Akun: Aulia, Desainer".
- `.side-collapse`: a `<button class="side-collapse">` in
  the foot — the `chev` icon, pointing left while expanded,
  rotating 180° to point right on Dark Luxe timing when the
  rail collapses. `aria-expanded` stays in sync with the
  rail, and its label names the action in both states:
  "Ciutkan navigasi" / "Bentangkan navigasi".
- `.sidebar.is-collapsed`: 64px wide. Labels, counts,
  section heads, and the user text hide; items centre their
  icons; the user row becomes the avatar alone. The width
  change runs on `--dl-dur` with `--v-ease`, so the collapse
  feels like a press, not a jump; under reduced motion it
  resolves instantly.
- `.side-item.is-disabled`: `muted`, no hover,
  `cursor: not-allowed`, `aria-disabled="true"`, skipped by
  the keyboard (`tabindex="-1"`), its reason in the note
  slot — "Terkunci · butuh paket tim". A disabled item never
  becomes active.

**Behaviour:** one active item per sidebar; clicking an
item moves the active state, the `aria-current`, and the
status line naming the destination. The collapse toggle
flips the rail and its own label and `aria-expanded`
together. The active item never moves on collapse. The
width change is the only layout animation in the component;
everything else is a border, fill, or icon colour change on
Dark Luxe timing.

**Icons:** the 17-icon set only, no new drawings. The
sidebar's map: Papan `checksq`, Kalender `cal`, Aktivitas
`status`, Anggota `user`, Diskusi `msg`, a project `tag`.
A destination with no honest icon in the set takes `tag`
rather than a new drawing.

**Consumer provides:** the sections and items in order
(href, icon, label, optional count, optional disabled
reason), the active href, the current user (initials, hue,
name, role), and the navigation handler. The sidebar shows
state and never owns it.

**Accessibility:** a `<nav>` with `aria-label="Navigasi
utama"`; items are links with `aria-current="page"` on the
active one; icons are `aria-hidden="true"` because the label
already names the destination; counts are text, read with
the label; the collapse toggle's label names its action in
both states; the status line is a `role="status"` live
region. Focus is `:focus-visible` as a 2px solid `accent`
outline at 2px offset around items, the user row, and the
toggle. Under `prefers-reduced-motion: reduce` the collapse
and the chev rotation resolve instantly.

**Responsive:** below 760px the sidebar is hidden
(`display: none`) and the consumer opens it inside a Drawer
— the sidebar never becomes a horizontal strip and never
overlays on its own. The brand stays in TopBar; the sidebar
never carries the logo.

**Do not:** put the brand or a primary button in the sidebar
— TopBar owns the brand, one gold button per view; use the
sidebar for actions that are not navigation — an action
belongs in a toolbar or a menu, not in the map; nest a
sidebar inside a surface or a modal; render more than about
twelve items — a longer map is searched (CommandPalette),
not scrolled; use the gold gradient on an item — gold is a
2px bar and an icon here, never a fill; or let a section head
stand without items.
