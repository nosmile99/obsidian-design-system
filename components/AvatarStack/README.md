# AvatarStack

A row of overlapping avatars for a group of people on one
card, row, or panel header. It exists for the one case Avatar
does not cover: several people at once. KanbanCard and
TableRow each show at most one owner; a card with three
assignees, a thread with five participants, or a panel header
listing its members had no shared pattern, so each surface
would have improvised its own overlap, spacing, and overflow
rule. AvatarStack names that pattern without changing
Avatar's contract: every circle in the stack is still a plain
`.avatar` with its fixed per-person hue.

- `.avatar-stack`: the row: `inline-flex`, `align-items:
  center`. Each avatar after the first overlaps the previous
  one by 8px (`margin-left: -8px`), and each avatar carries a
  2px ring in `--stack-ring` (default `var(--bg)`) so
  neighbouring hues stay separable. The ring matches the
  ground the stack sits on; on a surface the consumer sets
  `--stack-ring` to that surface's tone.
- Cap rule: at most 3 avatars are shown. The rest collapse
  into `.avatar-more`, a circle the same size as the avatars
  in its stack, `fill` ground, `line-chip` border, mono 11px
  `muted`, reading "+N" for the number hidden. A group of
  three or fewer shows no count element at all, and the count
  never reads "+0".
- `.avatar-stack-lg`: 28px avatars (the comment-thread size),
  overlap 9px, count in mono 12px. The default 24px stack is
  for card meta and table rows; the large stack is for panel
  headers and thread heads.
- Order: people read left to right in the order the consumer
  lists them; later avatars paint above earlier ones, so the
  count, when present, is always last and therefore foremost.
  The first person listed is the first read, not the topmost
  painted.
- Hover: an avatar lifts 2px and paints above its neighbours
  (`z-index`, Dark Luxe enter timing) so the person under the
  pointer is fully visible. The avatar keeps its `title`
  with the full name. Under `prefers-reduced-motion: reduce`
  the lift is removed.

**Behaviour:** the stack is a static group by default: it
carries `role="group"` and an `aria-label` naming every
person ("Ditugaskan ke Aulia, Bagas, Citra, dan 2 lainnya").
When the stack opens a member list it is a real `<button
class="avatar-stack">` instead, with the same label and a
visible `:focus-visible` outline; the button opens the list
and does nothing else. A newly added avatar enters with
`Obsidian.appear`; when several arrive at once they stagger
at half a step. The stack never holds interactive content
inside it: no per-avatar buttons, no nested menu trigger
except the stack button itself.

**Consumer provides:** the people in order (initials, hue,
full name per Avatar), the count of the hidden remainder, and
the group label naming every person including the hidden
ones. The label is the contract: the stack reads as one
group, not as a row of separate pictures.

**Accessibility:** the stack's `aria-label` is the only
announcement: every `.avatar` inside is `aria-hidden="true"`
and the count is `aria-hidden="true"` too, because the label
already states the number. The `title` on each avatar stays
for sighted hover only. The static stack is not focusable
and not a tab stop; the button variant is a normal button.
The count text is `muted` on `fill`, 6:1 or better, and the
avatar initials keep Avatar's own contrast.

**Do not:** use a stack for one person (that is Avatar);
show more than 3 avatars; put a status hue on the count;
let the count read "+0"; lift the whole stack on hover (only
the avatar under the pointer lifts); put the stack on a gold
fill, where the hue gradients and the ring have no ground to
sit on; or use it as a picker — choosing members is a Menu,
the stack only shows who is already there.
