# Avatar

Initials on a per-person hue gradient — no photos.

- `.avatar` with `style="--h:<hue>"`: 24px circle, `hsl(h 72% 74%) → hsl(h 60% 52%)` at 135°, two initials 10px/800 in `on-gold`. 22px in selects (9px text), 28px in comment threads.
- Hues from the source: Aulia 42, Bagas 212, Citra 330, Dimas 150, “Kamu” (the current user) 48. Pick a fixed hue per person and keep it everywhere.
- `title` carries the full name; next to a name use `.t-owner` (avatar + `.t-name`, muted, ellipsis).

**Consumer provides:** initials (2 letters, uppercase), hue, full name.
