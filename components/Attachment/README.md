# Attachment

One file attached to a card, a panel, or a thread: a document, an
image, a sheet, an archive. It owns the file row — the kind tile,
the name, the size and date, the download and remove actions, and
the upload and failure states — and it is the content of the
"Lampiran" section that Tabs names but no component owned until
now. A list of attachments is a plain stack of these rows; a panel
with no files does not render the list at all and shows EmptyState
instead.

- `.attach-list`: the list, `role="list"`, rows stacked with an
  8px gap (`space-8`). One list per section, in the order the
  files were added, newest last. A long list pages with
  Pagination; there is no cap inside the list itself.
- `.attach`: one row — the item gradient, 1px `line` border,
  `radius-12`, padding 10×12, min-height 56px, gap 12px. Hover:
  `item-hover-line` + `item-hover-fill`. The row is not a link;
  only the name downloads.
- `.attach-ic`: the kind tile, 32px, `fill`, 1px `line-strong`,
  `radius-10`. It shows the file extension as mono 10px/700
  `muted`, uppercase, at most four letters ("PDF", "PNG",
  "XLSX", "ZIP"). The 17-icon set has no file icon, so the
  extension is the kind marker — no status hue, no gold, and
  the extension is never repeated as a coloured badge.
- `.attach-body`: the middle column, `min-width: 0`, gap 2px.
  `.attach-name` is `type-card-title` (14px/600) with ellipsis;
  when the file can be downloaded it is an `<a>` and the
  accessible name is the file name. `.attach-meta` is mono
  11.5px (`type-mono-meta`) in `faint`: "2,4 MB · 12 Nov ·
  Aulia" — size, short date, uploader, in that order, joined
  by middle dots.
- `.attach-actions`: trailing actions, `margin-left: auto`,
  gap 4px. Two 32px icon buttons (`radius-10`, `muted` icons):
  download uses the `arrow` icon rotated 90° (down), remove
  uses `trash`. Hover on a button shows `fill-hover`; hover on
  remove turns its icon `danger`. Both buttons carry the file
  name in their label ("Unduh Ringkasan riset pengguna.pdf",
  "Hapus Ringkasan riset pengguna.pdf").
- `.attach.is-uploading`: the row while a file is still going
  up. The meta line becomes "Mengunggah · 62%" in `muted`
  and a ProgressBar (`.progress`, 4px gold track) runs under
  the body, spanning the body width, with `role="progressbar"`
  and `aria-valuenow` kept in sync. The actions collapse to a
  single cancel button (`x`, "Batalkan unggahan"). The row
  enters with `Obsidian.appear` and becomes a finished row
  when the upload completes.
- `.attach.is-failed`: the row after a failed upload. Border
  `error-line`, no halo, and the meta line is replaced by
  `.attach-err` (12px/600 `danger`): "Gagal diunggah." A quiet
  secondary button "Coba lagi" restarts the upload; remove
  stays available. The error names the state in words, so the
  row reads without colour.
- `.attach-add`: the add control under the list — a full-width
  40px button, 1px dashed `line-chip` border, `radius-12`,
  `muted` label with a leading `plus` icon: "Tambah lampiran".
  Hover: border `item-hover-line`, label `text`. It opens the
  file picker; the picked file appears as an uploading row.

**Behaviour:** download is a plain link (`<a download>`); the
consumer owns the file URL. Remove runs `Obsidian.vanish` on
the row, then removes it, and the panel shows the toast
"Lampiran dihapus". Adding a file appends an uploading row at
the end of the list; its progress bar fills on Honey Bubble
timing (`--hb-dur` / `--hb-ease`) and the row settles into a
finished row at 100%. Cancelling an upload removes the row
the same way. Retrying a failed row returns it to the
uploading state with the progress bar reset to 0.

**Consumer provides:** the files `{name, size, date, uploader,
url}`, in display order; the download URL per file; the remove
handler (which also owns the toast); the upload handler that
reports progress and failure; and the file picker behind the
add button. The consumer also owns the size formatting
("2,4 MB", "640 KB") and the short date ("12 Nov").

**Accessibility:** the list is `role="list"` and each row
`role="listitem"`; the name link, the download button, and the
remove button are all reachable by keyboard and each is
labelled with the file name, so a screen reader never
announces a bare "Unduh" or "Hapus". The tile extension is
`aria-hidden="true"` because the name already carries the
extension. Upload progress is announced through the
`progressbar` role and the progressive label, not a live
region. Under `prefers-reduced-motion: reduce` the progress
width transition and the row enter resolve instantly through
the same variables.

**Do not:** use for an image that needs a visual preview
(that is Cover); use for a file that is only a link to
somewhere else (that is a plain link in the body copy); put a
status hue or gold on the kind tile; make the whole row the
download control (only the name downloads, so the remove
button stays reachable); show the extension twice (tile and
name is enough); hide remove behind a menu; or render an
empty list — no files means EmptyState, not an empty box.
