# DatePicker

A month grid in a popover, opened from a `.date-btn` field.

- Panel `.menu.cal.v-obsidian-surface` — 292px wide, padding 12, `role=dialog`, `aria-label="Pilih tanggal"`.
- `.cal-head` — two 30px `.btn-2.icon-btn.cal-nav` chevrons (the left one `.flip`) around `.cal-title` (Space Grotesk 14/600, a `.ml` that morphs “November 2026” → “Desember 2026”).
- `.cal-dow` — Sen Sel Rab Kam Jum Sab Min, mono 10.5px `faint`. Weeks start Monday.
- `.cal-body` (222px) → `.cal-grid` 7×6 of `.cal-day` (`.no-swell`, `radius-10`, 13px/600). `.is-out` = other month (`faint`, 500), `.is-today` = `focus-line` ring + `gold-pale` text, `.is-selected` = gold gradient + `on-gold`. Changing month slides the old grid out 14px and blurs the new one in.
- `.cal-foot` — `.btn-2.btn-sm` “Hari ini” and “Hapus”.
- Trigger `.inp.date-btn` — `cal` icon + `.ml` label; `.is-empty` shows “Pilih tanggal” in `faint`; a picked date reads in Indonesian long form (“Sen, 10 November 2026”). Short dates elsewhere: “10 Nov”.

**Consumer provides:** the current value and the pick handler.
