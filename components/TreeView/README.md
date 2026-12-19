# TreeView

A nested, collapsible hierarchy of folders and files — or sections and
pages — for the one moment a flat list cannot say where a thing
lives: a docs sidebar, a file browser, a nested task list. It owns
the whole tree: the rows, the per-node expand and collapse, the
single selection, and the tree keyboard. It composes what already
exists: the row is an item (`.v-obsidian-item` treatment on hover
and selection), the folder marker is the `chev` icon from the
17-icon set, the file marker is Attachment's extension tile
shrunk to the row, and the expand and collapse use
`Obsidian.toggleShown`. TreeView adds only what none of them
owns: nesting itself — the indent, the guide rail, the
`aria-level` / `aria-expanded` contract, and the roving
tabindex that moves through visible nodes only.

- `.tree`: the tree itself, a `<ul role="tree">` with an
  `aria-label` naming it ("Dokumen", "Berkas proyek"). It
  carries no surface of its own; it lives inside a panel
  (Surface), a Drawer side sheet, or a Modal section. A tree
  with no nodes is not rendered — the panel shows EmptyState
  instead, the same rule as ActivityFeed. Keep a tree to at
  most four levels deep; anything deeper belongs in a search
  or a filter, not a tree.
- `.tree-item`: one node, an `<li role="treeitem">` carrying
  `aria-level` (1 for the top level, +1 per nesting) and,
  for a parent, `aria-expanded` in sync with its children.
  A parent with no children is a leaf, never a folder: an
  empty folder shows its children as EmptyState text ("Kosong.")
  inside the group, not a toggle that opens nothing.
- `.tree-row`: the visible row — 32px, `radius-10`, a 24px
  marker column, an 8px gap, then the label and an optional
  trailing meta. The whole row is the click target for
  selection; the marker column is the click target for
  expand and collapse. Hover takes `item-hover-fill` with an
  `item-hover-line` border. Focus is `:focus-visible` as a
  2px solid `accent` outline at 2px offset around the row.
- `.tree-toggle`: the folder marker, a 24px button holding the
  16px `chev` icon in `muted`. The chev points right while
  collapsed and rotates 90° down on Dark Luxe timing when
  the node opens; hover brightens it to `text`. It is
  `tabindex="-1"` and `aria-hidden="true"` — the row owns
  focus and the keyboard, the chev is a pointer affordance
  only, so the tree keeps one tab stop. Clicking it expands
  or collapses without selecting the row.
- `.tree-ext`: the file marker, a 24px-wide, 20px-tall tile
  in the same column — the extension as mono 9px/700 `muted`,
  uppercase, at most four letters ("JS", "CSS", "MD", "ENV"),
  on `fill` ground with a 1px `line` border and `radius-6` —
  Attachment's kind tile, shrunk to the row. A leaf that is
  a page, not a file, carries an empty 24px `.tree-spacer`
  in the same column, so every label in the tree starts at
  the same offset.
- `.tree-label`: the node name, `type-label` in `text`. Folder
  labels are 600; file and page labels are 400, so containers
  read heavier than leaves. The selected node's label is 600
  whatever its kind. The label is the value — it names the
  node in words, so the marker, the meta, and the chev are
  `aria-hidden="true"`.
- `.tree-meta`: optional trailing mono 11.5px `faint` ("2,1 KB",
  "12", "Terkunci"), pushed to the row's right end. It holds
  the one fact the label cannot carry: a file size, a count,
  or why a node cannot be picked.
- `.tree-children`: the nested `<ul role="group">`, indented
  one marker column (24px) per level, with a 1px `line`
  guide rail down its left edge — the rail sits under the
  parent's toggle centre, so the nesting reads as a line
  drawn from the folder that owns it. Children enter with
  `Obsidian.toggleShown` on Dark Luxe timing and leave the
  same way; collapsing hides them whole (`hidden`), so the
  keyboard never lands on a hidden node.
- `.tree-item.is-selected`: the one selected node per tree.
  Its row takes `item-hover-fill` with an `item-hover-line`
  border and a 2px `accent` bar inset at its left edge — gold
  as a point of light, never a fill — and its label goes to
  600. Selection is single, always: picking a second node
  moves the selection, it never adds one. A tree with no
  selection shows none selected and says so in its status
  line ("Belum ada yang dipilih.").
- `.tree-item.is-disabled`: `muted`, no hover, `cursor:
  not-allowed`, skipped by the keyboard and by type-ahead.
  Its reason sits in the meta slot ("Terkunci"), the way a
  disabled Select option and a disabled Checkbox carry
  theirs. A disabled parent still expands — its children
  may be pickable even when it is not — but a disabled leaf
  never selects.
- `.tree-compact`: the dense variant — 28px rows, 12.5px
  labels, a 22px marker column, a 22×18px tile — for a narrow
  panel or a side sheet, the same density step as Table's
  `.tbl-dense` and Checkbox's `.check-sm`.

**Motion:** the chev rotates and the children enter on Dark
Luxe timing (`--dl-dur`, `--v-ease`), the same enter as
Select's list; the selection moves instantly, the way a Menu
selection does. Under `prefers-reduced-motion: reduce` the
rotation and the enter resolve instantly through the same
variables.

**Behaviour:** the consumer provides the nodes (id, label,
kind — folder, file, or page — optional meta, optional
disabled reason), the selected id (or none), the expanded
ids, and the select and toggle handlers, and owns the state
after the change — the tree shows state and never owns it.
ArrowDown / ArrowUp move to the next / previous visible
node, ArrowRight expands a collapsed parent or moves into
its first child, ArrowLeft collapses an expanded parent or
moves to its parent, Home / End jump to the first / last
visible node, Enter or Space selects the focused node, and
typing a letter jumps to the next visible node starting
with it, the way Select's type-ahead does. Tab enters and
leaves the tree through its one tab stop (roving tabindex);
a disabled node is skipped by every key. One tree per panel
is the rule; two trees side by side need two panels.

**Consumer provides:** the nodes, the selected id, the
expanded ids, the select handler, the toggle handler, and
an optional status line. Node ids are stable — the keyboard
and the selection both key off them — and labels are the
names shown, never paths; a path is a Breadcrumb, not a
tree label.

**Accessibility:** the tree is a `<ul role="tree">` with an
`aria-label`; each node is `role="treeitem"` with
`aria-level` and `aria-selected` in sync, parents add
`aria-expanded` in sync, and each child list is
`role="group"`; the toggle, the tile, the spacer, and the
meta are `aria-hidden="true"` because the label names the
node in words, and a disabled node's reason stays readable
in its meta. Focus moves with the roving tabindex and stays
on the selected node after a pick; focus is `:focus-visible`
as a 2px solid `accent` outline at 2px offset around the
row. Under `prefers-reduced-motion: reduce` the rotation
and the enter resolve instantly and focus still moves as
above.

**Do not:** use for a flat list (that is Menu, Table, or
ActivityFeed — a tree with no nesting is a list wearing a
costume); use for one-level sections (that is Accordion);
use for a single choice inside a form (that is Select or
RadioGroup); use for navigation between pages at the top
level (that is Breadcrumb or TopBar); put a gold fill on a
row or a gold ring on a folder; show more than one selected
node; nest deeper than four levels; or open a toggle that
has no children.
