/* Obsidian — motion runtime (vanilla, no dependencies). Assigns window.Obsidian.
   Every duration, easing, blur and swell is read fresh from the CSS custom properties in bundle.css,
   so changing a preset there changes every timer here. */
(function () {
  'use strict';
  var root = document.documentElement;
  var h = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); };
  var done = function (a) { return a.finished.catch(function () {}); };

  /* ---- preset reader ---- */
  function motion() {
    var cs = getComputedStyle(root);
    var g = function (n) { return cs.getPropertyValue(n).trim(); };
    var ms = function (n) { var v = g(n); if (v.endsWith('ms')) return parseFloat(v); if (v.endsWith('s')) return parseFloat(v) * 1000; return parseFloat(v) || 0; };
    var num = function (n) { return parseFloat(g(n)) || 0; };
    var sp = num('--speed-multiplier') || 1;
    var dur = Math.max(1, ms('--hb-dur'));
    return {
      dur: dur, moved: Math.max(1, dur * num('--hb-moved-k')), stagger: dur * num('--hb-stagger-k'),
      blur: g('--hb-blur') || '0px', swell: num('--hb-swell') || 1,
      ease: g('--hb-ease'), pop: g('--hb-ease-pop'), soft: g('--hb-ease-soft'),
      dlDur: Math.max(1, ms('--dl-dur') * sp), enter: Math.max(1, ms('--dl-enter') * sp), exit: Math.max(1, ms('--dl-exit') * sp),
      dlEase: g('--v-ease'), exitEase: g('--dl-exit-ease'),
      toastHold: ms('--toast-hold'), confirmHold: ms('--confirm-hold')
    };
  }

  var GLOW = '0 0 25px rgba(229,193,88,.5)', GLOW0 = '0 0 0 rgba(229,193,88,0)';

  /* appear: scale .92 + rise 10px + blur → sharp. kind 'hb' (Honey Bubble) or 'dl' (Dark Luxe enter). */
  function appear(el, o) {
    o = o || {}; var delay = o.delay || 0, kind = o.kind || 'hb', glow = o.glow !== false;
    var t = motion(); var d = kind === 'hb' ? t.dur : t.enter; var ease = kind === 'hb' ? t.ease : t.dlEase;
    var tf = glow
      ? [{ transform: 'scale(.92) translateY(-10px)', boxShadow: GLOW }, { transform: 'scale(1) translateY(0)', boxShadow: GLOW0 }]
      : [{ transform: 'scale(.92) translateY(-10px)' }, { transform: 'scale(1) translateY(0)' }];
    var a = el.animate(tf, { duration: d, delay: delay, easing: ease, fill: 'backwards' });
    var b = el.animate([{ opacity: 0, filter: 'blur(' + t.blur + ')' }, { opacity: 1, filter: 'blur(0px)' }], { duration: d, delay: delay, easing: t.soft, fill: 'backwards' });
    return Promise.all([done(a), done(b)]);
  }

  /* vanish: scale .9 + drift, blur out. remove:false keeps the node. */
  function vanish(el, o) {
    o = o || {}; var kind = o.kind || 'hb', remove = o.remove !== false, dir = o.dir == null ? -16 : o.dir;
    var t = motion(); var d = kind === 'hb' ? t.dur : t.exit;
    var a = el.animate([{ transform: 'scale(1) translateX(0)' }, { transform: 'scale(.9) translateX(' + dir + 'px)' }], { duration: d, easing: t.exitEase, fill: 'forwards' });
    var b = el.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(' + t.blur + ')' }], { duration: d, easing: t.exitEase, fill: 'forwards' });
    return Promise.all([done(a), done(b)]).then(function () { if (remove) el.remove(); });
  }

  /* toggleShown: show/hide with enter/exit, safe against rapid toggling. */
  function toggleShown(el, on) {
    if (el._on === undefined) el._on = !el.hidden;
    if (el._on === on) return;
    el._on = on; var tk = el._tk = (el._tk || 0) + 1;
    el.getAnimations().forEach(function (a) { a.cancel(); });
    if (on) { el.hidden = false; appear(el, { kind: 'dl', glow: false }); }
    else vanish(el, { kind: 'dl', remove: false, dir: 0 }).then(function () { if (el._tk === tk) { el.hidden = true; el.getAnimations().forEach(function (a) { a.cancel(); }); } });
  }

  /* pop: swell fast, wobble back. For counts and badges that changed. */
  function pop(el, delay, scale) {
    var t = motion(); if (!el.getClientRects().length) return;
    el._pop && el._pop.cancel();
    el._pop = el.animate([
      { transform: 'scale(1)', easing: t.soft },
      { transform: 'scale(' + (scale || 1.28) + ')', offset: .25, easing: t.pop },
      { transform: 'scale(1)' }
    ], { duration: t.moved, delay: delay || 0, easing: 'linear' });
  }

  /* morph: morphing label. host = .ml; old text blurs out, new blurs in, width eases. */
  function morph(host, text, animate) {
    var cur = host.querySelector('.ml-cur:not(.ml-old)');
    if (!cur) { cur = h('span', 'ml-cur'); host.appendChild(cur); }
    if (cur.textContent === text) return;
    if (animate === false || !host.getClientRects().length) { cur.textContent = text; return; }
    var t = motion(); var w0 = host.offsetWidth;
    var next = h('span', 'ml-cur'); next.textContent = text;
    cur.classList.add('ml-old'); host.appendChild(next);
    var w1 = host.offsetWidth;
    vanish(cur, { kind: 'dl', dir: -6 }); appear(next, { kind: 'dl', glow: false });
    if (Math.abs(w1 - w0) > .5) host.animate([{ width: w0 + 'px' }, { width: w1 + 'px' }], { duration: t.enter, easing: t.dlEase });
  }

  /* FLIP: snap(els) before a DOM change, play(map) after. Transform only, never blur. */
  function snap(els) {
    var m = new Map();
    Array.prototype.forEach.call(els, function (el) { if (el.isConnected && !el.hidden) m.set(el, el.getBoundingClientRect()); });
    m.forEach(function (_, el) { el._flip && el._flip.cancel(); });
    return m;
  }
  function play(m, o) {
    o = o || {}; var t = motion(); var sk = new Set(o.skip || []);
    m.forEach(function (first, el) {
      if (sk.has(el) || !el.isConnected || el.hidden) return;
      var last = el.getBoundingClientRect(); var dx = first.left - last.left, dy = first.top - last.top;
      if (Math.abs(dx) < .5 && Math.abs(dy) < .5) return;
      el._flip = el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }], { duration: o.dur || t.dur, easing: o.ease || t.ease });
    });
  }

  /* Roller: one column per digit, exactly one digit tall at rest. */
  function Roller(host) {
    var self = { host: host, cols: [], v: 0 }; var LH = 1.2;
    var digitsOf = function (n) { return String(Math.max(0, Math.floor(n))).split('').map(Number); };
    var setPos = function (strip, d) { strip.style.transform = 'translateY(' + (-(d + 1) * LH) + 'em)'; };
    function colEl(d) {
      var el = h('span', 'rl-col'), strip = h('span', 'rl-strip');
      [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(function (x) { strip.appendChild(h('i', '', String(x))); });
      setPos(strip, d); el.appendChild(strip); return { el: el, strip: strip, d: d };
    }
    self.reset = function () { host.textContent = ''; var c = colEl(0); host.appendChild(c.el); self.cols = [c]; self.v = 0; };
    self.set = function (n, o) {
      var delay = (o && o.delay) || 0; var nd = digitsOf(n); var t = motion();
      if (!self.cols.length) self.reset();
      host.setAttribute('aria-label', String(n));
      if (!host.getClientRects().length) { host.textContent = ''; self.cols = nd.map(function (d) { var c = colEl(d); host.appendChild(c.el); return c; }); self.v = n; return; }
      if (n === self.v && self.cols.length === nd.length) return;
      self.v = n;
      while (self.cols.length > nd.length) {
        (function () {
          var c = self.cols.shift(); var w = c.el.getBoundingClientRect().width;
          var a = c.el.animate([{ width: w + 'px', opacity: 1, transform: 'scale(1)' }, { width: '0px', opacity: 0, transform: 'scale(.6)' }], { duration: t.dur, delay: delay, easing: t.soft, fill: 'forwards' });
          a.finished.then(function () { c.el.remove(); }).catch(function () { c.el.remove(); });
        })();
      }
      while (self.cols.length < nd.length) {
        var c = colEl(0); c.isNew = true;
        host.insertBefore(c.el, self.cols[0] ? self.cols[0].el : null); self.cols.unshift(c);
        c.el.animate([{ width: '0px', opacity: 0, transform: 'scale(.6)' }, { width: '1ch', opacity: 1, transform: 'scale(1)' }], { duration: t.dur, delay: delay, easing: t.soft, fill: 'backwards' });
      }
      self.cols.forEach(function (c, i) {
        var to = nd[i]; if (c.d === to && !c.isNew) return;
        var from = (-(c.d + 1) * LH) + 'em';
        if (c.anim) { from = new DOMMatrix(getComputedStyle(c.strip).transform).m42 + 'px'; c.anim.cancel(); }
        c.anim = c.strip.animate([{ transform: 'translateY(' + from + ')' }, { transform: 'translateY(' + (-(to + 1) * LH) + 'em)' }], { duration: t.dur, delay: delay, easing: t.pop, fill: 'backwards' });
        c.d = to; c.isNew = false; setPos(c.strip, to);
      });
    };
    self.reset();
    return self;
  }

  /* grow: auto-growing textarea, eased, capped by CSS max-height. Installed globally below. */
  function grow(ta) {
    if (!ta.getClientRects().length) return;
    ta._g && ta._g.cancel();
    var cs = getComputedStyle(ta); var min = parseFloat(cs.minHeight) || 0; var max = parseFloat(cs.maxHeight) || Infinity;
    var h0 = ta.getBoundingClientRect().height; ta.style.height = 'auto';
    var need = ta.scrollHeight + (ta.offsetHeight - ta.clientHeight); var h1 = Math.max(min, Math.min(need, max));
    ta.style.height = h1 + 'px'; ta.style.overflowY = need > max ? 'auto' : 'hidden';
    if (Math.abs(h1 - h0) > 1) { var t = motion(); ta._g = ta.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: t.dlDur, easing: t.dlEase }); }
  }
  document.addEventListener('input', function (e) { if (e.target.tagName === 'TEXTAREA') grow(e.target); });

  /* toast: one at a time; a new one replaces the old. tone = any CSS color for the dot. */
  var activeToast = null;
  function toast(msg, tone) {
    var t = motion(); var box = document.getElementById('toasts');
    if (!box) { box = h('div', 'toasts'); box.id = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    var el = h('div', 'toast v-obsidian-surface', '<span class="dot" style="background:' + (tone || 'var(--accent)') + '"></span><span>' + esc(msg) + '</span>');
    el.setAttribute('role', 'status');
    if (activeToast) { var old = activeToast; clearTimeout(old._t); vanish(old, { kind: 'dl', dir: 0 }); }
    box.appendChild(el); appear(el, { kind: 'dl', glow: false }); activeToast = el;
    el._t = setTimeout(function () { if (activeToast === el) activeToast = null; vanish(el, { kind: 'dl', dir: 0 }); }, t.toastHold);
    return el;
  }

  /* segmented: wires a .seg (lens + ink). onChange(index, button). */
  function segmented(el, onChange) {
    var lens = el.querySelector('.seg-lens'), ink = el.querySelector('.seg-ink');
    var btns = Array.prototype.filter.call(el.children, function (c) { return c.classList.contains('seg-btn'); });
    var inks = ink ? Array.prototype.slice.call(ink.querySelectorAll('.seg-btn')) : [];
    var pos = null, raf = 0;
    function paint() {
      if (!ink) return;
      var sb = el.getBoundingClientRect(); var ox = sb.left + el.clientLeft, oy = sb.top + el.clientTop;
      var lr = lens.getBoundingClientRect(); var W = el.clientWidth, H = el.clientHeight;
      var l = Math.max(0, lr.left - ox), r = Math.max(0, W - (lr.right - ox)), tp = Math.max(0, lr.top - oy), b = Math.max(0, H - (lr.bottom - oy));
      ink.style.clipPath = 'inset(' + tp + 'px ' + r + 'px ' + b + 'px ' + l + 'px round 10px)';
    }
    function track(a) { cancelAnimationFrame(raf); var loop = function () { paint(); if (a.playState === 'running' || a.playState === 'pending') raf = requestAnimationFrame(loop); else paint(); }; loop(); }
    function place(btn, animate) {
      var sb = el.getBoundingClientRect(); var ox = sb.left + el.clientLeft; var r = btn.getBoundingClientRect();
      var to = { left: r.left - ox, width: r.width }; var from = pos || to; pos = to;
      lens.style.left = to.left + 'px'; lens.style.width = to.width + 'px';
      if (animate && (from.left !== to.left || from.width !== to.width)) { var t = motion(); track(lens.animate([{ left: from.left + 'px', width: from.width + 'px' }, { left: to.left + 'px', width: to.width + 'px' }], { duration: t.dur, easing: t.ease })); }
      else paint();
    }
    var cur = function () { return btns.find(function (b) { return b.classList.contains('is-selected'); }) || btns[0]; };
    function select(i) {
      btns.forEach(function (b, k) { b.classList.toggle('is-selected', k === i); b.setAttribute('aria-selected', k === i); });
      place(btns[i], true); onChange && onChange(i, btns[i]);
    }
    var press = function (b, on) { var i = btns.indexOf(b); if (i < 0) return; b.classList.toggle('is-pressed', on); inks[i] && inks[i].classList.toggle('is-pressed', on); };
    el.addEventListener('pointerdown', function (e) { var b = e.target.closest('.seg-btn'); if (b) press(b, true); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { el.addEventListener(ev, function () { btns.forEach(function (b) { press(b, false); }); }); });
    el.addEventListener('click', function (e) { var b = e.target.closest('.seg-btn'); var i = btns.indexOf(b); if (i >= 0 && !b.classList.contains('is-selected')) select(i); });
    place(cur(), false);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(cur(), false); });
    if (window.ResizeObserver) new ResizeObserver(function () { place(cur(), false); }).observe(el);
    return { select: select };
  }

  /* popover: mount a .menu next to an anchor (flips above when it would overflow) and appear it. */
  function popover(m, anchor, o) {
    o = o || {}; var gap = o.gap == null ? 6 : o.gap;
    if (o.minWidth) m.style.minWidth = o.minWidth + 'px';
    (o.layer || document.body).appendChild(m);
    var r = anchor.getBoundingClientRect(); var mw = m.offsetWidth, mh = m.offsetHeight;
    m.style.left = Math.min(Math.max(8, r.left), innerWidth - mw - 8) + 'px';
    m.style.top = (r.bottom + gap + mh > innerHeight - 8 ? Math.max(8, r.top - mh - gap) : r.bottom + gap) + 'px';
    appear(m, { kind: 'dl', glow: false });
    var t = motion();
    Array.prototype.forEach.call(m.querySelectorAll('.menu-item'), function (b, i) { appear(b, { kind: 'dl', glow: false, delay: i * t.stagger / 2 }); });
    return m;
  }

  /* icons: the 17-symbol sprite (24px grid, 2px round stroke, currentColor). Injected once. */
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
    '<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>' +
    '<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></symbol>' +
    '<symbol id="i-checksq" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></symbol>' +
    '<symbol id="i-msg" viewBox="0 0 24 24"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H11l-4.5 3.5V16.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></symbol>' +
    '<symbol id="i-grip" viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></g></symbol>' +
    '<symbol id="i-chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>' +
    '<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5"/></symbol>' +
    '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M3.5 12.5V5.5a2 2 0 0 1 2-2h7l8 8-9 9z"/><circle cx="8.5" cy="8.5" r="1.2"/></symbol>' +
    '<symbol id="i-status" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></symbol>' +
    '<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>' +
    '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></symbol>' +
    '<symbol id="i-send" viewBox="0 0 24 24"><path d="M4 12l16-7-6 15-2.5-6z"/></symbol>' +
    '</svg>';
  function installIcons() {
    if (document.getElementById('ob-sprite')) return;
    var d = document.createElement('div'); d.innerHTML = SPRITE; var s = d.firstChild; s.id = 'ob-sprite';
    document.body.insertBefore(s, document.body.firstChild);
  }
  if (document.body) installIcons(); else document.addEventListener('DOMContentLoaded', installIcons);
  var icon = function (n, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };

  window.Obsidian = Object.assign(window.Obsidian || {}, {
    motion: motion, appear: appear, vanish: vanish, toggleShown: toggleShown, pop: pop, morph: morph,
    snap: snap, play: play, Roller: Roller, grow: grow, toast: toast, segmented: segmented, popover: popover,
    icon: icon, installIcons: installIcons, esc: esc, el: h
  });
})();
