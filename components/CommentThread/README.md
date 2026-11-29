# CommentThread

Discussion on a card: bubbles, likes, one level of replies, a composer.

- `ol.thread` / `ol.cm-replies` — 14px gaps. `li.cm` is a grid: 28px `Avatar` + `.cm-main`.
- `.cm-bubble.v-obsidian-item` (padding 10×12): `.cm-meta` — `<strong>` name 12.5px + mono 11px `faint` time — then the text (wraps anywhere).
- `.cm-actions` — `.link-btn`s (12px/600 `muted`, hover `gold-pale`): like = `heart` + rolling count, `aria-pressed`; pressed fills the heart and turns `accent`, and the icon pops at 1.4. Top-level comments also get “Balas”, which reveals a reply `.cm-form` in place.
- `.cm-form` — `.m-desc` (56–200px) + gold `.btn-sm` “Kirim” with the `send` icon. New comments appear with the gold glow; the header count `Badge` rolls and pops. The current user is “Kamu” (hue 48).

**Consumer provides:** comments `{name, initials, hue, time, text, likes, liked, replies}` and submit handlers.
