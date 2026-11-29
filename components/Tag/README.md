# Tag

Label tags on cards, rows and the modal: a tone at 14% fill, 30% border and full-strength text.

- `.tag` + a tone class: `tone-dev` (`label-dev`), `tone-desain`, `tone-riset`, `tone-konten`, `tone-docs`. 20px tall, padding 0 8px, `radius-8`, 11px/700, letter-spacing .01em.
- The tint and border are `color-mix()` of `--tone`, so any color token can be a tone: `style="--tone:var(--status-doing)"`.
- Wrap groups in `.tags` (6px gap; hides itself when empty).

**Consumer provides:** the label word (one word, Title case in Indonesian: “Desain”, “Riset”) and its tone. Five label tones exist; don't invent a sixth without adding a `label-*` token.
