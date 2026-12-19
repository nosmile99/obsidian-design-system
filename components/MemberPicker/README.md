# MemberPicker

One team member, picked from a searchable popover list, for the
one moment the question is "siapa penanggung jawabnya": the
owner of a card, the assignee of a task, the reviewer of a
change. It owns the whole field: the label, the trigger with
its avatar, the search, the member list, the footer, and the
error. It composes what already exists: the trigger is Input's
`.inp` as a button with Select's chev, the list is Menu's
`.menu` placed with `Obsidian.popover`, the avatar is Avatar's
`.avatar` on its per-person hue, and the pick, error, and
disabled shapes are Select's. MemberPicker adds only what
none of them owns: the search inside the list, and the person
(avatar, name, and role together) as the value. Select's
own rule says a list long enough to need its own search is a
different component; this is that component.

- `.member-picker`: the field wrapper, the same shape as
  Input's `.field` and Select's `.select`, label over
  control, 6px gap. One picker per field, one member per
  field.
- `.member-btn`: the trigger button, builds on `.inp`,
  38px, `fill`, 1px `line-strong`, `radius-10`. Its content
  is a leading 24px `.avatar` (Avatar's, `--h` hue, two
  initials), the `.ml` name in `type-label` `text`, and a
  trailing `chev` that points down while closed and up while
  open (rotating 90° to −90° on Dark Luxe timing). A field
  with no member shows "Pilih anggota" in `faint`
  (`.member-btn.is-empty .ml`) and the avatar slot is an
  empty dashed circle with the `user` icon in `faint`; the
  placeholder is not a value and never submits. An open
  trigger takes the `focus-line` border. Hover:
  `fill-hover`.
- `.member-pop`: the popover, a `.menu.v-obsidian-surface`,
  288px wide, padding 12, `role="dialog"`,
  `aria-label="Pilih anggota"`. Placed with
  `Obsidian.popover(pop, trigger)`: 6–8px below the trigger,
  flipping above when it would overflow. It holds the
  search, the list, and the footer, and opens on the Dark
  Luxe enter with items staggered at half a step, the way
  Select's list does.
- `.member-search`: the search, Input's `.inp` at 34px with
  the `search` icon in `muted` at the left and the
  placeholder "Cari anggota". Typing filters the list at
  once (name or role, case-insensitive, substring), so
  "des" finds Aulia the designer and "back" finds Bagas;
  clearing the search restores the full list. The search is
  the type-ahead: there is no letter-jump on the options
  because the search already owns typing.
- `.member-list`: the listbox, `role="listbox"` with an
  `aria-label` naming it ("Anggota tim"). At most eight
  members show before the list scrolls; a team bigger than
  that is searched, not scrolled.
- `.member-opt`: one member, builds on Menu's `.menu-item`,
  a 40px row, a leading 28px `.avatar`, the name in
  `type-label` `text` over the role in mono 11.5px `faint`
  ("Desain", "PM", "Backend"), and a trailing `check` in
  `accent` when picked. `.is-selected` is Select's
  treatment: the accent-tinted fill with an
  `item-hover-line` border. Hover takes `item-hover-fill`
  with an `item-hover-line` border.
- `.member-opt.is-disabled`: `muted` text, no hover state,
  skipped by the keyboard, never selectable. The reason it
  cannot be picked ("Cuti") sits in the trailing `.menu-n`
  slot in mono `faint`, the way a disabled Select option
  carries its reason. A disabled member still matches the
  search, it is visible and unpickable, never hidden.
- `.member-empty`: the no-match line, shown in the list area
  when the search matches nobody: one quiet line, mono
  12px `faint`, centred: "Tidak ada anggota yang cocok."
  The list never renders empty without saying so.
- `.member-foot`: the footer, a 1px `line` rule on top. It
  holds one `.btn-2.btn-sm` "Hapus" at the left and
  `.member-status` at the right (mono 12px `faint`,
  `role="status"`, "Anggota: Aulia" for the picked member,
  "Belum dipilih" while empty); "Hapus" clears the value to
  no member and stays open, the way DatePicker's "Hapus"
  does. Picking the member already selected leaves the
  value and closes.
- The pick rule is the one state no other popover owns in
  one place: one click picks, confirms, and closes, the
  same confirm shape as Select's option pick, morphing
  the trigger label to the name, swapping the avatar's hue
  and initials, and returning focus to the trigger. The
  search text clears on pick, so reopening always shows
  the full list.
- Error reuses Input's pattern (`.member-picker.is-err`
  puts an `error-line` border on the trigger, `.field-err`
  12px/600 `danger` in the fixed-height
  `.field-err-wrap`, cleared as soon as a member is
  picked), so the form never jumps. A disabled picker
  (`.member-picker.is-disabled`, `muted`, trigger
  `disabled`, reason in the note slot, "Terkunci · butuh
  paket tim") never opens.

**Motion:** the popover enters on Dark Luxe timing with
items staggered at half a step, the selected check pops on
Dark Luxe timing when the selection moves, the chev rotates
on Dark Luxe timing, and the trigger label morphs through
`.ml`; all four resolve instantly under
`prefers-reduced-motion: reduce`.

**Behaviour:** the consumer provides the members (id,
name, role, initials, hue, optional disabled reason), the
current value (a member id, or none), and the pick handler,
and owns the state after the change; the picker shows
state and never owns it. Down, Up, Enter, or Space on the
trigger opens the list; focus moves to the search field on
open and returns to the trigger on close. ArrowDown from
the search moves focus into the first visible option;
ArrowUp / ArrowDown move within the visible options
(disabled options skipped); Home / End jump to the first /
last visible option; Enter or Space picks the focused
option the way a click does; Escape closes without picking.
One list is open at a time; it closes on pick, outside
pointerdown, or Escape. The trigger keeps
`aria-expanded` in sync.

**Consumer provides:** the members, the current value (or
none), the pick handler, and an optional error message.
Member ids are stable: the selection and the keyboard
both key off them, and roles are the names the team uses
("Desain", "PM", "Backend", "Frontend", "QA"), never job
titles from an org chart. Hues are fixed per person and
kept everywhere Avatar appears: Aulia 42, Bagas 212,
Citra 330, Dimas 150, Kamu 48.

**Accessibility:** the trigger is a `<button type="button"
aria-haspopup="dialog" aria-expanded="false">`; the
popover is `role="dialog"` labelled by the field label
(`aria-labelledby`); the list is `role="listbox"`,
options are `role="option"` with `aria-selected` in sync,
disabled options carry `aria-disabled="true"`; avatars,
the chev, the search icon, and the check are
`aria-hidden="true"` because the name and role already
name the member in words, and a disabled member's reason
stays readable in its `.menu-n` slot. The status is a
`role="status"` live region, the value is announced
through the trigger label, and focus is `:focus-visible`
as a 2px solid `accent` outline at 2px offset around the
trigger, the search, and the focused option. Under
`prefers-reduced-motion: reduce` the enter, the stagger,
the pop, the rotation, and the morph resolve instantly
and focus still moves as above.

**Do not:** use for a short fixed list (that is Select:
a list that fits on sight needs no search); use for
picking more than one member (one member per field; a
multi-pick is Chip plus Menu, not this); use for a value
that is not a person (that is Select or ColorPicker);
hide a disabled member from the search (show it greyed
with its reason); render the list inline in the form (it
is a popover at `z-layer`); put gold on the trigger
except the open border and the selected check; treat the
placeholder as a value; or open two pickers at once.
