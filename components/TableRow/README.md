# TableRow

The Tabel view: the same cards as dense rows, Notion-style.

- Container `.tbl.v-obsidian-surface` (padding 10, 6px gap). Header `.thead.tgrid` — mono 10.5px, .12em tracking, `faint`, UPPERCASE: KARTU · STATUS · LABEL · TENGGAT · PEMILIK.
- Row `.trow.tgrid.v-obsidian-item` (padding 10×14, clickable, `tabindex=0`): `.row-title` (600, one line, ellipsis) · `StatusPill` as `.status-btn` (opens the move menu) · `.tags` · `.t-due` (mono 12px muted) · `.t-owner` (`Avatar` + name).
- Grid `minmax(0,2.4fr) 150px minmax(0,1.5fr) 80px 150px`, 14px gap. Under 900px the due column drops; under 760px only title + status remain and the header hides.
- Rows enter staggered (`stagger` ≈ 43ms each) when the view opens; a moved row flashes its new status tone.

**Consumer provides:** the same card data the board uses.
