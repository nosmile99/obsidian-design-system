# Checklist

Sub-tasks inside the card modal, with a running count and progress bar.

- `.m-sec` wrapper → `.ck-head` (`m-lab` “Checklist” + `.ck-count`, mono 12px muted, a morphing “3/5”) → `.ck-bar > i` (4px gold bar) → `.ck-list` → `.ck-add` form.
- Row `.ck` (padding 6×8, `radius-10`, `fill` on hover): `.ck-box` 20px checkbox (`role=checkbox`, 1.5px accent-50% border, `radius-6`; on → gold gradient with an `on-gold` check that pops in on `--hb-ease-pop`), `.ck-t` text, `.ck-x` delete (faint → `danger` on hover).
- Done: `.is-done` turns the text `faint` and draws a 1.5px strike that grows left-to-right.
- `.ck-add` — 34px input (`fill`, `line-strong`, `radius-10`, focus `focus-line`) + `.btn-2.btn-sm` “Tambah”. New rows appear; removed rows vanish while siblings FLIP up.

**Consumer provides:** items `{t, d}` and persistence. The card's meta row and bar mirror the same count.
