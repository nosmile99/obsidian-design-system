# Dropzone

One place to add files to a card, a panel, or a thread by dropping
them or picking them from the file picker, for the one moment the
question is "file apa saja yang dilampirkan": the documents for a
card, the screenshots for a bug report, the sheets for a sprint.
It owns the drop surface — the dashed area, the drag-over state,
the type and size limits, and the count of what was received —
and the files it receives land as Attachment rows below it. A list
of attachments is Attachment's list; a panel with no files shows
the zone alone, never an empty list.

- `.dropzone`: the drop surface — 1px dashed `line-chip` border,
  `radius-12`, `fill` ground, padding 20px, min-height 132px,
  content centred with an 8px gap. It is a `<div>` with
  `role="button"` and `tabindex="0"`, labelled "Jatuhkan file di
  sini atau tekan Enter untuk memilih file", wrapping a hidden
  `<input type="file" multiple>`. Clicking anywhere on it, or
  pressing Enter or Space while it holds focus, opens the file
  picker; dropping files on it takes them the same way. Hover:
  border `item-hover-line`, label `text`.
- `.drop-ic`: the icon tile, 40px, `fill`, 1px `line-strong`,
  `radius-10`, the `plus` icon at 20px in `muted`. The 17-icon
  set has no upload icon, so the plus is the mark — the same
  plus as Attachment's add button, not a new drawing.
- `.drop-title`: `type-label` 600 in `text` — "Seret file ke
  sini". `.drop-hint`: mono 12px `faint` — the accepted types
  and the per-file limit, in words: "PDF, PNG, JPG · maks 10 MB
  per file". The limits are stated on the surface, not discovered
  by trial. `.drop-pick` is a quiet `.btn-2.btn-sm` "Pilih file"
  at the bottom of the zone, for the click that does not drag.
- `.dropzone.is-over`: the drag-over state, while a drag hovers
  the zone. The border turns solid `focus-line` and the ground
  takes `item-hover-fill`; the icon tile takes the gold gradient
  with the plus in `on-gold`, gold as light on the one moment
  the drop is invited, and the hint swaps to `.drop-over`
  ("Lepaskan untuk mengunggah", mono 12px `gold-pale`). The
  change runs on Dark Luxe timing. A drag that leaves without
  dropping returns the zone to rest, and a drop on a disabled
  zone is ignored.
- `.drop-list`: the received files, Attachment's `.attach-list`
  reused, not redrawn — a stack of `.attach` rows with an 8px
  gap, newest last. A dropped or picked file appears at once as
  an `.attach.is-uploading` row with its ProgressBar, enters with
  `Obsidian.appear`, and settles into a finished row at 100%;
  cancelling removes it the way Attachment's cancel does. The
  zone never renders the rows itself; it hands the files to the
  list.
- `.drop-status`: the line under the zone, mono 12px `faint`,
  `role="status"` — "Belum ada file" while empty, "2 file ·
  3,0 MB" once files land, "1 diterima · 1 ditolak" when a drop
  is partly refused. The count and the total size are the whole
  summary; the rows carry the names.
- Validation is per file, at the moment it arrives. A file whose
  type is not accepted is refused with "Catatan.txt bukan jenis
  yang diterima."; a file over the limit with "Ringkasan.pdf
  terlalu besar (maks 10 MB).". The accepted files still land;
  only the refused ones are named. The refusal reuses Input's
  pattern (`.dropzone.is-err` puts an `error-line` border on the
  zone with the 3px halo, `.field-err` 12px/600 `danger` in the
  fixed-height `.field-err-wrap`, cleared as soon as a file is
  accepted), so the form never jumps. The consumer sets the
  accepted types and the per-file limit; the preview's are PDF,
  PNG, JPG and 10 MB.
- `.drop-compact`: the dense variant for a narrow panel or a side
  sheet — min-height 64px, one row: a 32px icon tile, the title
  and hint stacked at the left, the "Pilih file" button at the
  right. It drops the same way; only the shape is smaller.
- A disabled zone (`.dropzone.is-disabled`, `muted`, reason in
  the note slot, "Terkunci · butuh paket tim") never opens the
  picker and ignores drops. Error and disabled never appear
  together; a zone that cannot take files says so in the note
  slot, not as an error.

**Motion:** the drag-over change, the hint swap, and the row
enter run on Dark Luxe timing; a received row's progress fills
on Honey Bubble timing (`--hb-dur` / `--hb-ease`). All resolve
instantly under `prefers-reduced-motion: reduce`.

**Behaviour:** the consumer provides the accepted types, the
per-file size limit, and the upload handler that reports
progress and failure, and owns the files after they arrive;
the zone shows state and never owns it. Files arrive in the
order they were dropped or picked; the same file dropped twice
lands twice, because two copies are two files, not a duplicate
— TagInput's duplicate rule does not apply here. The hidden
input is reset after every pick so the same file can be picked
again. One zone feeds one list.

**Consumer provides:** the accepted types and the per-file size
limit (stated in the hint), the upload handler, and the remove
handler behind each row. The consumer also owns the size
formatting ("2,4 MB", "640 KB") and the short date ("12 Nov").

**Accessibility:** the zone is a `role="button"` with an
`aria-label` naming both ways in ("Jatuhkan file di sini atau
tekan Enter untuk memilih file"); Enter and Space open the
picker the way a click does, and the "Pilih file" button is a
real `<button>` for the same action. The status is a
`role="status"` live region and a refusal is announced through
it as well as shown in the error line; the `plus` icon is
`aria-hidden="true"` because the title already names the
action in words. Focus is `:focus-visible` as a 2px solid
`accent` outline at 2px offset around the zone and the pick
button. Under `prefers-reduced-motion: reduce` the drag-over
change, the hint swap, and the row enter resolve instantly and
focus still moves as above.

**Do not:** use for picking one value from a fixed list (that is
Select); use for an image that needs a visual preview (that is
Cover); use for a file that is only a link to somewhere else
(that is a plain link in the body copy); put gold on the zone
at rest (gold appears only while a drag hovers it); hide the
type or size limits (state them in the hint); refuse a whole
drop because one file is wrong (take the good files, name the
refused ones); or render an empty list — no files means the
zone alone, not an empty box.
