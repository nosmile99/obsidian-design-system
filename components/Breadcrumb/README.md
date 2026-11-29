# Breadcrumb

A path back: the quiet trail of where this view sits inside the
workspace — Beranda / Proyek / Sprint 14 / Kartu. It exists so a
panel, a settings page, or a deep card view can say where it lives
without a page title doing the job twice. TopBar already carries
a single `.crumb` ("/ sprint-14"); that is a label, not
navigation. Breadcrumb owns the full path: every level a link
except the one you are on.

- `.crumbs` — the ordered list (`<ol>` inside `<nav
  aria-label="Breadcrumb">`). A flex row with 8px gaps, mono
  12px, items vertically centred, never wrapping to a second
  line. One breadcrumb per view, placed above the panel title,
  never inside a card.
- `.crumb-link` — a link to an ancestor level. `muted`, no
  underline; on hover it brightens to `text`. Never gold — a
  breadcrumb is quiet navigation, gold is reserved for actions.
- `.crumb-sep` — the separator between levels: a "/" in `faint`,
  `aria-hidden="true"`. The slash matches the TopBar crumb, so
  the two read as one pattern.
- `.crumb-current` — the page you are on: plain text, `text`,
  weight 600, with `aria-current="page"`. Never a link, never
  truncated by the collapse rule.
- `.crumb-more` — the collapse control: a small button showing
  "…" (`faint`, `radius-8`, `fill` on hover) that reveals the
  hidden middle levels in place. Shown only when the path is
  long; the first level and the last two levels are never
  collapsed.

**Collapsing:** when a path has more than four levels, keep the
first level and the last two, and collapse the rest behind
`.crumb-more`. Expanding replaces the button with the hidden
links; the control navigates nowhere. On narrow screens the
current page label truncates with an ellipsis instead of the
trail wrapping.

**Consumer provides:** the ordered list of levels (label and
href for ancestors, plain label for the current page) and the
expand behaviour for `.crumb-more` when the path is collapsed.
The component is markup plus scoped styles; no bundle.js
behaviour.

**Accessibility:** `<nav aria-label="Breadcrumb">` with an
`<ol>`; separators `aria-hidden`; the current page carries
`aria-current="page"`; the collapse button has
`aria-label="Tampilkan semua level"` and is replaced by the
hidden links when used, so it carries no expanded state. A
screen reader announces the levels and "halaman saat ini" — the
separators are never announced.

**Do not:** use a breadcrumb as a tab bar or a menu (that is
SegmentedControl or Menu), make the current page a link,
collapse the first or the last two levels, put more than one
breadcrumb on a view, or use gold anywhere in it.
