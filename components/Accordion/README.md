# Accordion

Collapsible content on the Honey Bubble curve: it opens slow and viscous, sharpening out of blur, children arriving one by one.

**The engine** (reusable for any disclosure):
- `.expand-grid-wrapper > .expand-grid-inner` — animates `grid-template-rows: 0fr → 1fr` with opacity and `filter: blur(var(--hb-blur)) → 0`; add `.is-open` to open. Visibility flips at the end of closing so hidden content is not focusable.
- `.expand-stagger-item` children with `style="--i:n"` rise 10px and un-blur, delayed `n × stagger`.
- Build the body only on first open; force a layout read (`getBoundingClientRect()`) before adding `.is-open`.

**Two triggers:**
- `.acc` list of `.acc-item.v-obsidian-item`; `.acc-head` full-width button (padding 12×14, 600) with a `chev` that rotates 90° on `--hb-ease-pop`; body `.acc-body` of `.acc-line`s (13px `text-soft`, gold 5px bullet).
- `.notion-toggle` — borderless inline toggle (“Aktivitas” in Space Grotesk + a count `Badge`) revealing an `.act-list` of `.act-item`s: accent dot, sentence, mono `faint` time (“20:58”, “Kemarin”).

**Consumer provides:** headings, bodies, `aria-expanded`/`aria-controls` wiring.
