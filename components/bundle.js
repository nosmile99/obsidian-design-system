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

  /* ---- post-adoption components (bundle catch-up 2026-11-17: v1.1.0–v1.15.0) ---- */

  /* tabs: wire one .tabs tablist (click + arrows + Home/End). onChange(index, tab). */
  function tabs(el, onChange) {
    var list = Array.prototype.slice.call(el.querySelectorAll('.tab'));
    function select(tab) {
      if (tab.getAttribute('aria-disabled') === 'true') return;
      list.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      onChange && onChange(list.indexOf(tab), tab);
    }
    list.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = list[(i + 1) % list.length];
        if (e.key === 'ArrowLeft') next = list[(i - 1 + list.length) % list.length];
        if (e.key === 'Home') next = list[0];
        if (e.key === 'End') next = list[list.length - 1];
        if (next) { e.preventDefault(); select(next); next.focus(); }
      });
    });
    return { select: function (i) { if (list[i]) select(list[i]); } };
  }

  /* progress: set a .progress bar to pct (0-100); keeps aria-valuenow in sync. */
  function progress(el, pct) {
    var p = Math.max(0, Math.min(100, pct));
    var fill = el.querySelector('.progress-fill');
    if (fill) fill.style.width = p + '%';
    el.setAttribute('aria-valuenow', String(p));
    return p;
  }

  /* pagination: render a .pagination nav from its data-total/current/size/count
     attributes (folded window of at most 7 page numbers). onPage(page) on change. */
  function pagination(nav, onPage) {
    var total = parseInt(nav.getAttribute('data-total'), 10);
    var size = parseInt(nav.getAttribute('data-size'), 10);
    var count = parseInt(nav.getAttribute('data-count'), 10);
    var current = parseInt(nav.getAttribute('data-current'), 10);
    var status = nav.querySelector('.page-status');
    var list = nav.querySelector('.page-list');
    function windowPages(t, c) {
      if (t <= 7) { var all = []; for (var i = 1; i <= t; i++) all.push(i); return all; }
      var keep = [1, t, c - 1, c, c + 1]
        .filter(function (n) { return n >= 1 && n <= t; })
        .filter(function (n, i, a) { return a.indexOf(n) === i; });
      keep.sort(function (a, b) { return a - b; });
      var out = [], prev = 0;
      keep.forEach(function (n) { if (n - prev > 1) out.push('\u2026'); out.push(n); prev = n; });
      return out;
    }
    function chev(left) {
      return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
        (left ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg>';
    }
    function render() {
      var from = (current - 1) * size + 1;
      var to = Math.min(current * size, count);
      if (status) status.textContent = 'Menampilkan ' + from + '\u2013' + to + ' dari ' + count + ' kartu';
      list.innerHTML = '';
      function item(cls, label, page, disabled, isCurrent) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button'; b.className = cls; b.innerHTML = label;
        if (isCurrent) b.setAttribute('aria-current', 'page');
        if (disabled) b.disabled = true;
        b.setAttribute('aria-label', page ? 'Halaman ' + page : label);
        if (page && !isCurrent) b.addEventListener('click', function () { current = page; nav.setAttribute('data-current', String(page)); render(); onPage && onPage(page); });
        li.appendChild(b); list.appendChild(li);
      }
      item('page-btn page-prev', chev(true), current - 1, current === 1, false);
      windowPages(total, current).forEach(function (p) {
        if (p === '\u2026') {
          var li = document.createElement('li');
          li.className = 'page-ellipsis'; li.setAttribute('aria-hidden', 'true'); li.textContent = '\u2026';
          list.appendChild(li);
        } else {
          item('page-btn', String(p), p, false, p === current);
        }
      });
      item('page-btn page-next', chev(false), current + 1, current === total, false);
      list.querySelector('.page-prev').setAttribute('aria-label', 'Halaman sebelumnya');
      list.querySelector('.page-next').setAttribute('aria-label', 'Halaman berikutnya');
    }
    render();
    return { render: render, current: function () { return current; } };
  }

  /* select: combobox on a .select root. cfg = { value, options: [{ group, items: [{ v, label,
     lead (HTML), disabled, note }] }], onPick(value, option) }. Renders the list,
     flips above when it would overflow, arrow/Home/End navigation, type-ahead, Escape. */
  var SELECT_CHECK = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function select(root, cfg) {
    var sel = { root: root, value: cfg.value, options: cfg.options || [] };
    var trigger = root.querySelector('.sel-trigger');
    var list = root.querySelector('.sel-list');
    var openSel = null, typeBuf = '', typeTimer = null;
    function flatOptions() {
      var out = [];
      sel.options.forEach(function (g) { g.items.forEach(function (o) { out.push(o); }); });
      return out;
    }
    function renderList() {
      var i = 0, html = '';
      sel.options.forEach(function (g, gi) {
        if (g.group) {
          html += '<div class="sel-group" role="group" aria-labelledby="gh-' + root.id + '-' + gi + '">'
            + '<p class="sel-group-head" id="gh-' + root.id + '-' + gi + '">' + g.group + '</p>';
        } else {
          html += '<div class="sel-group" role="group">';
        }
        g.items.forEach(function (o) {
          var on = o.v === sel.value;
          html += '<button class="sel-option' + (on ? ' is-selected' : '') + (o.disabled ? ' is-disabled' : '')
            + '" type="button" role="option" aria-selected="' + on + '"'
            + (o.disabled ? ' aria-disabled="true" tabindex="-1"' : ' tabindex="-1"')
            + ' data-v="' + o.v + '" style="--i:' + (i++) + '">' + (o.lead || '') + '<span>' + esc(o.label) + '</span>'
            + (o.note ? '<span class="menu-n">' + esc(o.note) + '</span>' : '')
            + (on ? SELECT_CHECK : '') + '</button>';
        });
        html += '</div>';
      });
      list.innerHTML = html;
    }
    function enabledOptions() {
      return Array.prototype.slice.call(root.querySelectorAll('.sel-option:not(.is-disabled)'));
    }
    function focusOption(opt) { if (opt) opt.focus(); }
    function close(refocus) {
      root.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      if (openSel === sel) openSel = null;
      if (refocus) trigger.focus();
    }
    function open() {
      renderList();
      root.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      list.classList.remove('is-above');
      var r = list.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 8) list.classList.add('is-above');
      openSel = sel;
      var current = root.querySelector('.sel-option.is-selected') || enabledOptions()[0];
      focusOption(current);
    }
    function pick(opt) {
      var v = opt.getAttribute('data-v');
      var chosen = null;
      flatOptions().forEach(function (o) { if (o.v === v) chosen = o; });
      if (!chosen) return;
      sel.value = v;
      var lead = trigger.querySelector('.avatar, .dot');
      if (lead) lead.outerHTML = chosen.lead || '';
      trigger.querySelector('.ml').textContent = chosen.label;
      trigger.classList.remove('is-empty');
      var err = root.querySelector('.field-err');
      if (err) { err.hidden = true; trigger.classList.remove('is-err'); trigger.removeAttribute('aria-invalid'); }
      close(true);
      cfg.onPick && cfg.onPick(v, chosen);
    }
    function move(dir) {
      var opts = enabledOptions();
      if (!opts.length) return;
      var idx = opts.indexOf(document.activeElement);
      var next = idx < 0 ? (dir > 0 ? 0 : opts.length - 1) : (idx + dir + opts.length) % opts.length;
      focusOption(opts[next]);
    }
    function typeAhead(ch) {
      typeBuf += ch.toLowerCase();
      clearTimeout(typeTimer);
      typeTimer = setTimeout(function () { typeBuf = ''; }, 600);
      var found = enabledOptions().find(function (o) {
        return o.textContent.trim().toLowerCase().indexOf(typeBuf) === 0;
      });
      if (found) focusOption(found);
    }
    trigger.addEventListener('click', function () {
      if (root.classList.contains('is-open')) close(false); else open();
    });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); open();
      }
    });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.sel-option');
      if (b && !b.classList.contains('is-disabled')) pick(b);
    });
    list.addEventListener('keydown', function (e) {
      var b = e.target.closest('.sel-option');
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Home') { e.preventDefault(); focusOption(enabledOptions()[0]); }
      else if (e.key === 'End') { e.preventDefault(); var o = enabledOptions(); focusOption(o[o.length - 1]); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (b && !b.classList.contains('is-disabled')) pick(b); }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key.length === 1) { typeAhead(e.key); }
    });
    document.addEventListener('pointerdown', function (e) {
      if (openSel === sel && !root.contains(e.target)) close(false);
    });
    renderList();
    return {
      value: function () { return sel.value; },
      set: function (v) {
        var opt = root.querySelector('.sel-option[data-v="' + v + '"]');
        if (opt && !opt.classList.contains('is-disabled')) pick(opt);
      },
      open: open,
      close: function () { close(false); }
    };
  }

  /* pring: set a .pring ring to value (0-100); swaps the number for a check at 100. */
  var PRING_CHECK = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
  function pring(el, v) {
    var value = Math.max(0, Math.min(100, v));
    var arc = el.querySelector('.pring-arc');
    var val = el.querySelector('.pring-val');
    if (arc) arc.setAttribute('stroke-dashoffset', String(100 - value));
    el.setAttribute('aria-valuenow', String(value));
    el.setAttribute('aria-label', el.getAttribute('aria-label') ? el.getAttribute('aria-label').replace(/, \d+ persen|, selesai/, value === 100 ? ', selesai' : ', ' + value + ' persen') : 'Kemajuan, ' + value + ' persen');
    if (value === 100) { el.classList.add('is-done'); if (val) val.innerHTML = PRING_CHECK; }
    else { el.classList.remove('is-done'); if (val) val.textContent = value + '%'; }
    return value;
  }

  /* notice: wire the .notice-close button(s) inside a .notice to hide it. */
  function notice(el) {
    Array.prototype.forEach.call(el.querySelectorAll('.notice-close'), function (btn) {
      btn.addEventListener('click', function () { el.hidden = true; });
    });
    return el;
  }

  /* breadcrumb: wire the .crumb-more button in a .crumbs list to reveal the
     collapsed middle levels ([data-hidden-crumb]) and hide itself. */
  function breadcrumb(ol) {
    var btn = ol.querySelector('.crumb-more');
    if (!btn) return ol;
    btn.addEventListener('click', function () {
      Array.prototype.forEach.call(ol.querySelectorAll('[data-hidden-crumb]'), function (li) { li.hidden = false; });
      var more = btn.closest('li');
      if (more) more.hidden = true;
    });
    return ol;
  }

  /* kbd: light up .kbd[data-key] keys while the matching physical key is held.
     Installs the global listeners once; safe to call again. */
  var kbdInstalled = false;
  function kbd() {
    if (kbdInstalled) return;
    kbdInstalled = true;
    var keys = {};
    document.querySelectorAll('.kbd[data-key]').forEach(function (el) { keys[el.getAttribute('data-key')] = el; });
    var keyName = function (e) { return e.key.length === 1 ? e.key.toLowerCase() : e.key; };
    document.addEventListener('keydown', function (e) { var el = keys[keyName(e)]; if (el) el.classList.add('is-down'); });
    document.addEventListener('keyup', function (e) { var el = keys[keyName(e)]; if (el) el.classList.remove('is-down'); });
  }

  /* drawer: one right-edge sheet at a time. Wires [data-open="<id>"] triggers,
     [data-close] buttons, the #drawerBackdrop click, Escape and a focus trap.
     Focus moves into the drawer on open and back to the opener on close.
     Installs once; safe to call again. */
  var drawerInstalled = false;
  function drawer() {
    if (drawerInstalled) return;
    drawerInstalled = true;
    var backdrop = document.getElementById('drawerBackdrop');
    var current = null;
    var opener = null;
    function open(id, trigger) {
      close();
      var el = document.getElementById(id);
      if (!el || !el.classList.contains('drawer')) return;
      current = el;
      opener = trigger || null;
      el.hidden = false;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (backdrop) backdrop.classList.add('is-open');
          el.classList.add('is-open');
        });
      });
      var focusTarget = el.querySelector('.drawer-close')
        || el.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusTarget) focusTarget.focus();
    }
    function close() {
      if (!current) return;
      var el = current;
      current = null;
      if (backdrop) backdrop.classList.remove('is-open');
      el.classList.remove('is-open');
      setTimeout(function () { el.hidden = true; }, 200);
      if (opener && opener.focus) opener.focus();
      opener = null;
    }
    document.querySelectorAll('[data-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { open(btn.getAttribute('data-open'), btn); });
    });
    document.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', close);
    });
    if (backdrop) backdrop.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && current) close();
      if (e.key === 'Tab' && current) {
        var focusables = current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* palette: Ctrl K overlay on a .palette element. Typing filters every group
     at once; arrows move the active row and wrap, Enter runs it, Escape closes.
     onRun(label, item) runs an action; without it the label goes through
     toast(). Returns {open, close}; wire your own trigger to open(). The
     Ctrl K binding installs once. One palette per view. */
  var paletteInstalled = false;
  function palette(el, onRun) {
    var backdrop = document.querySelector('.palette-backdrop');
    var input = el.querySelector('.palette-input input');
    var list = el.querySelector('.palette-list');
    var empty = el.querySelector('.palette-empty');
    var opener = null;
    function items() {
      return Array.prototype.filter.call(
        list.querySelectorAll('.palette-item'),
        function (it) { return it.offsetParent !== null; }
      );
    }
    function active() { return list.querySelector('.palette-item.is-active'); }
    function setActive(it) {
      list.querySelectorAll('.palette-item').forEach(function (row) {
        row.classList.remove('is-active');
        row.setAttribute('aria-selected', 'false');
      });
      if (!it) { input.removeAttribute('aria-activedescendant'); return; }
      it.classList.add('is-active');
      it.setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', it.id);
      it.scrollIntoView({ block: 'nearest' });
    }
    function filter() {
      var q = input.value.trim().toLowerCase();
      var any = false;
      list.querySelectorAll('.palette-group').forEach(function (group) {
        var groupAny = false;
        group.querySelectorAll('.palette-item').forEach(function (it) {
          var hit = !q || it.getAttribute('data-label').toLowerCase().indexOf(q) !== -1;
          it.style.display = hit ? '' : 'none';
          if (hit) groupAny = true;
        });
        group.style.display = groupAny ? '' : 'none';
        if (groupAny) any = true;
      });
      empty.hidden = any;
      input.setAttribute('aria-expanded', any ? 'true' : 'false');
      setActive(items()[0] || null);
    }
    function open(trigger) {
      if (!el.hidden) return;
      opener = trigger || null;
      el.hidden = false;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (backdrop) backdrop.classList.add('is-open');
          el.classList.add('is-open');
        });
      });
      input.value = '';
      filter();
      input.focus();
    }
    function close() {
      if (el.hidden) return;
      if (backdrop) backdrop.classList.remove('is-open');
      el.classList.remove('is-open');
      setTimeout(function () { el.hidden = true; }, 200);
      if (opener && opener.focus) opener.focus();
      opener = null;
    }
    function run(item) {
      if (!item) return;
      var label = item.getAttribute('data-label') || item.textContent.trim();
      close();
      if (onRun) onRun(label, item);
      else toast('Dijalankan: ' + label);
    }
    if (backdrop) backdrop.addEventListener('click', close);
    input.addEventListener('input', filter);
    input.addEventListener('keydown', function (e) {
      var rows = items();
      if (!rows.length) { if (e.key === 'Escape') close(); return; }
      var idx = rows.indexOf(active());
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(rows[(idx + 1) % rows.length]); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(rows[(idx - 1 + rows.length) % rows.length]); }
      else if (e.key === 'Enter') { e.preventDefault(); run(active()); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    list.addEventListener('click', function (e) {
      var item = e.target.closest('.palette-item');
      if (item) run(item);
    });
    list.addEventListener('mousemove', function (e) {
      var item = e.target.closest('.palette-item');
      if (item && !item.classList.contains('is-active')) setActive(item);
    });
    if (!paletteInstalled) {
      paletteInstalled = true;
      document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (el.hidden) open(document.activeElement);
          else input.focus();
        } else if (e.key === 'Escape' && !el.hidden) {
          close();
        }
      });
    }
    return { open: open, close: close };
  }

  /* filterbar: the bar is state, not data. Wires the search input and the
     [data-chip] toggles inside a .filter-bar, owns reset visibility
     (toggleShown) and the count text (morph), and reports {query, chips}
     through cfg.onChange — the consumer filters the list and reports back
     via the returned setCount(shown). Escape clears a typed query, or
     moves focus out when the search is already empty. */
  function filterbar(bar, cfg) {
    cfg = cfg || {};
    var input = bar.querySelector('.filter-search input');
    var chips = Array.prototype.slice.call(bar.querySelectorAll('[data-chip]'));
    var count = bar.querySelector('.filter-count');
    var reset = bar.querySelector('.filter-reset');
    var total = cfg.total || (count ? parseInt(count.textContent, 10) || 0 : 0);
    /* morph() owns the count's text through .ml-cur spans, so a plain text
       node left in the host would never be removed — seed the host once. */
    if (count && !count.querySelector('.ml-cur')) {
      var initial = count.textContent.trim();
      count.textContent = '';
      morph(count, initial, false);
    }
    function activeChips() {
      return chips.filter(function (c) { return c.classList.contains('is-selected'); })
        .map(function (c) { return c.getAttribute('data-chip'); });
    }
    function filtered() {
      return (input && input.value.trim() !== '') || activeChips().length > 0;
    }
    function setCount(shown) {
      if (!count) return;
      morph(count, filtered() ? shown + ' dari ' + total + ' kartu' : total + ' kartu', true);
    }
    function report() {
      if (reset) toggleShown(reset, filtered());
      if (cfg.onChange) cfg.onChange(input ? input.value.trim() : '', activeChips());
    }
    if (input) {
      input.addEventListener('input', report);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          if (input.value !== '') { e.preventDefault(); input.value = ''; report(); }
          else { input.blur(); }
        }
      });
    }
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var on = chip.classList.toggle('is-selected');
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        report();
      });
    });
    if (reset) reset.addEventListener('click', function () {
      if (input) input.value = '';
      chips.forEach(function (chip) {
        chip.classList.remove('is-selected');
        chip.setAttribute('aria-pressed', 'false');
      });
      report();
      if (input) input.focus();
    });
    return { setCount: setCount };
  }

  /* slider: the input is native (arrows move one step, PageUp/Down ten,
     Home/End jump to the ends). The hook only mirrors the value into the
     fill width, the .slider-val text and aria-valuetext — the three lines
     from the Slider preview. cfg: {unit, min, err, onValue}. min is the
     optional minimum rule: while the value is below it the .is-err state
     shows, and checkMin() applies the rule (the consumer calls it on
     save, as the preview does). */
  function slider(root, cfg) {
    cfg = cfg || {};
    var input = root.querySelector('input[type="range"]');
    var fill = root.querySelector('.slider-fill');
    var val = root.querySelector('.slider-val');
    var err = cfg.err || root.querySelector('.field-err');
    function text(v) { return v + (cfg.unit ? ' ' + cfg.unit : ''); }
    function render() {
      var min = Number(input.min), max = Number(input.max), v = Number(input.value);
      if (fill) fill.style.width = ((v - min) / (max - min) * 100) + '%';
      if (val) val.textContent = text(v);
      input.setAttribute('aria-valuetext', text(v));
      if (cfg.min != null && v >= cfg.min) {
        root.classList.remove('is-err');
        if (err) err.hidden = true;
      }
      if (cfg.onValue) cfg.onValue(v, text(v));
    }
    function checkMin() {
      if (cfg.min == null) return true;
      var ok = Number(input.value) >= cfg.min;
      root.classList.toggle('is-err', !ok);
      if (err) err.hidden = ok;
      if (!ok) input.focus();
      return ok;
    }
    if (input) {
      input.addEventListener('input', render);
      render();
    }
    return {
      value: function () { return Number(input.value); },
      set: function (v) { input.value = v; render(); },
      checkMin: checkMin
    };
  }

  /* stepper: the stepper shows state, it does not own it. The hook reads the
     step labels and notes from the DOM at init, then moves .is-done and
     .is-current (and aria-current="step") as the flow advances, swapping
     a done marker's number for the check icon and wrapping done steps in
     a .step-go button that goes back to that step — the preview's three
     lines, with no demo data baked in. cfg: {current, onChange}. */
  var STEP_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-11"/></svg>';
  function stepper(ol, cfg) {
    cfg = cfg || {};
    var steps = Array.prototype.slice.call(ol.querySelectorAll('.step'));
    var labels = steps.map(function (s) { var l = s.querySelector('.step-label'); return l ? l.textContent : ''; });
    var current = cfg.current != null ? cfg.current : Math.max(0, steps.findIndex(function (s) { return s.classList.contains('is-current'); }));
    function render() {
      steps.forEach(function (step, i) {
        var mark = step.querySelector('.step-mark');
        var text = step.querySelector('.step-text');
        var oldBtn = step.querySelector('.step-go');
        step.classList.remove('is-done', 'is-current');
        step.removeAttribute('aria-current');
        if (i < current) {
          step.classList.add('is-done');
          mark.innerHTML = STEP_CHECK;
          var btn = oldBtn;
          if (!btn) {
            btn = document.createElement('button');
            btn.className = 'step-go';
            btn.type = 'button';
            btn.setAttribute('aria-label', labels[i] + ', selesai');
            btn.appendChild(mark);
            btn.appendChild(text);
            step.appendChild(btn);
          }
          /* A done step authored with its button already in the markup
             (as the preview does) has no listener yet — wire it once. */
          if (!btn.__stepGoWired) {
            btn.__stepGoWired = true;
            btn.addEventListener('click', function () { goTo(i); });
          }
        } else if (i === current) {
          step.classList.add('is-current');
          step.setAttribute('aria-current', 'step');
          mark.textContent = String(i + 1);
          if (oldBtn) { step.appendChild(mark); step.appendChild(text); oldBtn.remove(); }
        } else {
          mark.textContent = String(i + 1);
          if (oldBtn) { step.appendChild(mark); step.appendChild(text); oldBtn.remove(); }
        }
      });
      if (cfg.onChange) cfg.onChange(current, labels[current]);
    }
    function goTo(i) {
      if (i < 0 || i >= steps.length || i === current) return;
      current = i;
      render();
    }
    render();
    return {
      current: function () { return current; },
      goTo: goTo,
      next: function () { goTo(current + 1); },
      back: function () { goTo(current - 1); }
    };
  }

  /* calendar: the calendar shows state, it does not own it. The consumer
     provides the month and the cards keyed by date ({date, title, tone,
     label}); the hook renders the month grid, moves the month on nav,
     selects a day on click, and renders the selected day's cards in
     .cal-day-list. Weeks start Monday; out-of-month days are spans, never
     buttons. cfg: {year, month (0-based), today ('YYYY-MM-DD'), cards,
     onSelect(date, cards), onOpen(card), onMonth(year, month)}. The nav
     is the head's two .icon-btn chevrons (prev first) and the .btn-sm
     "Hari ini"; a .calendar-compact root renders dots and a count instead
     of titles. */
  var CAL_MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var CAL_TONES = {
    backlog: 'var(--status-backlog,#a1a8bb)', doing: 'var(--status-doing,#72abff)',
    blocked: 'var(--status-blocked,#ff8282)', done: 'var(--status-done,#34d399)'
  };
  function calendar(root, cfg) {
    cfg = cfg || {};
    var cards = cfg.cards || {};
    var compact = root.classList.contains('calendar-compact');
    var viewY = cfg.year, viewM = cfg.month;
    var today = cfg.today || '';
    var selected = today;
    var head = root.querySelector('.cal-view-head');
    var title = root.querySelector('.cal-view-title');
    var titleMl = title ? title.querySelector('.ml') : null;
    var grid = root.querySelector('.cal-view-grid');
    var body = grid ? grid.querySelector('tbody') : null;
    var list = root.querySelector('.cal-day-list');
    var chevrons = head ? head.querySelectorAll('.icon-btn') : [];
    var todayBtn = head ? head.querySelector('.btn-sm') : null;
    /* morph() owns the title's text through .ml-cur spans, so seed the
       host once, as filterbar does for its count. */
    if (titleMl && !titleMl.querySelector('.ml-cur')) {
      var initial = titleMl.textContent.trim();
      titleMl.textContent = '';
      morph(titleMl, initial, false);
    }
    function iso(y, m, d) {
      return y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    }
    function parseKey(key) { var p = key.split('-'); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
    function shortDate(key) { var p = parseKey(key); return p.d + ' ' + CAL_MONTHS[p.m].slice(0, 3) + ' ' + p.y; }
    function dot(tone) {
      var s = document.createElement('span');
      s.className = 'cal-dot';
      s.style.setProperty('--tone', CAL_TONES[tone] || CAL_TONES.backlog);
      s.setAttribute('aria-hidden', 'true');
      return s;
    }
    function renderGrid() {
      body.innerHTML = '';
      var first = new Date(viewY, viewM, 1);
      var start = new Date(viewY, viewM, 1 - ((first.getDay() + 6) % 7));
      for (var r = 0; r < 6; r++) {
        var tr = document.createElement('tr');
        for (var c = 0; c < 7; c++) {
          var d = new Date(start);
          d.setDate(start.getDate() + r * 7 + c);
          var td = document.createElement('td');
          if (d.getMonth() !== viewM) {
            td.className = 'is-out';
            var out = document.createElement('span');
            out.className = 'cal-num';
            out.setAttribute('aria-hidden', 'true');
            out.textContent = d.getDate();
            td.appendChild(out);
          } else {
            (function (key, dayCards) {
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'cal-day';
              if (key === today) btn.classList.add('is-today');
              if (key === selected) btn.classList.add('is-selected');
              btn.setAttribute('aria-label', shortDate(key) + ', ' + dayCards.length + ' kartu');
              if (key === today) btn.setAttribute('aria-current', 'date');
              if (key === selected) btn.setAttribute('aria-pressed', 'true');
              var num = document.createElement('span');
              num.className = 'cal-num';
              num.setAttribute('aria-hidden', 'true');
              num.textContent = parseKey(key).d;
              btn.appendChild(num);
              if (compact) {
                var dots = document.createElement('span');
                dots.className = 'cal-dots';
                dots.setAttribute('aria-hidden', 'true');
                dayCards.slice(0, 3).forEach(function (card) { dots.appendChild(dot(card.tone)); });
                if (dayCards.length > 3) {
                  var more = document.createElement('span');
                  more.className = 'cal-count';
                  more.textContent = '+' + (dayCards.length - 3);
                  dots.appendChild(more);
                }
                btn.appendChild(dots);
              } else {
                dayCards.slice(0, 2).forEach(function (card) {
                  var row = document.createElement('span');
                  row.className = 'cal-card';
                  row.setAttribute('aria-hidden', 'true');
                  row.appendChild(dot(card.tone));
                  var t = document.createElement('span');
                  t.className = 'cal-card-t';
                  t.textContent = card.t;
                  row.appendChild(t);
                  btn.appendChild(row);
                });
                if (dayCards.length > 2) {
                  var m = document.createElement('span');
                  m.className = 'cal-more';
                  m.setAttribute('aria-hidden', 'true');
                  m.textContent = '+' + (dayCards.length - 2) + ' lagi';
                  btn.appendChild(m);
                }
              }
              btn.addEventListener('click', function () { select(key); });
              td.appendChild(btn);
            })(iso(d.getFullYear(), d.getMonth(), d.getDate()), cards[iso(d.getFullYear(), d.getMonth(), d.getDate())] || []);
          }
          tr.appendChild(td);
        }
        body.appendChild(tr);
      }
    }
    function renderList() {
      if (!list) return;
      var dayCards = cards[selected] || [];
      list.innerHTML = '';
      var cap = document.createElement('span');
      cap.className = 'cal-list-head';
      cap.textContent = 'Kartu · ' + shortDate(selected).toUpperCase();
      list.appendChild(cap);
      var rows = document.createElement('div');
      rows.className = 'cal-list-rows';
      rows.setAttribute('role', 'list');
      if (!dayCards.length) {
        var p = document.createElement('p');
        p.className = 'cal-empty';
        p.textContent = 'Belum ada kartu tanggal ini.';
        rows.appendChild(p);
      } else {
        dayCards.forEach(function (card) {
          var row = document.createElement('button');
          row.type = 'button';
          row.className = 'cal-list-row';
          row.setAttribute('role', 'listitem');
          row.appendChild(dot(card.tone));
          var t = document.createElement('span');
          t.className = 'cal-list-t';
          t.textContent = card.t;
          row.appendChild(t);
          var meta = document.createElement('span');
          meta.className = 'cal-list-meta';
          meta.textContent = card.label;
          row.appendChild(meta);
          row.addEventListener('click', function () { if (cfg.onOpen) cfg.onOpen(card); });
          rows.appendChild(row);
        });
      }
      list.appendChild(rows);
    }
    function render(animate) {
      var titleText = CAL_MONTHS[viewM] + ' ' + viewY;
      if (titleMl) morph(titleMl, titleText, !!animate);
      else if (title) title.textContent = titleText;
      if (grid) grid.setAttribute('aria-label', 'Kalender ' + titleText);
      renderGrid();
      renderList();
      if (animate && grid) {
        grid.classList.remove('is-anim');
        void grid.offsetWidth;
        grid.classList.add('is-anim');
      }
    }
    function setMonth(y, m, animate) {
      viewY = y; viewM = m;
      render(animate !== false);
      if (cfg.onMonth) cfg.onMonth(viewY, viewM);
    }
    function goMonth(delta) {
      var y = viewY, m = viewM + delta;
      if (m < 0) { m = 11; y--; }
      if (m > 11) { m = 0; y++; }
      setMonth(y, m, true);
    }
    function select(key) {
      selected = key;
      render(false);
      if (cfg.onSelect) cfg.onSelect(key, cards[key] || []);
    }
    if (chevrons[0]) chevrons[0].addEventListener('click', function () { goMonth(-1); });
    if (chevrons[1]) chevrons[1].addEventListener('click', function () { goMonth(1); });
    if (todayBtn) todayBtn.addEventListener('click', function () {
      var p = parseKey(today);
      selected = today;
      setMonth(p.y, p.m, true);
    });
    render(false);
    return {
      setMonth: setMonth,
      select: select,
      current: function () { return { year: viewY, month: viewM, selected: selected }; }
    };
  }

  /* checkbox: picking is native — no script. The hook wires the one place
     a script is needed: the "Pilih semua" parent. It reads the group from
     the DOM: the parent is the one checkbox without a name (or cfg.parent),
     the children share one name (or cfg.children). It also clears .is-err
     as soon as a value is picked. cfg: {parent, children,
     onChange(checked, total)}. */
  function checkbox(group, cfg) {
    cfg = cfg || {};
    var boxes = Array.prototype.slice.call(group.querySelectorAll('input[type="checkbox"]'));
    var parent = cfg.parent ? (typeof cfg.parent === 'string' ? group.querySelector(cfg.parent) : cfg.parent) : null;
    var children = cfg.children ? Array.prototype.slice.call(group.querySelectorAll(cfg.children)) : null;
    if (!parent) {
      var named = {};
      boxes.forEach(function (b) { if (b.name) { (named[b.name] = named[b.name] || []).push(b); } });
      var unnamed = boxes.filter(function (b) { return !b.name; });
      var names = Object.keys(named);
      if (unnamed.length === 1 && names.length === 1 && named[names[0]].length > 1) {
        parent = unnamed[0];
        children = named[names[0]];
      }
    }
    if (!children) children = parent ? boxes.filter(function (b) { return b !== parent; }) : boxes.slice();
    function sync() {
      var n = children.filter(function (c) { return c.checked; }).length;
      if (parent) {
        parent.checked = children.length > 0 && n === children.length;
        parent.indeterminate = n > 0 && n < children.length;
      }
      if (cfg.onChange) cfg.onChange(n, children.length);
    }
    function clearErr() {
      if (group.classList.contains('is-err')) {
        group.classList.remove('is-err');
        var err = group.querySelector('.field-err');
        if (err) err.hidden = true;
      }
    }
    if (parent) {
      parent.addEventListener('change', function () {
        var on = parent.checked;
        children.forEach(function (c) { c.checked = on; });
        parent.indeterminate = false;
        clearErr();
        sync();
      });
    }
    children.forEach(function (c) { c.addEventListener('change', function () { clearErr(); sync(); }); });
    sync();
    return {
      checked: function () { return children.filter(function (c) { return c.checked; }).length; },
      total: function () { return children.length; },
      setAll: function (on) {
        if (parent) { parent.checked = !!on; parent.dispatchEvent(new Event('change', { bubbles: true })); }
      }
    };
  }

  /* timepicker: the popover is Menu's .menu placed with Obsidian.popover.
     The hook ports the preview's init (hour/minute columns, confirm-on-minute,
     "Sekarang" / "Hapus", keyboard) and adds open/close. An hour pick never
     closes; a minute pick confirms, morphs the trigger label, and closes.
     Escape or an outside click closes without picking. One popover open at
     a time. cfg: {step (5 default, 15 when the pop carries .time-coarse),
     value {h, m} or null, onPick(value|null)}. */
  var __tpOpen = null;
  function timepicker(root, cfg) {
    cfg = cfg || {};
    var btn = root.querySelector('.time-btn');
    var pop = document.getElementById(root.id + 'Pop') || root.parentElement.querySelector('.time-pop');
    /* The preview authors the pop with inline position:relative so the
       static demo shows it in place; the hook places it with
       Obsidian.popover, which needs .menu's fixed positioning, so the
       inline position is cleared once here. */
    pop.style.position = '';
    var status = document.getElementById(root.id + 'Status');
    var lists = pop.querySelectorAll('.time-list');
    var hoursUl = lists[0], minsUl = lists[1];
    var coarse = root.classList.contains('time-coarse') || pop.classList.contains('time-coarse');
    var step = cfg.step || (coarse ? 15 : 5);
    var value = cfg.value || null;
    var pending = value ? { h: value.h, m: value.m } : { h: 9, m: 0 };
    var hourVals = [], minVals = [], i;
    for (i = 0; i < 24; i++) hourVals.push(i);
    for (i = 0; i < 60; i += step) minVals.push(i);
    function pad(n) { return String(n).padStart(2, '0'); }
    function fmt(v) { return v ? pad(v.h) + ':' + pad(v.m) : 'Pilih jam'; }
    function build(ul, vals, kind) {
      vals.forEach(function (v) {
        var li = document.createElement('li');
        li.className = 'time-opt';
        li.setAttribute('role', 'option');
        li.tabIndex = -1;
        li.textContent = pad(v);
        li._v = v; li._kind = kind;
        ul.appendChild(li);
      });
    }
    build(hoursUl, hourVals, 'h');
    build(minsUl, minVals, 'm');
    function mark(ul, v) {
      ul.querySelectorAll('.time-opt').forEach(function (li) {
        var on = li._v === v;
        li.classList.toggle('is-selected', on);
        li.setAttribute('aria-selected', on ? 'true' : 'false');
        li.tabIndex = on ? 0 : -1;
      });
    }
    function render(scroll) {
      mark(hoursUl, pending.h);
      mark(minsUl, pending.m);
      if (scroll) {
        var hSel = hoursUl.querySelector('.is-selected');
        var mSel = minsUl.querySelector('.is-selected');
        if (hSel) hSel.scrollIntoView({ block: 'nearest' });
        if (mSel) mSel.scrollIntoView({ block: 'nearest' });
      }
    }
    /* morph() owns the trigger label through .ml-cur spans, so seed the
       host once at install (as calendar does for its title). */
    var btnMl = btn.querySelector('.ml');
    if (btnMl && !btnMl.querySelector('.ml-cur')) {
      var initial = btnMl.textContent.trim();
      btnMl.textContent = '';
      morph(btnMl, initial, false);
    }
    function setBtn() {
      btn.classList.toggle('is-empty', !value);
      var label = fmt(value);
      if (btnMl) morph(btnMl, label);
      else btn.textContent = label;
      if (status) status.innerHTML = value ? 'Dipilih: <b>' + label + '</b>' : 'Belum ada jam dipilih.';
    }
    function clearErr() {
      if (root.classList.contains('is-err')) {
        root.classList.remove('is-err');
        var err = root.querySelector('.field-err');
        if (err) err.hidden = true;
      }
    }
    function confirm() {
      value = { h: pending.h, m: pending.m };
      clearErr();
      setBtn();
      if (cfg.onPick) cfg.onPick(value);
      close(true);
    }
    function focusOpt(kind, v) {
      var ul = kind === 'h' ? hoursUl : minsUl;
      var li = ul.querySelectorAll('.time-opt')[kind === 'h' ? v : minVals.indexOf(v)];
      if (li) li.focus();
    }
    function open() {
      if (root.classList.contains('is-disabled') || btn.disabled) return;
      if (__tpOpen && __tpOpen !== api) __tpOpen.close(false);
      pop.hidden = false;
      popover(pop, btn);
      root.classList.add('is-open');
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      render(true);
      focusOpt('h', pending.h);
      __tpOpen = api;
    }
    function close(refocus) {
      if (__tpOpen === api) __tpOpen = null;
      pop.remove();
      pop.hidden = true;
      root.classList.remove('is-open');
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    }
    pop.addEventListener('click', function (e) {
      var opt = e.target.closest('.time-opt');
      var act = e.target.closest('[data-act]');
      if (opt) {
        pending[opt._kind] = opt._v;
        render(false);
        if (opt._kind === 'm') confirm();
        else focusOpt('h', pending.h);
      } else if (act) {
        if (act.dataset.act === 'now') {
          var now = new Date();
          pending = { h: now.getHours(), m: Math.floor(now.getMinutes() / step) * step };
          render(false);
          confirm();
        } else {
          value = null;
          pending = { h: 9, m: 0 };
          render(false);
          setBtn();
          if (cfg.onPick) cfg.onPick(null);
          btn.focus();
        }
      }
    });
    var typeBuf = '', typeTimer = null;
    pop.addEventListener('keydown', function (e) {
      var opt = e.target.closest('.time-opt');
      if (!opt) return;
      var kind = opt._kind;
      var vals = kind === 'h' ? hourVals : minVals;
      var idx = vals.indexOf(opt._v);
      var handled = true;
      if (e.key === 'ArrowDown') idx = (idx + 1) % vals.length;
      else if (e.key === 'ArrowUp') idx = (idx - 1 + vals.length) % vals.length;
      else if (e.key === 'Home') idx = 0;
      else if (e.key === 'End') idx = vals.length - 1;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var other = kind === 'h' ? 'm' : 'h';
        focusOpt(other, pending[other]);
        return;
      }
      else if (e.key === 'Enter') {
        /* preventDefault first: confirm() closes the popover and returns
           focus to the trigger, and without it the browser's Enter
           default action would click the newly focused trigger and
           reopen the popover immediately. */
        e.preventDefault();
        confirm();
        return;
      }
      else if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      else if (/^[0-9]$/.test(e.key)) {
        clearTimeout(typeTimer);
        typeBuf += e.key;
        typeTimer = setTimeout(function () { typeBuf = ''; }, 800);
        var n = parseInt(typeBuf, 10);
        var hit = -1;
        vals.forEach(function (v, j) { if (hit < 0 && String(v).padStart(2, '0').indexOf(typeBuf) === 0) hit = j; });
        if (hit < 0 && typeBuf.length > 1) { typeBuf = e.key; n = parseInt(typeBuf, 10); }
        vals.forEach(function (v, j) { if (hit < 0 && v === n) hit = j; });
        if (hit < 0) return;
        idx = hit;
      }
      else handled = false;
      if (!handled) return;
      e.preventDefault();
      pending[kind] = vals[idx];
      render(false);
      focusOpt(kind, vals[idx]);
    });
    btn.addEventListener('click', function () {
      if (__tpOpen === api) close(false); else open();
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
    document.addEventListener('pointerdown', function (e) {
      if (__tpOpen === api && !root.contains(e.target) && !pop.contains(e.target)) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && __tpOpen === api) close(true);
    });
    /* The popover is authored in place for the demo; the hook owns it
       from here, so detach it until the trigger opens it. */
    pop.remove();
    pop.hidden = true;
    render(false);
    setBtn();
    var api = {
      value: function () { return value; },
      set: function (v) {
        value = v ? { h: v.h, m: v.m } : null;
        pending = value ? { h: value.h, m: value.m } : { h: 9, m: 0 };
        render(false);
        setBtn();
      },
      open: open,
      close: function () { close(false); }
    };
    return api;
  }

  /* table: the table shows state, it never owns it. The consumer provides
     the rows and owns their order, selection, and bar actions; the hook
     renders rows from cfg.rows, reports sort/select/open/action, and
     re-renders only what the consumer hands back via setRows. The shell
     (.tbl), grid (.tgrid), rows (.trow) and cells come from the
     adoption-era board table; this hook adds sort, select-all, bar,
     footer count, and the dense/sticky variants. cfg: {rows: [{id, title,
     status, statusLabel, labels, due, dueLabel, owner, hue, ownerName}],
     selectable (default true), onSort(key, dir), onSelect(ids),
     onOpen(row), onAction(act, ids)}. */
  var TABLE_STATUS_ORDER = { backlog: 0, doing: 1, blocked: 2, done: 3 };
  function table(root, cfg) {
    cfg = cfg || {};
    var rows = (cfg.rows || []).slice();
    var selectable = cfg.selectable !== false;
    var body = root.querySelector('.tbody');
    var bar = root.querySelector('.tbl-bar');
    var barCount = bar ? bar.querySelector('.tbl-bar-count .ml') : null;
    var footCount = root.querySelector('.tbl-foot .tbl-count');
    var allBox = root.querySelector('.tbl-head .tbl-check input');
    var order = rows.slice();
    var sortKey = null, sortDir = 0; // 0 none, 1 asc, -1 desc
    var selected = {};
    var rowEls = {};
    function rowEl(r) {
      var el = document.createElement('div');
      el.className = 'trow tgrid' + (selectable ? ' tgrid-sel' : '') + ' v-obsidian-item';
      el.setAttribute('role', 'row');
      el.dataset.id = r.id;
      el.tabIndex = 0;
      var check = selectable
        ? '<span role="cell"><label class="tbl-check" aria-label="Pilih kartu ' + esc(r.title) + '"><input type="checkbox" data-row-check><span class="box" aria-hidden="true">' + icon('check') + '</span></label></span>'
        : '';
      el.innerHTML = check +
        '<span role="cell" class="row-title"></span>' +
        '<span role="cell"><button class="status-btn tone-' + r.status + '" type="button" aria-haspopup="menu"><span class="dot" aria-hidden="true"></span><span class="ml"><span class="ml-cur">' + esc(r.statusLabel) + '</span></span></button></span>' +
        '<span role="cell" class="tags">' + r.labels.map(function (l) { return '<span class="tag tone-' + l.toLowerCase() + '">' + esc(l) + '</span>'; }).join('') + '</span>' +
        '<span role="cell" class="t-due">' + esc(r.dueLabel) + '</span>' +
        '<span role="cell" class="t-owner"><span class="avatar" style="--h:' + r.hue + '">' + esc(r.owner) + '</span><span class="t-name">' + esc(r.ownerName) + '</span></span>';
      el.querySelector('.row-title').textContent = r.title;
      return el;
    }
    /* morph() owns the bar count through .ml-cur spans, so seed the host
       once at install (as filterbar does for its count). */
    if (barCount && !barCount.querySelector('.ml-cur')) {
      var initial = barCount.textContent.trim();
      barCount.textContent = '';
      morph(barCount, initial, false);
    }
    function renderRows(animate) {
      body.innerHTML = '';
      order.forEach(function (r, i) {
        var el = rowEls[r.id];
        if (selected[r.id]) { el.classList.add('is-checked'); el.querySelector('[data-row-check]').checked = true; }
        body.appendChild(el);
        if (animate) appear(el, { delay: (i + 1) * motion().stagger, glow: false });
      });
      if (footCount) footCount.textContent = order.length + ' dari ' + rows.length + ' kartu';
    }
    function setCount() {
      var ids = Object.keys(selected);
      var n = ids.length;
      if (barCount) morph(barCount, n + ' dipilih');
      if (bar) toggleShown(bar, n > 0);
      if (allBox) {
        var total = order.length, checked = 0;
        order.forEach(function (r) { if (selected[r.id]) checked++; });
        allBox.checked = checked === total && total > 0;
        allBox.indeterminate = checked > 0 && checked < total;
        var headBox = allBox.parentElement.querySelector('.box');
        if (headBox) headBox.innerHTML = allBox.indeterminate ? icon('minus') : (allBox.checked ? icon('check') : '');
      }
      if (cfg.onSelect) cfg.onSelect(ids);
    }
    function sortBy(key) {
      if (sortKey === key) sortDir = sortDir === 1 ? -1 : (sortDir === -1 ? 0 : 1);
      else { sortKey = key; sortDir = 1; }
      root.querySelectorAll('[data-sort]').forEach(function (btn) {
        var on = btn.dataset.sort === key && sortDir !== 0;
        btn.classList.toggle('is-asc', on && sortDir === 1);
        btn.classList.toggle('is-desc', on && sortDir === -1);
        var dirWord = sortDir === 1 ? 'turun' : 'naik';
        btn.setAttribute('aria-label', 'Urutkan berdasarkan ' + btn.textContent.trim().replace(/\s+/g, ' ').toLowerCase() + ', ' + (on ? dirWord : 'naik'));
        btn.closest('[role="columnheader"]').setAttribute('aria-sort', on ? (sortDir === 1 ? 'ascending' : 'descending') : 'none');
      });
      var els = Array.prototype.slice.call(body.children);
      var map = snap(els);
      if (sortDir === 0) order = rows.slice();
      else order = rows.slice().sort(function (a, b) {
        var va, vb;
        if (key === 'status') { va = TABLE_STATUS_ORDER[a.status]; vb = TABLE_STATUS_ORDER[b.status]; }
        else if (key === 'due') { va = a.due; vb = b.due; }
        else if (key === 'owner') { va = a.ownerName; vb = b.ownerName; }
        else { va = a.title; vb = b.title; }
        return (va < vb ? -1 : va > vb ? 1 : 0) * sortDir;
      });
      renderRows(false);
      play(map);
      if (cfg.onSort) cfg.onSort(key, sortDir);
    }
    root.querySelectorAll('[data-sort]').forEach(function (btn) {
      btn.addEventListener('click', function () { sortBy(btn.dataset.sort); });
    });
    body.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-row-check]');
      if (!cb) return;
      var row = cb.closest('.trow');
      if (cb.checked) selected[row.dataset.id] = true;
      else delete selected[row.dataset.id];
      row.classList.toggle('is-checked', cb.checked);
      setCount();
    });
    body.addEventListener('click', function (e) {
      if (e.target.closest('.tbl-check')) return;
      var row = e.target.closest('.trow');
      if (!row) return;
      var r = rows.filter(function (x) { return x.id === row.dataset.id; })[0];
      if (r && cfg.onOpen) cfg.onOpen(r);
    });
    if (allBox) {
      allBox.addEventListener('change', function () {
        var on = allBox.checked;
        order.forEach(function (r) {
          if (on) selected[r.id] = true; else delete selected[r.id];
          var el = rowEls[r.id];
          el.classList.toggle('is-checked', on);
          el.querySelector('[data-row-check]').checked = on;
        });
        setCount();
      });
    }
    if (bar) {
      bar.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (!act) return;
        var ids = Object.keys(selected);
        if (act.dataset.act === 'clear') {
          selected = {};
          order.forEach(function (r) {
            var el = rowEls[r.id];
            el.classList.remove('is-checked');
            el.querySelector('[data-row-check]').checked = false;
          });
          setCount();
        }
        if (cfg.onAction) cfg.onAction(act.dataset.act, ids);
      });
    }
    rows.forEach(function (r) { rowEls[r.id] = rowEl(r); });
    renderRows(true);
    setCount();
    return {
      setRows: function (next) {
        rows = (next || []).slice();
        order = rows.slice();
        sortKey = null; sortDir = 0;
        Object.keys(selected).forEach(function (id) { if (!rows.some(function (r) { return r.id === id; })) delete selected[id]; });
        rowEls = {};
        rows.forEach(function (r) { rowEls[r.id] = rowEl(r); });
        renderRows(false);
        setCount();
      },
      clearSelection: function () {
        selected = {};
        order.forEach(function (r) {
          var el = rowEls[r.id];
          el.classList.remove('is-checked');
          el.querySelector('[data-row-check]').checked = false;
        });
        setCount();
      },
      selected: function () { return Object.keys(selected); },
      sort: function (key) { sortBy(key); }
    };
  }

  /* radiogroup: no behaviour hook — picking is native (arrow keys move within
     the group, Tab enters and leaves it). The consumer reads the checked
     input and clears .is-err on change; see the RadioGroup README. */


  /* ---- bundle catch-up 2026-12-21: v1.26.0-v1.29.0 ---- */
  /* One popover open at a time across the picker hooks below: opening one
     closes whichever of them is open. Each hook detaches its popover at
     install (the previews author it in place so the static demo shows it)
     and places it with popover() on open, clearing the preview's inline
     position:relative once, the same fix the TimePicker fold needed. */
  var __popOpen = null;
  function popWire(root, btn, pop, api, onOpen) {
    pop.style.position = '';
    function open() {
      if (root.classList.contains('is-disabled') || btn.disabled) return;
      if (__popOpen && __popOpen !== api) __popOpen.close(false);
      pop.hidden = false;
      popover(pop, btn);
      btn.setAttribute('aria-expanded', 'true');
      __popOpen = api;
      if (onOpen) onOpen();
    }
    function close(refocus) {
      if (__popOpen === api) __popOpen = null;
      pop.remove();
      pop.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    }
    btn.addEventListener('click', function () {
      if (__popOpen === api) close(false); else open();
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
    document.addEventListener('pointerdown', function (e) {
      if (__popOpen === api && !root.contains(e.target) && !pop.contains(e.target)) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && __popOpen === api) { e.preventDefault(); close(true); }
    });
    pop.remove();
    pop.hidden = true;
    return { open: open, close: close };
  }
  function clearFieldErr(root) {
    if (!root.classList.contains('is-err')) return;
    root.classList.remove('is-err');
    var err = root.querySelector('.field-err');
    if (err) err.hidden = true;
  }
  function seedMl(btn) {
    var ml = btn.querySelector('.ml');
    if (ml && !ml.querySelector('.ml-cur')) {
      var initial = ml.textContent.trim();
      ml.textContent = '';
      morph(ml, initial, false);
    }
    return ml;
  }

  /* daterange: two month grids, first pick sets the start, second confirms
     and closes. cfg.value is {start, end} Dates or null; cfg.view the left
     month; onPick(range|null) fires on confirm and on Hapus. */
  function daterange(root, cfg) {
    cfg = cfg || {};
    var btn = root.querySelector('.range-btn');
    var pop = document.getElementById(root.id + 'Pop') || root.parentElement.querySelector('.range-pop');
    var status = document.getElementById(root.id + 'Status');
    var title = pop.querySelector('.range-title .ml');
    var count = pop.querySelector('.range-count');
    var bodies = pop.querySelectorAll('.range-body');
    var MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var atMidnight = function (d) { var c = new Date(d); c.setHours(0, 0, 0, 0); return c; };
    var key = function (d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
    var short = function (d) { return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }); };
    var long = function (d) { return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); };
    function fmtRange(s, e) {
      if (!s) return 'Pilih rentang';
      if (!e || +s === +e) return long(s);
      if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) return s.getDate() + '–' + long(e);
      if (s.getFullYear() === e.getFullYear()) return short(s) + '–' + long(e);
      return long(s) + '–' + long(e);
    }
    var dayCount = function (s, e) { return Math.round((e - s) / 86400000) + 1; };
    var view0 = cfg.view || (cfg.value && cfg.value.start) || today;
    var view = new Date(view0.getFullYear(), view0.getMonth(), 1);
    var sel = cfg.value ? { start: atMidnight(cfg.value.start), end: cfg.value.end ? atMidnight(cfg.value.end) : null } : { start: null, end: null };
    var navs = pop.querySelectorAll('.range-nav');
    if (navs[0] && !navs[0].querySelector('.ic')) navs[0].innerHTML = icon('chev', 'flip');
    if (navs[1] && !navs[1].querySelector('.ic')) navs[1].innerHTML = icon('chev');
    if (!btn.querySelector('.ic')) btn.insertAdjacentHTML('afterbegin', icon('cal'));
    var btnMl = seedMl(btn);
    function titleText() {
      var m1 = view, m2 = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      if (m1.getFullYear() === m2.getFullYear()) return MONTHS[m1.getMonth()] + ' – ' + MONTHS[m2.getMonth()] + ' ' + m1.getFullYear();
      return MONTHS[m1.getMonth()] + ' ' + m1.getFullYear() + ' – ' + MONTHS[m2.getMonth()] + ' ' + m2.getFullYear();
    }
    function render(dir) {
      var months = [view, new Date(view.getFullYear(), view.getMonth() + 1, 1)];
      var hadOld = !!bodies[0].querySelector('.range-grid');
      morph(title, titleText(), hadOld);
      months.forEach(function (m, mi) {
        var first = new Date(m.getFullYear(), m.getMonth(), 1);
        var start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
        var g = h('div', 'range-grid');
        for (var i = 0; i < 42; i++) {
          var d = new Date(start); d.setDate(start.getDate() + i);
          var b = h('button', 'range-day no-swell', String(d.getDate()));
          b.className = 'range-day no-swell' + (d.getMonth() !== m.getMonth() ? ' is-out' : '') + (+d === +today ? ' is-today' : '');
          b.type = 'button'; b._d = d; b.dataset.date = key(d);
          b.setAttribute('aria-label', long(d));
          g.appendChild(b);
        }
        var body = bodies[mi];
        var old = body.querySelector('.range-grid');
        if (old) {
          old.classList.add('range-old'); old.inert = true;
          vanish(old, { kind: 'dl', dir: -dir * 14 });
          body.appendChild(g);
          appear(g, { kind: 'dl', glow: false });
        } else body.appendChild(g);
      });
      mark();
    }
    function mark() {
      pop.querySelectorAll('.range-day').forEach(function (b) {
        var d = b._d, s = sel.start, e = sel.end;
        var on = !!(s && e && +d > +s && +d < +e);
        b.classList.toggle('is-in-range', on);
        b.classList.toggle('is-start', !!s && +d === +s);
        b.classList.toggle('is-end', !!e && +d === +e);
        var state = '';
        if (s && +d === +s) state = ', awal rentang';
        else if (e && +d === +e) state = ', akhir rentang';
        else if (on) state = ', dalam rentang';
        b.setAttribute('aria-label', long(d) + state);
      });
    }
    function preview(to) {
      pop.querySelectorAll('.range-day.is-preview').forEach(function (b) { b.classList.remove('is-preview'); });
      if (!sel.start || sel.end || !to) return;
      var lo = to < sel.start ? to : sel.start, hi = to < sel.start ? sel.start : to;
      pop.querySelectorAll('.range-day').forEach(function (b) {
        if (+b._d > +lo && +b._d < +hi) b.classList.add('is-preview');
      });
    }
    function setBtn() {
      btn.classList.toggle('is-empty', !sel.start);
      var label = fmtRange(sel.start, sel.end);
      if (btnMl) morph(btnMl, label); else btn.textContent = label;
      if (status) status.innerHTML = sel.start
        ? 'Dipilih: <b>' + label + (sel.end ? ' · ' + dayCount(sel.start, sel.end) + ' hari' : '') + '</b>'
        : 'Belum ada rentang dipilih.';
      if (count) count.textContent = !sel.start ? '—' : (!sel.end ? 'Pilih tanggal akhir.' : dayCount(sel.start, sel.end) + ' hari');
    }
    function confirm() {
      clearFieldErr(root);
      setBtn();
      if (cfg.onPick) cfg.onPick({ start: sel.start, end: sel.end });
      wire.close(true);
    }
    function pick(d) {
      d = atMidnight(d);
      if (sel.start && sel.end) sel = { start: d, end: null };
      else if (!sel.start) sel.start = d;
      else if (+d === +sel.start) sel.start = null;
      else if (d < sel.start) sel.start = d;
      else sel.end = d;
      preview(null);
      mark();
      if (sel.start && sel.end) confirm(); else setBtn();
    }
    function focusDay(d) {
      d = atMidnight(d);
      var b = pop.querySelector('[data-date="' + key(d) + '"]');
      if (!b) {
        /* Arrowed past the two visible months: shift the view so the
           focused day's month is the left grid, then focus it. The
           preview left focus stranded on the old day here. */
        view = new Date(d.getFullYear(), d.getMonth(), 1);
        render(0);
        b = pop.querySelector('[data-date="' + key(d) + '"]');
      }
      if (b) b.focus();
    }
    pop.addEventListener('click', function (e) {
      var n = e.target.closest('[data-nav]'), day = e.target.closest('.range-day'),
        preset = e.target.closest('[data-preset]'), act = e.target.closest('[data-act]');
      if (n) { view.setMonth(view.getMonth() + (+n.dataset.nav)); render(+n.dataset.nav); }
      else if (day) pick(day._d);
      else if (preset) {
        var s, en;
        if (preset.dataset.preset === 'week') {
          s = new Date(today); s.setDate(today.getDate() - ((today.getDay() + 6) % 7));
          en = new Date(s); en.setDate(s.getDate() + 6);
        } else {
          s = new Date(today.getFullYear(), today.getMonth(), 1);
          en = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        }
        sel = { start: s, end: en };
        mark();
        confirm();
      } else if (act) {
        sel = { start: null, end: null };
        preview(null);
        mark();
        setBtn();
        if (cfg.onPick) cfg.onPick(null);
      }
    });
    pop.addEventListener('mouseover', function (e) {
      var day = e.target.closest('.range-day');
      preview(day ? day._d : null);
    });
    pop.addEventListener('mouseleave', function () { preview(null); });
    pop.addEventListener('keydown', function (e) {
      var day = e.target.closest('.range-day');
      if (!day) return;
      var d = day._d, handled = true;
      if (e.key === 'ArrowRight') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      else if (e.key === 'ArrowLeft') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
      else if (e.key === 'ArrowDown') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7);
      else if (e.key === 'ArrowUp') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 7);
      else if (e.key === 'Home') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
      else if (e.key === 'End') d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (6 - ((d.getDay() + 6) % 7)));
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(d); return; }
      else if (e.key === 'Escape') { e.preventDefault(); wire.close(true); return; }
      else handled = false;
      if (!handled) return;
      e.preventDefault();
      focusDay(d);
    });
    var api = {
      value: function () { return sel.start ? { start: sel.start, end: sel.end } : null; },
      set: function (v) {
        sel = v ? { start: atMidnight(v.start), end: v.end ? atMidnight(v.end) : null } : { start: null, end: null };
        mark(); setBtn();
      },
      open: function () { wire.open(); },
      close: function () { wire.close(false); }
    };
    var wire = popWire(root, btn, pop, api, function () { focusDay(sel.start || today); });
    render(0);
    setBtn();
    return api;
  }

  /* colorpicker: five label tones plus no colour, one click confirms.
     cfg.value is a tone id or null; cfg.tones may override the palette;
     onPick(id|null). */
  function colorpicker(root, cfg) {
    cfg = cfg || {};
    var TONES = cfg.tones || [
      { id: 'dev', name: 'Dev', token: 'var(--label-dev)' },
      { id: 'desain', name: 'Desain', token: 'var(--label-desain)' },
      { id: 'riset', name: 'Riset', token: 'var(--label-riset)' },
      { id: 'konten', name: 'Konten', token: 'var(--label-konten)' },
      { id: 'docs', name: 'Docs', token: 'var(--label-docs)' },
      { id: 'none', name: 'Tanpa warna', token: null }
    ];
    var btn = root.querySelector('.color-btn');
    var pop = document.getElementById(root.id + 'Pop') || root.parentElement.querySelector('.color-pop');
    var status = document.getElementById(root.id + 'Status');
    var grid = pop.querySelector('.color-grid');
    var foot = pop.querySelector('.color-status');
    var dot = btn.querySelector('.color-dot');
    var value = cfg.value || null;
    var btnMl = seedMl(btn);
    TONES.forEach(function (t) {
      var b = h('button', 'color-opt');
      b.type = 'button';
      b.dataset.tone = t.id;
      b.setAttribute('role', 'option');
      b.setAttribute('aria-label', t.name);
      var sw = h('span', 'color-sw');
      if (t.token) sw.style.setProperty('--tone', t.token);
      if (t.id === 'none') sw.innerHTML = icon('minus');
      var nm = h('span', 'color-name', esc(t.name));
      b.appendChild(sw); b.appendChild(nm);
      grid.appendChild(b);
    });
    function toneOf(id) {
      for (var i = 0; i < TONES.length; i++) if (TONES[i].id === id) return TONES[i];
      return null;
    }
    function setBtn() {
      var t = toneOf(value);
      btn.classList.toggle('is-empty', !t);
      if (t && t.token) dot.style.setProperty('--tone', t.token); else dot.style.removeProperty('--tone');
      var label = t ? t.name : 'Pilih warna';
      if (btnMl) morph(btnMl, label); else btn.textContent = label;
      if (status) status.innerHTML = t ? 'Dipilih: <b>' + esc(t.name) + '</b>' : 'Belum ada warna dipilih.';
      if (foot) foot.textContent = t ? 'Warna: ' + t.name : 'Tanpa warna';
    }
    function mark() {
      grid.querySelectorAll('.color-opt').forEach(function (b) {
        var on = (value === null && b.dataset.tone === 'none') || b.dataset.tone === value;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    function focusOpt(id) {
      var b = grid.querySelector('[data-tone="' + id + '"]');
      if (b) b.focus();
    }
    function confirm() {
      clearFieldErr(root);
      setBtn(); mark();
      if (cfg.onPick) cfg.onPick(value);
      wire.close(true);
    }
    function pick(id) { value = id === 'none' ? null : id; confirm(); }
    pop.addEventListener('click', function (e) {
      var opt = e.target.closest('.color-opt'), act = e.target.closest('[data-act]');
      if (opt) pick(opt.dataset.tone);
      else if (act) { value = null; setBtn(); mark(); if (cfg.onPick) cfg.onPick(null); }
    });
    pop.addEventListener('keydown', function (e) {
      var opt = e.target.closest('.color-opt');
      if (!opt) return;
      var idx = TONES.findIndex(function (t) { return t.id === opt.dataset.tone; });
      var handled = true, next = idx;
      if (e.key === 'ArrowRight') next = Math.min(TONES.length - 1, idx + 1);
      else if (e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
      else if (e.key === 'ArrowDown') next = Math.min(TONES.length - 1, idx + 3);
      else if (e.key === 'ArrowUp') next = Math.max(0, idx - 3);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = TONES.length - 1;
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(opt.dataset.tone); return; }
      else if (e.key === 'Escape') { e.preventDefault(); wire.close(true); return; }
      else handled = false;
      if (!handled) return;
      e.preventDefault();
      focusOpt(TONES[next].id);
    });
    var api = {
      value: function () { return value; },
      set: function (v) { value = v || null; setBtn(); mark(); },
      open: function () { wire.open(); },
      close: function () { wire.close(false); }
    };
    var wire = popWire(root, btn, pop, api, function () { focusOpt(value || TONES[0].id); });
    setBtn(); mark();
    return api;
  }

  /* treeview: wire one .tree (roving tabindex, arrows, type-ahead).
     cfg.onSelect(label, item), cfg.onToggle(item, open); the status line
     is the element with id <tree id>Status, when present. */
  function treeview(tree, cfg) {
    cfg = cfg || {};
    var status = cfg.status || document.getElementById(tree.id + 'Status');
    var typeTimer = null, typeBuf = '';
    function rows() { return Array.prototype.slice.call(tree.querySelectorAll('.tree-row')); }
    function itemOf(row) { return row.closest('.tree-item'); }
    function kidsOf(item) { return item.querySelector(':scope > .tree-children'); }
    function isLeaf(item) { return !kidsOf(item); }
    function visibleRows() {
      return rows().filter(function (r) { return !r.closest('.tree-children[hidden]'); });
    }
    function navRows() {
      return visibleRows().filter(function (r) {
        var it = itemOf(r);
        return !it.classList.contains('is-disabled') || !isLeaf(it);
      });
    }
    function focusRow(row) {
      rows().forEach(function (r) { r.tabIndex = -1; });
      row.tabIndex = 0;
      row.focus();
    }
    function labelOf(row) { return row.querySelector('.tree-label').textContent; }
    function select(row, focus) {
      var item = itemOf(row);
      if (item.classList.contains('is-disabled')) return;
      rows().forEach(function (r) {
        var it = itemOf(r);
        it.classList.remove('is-selected');
        it.setAttribute('aria-selected', 'false');
        r.tabIndex = -1;
      });
      item.classList.add('is-selected');
      item.setAttribute('aria-selected', 'true');
      row.tabIndex = 0;
      if (focus) row.focus();
      if (status) {
        var ml = status.querySelector('.ml');
        if (ml) morph(ml, 'Dipilih: ' + labelOf(row));
        else status.textContent = 'Dipilih: ' + labelOf(row);
      }
      if (cfg.onSelect) cfg.onSelect(labelOf(row), item);
    }
    function setOpen(item, open) {
      var kids = kidsOf(item);
      if (!kids) return;
      item.classList.toggle('is-open', open);
      item.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleShown(kids, open);
      if (!open) {
        var active = document.activeElement;
        if (active && active.closest && active.closest('.tree-row') && kids.contains(active.closest('.tree-row'))) {
          focusRow(item.querySelector(':scope > .tree-row'));
        }
      }
      if (cfg.onToggle) cfg.onToggle(item, open);
    }
    tree.addEventListener('click', function (e) {
      var tog = e.target.closest('.tree-toggle');
      if (tog) {
        var it = tog.closest('.tree-item');
        setOpen(it, !it.classList.contains('is-open'));
        return;
      }
      var row = e.target.closest('.tree-row');
      if (row) select(row, false);
    });
    tree.addEventListener('keydown', function (e) {
      var row = e.target.closest('.tree-row');
      if (!row) return;
      var nav = navRows();
      var idx = nav.indexOf(row);
      if (idx < 0) return;
      var item = itemOf(row);
      var handled = true;
      if (e.key === 'ArrowDown') { var n = nav[idx + 1]; if (n) focusRow(n); }
      else if (e.key === 'ArrowUp') { var p = nav[idx - 1]; if (p) focusRow(p); }
      else if (e.key === 'ArrowRight') {
        if (!isLeaf(item) && !item.classList.contains('is-open')) setOpen(item, true);
        else if (!isLeaf(item)) {
          var first = nav.filter(function (r) { return item.contains(r) && r !== row; })[0];
          if (first) focusRow(first);
        }
      } else if (e.key === 'ArrowLeft') {
        if (!isLeaf(item) && item.classList.contains('is-open')) setOpen(item, false);
        else {
          var parent = item.parentElement.closest('.tree-item');
          if (parent) focusRow(parent.querySelector(':scope > .tree-row'));
        }
      }
      else if (e.key === 'Home') focusRow(nav[0]);
      else if (e.key === 'End') focusRow(nav[nav.length - 1]);
      else if (e.key === 'Enter' || e.key === ' ') select(row, true);
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        typeBuf += e.key.toLowerCase();
        clearTimeout(typeTimer);
        typeTimer = setTimeout(function () { typeBuf = ''; }, 800);
        var after = nav.slice(idx + 1).concat(nav.slice(0, idx + 1));
        var hit = null;
        after.some(function (r) {
          if (labelOf(r).toLowerCase().indexOf(typeBuf) === 0) { hit = r; return true; }
          return false;
        });
        if (hit) focusRow(hit);
      }
      else handled = false;
      if (handled) e.preventDefault();
    });
    return {
      selected: function () {
        var it = tree.querySelector('.tree-item.is-selected > .tree-row');
        return it ? labelOf(it) : null;
      }
    };
  }

  /* memberpicker: searchable member list, one click confirms.
     cfg.members is [{id, name, role, initials, hue, disabled?}];
     cfg.value a member id or null; onPick(id|null). */
  function memberpicker(root, cfg) {
    cfg = cfg || {};
    var MEMBERS = cfg.members || [];
    var btn = root.querySelector('.member-btn');
    var pop = document.getElementById(root.id + 'Pop') || root.parentElement.querySelector('.member-pop');
    var status = document.getElementById(root.id + 'Status');
    var list = pop.querySelector('.member-list');
    var empty = pop.querySelector('.member-empty');
    var search = pop.querySelector('.member-search .inp');
    var foot = pop.querySelector('.member-status');
    var ava = btn.querySelector('.avatar');
    var value = cfg.value || null;
    var btnMl = seedMl(btn);
    root.querySelectorAll('[data-ic]').forEach(function (el) { el.innerHTML = icon(el.dataset.ic); });
    pop.querySelectorAll('[data-ic]').forEach(function (el) { el.innerHTML = icon(el.dataset.ic); });
    MEMBERS.forEach(function (m) {
      var b = h('button', 'menu-item member-opt');
      b.type = 'button';
      b.dataset.member = m.id;
      b.setAttribute('role', 'option');
      if (m.disabled) {
        b.classList.add('is-disabled');
        b.setAttribute('aria-disabled', 'true');
      }
      var av = h('span', 'avatar', esc(m.initials));
      av.style.setProperty('--h', m.hue);
      av.setAttribute('aria-hidden', 'true');
      var tx = h('span', 'member-text');
      tx.appendChild(h('span', 'member-name', esc(m.name)));
      tx.appendChild(h('span', 'member-role', esc(m.role)));
      b.appendChild(av); b.appendChild(tx);
      if (m.disabled) b.appendChild(h('span', 'menu-n', esc(m.disabled)));
      var ck = h('span', 'check-ic', icon('check'));
      ck.setAttribute('aria-hidden', 'true');
      b.appendChild(ck);
      list.appendChild(b);
    });
    function memberOf(id) {
      for (var i = 0; i < MEMBERS.length; i++) if (MEMBERS[i].id === id) return MEMBERS[i];
      return null;
    }
    function visibleOpts() {
      return Array.prototype.filter.call(list.querySelectorAll('.member-opt'), function (b) { return !b.hidden; });
    }
    function navOpts() {
      return visibleOpts().filter(function (b) { return !b.classList.contains('is-disabled'); });
    }
    function setBtn() {
      var m = memberOf(value);
      btn.classList.toggle('is-empty', !m);
      if (m) {
        ava.style.setProperty('--h', m.hue);
        ava.textContent = m.initials;
      } else {
        ava.style.removeProperty('--h');
        ava.innerHTML = icon('user');
      }
      var label = m ? m.name : 'Pilih anggota';
      if (btnMl) morph(btnMl, label); else btn.textContent = label;
      if (status) status.innerHTML = m ? 'Dipilih: <b>' + esc(m.name) + '</b> · ' + esc(m.role) : 'Belum ada anggota dipilih.';
      if (foot) foot.textContent = m ? 'Anggota: ' + m.name : 'Belum dipilih';
    }
    function mark() {
      list.querySelectorAll('.member-opt').forEach(function (b) {
        var on = b.dataset.member === value;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }
    function filter() {
      var q = (search.value || '').trim().toLowerCase();
      var shown = 0;
      list.querySelectorAll('.member-opt').forEach(function (b) {
        var m = memberOf(b.dataset.member);
        var hit = !q || m.name.toLowerCase().indexOf(q) >= 0 || m.role.toLowerCase().indexOf(q) >= 0;
        b.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    function firstNav() { return navOpts()[0] || null; }
    function lastNav() { var v = navOpts(); return v[v.length - 1] || null; }
    function stepOpt(cur, dir) {
      var v = navOpts();
      if (!v.length) return null;
      var i = v.indexOf(cur);
      if (i < 0) return dir > 0 ? v[0] : v[v.length - 1];
      return v[Math.min(v.length - 1, Math.max(0, i + dir))];
    }
    function confirm() {
      clearFieldErr(root);
      search.value = '';
      filter();
      setBtn(); mark();
      if (cfg.onPick) cfg.onPick(value);
      wire.close(true);
    }
    function pick(id) {
      var m = memberOf(id);
      if (!m || m.disabled) return;
      value = id;
      confirm();
    }
    search.addEventListener('input', filter);
    search.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); var f = firstNav(); if (f) f.focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); wire.close(true); }
    });
    list.addEventListener('click', function (e) {
      var opt = e.target.closest('.member-opt');
      if (opt) pick(opt.dataset.member);
    });
    list.addEventListener('keydown', function (e) {
      var opt = e.target.closest('.member-opt');
      if (!opt) return;
      var handled = true, target = null;
      if (e.key === 'ArrowDown') target = stepOpt(opt, 1);
      else if (e.key === 'ArrowUp') target = stepOpt(opt, -1);
      else if (e.key === 'Home') target = firstNav();
      else if (e.key === 'End') target = lastNav();
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(opt.dataset.member); return; }
      else if (e.key === 'Escape') { e.preventDefault(); wire.close(true); return; }
      else handled = false;
      if (!handled) return;
      e.preventDefault();
      if (target) target.focus();
    });
    pop.addEventListener('click', function (e) {
      var act = e.target.closest('[data-act]');
      if (act && act.dataset.act === 'clear') {
        value = null;
        search.value = '';
        filter();
        setBtn(); mark();
        if (cfg.onPick) cfg.onPick(null);
      }
    });
    var api = {
      value: function () { return value; },
      set: function (v) { value = v || null; setBtn(); mark(); },
      open: function () { wire.open(); },
      close: function () { wire.close(false); }
    };
    var wire = popWire(root, btn, pop, api, function () { search.focus(); search.select(); });
    filter(); setBtn(); mark();
    return api;
  }

  /* taginput: label list in a field; Enter or comma adds, Backspace on an
     empty input removes the last tag, Escape clears the draft. cfg.tags
     seeds the list, cfg.max caps it (8), onChange(tags) fires on add and
     remove. Tone is fixed by the word: known label words keep theirs, any
     other word hashes into the five label tones. */
  function taginput(root, cfg) {
    cfg = cfg || {};
    var MAX = cfg.max || 8;
    var TONES = ['tone-dev', 'tone-desain', 'tone-riset', 'tone-konten', 'tone-docs'];
    var KNOWN = { dev: 'tone-dev', desain: 'tone-desain', riset: 'tone-riset', konten: 'tone-konten', docs: 'tone-docs' };
    var box = root.querySelector('.tag-box');
    var tagsEl = root.querySelector('.tags');
    var type = root.querySelector('.tag-type');
    var hint = root.querySelector('.tag-hint > span:not(.tag-count)');
    var count = root.querySelector('.tag-count');
    var status = cfg.status || (root.id && document.getElementById(root.id + 'Status'));
    var tags = (cfg.tags || []).slice();
    var locked = root.classList.contains('is-disabled');
    var hintBase = hint ? hint.textContent : '';
    var hintTimer = null;
    /* The duplicate/limit note lives in the hint; announce it. */
    if (hint && !hint.hasAttribute('aria-live')) hint.setAttribute('aria-live', 'polite');
    function toneFor(word) {
      var key = word.toLowerCase();
      if (KNOWN[key]) return KNOWN[key];
      var sum = 0;
      for (var i = 0; i < key.length; i++) sum += key.charCodeAt(i);
      return TONES[sum % TONES.length];
    }
    function sayHint(text) {
      if (!hint) return;
      hint.textContent = text;
      if (hintTimer) clearTimeout(hintTimer);
      hintTimer = setTimeout(function () {
        hintTimer = null;
        hint.textContent = tags.length >= MAX ? 'Maksimal ' + MAX + ' label.' : hintBase;
      }, 1600);
    }
    function render(newWord) {
      tagsEl.innerHTML = '';
      tags.forEach(function (word) {
        var chip = h('span', 'tag ' + toneFor(word));
        chip.setAttribute('role', 'listitem');
        if (word === newWord) chip.classList.add('is-new');
        chip.appendChild(document.createTextNode(word));
        var x = h('button', 'tag-x', icon('x'));
        x.type = 'button';
        x.setAttribute('aria-label', 'Hapus label ' + word);
        x.addEventListener('click', function (e) {
          e.stopPropagation();
          remove(word);
          type.focus();
        });
        chip.appendChild(x);
        tagsEl.appendChild(chip);
      });
      if (count) count.textContent = tags.length ? tags.length + ' label' : 'Belum ada label';
      if (status) status.innerHTML = tags.length ? 'Label: <b>' + tags.map(esc).join(', ') + '</b>' : 'Belum ada label.';
      type.disabled = locked || tags.length >= MAX;
      if (hint && !hintTimer) hint.textContent = tags.length >= MAX ? 'Maksimal ' + MAX + ' label.' : hintBase;
    }
    function changed() { if (cfg.onChange) cfg.onChange(tags.slice()); }
    function add(word) {
      if (locked) return false;
      word = (word || '').trim();
      if (!word) return false;
      var dup = tags.some(function (t) { return t.toLowerCase() === word.toLowerCase(); });
      if (dup) { sayHint(word + ' sudah ada.'); return false; }
      if (tags.length >= MAX) { sayHint('Maksimal ' + MAX + ' label.'); return false; }
      tags.push(word);
      clearFieldErr(root);
      type.value = '';
      render(word);
      changed();
      return true;
    }
    function remove(word) {
      if (locked) return false;
      var i = tags.indexOf(word);
      if (i < 0) return false;
      tags.splice(i, 1);
      render(null);
      changed();
      return true;
    }
    box.addEventListener('click', function (e) {
      if (!e.target.closest('.tag-x')) type.focus();
    });
    type.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        add(type.value);
      } else if (e.key === 'Backspace' && !type.value && tags.length) {
        e.preventDefault();
        remove(tags[tags.length - 1]);
        type.focus();
      } else if (e.key === 'Escape') {
        type.value = '';
      }
    });
    render(null);
    return {
      value: function () { return tags.slice(); },
      set: function (v) { tags = (v || []).slice(); render(null); },
      add: add,
      remove: remove
    };
  }

  /* dropzone: drop or pick files into an Attachment list. cfg.files seeds
     records matching the rows already rendered; cfg.accept is the
     extension list (pdf, png, jpg, jpeg), cfg.maxBytes the per-file limit
     (10 MB). Accepted files land as uploading rows and settle at 100%;
     refused files are named in the error line. onChange(files) fires on
     accept and remove; list, status, err, and note default to the
     <id>List/<id>Status/<id>Err/<id>Note siblings. */
  function dropzone(zone, cfg) {
    cfg = cfg || {};
    var MAX_BYTES = cfg.maxBytes || 10 * 1024 * 1024;
    var ACCEPT = cfg.accept || ['pdf', 'png', 'jpg', 'jpeg'];
    var input = zone.querySelector('input[type="file"]');
    var pick = zone.querySelector('.drop-pick');
    var base = zone.id || '';
    var list = cfg.list || (base && document.getElementById(base + 'List'));
    var status = cfg.status || (base && document.getElementById(base + 'Status'));
    var err = cfg.err || (base && document.getElementById(base + 'Err'));
    var note = cfg.note || (base && document.getElementById(base + 'Note'));
    var files = (cfg.files || []).slice();
    var locked = zone.classList.contains('is-disabled');
    var dragDepth = 0;
    if (cfg.accept && input) input.setAttribute('accept', ACCEPT.map(function (e) { return '.' + e; }).join(','));
    if (list) Array.prototype.forEach.call(list.children, function (li, i) { if (files[i]) li._dzFile = files[i]; });
    function extOf(name) {
      var i = name.lastIndexOf('.');
      return i >= 0 ? name.slice(i + 1).toLowerCase() : '';
    }
    function fmtSize(bytes) {
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
    }
    function fmtLimit(bytes) {
      return bytes % (1024 * 1024) === 0 ? (bytes / (1024 * 1024)) + ' MB' : fmtSize(bytes);
    }
    function shortDate(d) {
      var months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      return d.getDate() + ' ' + months[d.getMonth()];
    }
    function totalBytes() {
      return files.reduce(function (s, f) { return s + f.size; }, 0);
    }
    function renderStatus(rejected, acceptedNow) {
      if (status) {
        if (rejected) status.textContent = acceptedNow + ' diterima · ' + rejected + ' ditolak';
        else if (!files.length) status.textContent = 'Belum ada file';
        else status.textContent = files.length + ' file · ' + fmtSize(totalBytes());
      }
      if (note) {
        note.innerHTML = files.length
          ? 'Lampiran: <b>' + files.map(function (f) { return esc(f.name); }).join(', ') + '</b>'
          : 'Belum ada file.';
      }
    }
    function showErr(msg) {
      zone.classList.add('is-err');
      if (err) { err.hidden = false; err.textContent = msg; }
    }
    function clearErr() {
      zone.classList.remove('is-err');
      if (err) { err.hidden = true; err.textContent = ''; }
    }
    function changed() { if (cfg.onChange) cfg.onChange(files.slice()); }
    function finishRow(li, file) {
      li.classList.remove('is-uploading');
      var body = li.querySelector('.attach-body');
      body.innerHTML = '';
      var name = h('a', 'attach-name', esc(file.name));
      name.href = '#';
      name.setAttribute('data-name', file.name);
      var meta = h('span', 'attach-meta', esc(fmtSize(file.size) + ' · ' + shortDate(new Date()) + ' · Kamu'));
      body.appendChild(name);
      body.appendChild(meta);
      var actions = li.querySelector('.attach-actions');
      actions.innerHTML = '';
      var dl = h('button', 'attach-btn', icon('arrow', 'ic-down'));
      dl.type = 'button';
      dl.setAttribute('aria-label', 'Unduh ' + file.name);
      dl.setAttribute('data-act', 'dl');
      dl.setAttribute('data-name', file.name);
      actions.appendChild(dl);
      var rm = h('button', 'attach-btn is-danger', icon('trash'));
      rm.type = 'button';
      rm.setAttribute('aria-label', 'Hapus ' + file.name);
      rm.setAttribute('data-act', 'rm');
      rm.setAttribute('data-name', file.name);
      actions.appendChild(rm);
    }
    function removeFile(file, li) {
      if (!file || !li || li._dzGone) return;
      li._dzGone = true;
      if (li._dzTimer) { clearInterval(li._dzTimer); li._dzTimer = null; }
      files = files.filter(function (f) { return f !== file; });
      vanish(li, { kind: 'dl' }).then(function () { li.remove(); renderStatus(0); changed(); });
    }
    function addUploadingRow(file) {
      var li = h('li', 'attach is-uploading');
      li.setAttribute('role', 'listitem');
      li._dzFile = file;
      var tile = h('span', 'attach-ic', esc(extOf(file.name).toUpperCase().slice(0, 4) || 'FILE'));
      tile.setAttribute('aria-hidden', 'true');
      var body = h('div', 'attach-body');
      var name = h('span', 'attach-name', esc(file.name));
      var meta = h('span', 'attach-meta', 'Mengunggah · 0%');
      var bar = h('span', 'progress');
      bar.setAttribute('role', 'progressbar');
      bar.setAttribute('aria-valuemin', '0');
      bar.setAttribute('aria-valuemax', '100');
      bar.setAttribute('aria-valuenow', '0');
      bar.setAttribute('aria-label', 'Mengunggah ' + file.name);
      var fill = h('span', 'progress-fill');
      bar.appendChild(fill);
      body.appendChild(name); body.appendChild(meta); body.appendChild(bar);
      var actions = h('div', 'attach-actions');
      var cancel = h('button', 'attach-btn', icon('x'));
      cancel.type = 'button';
      cancel.setAttribute('aria-label', 'Batalkan unggahan ' + file.name);
      cancel.addEventListener('click', function () { removeFile(file, li); });
      actions.appendChild(cancel);
      li.appendChild(tile); li.appendChild(body); li.appendChild(actions);
      list.appendChild(li);
      appear(li, { kind: 'dl', glow: false });
      var pct = 0;
      li._dzTimer = setInterval(function () {
        pct = Math.min(100, pct + 20);
        meta.textContent = 'Mengunggah · ' + pct + '%';
        bar.setAttribute('aria-valuenow', String(pct));
        fill.style.width = pct + '%';
        if (pct >= 100) {
          clearInterval(li._dzTimer);
          li._dzTimer = null;
          finishRow(li, file);
        }
      }, 120);
    }
    function receive(incoming) {
      var accepted = 0, rejected = 0, firstMsg = '';
      if (locked) return { accepted: 0, rejected: 0 };
      Array.prototype.forEach.call(incoming, function (f) {
        var ext = extOf(f.name);
        if (ACCEPT.indexOf(ext) < 0) {
          rejected++;
          if (!firstMsg) firstMsg = f.name + ' bukan jenis yang diterima.';
        } else if (f.size > MAX_BYTES) {
          rejected++;
          if (!firstMsg) firstMsg = f.name + ' terlalu besar (maks ' + fmtLimit(MAX_BYTES) + ').';
        } else {
          accepted++;
          var rec = { name: f.name, size: f.size };
          files.push(rec);
          if (list) addUploadingRow(rec);
        }
      });
      if (rejected) {
        showErr(firstMsg);
        renderStatus(rejected, accepted);
      } else if (accepted) {
        clearErr();
        renderStatus(0);
      }
      if (accepted) changed();
      return { accepted: accepted, rejected: rejected };
    }
    function openPicker() {
      if (locked || !input) return;
      input.click();
    }
    zone.addEventListener('click', function (e) {
      if (e.target === input || e.target.closest('.drop-pick')) return;
      openPicker();
    });
    if (pick) pick.addEventListener('click', function (e) {
      e.stopPropagation();
      openPicker();
    });
    zone.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.drop-pick')) {
        e.preventDefault();
        openPicker();
      }
    });
    if (input) input.addEventListener('change', function () {
      receive(input.files);
      input.value = '';
    });
    /* Always preventDefault, even locked: an ignored drop must not let
       the browser navigate to the dropped file. */
    zone.addEventListener('dragenter', function (e) {
      e.preventDefault();
      if (locked) return;
      dragDepth++;
      zone.classList.add('is-over');
    });
    zone.addEventListener('dragover', function (e) { e.preventDefault(); });
    zone.addEventListener('dragleave', function () {
      if (locked) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (!dragDepth) zone.classList.remove('is-over');
    });
    zone.addEventListener('drop', function (e) {
      e.preventDefault();
      dragDepth = 0;
      zone.classList.remove('is-over');
      if (!locked && e.dataTransfer) receive(e.dataTransfer.files);
    });
    if (list) list.addEventListener('click', function (e) {
      var li = e.target.closest('.attach');
      var name = e.target.closest('.attach-name');
      if (name && name.tagName === 'A') {
        e.preventDefault();
        if (cfg.onOpen) cfg.onOpen(name.getAttribute('data-name') || name.textContent, li);
        return;
      }
      var btn = e.target.closest('[data-act]');
      if (!btn || !li) return;
      if (btn.getAttribute('data-act') === 'rm') removeFile(li._dzFile, li);
      else if (btn.getAttribute('data-act') === 'dl' && cfg.onDownload) cfg.onDownload(btn.getAttribute('data-name'), li);
    });
    if (!locked) renderStatus(0);
    return {
      value: function () { return files.slice(); },
      receive: receive,
      remove: function (name) {
        if (!list) return;
        Array.prototype.forEach.call(list.children, function (li) {
          if (li._dzFile && li._dzFile.name === name && !li._dzGone) removeFile(li._dzFile, li);
        });
      }
    };
  }

  /* editabletext: click-to-edit text. Enter or blur commits, Escape
     reverts, an empty commit reverts. cfg.value seeds the text (default:
     the rendered text, empty while .is-empty), cfg.emptyText and
     cfg.statusLabel name the empty state and the status line,
     onCommit(value) fires when a commit changes the value. */
  function editabletext(root, cfg) {
    cfg = cfg || {};
    var text = root.querySelector('.edit-text');
    var input = root.querySelector('.edit-inp');
    var status = cfg.status || (root.id && document.getElementById(root.id + 'Status'));
    var locked = root.classList.contains('is-disabled');
    var emptyText = cfg.emptyText || 'Belum diatur';
    var statusLabel = cfg.statusLabel || 'Judul';
    function curText() {
      var el = text.querySelector('.ml-cur:not(.ml-old)');
      return el ? el.textContent : text.textContent;
    }
    var value = cfg.value != null ? cfg.value : (text.classList.contains('is-empty') ? '' : curText());
    var editing = false;
    var closing = false;
    function renderStatus() {
      if (!status) return;
      if (!value) {
        status.textContent = emptyText;
      } else {
        status.innerHTML = '';
        status.appendChild(document.createTextNode(statusLabel + ': '));
        var b = document.createElement('b');
        b.textContent = value;
        status.appendChild(b);
      }
    }
    function paint(animate) {
      var next = value || emptyText;
      text.classList.toggle('is-empty', !value);
      var ml = text.querySelector('.ml');
      if (ml) morph(ml, next, animate);
      else text.textContent = next;
    }
    function open() {
      if (locked || editing) return;
      editing = true;
      var w = Math.max(120, text.offsetWidth + 2);
      var max = root.parentElement ? root.parentElement.clientWidth : 0;
      input.style.width = Math.min(w, max || w) + 'px';
      input.value = value;
      text.hidden = true;
      input.hidden = false;
      appear(input, { kind: 'dl', glow: false });
      input.focus();
      input.select();
    }
    function close(commit, refocus) {
      if (!editing || closing) return;
      closing = true;
      var next = input.value.trim();
      var changedValue = false;
      if (commit && next && next !== value) {
        value = next;
        changedValue = true;
        paint(true);
      } else if (commit && !next && value) {
        /* Empty commit reverts: the field can never be left blank. */
        input.value = value;
      } else if (!value) {
        paint(true);
      }
      renderStatus();
      input.hidden = true;
      text.hidden = false;
      editing = false;
      closing = false;
      if (refocus) text.focus();
      if (changedValue && cfg.onCommit) cfg.onCommit(value);
    }
    text.addEventListener('click', function () { open(); });
    text.addEventListener('keydown', function (e) {
      if (locked) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        close(true, true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        input.value = value;
        close(false, true);
      }
    });
    input.addEventListener('blur', function () { close(true, false); });
    if (cfg.value != null) paint(false);
    if (!locked) renderStatus();
    return {
      value: function () { return value; },
      set: function (v) {
        value = (v || '').trim();
        if (editing) input.value = value;
        paint(false);
        renderStatus();
      },
      open: open,
      editing: function () { return editing; }
    };
  }

  /* notificationlist: unread rows clear on click; the badge, read-all
     button, and status line track the unread count. onOpen(item, row)
     fires on every row click, onRead(item) when a row turns read.
     prepend(html, label) adds a new unread row at the top. */
  function notificationlist(root, cfg) {
    cfg = cfg || {};
    var list = root.querySelector('.notif-list');
    var badge = root.querySelector('.badge');
    var readAll = root.querySelector('.notif-read-all');
    var status = root.querySelector('.notif-status');
    var marking = new Set();
    function setText(host, next) {
      var ml = host.querySelector('.ml');
      var cur = host.querySelector('.ml-cur:not(.ml-old)');
      if (ml) morph(ml, next);
      else if (cur) cur.textContent = next;
      else host.textContent = next;
    }
    function unread() {
      return list ? list.querySelectorAll('.notif-item.is-unread').length : 0;
    }
    function renderHead(initial) {
      var n = unread();
      var label = n === 0 ? 'Semua sudah dibaca' : (n === 1 ? '1 belum dibaca' : n + ' belum dibaca');
      if (status) setText(status, label);
      if (badge) {
        setText(badge, String(n));
        if (initial) { badge.hidden = n === 0; badge._on = n > 0; }
        else { pop(badge); toggleShown(badge, n > 0); }
      }
      if (readAll) {
        if (initial) { readAll.hidden = n === 0; readAll._on = n > 0; }
        else toggleShown(readAll, n > 0);
      }
    }
    function markRead(item, stagger) {
      if (!item || !item.classList.contains('is-unread') || marking.has(item)) return;
      marking.add(item);
      var done = function () {
        marking.delete(item);
        item.classList.remove('is-unread');
        var row = item.querySelector('.notif-row');
        if (row) {
          var label = row.getAttribute('aria-label') || '';
          row.setAttribute('aria-label', label.replace(', belum dibaca', ', sudah dibaca'));
        }
        renderHead(false);
        if (cfg.onRead) cfg.onRead(item);
      };
      var dot = item.querySelector('.notif-dot');
      var run = function () {
        if (dot) vanish(dot, { kind: 'dl' });
        setTimeout(done, 60);
      };
      if (stagger) setTimeout(run, stagger);
      else run();
    }
    function markAllRead() {
      if (!list) return;
      var step = Math.round(motion().stagger);
      list.querySelectorAll('.notif-item.is-unread').forEach(function (item, i) { markRead(item, i * step); });
    }
    if (list) list.addEventListener('click', function (e) {
      var row = e.target.closest('.notif-row');
      if (!row) return;
      var item = row.closest('.notif-item');
      markRead(item, 0);
      if (cfg.onOpen) cfg.onOpen(item, row);
    });
    if (readAll) readAll.addEventListener('click', markAllRead);
    if (list) renderHead(true);
    return {
      unread: unread,
      markAllRead: markAllRead,
      prepend: function (html, label) {
        if (!list) return null;
        var li = h('li', 'notif-item is-unread', html);
        var row = li.querySelector('.notif-row');
        if (row && label) row.setAttribute('aria-label', label);
        list.insertBefore(li, list.firstChild);
        appear(li, { kind: 'hb', glow: true });
        renderHead(false);
        return li;
      }
    };
  }

  /* ---- bundle catch-up 2026-12-21: v1.34.0-v1.42.0 ---- */
  /* Shared by the hooks below: status lines morph through their .ml host
     when they have one; copy buttons share one honest clipboard path. */
  function statusSay(status, text) {
    if (!status) return;
    var host = status.classList && status.classList.contains('ml') ? status : status.querySelector('.ml');
    if (host) morph(host, text, true);
    else status.textContent = text;
  }
  function statusEl(root, cfg) {
    return cfg.status || (root.id && document.getElementById(root.id + 'Status')) || null;
  }
  function fillIcons(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-icon]'), function (el) {
      if (!el.firstChild) el.innerHTML = icon(el.getAttribute('data-icon'));
    });
  }
  /* Resolves true only when the copy actually landed: the async clipboard
     first, the textarea fallback on rejection or absence. The previews
     claimed success on rejection (and CodeBlock after a 500ms timer). */
  function copyText(value) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).then(function () { return true; }, fallback);
    }
    return Promise.resolve(fallback());
  }
  /* Salin -> Disalin for the confirm hold, then back; a failed copy keeps
     the label and says so in the status instead of claiming success. */
  function wireCopy(btn, getValue, cfg, okText, failText) {
    var timer = null;
    function copy() {
      var value = getValue();
      return copyText(value).then(function (ok) {
        if (ok) {
          btn.textContent = 'Disalin';
          statusSay(cfg.status, okText(value));
          if (timer) clearTimeout(timer);
          timer = setTimeout(function () { btn.textContent = 'Salin'; }, motion().confirmHold || 1600);
        } else {
          statusSay(cfg.status, failText(value));
        }
        if (cfg.onCopy) cfg.onCopy(value, ok);
        return ok;
      });
    }
    btn.addEventListener('click', copy);
    return copy;
  }

  /* reaction: two toggleable kinds (suka, setuju) plus the add menu.
     cfg.reactions seeds {suka: {count, mine, names}, setuju: {...}};
     names are newest first and start with "Kamu" when mine. A disabled
     row (.is-disabled or cfg.disabled) never toggles and never opens the
     menu. onToggle(kind, mine, value) fires after every toggle. */
  function reaction(root, cfg) {
    cfg = cfg || {};
    var KINDS = {
      suka: { id: 'suka', icon: 'heart', label: 'Suka', verb: 'menyukai' },
      setuju: { id: 'setuju', icon: 'check', label: 'Setuju', verb: 'menyetujui' }
    };
    var ORDER = ['suka', 'setuju'];
    var disabled = !!cfg.disabled || root.classList.contains('is-disabled');
    var status = statusEl(root, cfg);
    var state = {};
    var rollers = {};
    var addBtn = null;
    var openMenu = null;

    function seed(initial) {
      state = {};
      ORDER.forEach(function (k) {
        var r = initial && initial[k];
        if (!r || !(r.count > 0)) return;
        var names = (r.names || []).slice();
        /* Keep names and mine in agreement: the label reads both. */
        names = names.filter(function (n) { return n !== 'Kamu'; });
        if (r.mine) names.unshift('Kamu');
        state[k] = { count: r.count, mine: !!r.mine, names: names };
      });
    }
    function value() {
      var out = {};
      ORDER.forEach(function (k) {
        if (state[k]) out[k] = { count: state[k].count, mine: state[k].mine, names: state[k].names.slice() };
      });
      return out;
    }
    function namesText(names) {
      if (names.length === 0) return '';
      if (names.length === 1) return names[0];
      if (names.length === 2) return names[0] + ' dan ' + names[1];
      return names[0] + ', ' + names[1] + ', dan ' + (names.length - 2) + ' lainnya';
    }
    function pillLabel(kind, r) {
      var names = namesText(r.names);
      var tail = r.mine ? 'kamu sudah ' + KINDS[kind].verb : 'kamu belum ' + KINDS[kind].verb;
      return KINDS[kind].label + ', ' + r.count + ' reaksi' + (names ? ', ' + names : '') + ', ' + tail;
    }
    function renderStatus() {
      var parts = ORDER.filter(function (k) { return state[k] && state[k].count > 0; })
        .map(function (k) { return state[k].count + ' ' + KINDS[k].label.toLowerCase(); });
      statusSay(status, parts.length ? parts.join(' · ') : 'Belum ada reaksi');
    }
    function buildPill(kind) {
      var r = state[kind];
      var b = h('button', 'react' + (r.mine ? ' is-mine' : ''),
        icon(KINDS[kind].icon) + '<span class="react-count roller font-mono-tech"></span>');
      b.type = 'button';
      b.setAttribute('data-kind', kind);
      b.setAttribute('aria-pressed', r.mine ? 'true' : 'false');
      b.setAttribute('aria-label', pillLabel(kind, r));
      b.disabled = disabled;
      rollers[kind] = Roller(b.querySelector('.react-count'));
      rollers[kind].set(r.count);
      b.addEventListener('click', function () { toggle(kind); });
      return b;
    }
    function pillFor(kind) { return root.querySelector('.react[data-kind="' + kind + '"]'); }
    function toggle(kind) {
      if (disabled || !KINDS[kind]) return false;
      if (!state[kind]) {
        state[kind] = { count: 1, mine: true, names: ['Kamu'] };
        var pill = buildPill(kind);
        root.insertBefore(pill, addBtn);
        appear(pill, { kind: 'hb', glow: true });
        renderStatus();
        if (cfg.onToggle) cfg.onToggle(kind, true, value());
        return true;
      }
      var r = state[kind];
      var btn = pillFor(kind);
      r.mine = !r.mine;
      r.count += r.mine ? 1 : -1;
      if (r.mine) r.names.unshift('Kamu');
      else r.names = r.names.filter(function (n) { return n !== 'Kamu'; });
      if (r.count <= 0) {
        delete state[kind];
        delete rollers[kind];
        /* Removal follows the vanish itself, not a hardcoded timer, so a
           re-added pill is never the node that gets removed. */
        if (btn) vanish(btn, { kind: 'dl' });
        renderStatus();
        if (cfg.onToggle) cfg.onToggle(kind, false, value());
        return true;
      }
      if (btn) {
        btn.classList.toggle('is-mine', r.mine);
        btn.setAttribute('aria-pressed', r.mine ? 'true' : 'false');
        btn.setAttribute('aria-label', pillLabel(kind, r));
        if (rollers[kind]) rollers[kind].set(r.count);
        pop(btn.querySelector('.ic'), 0, 1.4);
      }
      renderStatus();
      if (cfg.onToggle) cfg.onToggle(kind, r.mine, value());
      return true;
    }
    function closeMenu(refocus) {
      if (!openMenu) return;
      var m = openMenu;
      openMenu = null;
      m.remove();
      if (addBtn) addBtn.setAttribute('aria-expanded', 'false');
      if (refocus && addBtn) addBtn.focus();
    }
    function openAddMenu() {
      if (disabled || openMenu) return;
      var menu = h('div', 'menu v-obsidian-surface react-menu');
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', 'Tambah reaksi');
      ORDER.forEach(function (k) {
        var mine = !!(state[k] && state[k].mine);
        var item = h('button', 'menu-item' + (mine ? ' is-mine' : ''),
          icon(KINDS[k].icon) + '<span>' + KINDS[k].label + '</span>' + (mine ? icon('check') : ''));
        item.type = 'button';
        item.setAttribute('role', 'menuitem');
        item.setAttribute('aria-label', KINDS[k].label + (mine ? ', sudah reaksimu' : ''));
        item.addEventListener('click', function (e) {
          e.preventDefault();
          closeMenu(true);
          toggle(k);
        });
        menu.appendChild(item);
      });
      /* role="menu" promises arrow keys; the preview only focused the
         first row and let Tab strand the open menu. */
      menu.addEventListener('keydown', function (e) {
        var items = Array.prototype.slice.call(menu.querySelectorAll('.menu-item'));
        var i = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          var next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
          items[next].focus();
        } else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
        else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
        else if (e.key === 'Tab') { closeMenu(false); }
      });
      document.body.appendChild(menu);
      popover(menu, addBtn);
      openMenu = menu;
      addBtn.setAttribute('aria-expanded', 'true');
      var first = menu.querySelector('.menu-item');
      if (first) first.focus();
    }
    function render() {
      closeMenu(false);
      root.innerHTML = '';
      rollers = {};
      ORDER.forEach(function (k) { if (state[k]) root.appendChild(buildPill(k)); });
      addBtn = h('button', 'react-add', icon('plus') + '<span>Tambah reaksi</span>');
      addBtn.type = 'button';
      addBtn.setAttribute('aria-haspopup', 'menu');
      addBtn.setAttribute('aria-expanded', 'false');
      addBtn.setAttribute('aria-label', 'Tambah reaksi');
      addBtn.disabled = disabled;
      addBtn.addEventListener('click', function () {
        if (openMenu) closeMenu(false); else openAddMenu();
      });
      root.appendChild(addBtn);
      renderStatus();
    }
    document.addEventListener('pointerdown', function (e) {
      if (openMenu && !root.contains(e.target) && !openMenu.contains(e.target)) closeMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openMenu) { e.preventDefault(); closeMenu(true); }
    });
    seed(cfg.reactions);
    render();
    return {
      value: value,
      toggle: toggle,
      set: function (reactions) { seed(reactions); render(); }
    };
  }

  /* divider: no behaviour hook. A plain, gold, labelled, or vertical
     rule is static markup; the stack gap is its spacing. See the
     Divider README. */

  /* sidebar: one active destination, a collapse toggle, disabled items
     that never activate. With cfg.onNavigate(label, item) the click is
     preventDefaulted and the consumer routes; without it the link
     navigates normally. cfg.status morphs "Aktif: <label>" (prefixed
     "Diciutkan · " while collapsed); onCollapse(collapsed) fires on
     toggle. [data-icon] slots are filled at install. */
  function sidebar(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    fillIcons(root);
    function labelOf(item) {
      var l = item && item.querySelector('.side-label');
      return l ? l.textContent.trim() : '';
    }
    function activeItem() { return root.querySelector('.side-item.is-active'); }
    function renderStatus() {
      var a = activeItem();
      statusSay(status, (root.classList.contains('is-collapsed') ? 'Diciutkan · ' : '') +
        'Aktif: ' + (a ? labelOf(a) : ''));
    }
    /* Collapsed, the label and count are display:none, so each item
       carries its name in aria-label; expanded, the visible text names
       it again. Only labels this hook set are removed. */
    function syncItemLabels() {
      var collapsed = root.classList.contains('is-collapsed');
      Array.prototype.forEach.call(root.querySelectorAll('.side-item'), function (item) {
        if (collapsed) {
          if (!item.hasAttribute('aria-label')) {
            var count = item.querySelector('.side-count');
            item.setAttribute('aria-label', labelOf(item) + (count ? ', ' + count.textContent.trim() : ''));
            item._sideLabel = true;
          }
        } else if (item._sideLabel) {
          item.removeAttribute('aria-label');
          delete item._sideLabel;
        }
      });
    }
    function syncToggle() {
      var toggle = root.querySelector('.side-collapse');
      if (!toggle) return;
      var collapsed = root.classList.contains('is-collapsed');
      toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      toggle.setAttribute('aria-label', collapsed ? 'Bentangkan navigasi' : 'Ciutkan navigasi');
      var label = toggle.querySelector('.side-collapse-label');
      if (label) label.textContent = collapsed ? 'Bentangkan' : 'Ciutkan';
    }
    function setActive(item) {
      if (typeof item === 'string') {
        item = Array.prototype.filter.call(root.querySelectorAll('.side-item'), function (a) {
          return labelOf(a) === item || a.getAttribute('href') === item;
        })[0];
      }
      if (!item || item.classList.contains('is-disabled')) return false;
      Array.prototype.forEach.call(root.querySelectorAll('.side-item.is-active'), function (a) {
        a.classList.remove('is-active');
        a.removeAttribute('aria-current');
      });
      item.classList.add('is-active');
      item.setAttribute('aria-current', 'page');
      renderStatus();
      return true;
    }
    function collapse(on) {
      var collapsed = on == null ? !root.classList.contains('is-collapsed') : !!on;
      root.classList.toggle('is-collapsed', collapsed);
      syncToggle();
      syncItemLabels();
      renderStatus();
      if (cfg.onCollapse) cfg.onCollapse(collapsed);
      return collapsed;
    }
    root.addEventListener('click', function (e) {
      var item = e.target.closest('.side-item');
      if (item) {
        /* A disabled item must not navigate either; the preview let the
           click fall through to the href. */
        if (item.classList.contains('is-disabled')) { e.preventDefault(); return; }
        if (setActive(item) && cfg.onNavigate) {
          e.preventDefault();
          cfg.onNavigate(labelOf(item), item);
        }
        return;
      }
      if (e.target.closest('.side-collapse')) collapse();
    });
    syncToggle();
    syncItemLabels();
    renderStatus();
    return {
      active: function () { var a = activeItem(); return a ? labelOf(a) : null; },
      setActive: setActive,
      collapse: collapse,
      collapsed: function () { return root.classList.contains('is-collapsed'); }
    };
  }

  /* pagehead: the back link and the action row. With cfg.onBack(label)
     the back click is preventDefaulted and the consumer routes; without
     it the link navigates normally. Every .ph-actions button reports
     through onAction(label, btn), not only the gold one. cfg.status
     morphs the preview's status lines. [data-icon] slots are filled. */
  function pagehead(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    fillIcons(root);
    root.addEventListener('click', function (e) {
      var back = e.target.closest('.ph-back');
      if (back) {
        var dest = back.textContent.trim().replace(/^Kembali ke\s+/, '');
        statusSay(status, 'Kembali ke ' + dest);
        if (cfg.onBack) { e.preventDefault(); cfg.onBack(dest, back); }
        return;
      }
      var btn = e.target.closest('.ph-actions button');
      if (btn) {
        var label = btn.textContent.trim();
        statusSay(status, 'Aksi terakhir: ' + label);
        if (cfg.onAction) cfg.onAction(label, btn);
      }
    });
    return {
      title: function () {
        var t = root.querySelector('.ph-title');
        return t ? t.textContent.trim() : '';
      }
    };
  }

  /* statusbar: the sync state is one of saved, saving, error, offline,
     read from the markup at install (the preview's cycle assumed it
     started saved). set(state, text) swaps class and words together;
     cfg.status morphs "Status: <text>"; onChange(state, text) fires. */
  function statusbar(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    var sync = root.querySelector('.sb-sync');
    var syncText = root.querySelector('.sb-sync-text');
    var STATES = {
      saved: 'Tersimpan',
      saving: 'Menyimpan',
      error: 'Sinkronisasi gagal',
      offline: 'Luring · perubahan tersimpan di perangkat'
    };
    var current = 'saved';
    Object.keys(STATES).forEach(function (k) {
      if (sync && sync.classList.contains('sb-' + k)) current = k;
    });
    function set(state, text) {
      if (!STATES[state] || !sync) return false;
      Object.keys(STATES).forEach(function (k) { sync.classList.remove('sb-' + k); });
      sync.classList.add('sb-' + state);
      current = state;
      var words = text || STATES[state];
      if (syncText) syncText.textContent = words;
      statusSay(status, 'Status: ' + words);
      if (cfg.onChange) cfg.onChange(state, words);
      return true;
    }
    return {
      state: function () { return current; },
      set: set,
      setCounts: function (text) {
        var counts = root.querySelector('.sb-counts');
        if (counts) counts.textContent = text;
      }
    };
  }

  /* banner: one strip, four tones. The role follows the tone (error is
     alert, the rest status) at install and on setTone, so markup that
     disagrees with its tone class is corrected. The close button
     dismisses with the exit motion; show() brings it back. cfg.status
     morphs the preview's status lines; onAction(label, btn) and
     onDismiss() fire. */
  function banner(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    var TONES = { info: 'info', success: 'berhasil', warning: 'peringatan', error: 'galat' };
    function tone() {
      var found = 'info';
      Object.keys(TONES).forEach(function (k) {
        if (root.classList.contains('banner-' + k)) found = k;
      });
      return found;
    }
    function syncRole() {
      root.setAttribute('role', tone() === 'error' ? 'alert' : 'status');
    }
    function setTone(next) {
      if (!TONES[next]) return false;
      Object.keys(TONES).forEach(function (k) { root.classList.remove('banner-' + k); });
      root.classList.add('banner-' + next);
      syncRole();
      statusSay(status, 'Status: Nada ' + TONES[next]);
      return true;
    }
    function dismiss() {
      if (root.hidden) return false;
      /* Focus must not be stranded inside the hidden strip. */
      if (root.contains(document.activeElement)) {
        if (cfg.returnFocus) cfg.returnFocus.focus();
        else document.activeElement.blur();
      }
      toggleShown(root, false);
      statusSay(status, 'Status: Pengumuman ditutup');
      if (cfg.onDismiss) cfg.onDismiss();
      return true;
    }
    function show() {
      toggleShown(root, true);
      statusSay(status, 'Status: Pengumuman tampil');
    }
    root.addEventListener('click', function (e) {
      if (e.target.closest('.banner-close')) { dismiss(); return; }
      var btn = e.target.closest('.banner-action');
      if (btn) {
        var label = btn.textContent.trim();
        statusSay(status, 'Status: Aksi terakhir: ' + label);
        if (cfg.onAction) cfg.onAction(label, btn);
      }
    });
    syncRole();
    return {
      tone: tone,
      setTone: setTone,
      dismiss: dismiss,
      show: show,
      visible: function () { return !root.hidden; }
    };
  }

  /* confirmdialog: one dialog at a time, Escape and backdrop cancel,
     focus trapped and returned to the trigger. cfg.expect turns on the
     type-to-confirm input (.confirm-type input): the confirm button
     stays disabled until the trimmed value matches exactly, and the
     input resets on every open so a reopened dialog never starts
     armed. Buttons are [data-act="cancel"]/["ok"] when marked, else
     the first and last .confirm-actions buttons. cfg.status morphs
     openStatus/cancelStatus/okStatus; onConfirm/onCancel fire. */
  var __confirmOpen = null;
  function confirmdialog(wrap, cfg) {
    cfg = cfg || {};
    var status = statusEl(wrap, cfg);
    var dlg = wrap.querySelector('.confirm') || wrap;
    var back = wrap.querySelector('.confirm-backdrop');
    var actions = Array.prototype.slice.call(wrap.querySelectorAll('.confirm-actions button'));
    var cancelBtn = wrap.querySelector('[data-act="cancel"]') || actions[0];
    var okBtn = wrap.querySelector('[data-act="ok"]') || actions[actions.length - 1];
    var input = wrap.querySelector('.confirm-type input') || wrap.querySelector('.confirm input');
    var expect = cfg.expect || null;
    var open = !wrap.hidden;
    var trigger = null;
    var api = null;

    function openText() {
      return cfg.openStatus || (expect ? 'Status: Menunggu nama yang sama persis' : 'Status: Dialog tampil');
    }
    function syncType() {
      if (!input || !expect || !okBtn) return;
      var match = input.value.trim() === expect;
      okBtn.disabled = !match;
      statusSay(status, match ? 'Status: Nama sama, hapus aktif' : openText());
    }
    function focusables() {
      return Array.prototype.slice.call(
        dlg.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'));
    }
    function show(from) {
      if (__confirmOpen && __confirmOpen !== api) __confirmOpen.close();
      trigger = from || document.activeElement;
      open = true;
      __confirmOpen = api;
      wrap.hidden = false;
      if (input && expect) { input.value = ''; if (okBtn) okBtn.disabled = true; }
      appear(dlg);
      (input || cancelBtn || dlg).focus();
      statusSay(status, openText());
    }
    function hide(result) {
      if (!open) return;
      open = false;
      if (__confirmOpen === api) __confirmOpen = null;
      wrap.hidden = true;
      if (result === 'ok') {
        statusSay(status, cfg.okStatus || 'Status: Dikonfirmasi');
        if (cfg.onConfirm) cfg.onConfirm();
      } else if (result === 'cancel') {
        statusSay(status, cfg.cancelStatus || 'Status: Dibatalkan');
        if (cfg.onCancel) cfg.onCancel();
      }
      var back2 = cfg.returnFocus || trigger;
      if (back2 && back2.focus && document.contains(back2)) back2.focus();
    }
    if (cancelBtn) cancelBtn.addEventListener('click', function () { hide('cancel'); });
    if (back) back.addEventListener('click', function () { hide('cancel'); });
    if (okBtn) okBtn.addEventListener('click', function () { if (!okBtn.disabled) hide('ok'); });
    if (input && expect) {
      input.addEventListener('input', syncType);
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && okBtn && !okBtn.disabled) { e.preventDefault(); hide('ok'); }
      });
    }
    /* Document-level while open: the preview listened on the dialog, so
       Escape and the trap died whenever focus sat outside it. */
    document.addEventListener('keydown', function (e) {
      if (!open || __confirmOpen !== api) return;
      if (e.key === 'Escape') { e.preventDefault(); hide('cancel'); return; }
      if (e.key !== 'Tab') return;
      var els = focusables();
      if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (!dlg.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    api = {
      open: show,
      close: function () { hide('cancel'); },
      isOpen: function () { return open; }
    };
    if (open) __confirmOpen = api;
    return api;
  }

  /* propertylist: the Salin buttons. The copied value is the button's
     data-copy when present, else the row's .pv-mono text, else the
     value text without the button. cfg.status morphs
     "Status: <label> disalin · <value>", the label read from the
     button's aria-label ("Salin ID kartu" -> "ID kartu"). */
  function propertylist(root, cfg) {
    cfg = cfg || {};
    cfg = Object.assign({}, cfg, { status: statusEl(root, cfg) });
    var copies = [];
    Array.prototype.forEach.call(root.querySelectorAll('.prop-copy'), function (btn) {
      var label = (btn.getAttribute('aria-label') || 'Salin').replace(/^Salin\s+/, '');
      copies.push(wireCopy(btn, function () {
        if (btn.hasAttribute('data-copy')) return btn.getAttribute('data-copy');
        var pv = btn.closest('.pv');
        var mono = pv && pv.querySelector('.pv-mono');
        if (mono) return mono.textContent.trim();
        if (!pv) return '';
        var clone = pv.cloneNode(true);
        Array.prototype.forEach.call(clone.querySelectorAll('.prop-copy'), function (b) { b.remove(); });
        return clone.textContent.trim();
      }, cfg,
      function (value) { return 'Status: ' + label + ' disalin · ' + value; },
      function (value) { return 'Status: Gagal menyalin ' + label + ' · ' + value; }));
    });
    return { copy: function () { return copies.length ? copies[0]() : Promise.resolve(false); } };
  }

  /* codeblock: the Salin button copies cfg.source when given, else the
     .code-line texts joined by newline, else the code text. cfg.status
     morphs "Status: Kode <file> disalin · N baris". */
  function codeblock(root, cfg) {
    cfg = cfg || {};
    cfg = Object.assign({}, cfg, { status: statusEl(root, cfg) });
    function source() {
      if (cfg.source != null) return cfg.source;
      var lines = root.querySelectorAll('.code-line');
      if (lines.length) {
        return Array.prototype.map.call(lines, function (l) { return l.textContent; }).join('\n');
      }
      var code = root.querySelector('.code-body code') || root.querySelector('code');
      return code ? code.textContent.replace(/\n$/, '') : '';
    }
    var btn = root.querySelector('.code-copy');
    var copy = null;
    if (btn) {
      var file = root.querySelector('.code-file');
      var name = file ? file.textContent.trim() : '';
      copy = wireCopy(btn, source, cfg,
        function (value) {
          return 'Status: Kode' + (name ? ' ' + name : '') + ' disalin · ' +
            value.split('\n').length + ' baris';
        },
        function () { return 'Status: Gagal menyalin kode' + (name ? ' ' + name : ''); });
    }
    return {
      source: source,
      copy: function () { return copy ? copy() : Promise.resolve(false); }
    };
  }

  /* sparkline: the trend inside a number. Values from cfg.values or
     data-values, names from cfg.labels or data-labels ("Sen|Sel|Rab").
     Straight segments only; the area is the tone at a 14% tint; the
     delta names the move in words and is colored by cfg.goodWhen
     ("up" default, "down" when falling is good), never by direction
     alone. Hover, touch, and arrow keys scrub one point into
     .spark-read; the aria-label always carries the summary. */
  function sparkline(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    var W = 100, H = 36, PAD = 2;
    var unit = cfg.unit || '';
    var goodWhen = cfg.goodWhen === 'down' ? 'down' : 'up';
    var fmt = cfg.format || function (v) {
      return String(Math.round(v * 100) / 100).replace('.', ',');
    };
    function parseValues(raw) {
      if (!raw) return [];
      return String(raw).split(',').map(function (x) { return Number(x.trim()); })
        .filter(function (x) { return isFinite(x); });
    }
    function valid(list) {
      return Array.isArray(list) && list.every(function (x) {
        return typeof x === 'number' && isFinite(x);
      });
    }
    var values = (valid(cfg.values) ? cfg.values.slice() : parseValues(root.getAttribute('data-values'))).slice(0, 24);
    var labels = cfg.labels || (root.getAttribute('data-labels') || '').split('|').filter(Boolean);
    var name = cfg.label || 'Tren';
    var scrubIdx = -1;

    var plot = root.querySelector('.spark-plot');
    if (!plot) {
      plot = document.createElement('div');
      plot.className = 'spark-plot';
      root.insertBefore(plot, root.firstChild);
    }
    var meta = root.querySelector('.spark-meta');
    if (!meta) {
      meta = document.createElement('figcaption');
      meta.className = 'spark-meta';
      root.appendChild(meta);
    }
    var deltaEl = meta.querySelector('.spark-delta');
    if (!deltaEl) {
      deltaEl = document.createElement('span');
      deltaEl.className = 'spark-delta';
      meta.appendChild(deltaEl);
    }
    var readEl = meta.querySelector('.spark-read');
    if (!readEl) {
      readEl = document.createElement('span');
      readEl.className = 'spark-read';
      readEl.setAttribute('aria-live', 'polite');
      meta.appendChild(readEl);
    }

    function points() {
      var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
      var span = max - min;
      return values.map(function (v, i) {
        var x = values.length === 1 ? W / 2
          : PAD + (W - PAD * 2) * i / (values.length - 1);
        var y = span === 0 ? H / 2
          : (H - PAD) - (H - PAD * 2) * (v - min) / span;
        return { x: x, y: y, v: v };
      });
    }
    function delta() {
      if (values.length < 2) return null;
      var first = values[0], last = values[values.length - 1], diff = last - first;
      if (diff === 0) return { dir: 'flat', text: 'tetap', spoken: 'tetap' };
      var word = diff > 0 ? 'naik' : 'turun';
      var amount = first !== 0
        ? Math.round(Math.abs(diff / first) * 100) + '%'
        : fmt(Math.abs(diff)) + (unit ? ' ' + unit : '');
      return {
        dir: diff > 0 ? 'up' : 'down',
        text: word + ' ' + amount,
        spoken: word + ' ' + amount.replace('%', ' persen')
      };
    }
    function readText(i) {
      var v = fmt(values[i]) + (unit ? ' ' + unit : '');
      return labels[i] ? labels[i] + ' · ' + v : v;
    }
    function render(animate) {
      scrubIdx = -1;
      root.classList.remove('is-scrub');
      var d = delta();
      if (!values.length) {
        plot.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
          '<line class="spark-base is-empty" x1="0" y1="' + (H - 1) + '" x2="' + W + '" y2="' + (H - 1) + '"/></svg>';
        deltaEl.textContent = 'Belum ada data';
        deltaEl.className = 'spark-delta';
        readEl.textContent = '';
        root.removeAttribute('tabindex');
        root.setAttribute('aria-label', name + ', belum ada data');
        return;
      }
      var pts = points();
      var line = pts.map(function (p, i) {
        return (i === 0 ? 'M' : 'L') + p.x.toFixed(2) + ' ' + p.y.toFixed(2);
      }).join(' ');
      var area = line + ' L' + pts[pts.length - 1].x.toFixed(2) + ' ' + H +
        ' L' + pts[0].x.toFixed(2) + ' ' + H + ' Z';
      var last = pts[pts.length - 1];
      plot.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
        (values.length > 1 ? '<path class="spark-area" d="' + area + '"/>' : '') +
        '<line class="spark-base" x1="0" y1="' + (H - 1) + '" x2="' + W + '" y2="' + (H - 1) + '"/>' +
        (values.length > 1 ? '<path class="spark-line" d="' + line + '"/>' : '') +
        '<line class="spark-guide" y1="0" y2="' + H + '"/>' +
        '<circle class="spark-cursor" r="3"/>' +
        '<circle class="spark-last" cx="' + last.x.toFixed(2) + '" cy="' + last.y.toFixed(2) + '" r="2.5"/>' +
        '</svg>';
      if (animate && values.length > 1) {
        var path = plot.querySelector('.spark-line');
        var len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        path.getBoundingClientRect();
        path.style.transition = 'stroke-dashoffset var(--hb-dur) var(--hb-ease-soft)';
        path.style.strokeDashoffset = '0';
      }
      if (d) {
        deltaEl.textContent = d.text;
        deltaEl.className = 'spark-delta' +
          (d.dir === 'flat' ? '' : (d.dir === goodWhen ? ' is-good' : ' is-bad'));
      } else {
        deltaEl.textContent = '';
        deltaEl.className = 'spark-delta';
      }
      readEl.textContent = readText(values.length - 1);
      if (values.length > 1) root.setAttribute('tabindex', '0');
      else root.removeAttribute('tabindex');
      root.setAttribute('aria-label', name + ', ' + values.length + ' titik' +
        (d ? ', ' + d.spoken : '') + ', terakhir ' +
        fmt(values[values.length - 1]) + (unit ? ' ' + unit : ''));
    }
    function scrub(i) {
      if (values.length < 2) return false;
      i = Math.max(0, Math.min(values.length - 1, i));
      var pts = points(), p = pts[i];
      var cursor = plot.querySelector('.spark-cursor');
      var guide = plot.querySelector('.spark-guide');
      if (cursor) { cursor.setAttribute('cx', p.x); cursor.setAttribute('cy', p.y); }
      if (guide) { guide.setAttribute('x1', p.x); guide.setAttribute('x2', p.x); }
      scrubIdx = i;
      root.classList.add('is-scrub');
      readEl.textContent = readText(i);
      statusSay(status, 'Status: ' + readText(i));
      if (cfg.onScrub) cfg.onScrub(i, values[i]);
      return true;
    }
    function clearScrub() {
      if (scrubIdx < 0) return;
      scrubIdx = -1;
      root.classList.remove('is-scrub');
      if (values.length) readEl.textContent = readText(values.length - 1);
    }
    plot.addEventListener('pointermove', function (e) {
      if (values.length < 2) return;
      var r = plot.getBoundingClientRect();
      if (!r.width) return;
      var ratio = (e.clientX - r.left) / r.width;
      scrub(Math.round(ratio * (values.length - 1)));
    });
    plot.addEventListener('pointerleave', clearScrub);
    root.addEventListener('keydown', function (e) {
      if (values.length < 2) return;
      var cur = scrubIdx < 0 ? values.length - 1 : scrubIdx;
      if (e.key === 'ArrowLeft') { e.preventDefault(); scrub(cur - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); scrub(cur + 1); }
      else if (e.key === 'Home') { e.preventDefault(); scrub(0); }
      else if (e.key === 'End') { e.preventDefault(); scrub(values.length - 1); }
      else if (e.key === 'Escape') { clearScrub(); }
    });
    root.addEventListener('blur', clearScrub);

    render(true);
    return {
      set: function (next, nextLabels) {
        if (!valid(next)) return false;
        values = next.slice(0, 24);
        if (nextLabels) labels = nextLabels.slice();
        render(false);
        if (cfg.onChange) cfg.onChange(values.slice());
        return true;
      },
      values: function () { return values.slice(); },
      delta: delta,
      scrub: scrub
    };
  }

  /* priority: urgency as four rising bars and a word. Levels 0 to 4
     (Belum diatur, Rendah, Sedang, Tinggi, Mendesak); the lit-bar
     count is the level and the tone is heat, faint to muted to
     accent to status-blocked. On .prio the hook draws the bars and
     keeps role="img" plus the aria-label in sync, adding the word
     when cfg.word is set and always at Mendesak. On .prio-pick it
     builds or wires five radio options, Belum diatur first, one
     tab stop, arrows move and select; a user change pops the
     highest lit bar, morphs the status, and reports onChange,
     while set() updates without the status morph. A disabled
     picker refuses the user, never set(). */
  function priority(root, cfg) {
    cfg = cfg || {};
    var NAMES = ['Belum diatur', 'Rendah', 'Sedang', 'Tinggi', 'Mendesak'];
    var status = statusEl(root, cfg);
    var isPick = root.classList.contains('prio-pick');
    var disabled = !!cfg.disabled || root.classList.contains('is-disabled') ||
      root.getAttribute('aria-disabled') === 'true';
    function valid(n) {
      return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= 0 && n <= 4;
    }
    var fromAttr = parseInt(root.getAttribute('data-level'), 10);
    var level = valid(cfg.level) ? cfg.level : (valid(fromAttr) ? fromAttr : 0);
    function bars(n) {
      var s = '<span class="prio-bars" aria-hidden="true">';
      for (var i = 1; i <= 4; i++) {
        s += '<span class="prio-bar' + (i <= n ? ' is-on' : '') + '"></span>';
      }
      return s + '</span>';
    }
    function word(n) { return '<span class="prio-word">' + NAMES[n] + '</span>'; }
    function levelClass(el, n) {
      for (var i = 0; i <= 4; i++) el.classList.remove('prio-' + i);
      el.classList.add('prio-' + n);
    }
    var opts = [];
    function renderRead() {
      var showWord = !!cfg.word || level === 4;
      root.innerHTML = bars(level) + (showWord ? word(level) : '');
      levelClass(root, level);
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', 'Prioritas: ' + NAMES[level]);
      if (showWord) root.removeAttribute('title');
      else root.setAttribute('title', 'Prioritas: ' + NAMES[level]);
    }
    function renderPick() {
      opts.forEach(function (opt, i) {
        var on = i === level;
        opt.classList.toggle('is-selected', on);
        opt.setAttribute('aria-checked', String(on));
        opt.tabIndex = disabled ? -1 : (on ? 0 : -1);
      });
      root.setAttribute('data-level', String(level));
    }
    function apply(n, fromUser) {
      level = n;
      if (isPick) {
        renderPick();
        if (fromUser && n > 0) {
          var lit = opts[n].querySelectorAll('.prio-bar.is-on');
          if (lit.length) pop(lit[lit.length - 1], 0, 1.34);
        }
      } else {
        renderRead();
      }
      if (fromUser) {
        statusSay(status, n === 0 ? 'Status: Prioritas dihapus'
          : 'Status: Prioritas diubah ke ' + NAMES[n]);
      }
      if (cfg.onChange) cfg.onChange(level, NAMES[level]);
    }
    if (isPick) {
      root.setAttribute('role', 'radiogroup');
      if (!root.getAttribute('aria-label')) {
        root.setAttribute('aria-label', cfg.label || 'Prioritas');
      }
      var existing = root.querySelectorAll('.prio-opt');
      if (existing.length) {
        opts = Array.prototype.slice.call(existing);
      } else {
        for (var n = 0; n <= 4; n++) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'prio-opt';
          b.setAttribute('data-level', String(n));
          root.appendChild(b);
          opts.push(b);
        }
      }
      opts.forEach(function (opt, i) {
        var n = parseInt(opt.getAttribute('data-level'), 10);
        if (!valid(n)) n = i;
        opt.setAttribute('data-level', String(n));
        opt.setAttribute('role', 'radio');
        levelClass(opt, n);
        if (!opt.querySelector('.prio-bars')) opt.innerHTML = bars(n) + word(n);
        opt.addEventListener('click', function () {
          if (disabled || n === level) return;
          apply(n, true);
        });
      });
      /* opts are indexed by level from here on */
      opts.sort(function (a, b) {
        return parseInt(a.getAttribute('data-level'), 10) -
          parseInt(b.getAttribute('data-level'), 10);
      });
      if (disabled) {
        root.classList.add('is-disabled');
        root.setAttribute('aria-disabled', 'true');
      }
      root.addEventListener('keydown', function (e) {
        if (disabled) return;
        var idx = opts.indexOf(document.activeElement);
        if (idx === -1) return;
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % 5;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx + 4) % 5;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = 4;
        if (next === null) return;
        e.preventDefault();
        opts[next].focus();
        if (next !== level) apply(next, true);
      });
      renderPick();
    } else {
      renderRead();
    }
    return {
      level: function () { return level; },
      name: function () { return NAMES[level]; },
      set: function (n) {
        if (!valid(n)) return false;
        apply(n, false);
        return true;
      }
    };
  }

  /* deadline: when a card is due, said as the distance from today.
     Seven states computed from the date, never set by hand: none,
     overdue, today, tomorrow, soon (2 to 6 days), later (7 or
     more, the date itself), and done, which mutes even an overdue
     date behind the check icon. The tone is heat: muted, then
     text-soft tomorrow, accent on the day, status-blocked only
     once it has passed. set() refuses a date that is not a real
     calendar day and keeps the old one; null clears on purpose. */
  function deadline(root, cfg) {
    cfg = cfg || {};
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    var MONTH = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
      'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var STATES = ['none', 'overdue', 'today', 'tomorrow', 'soon', 'later', 'done'];
    function parse(v) {
      if (v === null || v === undefined || v === '') return null;
      var y, m, d;
      if (v instanceof Date) {
        if (isNaN(v.getTime())) return undefined;
        y = v.getFullYear(); m = v.getMonth(); d = v.getDate();
      } else if (typeof v === 'string') {
        var hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
        if (!hit) return undefined;
        y = +hit[1]; m = +hit[2] - 1; d = +hit[3];
        var probe = new Date(Date.UTC(y, m, d));
        if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== m ||
            probe.getUTCDate() !== d) return undefined;
      } else {
        return undefined;
      }
      return { y: y, m: m, d: d, utc: Date.UTC(y, m, d) };
    }
    function isoOf(p) {
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      return p.y + '-' + pad(p.m + 1) + '-' + pad(p.d);
    }
    var today = parse(cfg.today);
    if (!today) today = parse(new Date());
    var parsed = parse(cfg.date !== undefined ? cfg.date : root.getAttribute('data-date'));
    var date = parsed === undefined ? null : parsed;
    var done = cfg.done !== undefined ? !!cfg.done
      : root.getAttribute('data-done') === 'true';
    var full = cfg.full !== undefined ? !!cfg.full
      : root.classList.contains('due-full');
    var state = 'none', days = null, label = 'Belum diatur';
    function short(p) {
      return p.d + ' ' + MON[p.m] + (p.y !== today.y ? ' ' + p.y : '');
    }
    function long(p) { return p.d + ' ' + MONTH[p.m] + ' ' + p.y; }
    function render() {
      days = date ? Math.round((date.utc - today.utc) / 86400000) : null;
      if (!date) state = 'none';
      else if (done) state = 'done';
      else if (days < 0) state = 'overdue';
      else if (days === 0) state = 'today';
      else if (days === 1) state = 'tomorrow';
      else if (days <= 6) state = 'soon';
      else state = 'later';
      var rel = null;
      if (state === 'overdue') rel = 'Lewat ' + (-days) + ' hari';
      else if (state === 'today') rel = 'Hari ini';
      else if (state === 'tomorrow') rel = 'Besok';
      else if (state === 'soon') rel = days + ' hari lagi';
      if (state === 'none') label = 'Belum diatur';
      else if (full && state === 'done') label = 'Selesai · ' + long(date);
      else if (full && rel) label = rel + ' · ' + long(date);
      else if (full) label = long(date);
      else label = rel || short(date);
      STATES.forEach(function (s) { root.classList.remove('due-' + s); });
      root.classList.add('due-' + state);
      root.classList.toggle('due-full', full);
      root.setAttribute('data-state', state);
      if (date) root.setAttribute('data-date', isoOf(date));
      else root.removeAttribute('data-date');
      var spoken;
      if (state === 'none') spoken = 'Tenggat belum diatur';
      else if (state === 'done') spoken = 'Tenggat ' + long(date) + ', kartu selesai';
      else if (rel) spoken = 'Tenggat ' + rel.toLowerCase() + ', ' + long(date);
      else spoken = 'Tenggat ' + long(date);
      root.setAttribute('aria-label', spoken);
      if (!full && rel) root.setAttribute('title', long(date));
      else root.removeAttribute('title');
      var text = date
        ? '<time class="due-text" datetime="' + isoOf(date) + '">' + label + '</time>'
        : '<span class="due-text">' + label + '</span>';
      root.innerHTML = icon(state === 'done' ? 'check' : 'cal') + text;
    }
    render();
    return {
      state: function () { return state; },
      days: function () { return days; },
      label: function () { return label; },
      set: function (next, opts) {
        var p = parse(next);
        if (p === undefined) return false;
        date = p;
        if (opts && opts.done !== undefined) done = !!opts.done;
        if (opts && opts.full !== undefined) full = !!opts.full;
        render();
        if (cfg.onChange) cfg.onChange(state, days);
        return true;
      }
    };
  }

  /* estimate: how big a card is, in points. The scale is the
     Fibonacci steps 1, 2, 3, 5, 8, 13 plus none; there is no 4,
     no 21, and no hours, because the gaps are the point and a
     card past 13 gets split, not estimated harder. Bands name
     the size in words (Kecil, Sedang, Besar, Sangat besar);
     8 and 13 take the amber outline, never red, because effort
     is size, not urgency. On .est the hook renders the number
     pill plus the words, or the pill alone when cfg.compact;
     on .est-pick it builds a seven-option radiogroup, Belum
     diatur first, one tab stop, arrows move and select. A user
     change pops the pill, morphs the status, and reports
     onChange; set() updates without the status morph and
     refuses any value off the scale. A disabled picker refuses
     the user, never set(). */
  function estimate(root, cfg) {
    cfg = cfg || {};
    var POINTS = [null, 1, 2, 3, 5, 8, 13];
    var status = statusEl(root, cfg);
    var isPick = root.classList.contains('est-pick');
    var disabled = !!cfg.disabled || root.classList.contains('is-disabled') ||
      root.getAttribute('aria-disabled') === 'true';
    function valid(p) {
      return p === null || POINTS.indexOf(p) > 0;
    }
    function band(p) {
      if (p === null) return 'Belum diatur';
      if (p <= 2) return 'Kecil';
      if (p <= 5) return 'Sedang';
      if (p === 8) return 'Besar';
      return 'Sangat besar';
    }
    function label(p) {
      if (p === null) return 'Belum diatur';
      return p + ' poin · ' + band(p) + (p === 13 ? ' · pecah kartu' : '');
    }
    var initial = cfg.points !== undefined ? cfg.points
      : (root.getAttribute('data-points') === null ? null
        : parseInt(root.getAttribute('data-points'), 10));
    var points = valid(initial) ? initial : null;
    var opts = [];
    function renderRead() {
      var compact = !!cfg.compact;
      root.classList.toggle('est-none', points === null);
      root.classList.toggle('est-large', points !== null && points >= 8);
      root.innerHTML = '<span class="est-num" aria-hidden="true">' +
        (points === null ? '–' : points) + '</span>' +
        (compact ? '' : '<span class="est-word">' + label(points) + '</span>');
      if (points === null) root.removeAttribute('data-points');
      else root.setAttribute('data-points', String(points));
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', 'Estimasi: ' + label(points));
      if (compact) root.setAttribute('title', 'Estimasi: ' + label(points));
      else root.removeAttribute('title');
    }
    function renderPick() {
      opts.forEach(function (opt, i) {
        var on = POINTS[i] === points;
        opt.classList.toggle('is-selected', on);
        opt.setAttribute('aria-checked', String(on));
        opt.tabIndex = disabled ? -1 : (on ? 0 : -1);
      });
      if (points === null) root.removeAttribute('data-points');
      else root.setAttribute('data-points', String(points));
    }
    function apply(p, fromUser) {
      points = p;
      if (isPick) {
        renderPick();
        if (fromUser) pop(opts[POINTS.indexOf(p)], 0, 1.34);
      } else {
        renderRead();
      }
      if (fromUser) {
        statusSay(status, p === null ? 'Status: Estimasi dihapus'
          : 'Status: Estimasi diubah ke ' + p + ' poin');
      }
      if (cfg.onChange) cfg.onChange(points, band(points));
    }
    if (isPick) {
      root.setAttribute('role', 'radiogroup');
      if (!root.getAttribute('aria-label')) {
        root.setAttribute('aria-label', cfg.label || 'Estimasi');
      }
      POINTS.forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'est-opt' + (p === null ? ' est-opt-none' : '');
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-label', p === null ? 'Belum diatur'
          : 'Estimasi ' + label(p));
        b.textContent = p === null ? 'Belum diatur' : String(p);
        b.addEventListener('click', function () {
          if (disabled || p === points) return;
          apply(p, true);
        });
        root.appendChild(b);
        opts.push(b);
      });
      if (disabled) {
        root.classList.add('is-disabled');
        root.setAttribute('aria-disabled', 'true');
      }
      root.addEventListener('keydown', function (e) {
        if (disabled) return;
        var idx = opts.indexOf(document.activeElement);
        if (idx === -1) return;
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % 7;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx + 6) % 7;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = 6;
        if (next === null) return;
        e.preventDefault();
        opts[next].focus();
        if (POINTS[next] !== points) apply(POINTS[next], true);
      });
      renderPick();
    } else {
      renderRead();
    }
    return {
      points: function () { return points; },
      band: function () { return band(points); },
      label: function () { return label(points); },
      set: function (p) {
        if (!valid(p)) return false;
        apply(p, false);
        return true;
      }
    };
  }

  /* wiplimit: how full a column is allowed to get. One slot per
     place, filled solid, empty outlined, beside the mono count
     over limit; slots only while the larger of the two stays at
     12 or under. Five computed states (none, under, near, full,
     over) on the heat scale: muted, gold-pale, accent, blocked
     red spent only past the ceiling, the excess slots appended
     in red after a gap while the places inside keep their gold.
     The limit is a signal, never a lock: set() reports full and
     over, pops and morphs the status on a crossing either way,
     and refuses an invalid count or limit whole. */
  function wiplimit(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    var name = cfg.name || root.getAttribute('data-name') || null;
    function validCount(c) { return Number.isInteger(c) && c >= 0; }
    function validLimit(l) { return l === null || (Number.isInteger(l) && l >= 1 && l <= 99); }
    function fromData(attr) {
      var v = root.getAttribute(attr);
      return v === null ? undefined : parseInt(v, 10);
    }
    var count = cfg.count !== undefined ? cfg.count : fromData('data-count');
    var limit = cfg.limit !== undefined ? cfg.limit : fromData('data-limit');
    if (!validCount(count)) count = 0;
    if (limit === undefined || !validLimit(limit)) limit = null;
    function state() {
      if (limit === null) return 'none';
      if (count > limit) return 'over';
      if (count === limit) return 'full';
      if (count === limit - 1) return 'near';
      return 'under';
    }
    function word() {
      var st = state();
      if (st === 'none') return 'Tanpa batas';
      if (st === 'near') return 'Satu tempat tersisa';
      if (st === 'full') return 'Penuh';
      if (st === 'over') return 'Lewat ' + (count - limit);
      return '';
    }
    function label() {
      var st = state();
      if (st === 'none') return count + ' kartu, tanpa batas';
      var base = count + ' dari ' + limit + ' kartu';
      if (st === 'near') return 'Satu tempat tersisa, ' + base;
      if (st === 'full') return 'Penuh, ' + base;
      if (st === 'over') return 'Lewat batas, ' + base;
      return base;
    }
    function render() {
      var st = state();
      root.className = root.className.replace(/\s*wip-(none|under|near|full|over)/g, '');
      if (!/(^|\s)wip(\s|$)/.test(root.className)) root.className += ' wip';
      root.classList.add('wip-' + st);
      var html = '';
      if (limit !== null && Math.max(count, limit) <= 12) {
        html += '<span class="wip-slots" aria-hidden="true">';
        for (var i = 0; i < Math.max(count, limit); i++) {
          var cls = 'wip-slot';
          if (i >= limit) cls += ' is-over' + (i === limit ? ' is-over-first' : '');
          else if (i < count) cls += ' is-on';
          html += '<span class="' + cls + '"></span>';
        }
        html += '</span>';
      }
      html += '<span class="wip-num" aria-hidden="true">' +
        (limit === null ? count : count + '/' + limit) + '</span>';
      if (!cfg.compact && word()) {
        html += '<span class="wip-word" aria-hidden="true">' + word() + '</span>';
      }
      root.innerHTML = html;
      root.setAttribute('data-count', String(count));
      if (limit === null) root.removeAttribute('data-limit');
      else root.setAttribute('data-limit', String(limit));
      root.setAttribute('role', 'img');
      var aria = 'Batas WIP' + (name ? ' ' + name : '') + ': ' + label();
      root.setAttribute('aria-label', aria);
      if (cfg.compact) root.setAttribute('title', aria);
      else root.removeAttribute('title');
    }
    render();
    return {
      count: function () { return count; },
      limit: function () { return limit; },
      state: state,
      label: label,
      set: function (next) {
        next = next || {};
        var c = next.count !== undefined ? next.count : count;
        var l = next.limit !== undefined ? next.limit : limit;
        if (!validCount(c) || !validLimit(l)) return false;
        if (c === count && l === limit) return true;
        var prev = state();
        count = c; limit = l;
        render();
        var st = state();
        var who = name || 'Kolom';
        if (st !== prev && (st === 'full' || st === 'over')) {
          var slots = root.querySelector('.wip-slots');
          if (slots) pop(slots, 0, 1.34);
          statusSay(status, 'Status: ' + who +
            (st === 'full' ? ' penuh, ' : ' lewat batas, ') +
            count + ' dari ' + limit + ' kartu');
        } else if (st !== prev && (prev === 'full' || prev === 'over')) {
          statusSay(status, 'Status: ' + who + ' di bawah batas' +
            (limit === null ? ', tanpa batas' :
              ', ' + count + ' dari ' + limit + ' kartu'));
        }
        if (cfg.onChange) cfg.onChange(st, count, limit);
        return true;
      }
    };
  }

  /* blockedby: which other cards this card is waiting on. A blocker
     is a card, not a status: every penahan is named, done ones stay
     struck through until the consumer clears them. Three computed
     states (none, waiting, clear); waiting is gold-pale, attention
     without alarm, clear earns status-done and says bisa jalan.
     Compact renders nothing for none so the card face stays clean;
     the full form names the absence. Self, duplicate, and untitled
     entries are dropped; crossings morph the status either way. */
  function blockedby(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    var selfId = cfg.selfId !== undefined && cfg.selfId !== null ? String(cfg.selfId) : null;
    function clean(list) {
      if (!Array.isArray(list)) return null;
      var seen = {}, out = [];
      list.forEach(function (b) {
        if (!b || b.id === undefined || b.id === null) return;
        var id = String(b.id);
        var title = typeof b.title === 'string' ? b.title.trim() : '';
        if (!id || !title || seen[id] || id === selfId) return;
        seen[id] = true;
        out.push({ id: id, title: title, done: !!b.done });
      });
      return out;
    }
    var blockers = clean(cfg.blockers) || [];
    function waiting() { return blockers.filter(function (b) { return !b.done; }).length; }
    function state() {
      if (!blockers.length) return 'none';
      return waiting() ? 'waiting' : 'clear';
    }
    function word() {
      var st = state();
      if (st === 'none') return 'Tidak ada penahan';
      if (st === 'clear') return 'Bisa jalan';
      return 'Menunggu ' + waiting() + ' kartu';
    }
    function label() {
      var st = state();
      if (st === 'none') return 'Tidak ada penahan';
      if (st === 'clear') return 'Bisa jalan, ' + blockers.length + ' penahan selesai';
      return 'Menunggu ' + waiting() + ' dari ' + blockers.length + ' kartu';
    }
    function render() {
      var st = state();
      root.className = root.className.replace(/\s*dep-(none|waiting|clear)/g, '');
      if (!/(^|\s)dep(\s|$)/.test(root.className)) root.className += ' dep';
      root.classList.toggle('is-compact', !!cfg.compact);
      root.classList.add('dep-' + st);
      if (cfg.compact) {
        root.setAttribute('role', 'img');
        if (st === 'none') {
          root.innerHTML = '';
          root.removeAttribute('aria-label');
          root.hidden = true;
          return;
        }
        root.hidden = false;
        root.innerHTML = '<span class="dep-dot" aria-hidden="true"></span>' +
          '<span class="dep-word" aria-hidden="true">' + word() + '</span>';
        root.setAttribute('aria-label', 'Ketergantungan: ' + label());
        return;
      }
      root.hidden = false;
      root.setAttribute('role', 'group');
      root.setAttribute('aria-label', 'Ketergantungan: ' + label());
      var html = '<span class="dep-head"><span class="dep-dot" aria-hidden="true"></span>' +
        '<span class="dep-word">' + word() + '</span>';
      if (blockers.length) {
        html += '<span class="dep-frac" aria-hidden="true">' +
          (blockers.length - waiting()) + '/' + blockers.length + ' selesai</span>';
      }
      html += '</span>';
      if (blockers.length) {
        html += '<ul class="dep-list">';
        blockers.slice(0, 5).forEach(function (b) {
          var inner = '<span class="dep-row-dot" aria-hidden="true"></span>' +
            '<span class="dep-row-title">' + esc(b.title) + '</span>' +
            '<span class="dep-row-state">' + (b.done ? 'Selesai' : 'Belum') + '</span>';
          html += '<li>' + (cfg.onOpen
            ? '<button type="button" class="dep-row' + (b.done ? ' is-done' : '') +
              '" data-dep-id="' + esc(b.id) + '">' + inner + '</button>'
            : '<span class="dep-row' + (b.done ? ' is-done' : '') + '">' + inner + '</span>') + '</li>';
        });
        if (blockers.length > 5) {
          html += '<li class="dep-more">+' + (blockers.length - 5) + ' kartu lagi</li>';
        }
        html += '</ul>';
      }
      root.innerHTML = html;
    }
    function announce(prev) {
      var st = state();
      if (st === prev) return;
      if (st === 'clear') {
        pop(root.querySelector('.dep-head') || root, 0, 1.34);
        statusSay(status, 'Status: Semua penahan selesai, kartu bisa jalan');
      } else if (st === 'waiting' && prev === 'clear') {
        statusSay(status, 'Status: Menunggu ' + waiting() + ' kartu lagi');
      }
    }
    root.addEventListener('click', function (e) {
      if (!cfg.onOpen || !e.target.closest) return;
      var row = e.target.closest('[data-dep-id]');
      if (!row || !root.contains(row)) return;
      var id = row.getAttribute('data-dep-id');
      var hit = blockers.filter(function (b) { return b.id === id; })[0];
      if (hit) cfg.onOpen({ id: hit.id, title: hit.title, done: hit.done });
    });
    render();
    return {
      state: state,
      waiting: waiting,
      total: function () { return blockers.length; },
      label: label,
      blockers: function () {
        return blockers.map(function (b) { return { id: b.id, title: b.title, done: b.done }; });
      },
      set: function (list) {
        var next = clean(list);
        if (next === null) return false;
        var prev = state();
        blockers = next;
        render();
        announce(prev);
        if (cfg.onChange) cfg.onChange(state(), waiting(), blockers.length);
        return true;
      },
      resolve: function (id, done) {
        var hit = blockers.filter(function (b) { return b.id === String(id); })[0];
        if (!hit) return false;
        var want = done === undefined ? true : !!done;
        if (hit.done === want) return true;
        var prev = state();
        hit.done = want;
        render();
        announce(prev);
        if (cfg.onChange) cfg.onChange(state(), waiting(), blockers.length);
        return true;
      }
    };
  }

  /* cardage: how long a card has sat in its column. Age is time
     in this column, never since creation, so a move resets it.
     Seven computed states (none, fresh, recent, aging, stale,
     stuck, done) on the heat scale: muted, gold-pale at three
     days, accent at a week, status-blocked only past a sprint.
     Compact speaks only from aging up and hides the quiet
     states; the full form names every state, none included.
     A future entry day reads fresh, never negative; crossings
     into stale or stuck and the move back morph the status. */
  function cardage(root, cfg) {
    cfg = cfg || {};
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    var MONTH = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
      'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var STATES = ['none', 'fresh', 'recent', 'aging', 'stale', 'stuck', 'done'];
    var status = statusEl(root, cfg);
    function parse(v) {
      if (v === null || v === undefined || v === '') return null;
      var y, m, d;
      if (v instanceof Date) {
        if (isNaN(v.getTime())) return undefined;
        y = v.getFullYear(); m = v.getMonth(); d = v.getDate();
      } else if (typeof v === 'string') {
        var hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
        if (!hit) return undefined;
        y = +hit[1]; m = +hit[2] - 1; d = +hit[3];
        var probe = new Date(Date.UTC(y, m, d));
        if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== m ||
            probe.getUTCDate() !== d) return undefined;
      } else {
        return undefined;
      }
      return { y: y, m: m, d: d, utc: Date.UTC(y, m, d) };
    }
    function isoOf(p) {
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      return p.y + '-' + pad(p.m + 1) + '-' + pad(p.d);
    }
    var today = parse(cfg.today);
    if (!today) today = parse(new Date());
    var parsed = parse(cfg.since !== undefined ? cfg.since : root.getAttribute('data-since'));
    var since = parsed === undefined ? null : parsed;
    var column = typeof cfg.column === 'string' && cfg.column.trim() ? cfg.column.trim()
      : (root.getAttribute('data-column') || '');
    var done = cfg.done !== undefined ? !!cfg.done
      : root.getAttribute('data-done') === 'true';
    var state = 'none', days = null, label = 'Belum tercatat';
    function place() { return column || 'kolom ini'; }
    function long(p) { return p.d + ' ' + MONTH[p.m] + ' ' + p.y; }
    function render() {
      days = since ? Math.max(0, Math.round((today.utc - since.utc) / 86400000)) : null;
      if (!since) state = 'none';
      else if (done) state = 'done';
      else if (days === 0) state = 'fresh';
      else if (days <= 2) state = 'recent';
      else if (days <= 6) state = 'aging';
      else if (days <= 13) state = 'stale';
      else state = 'stuck';
      if (state === 'none') label = 'Belum tercatat';
      else if (state === 'fresh') label = 'Baru masuk ' + place();
      else label = days + ' hari di ' + place();
      STATES.forEach(function (s) { root.classList.remove('age-' + s); });
      if (!/(^|\s)age(\s|$)/.test(root.className)) root.className += ' age';
      root.classList.toggle('is-compact', !!cfg.compact);
      root.classList.add('age-' + state);
      root.setAttribute('data-state', state);
      if (since) root.setAttribute('data-since', isoOf(since));
      else root.removeAttribute('data-since');
      var spoken = state === 'none' ? 'Umur kartu belum tercatat'
        : 'Umur kartu: ' + label + ', sejak ' + long(since) +
          (state === 'done' ? ', kartu selesai' : '');
      var quiet = state === 'none' || state === 'fresh' ||
        state === 'recent' || state === 'done';
      if (cfg.compact && quiet) {
        root.innerHTML = '';
        root.removeAttribute('role');
        root.removeAttribute('aria-label');
        root.removeAttribute('title');
        root.hidden = true;
        return;
      }
      root.hidden = false;
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', spoken);
      if (cfg.compact) {
        root.setAttribute('title', spoken);
        root.innerHTML = '<span class="age-dot" aria-hidden="true"></span>' +
          '<span class="age-word" aria-hidden="true">' + days + ' hari</span>';
        return;
      }
      root.removeAttribute('title');
      var html = '<span class="age-dot" aria-hidden="true"></span>' +
        '<span class="age-word" aria-hidden="true">' + esc(label) + '</span>';
      if (since) {
        html += '<time class="age-since" aria-hidden="true" datetime="' + isoOf(since) +
          '">sejak ' + since.d + ' ' + MON[since.m] +
          (since.y !== today.y ? ' ' + since.y : '') + '</time>';
      }
      root.innerHTML = html;
    }
    render();
    return {
      state: function () { return state; },
      days: function () { return days; },
      label: function () { return label; },
      set: function (next, opts) {
        var p = parse(next);
        if (p === undefined) return false;
        var prev = state;
        since = p;
        if (opts && opts.done !== undefined) done = !!opts.done;
        if (opts && typeof opts.column === 'string') column = opts.column.trim();
        render();
        if (state !== prev && (state === 'stale' || state === 'stuck')) {
          pop(root, 0, 1.34);
          statusSay(status, 'Status: Sudah ' + days + ' hari di ' + place());
        } else if (state === 'fresh' && (prev === 'stale' || prev === 'stuck')) {
          statusSay(status, 'Status: Kartu bergerak lagi');
        }
        if (cfg.onChange) cfg.onChange(state, days);
        return true;
      }
    };
  }


  /* workload: how much of one person's capacity the sprint has
     spent, used against capacity in one unit, poin by default.
     Six computed states (none, empty, light, balanced, full from
     85%, over) on the heat scale: muted, gold-pale, accent,
     blocked red spent only past capacity. Over rescales the track
     to the used total, capacity gold plus a red excess segment, so
     the tail says how far past. None splits no capacity from no
     recorded load. A signal, never a lock: crossings into full or
     over and the way back morph the status; set() refuses an
     invalid value whole. */
  function workload(root, cfg) {
    cfg = cfg || {};
    var STATES = ['none', 'empty', 'light', 'balanced', 'full', 'over'];
    var status = statusEl(root, cfg);
    function validUsed(v) {
      return v === null || (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1000000);
    }
    function validCapacity(v) {
      return v === null || (typeof v === 'number' && isFinite(v) && v > 0 && v <= 1000000);
    }
    function fromData(attr) {
      var v = root.getAttribute(attr);
      if (v === null || v === '') return undefined;
      var n = parseFloat(v);
      return isNaN(n) ? undefined : n;
    }
    var used = cfg.used !== undefined ? cfg.used : fromData('data-used');
    var capacity = cfg.capacity !== undefined ? cfg.capacity : fromData('data-capacity');
    if (used === undefined || !validUsed(used)) used = null;
    if (capacity === undefined || !validCapacity(capacity)) capacity = null;
    var unit = typeof cfg.unit === 'string' && cfg.unit.trim() ? cfg.unit.trim()
      : (root.getAttribute('data-unit') || 'poin');
    var name = typeof cfg.name === 'string' && cfg.name.trim() ? cfg.name.trim()
      : (root.getAttribute('data-name') || '');
    function fmt(n) {
      return String(Math.round(n * 100) / 100).replace('.', ',');
    }
    function ratio() {
      return used === null || capacity === null ? null : used / capacity;
    }
    function state() {
      var r = ratio();
      if (r === null) return 'none';
      if (used === 0) return 'empty';
      if (r < 0.5) return 'light';
      if (r < 0.85) return 'balanced';
      if (r <= 1) return 'full';
      return 'over';
    }
    function word() {
      var st = state();
      if (st === 'none') {
        return capacity === null ? 'Kapasitas belum diatur' : 'Beban belum tercatat';
      }
      if (st === 'empty') return 'Belum ada beban';
      if (st === 'light') return 'Ringan';
      if (st === 'balanced') return 'Seimbang';
      if (st === 'full') return used === capacity ? 'Penuh' : 'Hampir penuh';
      return 'Lewat ' + fmt(used - capacity) + ' ' + unit;
    }
    function label() {
      var st = state();
      if (st === 'none') {
        if (capacity === null) {
          return used === null ? 'Kapasitas belum diatur'
            : 'Kapasitas belum diatur, beban ' + fmt(used) + ' ' + unit;
        }
        return 'Beban belum tercatat, kapasitas ' + fmt(capacity) + ' ' + unit;
      }
      var base = fmt(used) + ' dari ' + fmt(capacity) + ' ' + unit;
      if (st === 'empty') return 'Belum ada beban, kapasitas ' + fmt(capacity) + ' ' + unit;
      if (st === 'over') return word() + ', ' + base;
      if (used === capacity) return 'Penuh, ' + base;
      return word() + ', ' + base + ', sisa ' + fmt(capacity - used) + ' ' + unit;
    }
    function rest() {
      var st = state();
      if (st === 'none') return '';
      if (st === 'over') return 'Lewat ' + fmt(used - capacity) + ' ' + unit + ' dari kapasitas';
      if (used === capacity) return 'Tidak ada sisa';
      return 'Sisa ' + fmt(capacity - used) + ' ' + unit;
    }
    function num() {
      if (capacity === null) {
        return used === null ? 'Belum diatur' : fmt(used) + ' ' + unit;
      }
      if (used === null) return 'kapasitas ' + fmt(capacity) + ' ' + unit;
      var base = fmt(used) + '/' + fmt(capacity);
      return cfg.compact ? base
        : base + ' ' + unit + ' · ' + Math.round(ratio() * 100) + '%';
    }
    function render() {
      var st = state();
      STATES.forEach(function (x) { root.classList.remove('load-' + x); });
      if (!/(^|\s)load(\s|$)/.test(root.className)) root.className += ' load';
      root.classList.toggle('is-compact', !!cfg.compact);
      root.classList.add('load-' + st);
      root.setAttribute('data-state', st);
      if (used === null) root.removeAttribute('data-used');
      else root.setAttribute('data-used', String(used));
      if (capacity === null) root.removeAttribute('data-capacity');
      else root.setAttribute('data-capacity', String(capacity));
      root.setAttribute('data-unit', unit);
      if (name) root.setAttribute('data-name', name);
      else root.removeAttribute('data-name');
      var fillPct = 0, excessPct = 0;
      if (st === 'over') {
        fillPct = capacity / used * 100;
        excessPct = (used - capacity) / used * 100;
      } else if (ratio() !== null) {
        fillPct = ratio() * 100;
      }
      var track = '<span class="load-track" aria-hidden="true">' +
        '<span class="load-fill" style="width:' + fillPct.toFixed(2) + '%"></span>' +
        (excessPct ? '<span class="load-excess" style="width:' +
          excessPct.toFixed(2) + '%"></span>' : '') + '</span>';
      var spoken = 'Beban kerja' + (name ? ' ' + name : '') + ': ' + label();
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', spoken);
      if (cfg.compact) {
        root.setAttribute('title', spoken);
        root.innerHTML = track +
          '<span class="load-num" aria-hidden="true">' + esc(num()) + '</span>';
        return;
      }
      root.removeAttribute('title');
      var html = '<span class="load-head" aria-hidden="true">' +
        '<span class="load-word">' + esc(word()) + '</span>' +
        '<span class="load-num">' + esc(num()) + '</span></span>' + track;
      if (rest()) {
        html += '<span class="load-rest" aria-hidden="true">' + esc(rest()) + '</span>';
      }
      root.innerHTML = html;
    }
    render();
    return {
      state: state,
      used: function () { return used; },
      capacity: function () { return capacity; },
      ratio: ratio,
      remaining: function () {
        return used === null || capacity === null ? null : capacity - used;
      },
      label: label,
      set: function (next) {
        if (!next || typeof next !== 'object') return false;
        var u = next.used !== undefined ? next.used : used;
        var c = next.capacity !== undefined ? next.capacity : capacity;
        var un = unit, nm = name;
        if (next.unit !== undefined) {
          if (typeof next.unit !== 'string' || !next.unit.trim()) return false;
          un = next.unit.trim();
        }
        if (next.name !== undefined) {
          if (typeof next.name !== 'string') return false;
          nm = next.name.trim();
        }
        if (!validUsed(u) || !validCapacity(c)) return false;
        if (u === used && c === capacity && un === unit && nm === name) return true;
        var prev = state();
        used = u; capacity = c; unit = un; name = nm;
        render();
        var st = state();
        var who = name ? 'Beban ' + name : 'Beban kerja';
        if (st !== prev && (st === 'full' || st === 'over')) {
          pop(root.querySelector('.load-track') || root, 0, 1.34);
          statusSay(status, 'Status: ' + who +
            (st === 'over' ? ' lewat kapasitas, '
              : used === capacity ? ' penuh, ' : ' hampir penuh, ') +
            fmt(used) + ' dari ' + fmt(capacity) + ' ' + unit);
        } else if (st !== prev && (prev === 'full' || prev === 'over')) {
          statusSay(status, st === 'none'
            ? 'Status: ' + (capacity === null
                ? 'Kapasitas' + (name ? ' ' + name : '') + ' belum diatur'
                : who + ' belum tercatat')
            : 'Status: ' + who + ' di bawah kapasitas, ' +
              fmt(used) + ' dari ' + fmt(capacity) + ' ' + unit);
        }
        if (cfg.onChange) cfg.onChange(st, used, capacity);
        return true;
      }
    };
  }


  /* approval: whose decision this card is still waiting for. An
     approver is a person, not a checkbox: every peninjau is named
     with their own state. Five computed states (none, pending,
     approved, rejected, changes); one rejection decides the whole
     card and waiting rows stop being waited on, a request for
     changes outranks pending but not rejection, and approved is
     every approver, never a majority. Compact renders nothing for
     none so the card face stays clean; the full form names the
     absence. Duplicate and unnamed entries are dropped, an unknown
     state reads as waiting; crossings into a verdict and the way
     back to pending morph the status. */
  function approval(root, cfg) {
    cfg = cfg || {};
    var status = statusEl(root, cfg);
    var ROW = { waiting: 'Menunggu', approved: 'Menyetujui',
      rejected: 'Menolak', changes: 'Minta revisi' };
    function clean(list) {
      if (!Array.isArray(list)) return null;
      var seen = {}, out = [];
      list.forEach(function (a) {
        if (!a || a.id === undefined || a.id === null) return;
        var id = String(a.id);
        var name = typeof a.name === 'string' ? a.name.trim() : '';
        if (!id || !name || seen[id]) return;
        seen[id] = true;
        out.push({ id: id, name: name, state: ROW[a.state] ? a.state : 'waiting' });
      });
      return out;
    }
    var approvers = clean(cfg.approvers) || [];
    function count(st) {
      return approvers.filter(function (a) { return a.state === st; }).length;
    }
    function names(st) {
      return approvers.filter(function (a) { return a.state === st; })
        .map(function (a) { return a.name; });
    }
    function joinNames(list) {
      if (list.length < 3) return list.join(' dan ');
      return list.slice(0, -1).join(', ') + ', dan ' + list[list.length - 1];
    }
    function state() {
      if (!approvers.length) return 'none';
      if (count('rejected')) return 'rejected';
      if (count('changes')) return 'changes';
      if (count('approved') === approvers.length) return 'approved';
      return 'pending';
    }
    function word() {
      var st = state();
      if (st === 'none') return 'Tidak perlu persetujuan';
      if (st === 'approved') return 'Disetujui';
      if (st === 'rejected') return 'Ditolak';
      if (st === 'changes') return 'Perlu revisi';
      return 'Menunggu persetujuan';
    }
    function label() {
      var st = state();
      if (st === 'none') return word();
      if (st === 'rejected') return 'Ditolak oleh ' + joinNames(names('rejected'));
      if (st === 'changes') return 'Perlu revisi, diminta oleh ' + joinNames(names('changes'));
      if (st === 'approved') {
        return 'Disetujui, ' + approvers.length + ' dari ' + approvers.length + ' menyetujui';
      }
      return 'Menunggu persetujuan, ' + count('approved') + ' dari ' +
        approvers.length + ' menyetujui, menunggu ' + joinNames(names('waiting'));
    }
    function render() {
      var st = state();
      root.className = root.className.replace(/\s*appr-(none|pending|approved|rejected|changes)/g, '');
      if (!/(^|\s)appr(\s|$)/.test(root.className)) root.className += ' appr';
      root.classList.toggle('is-compact', !!cfg.compact);
      root.classList.add('appr-' + st);
      if (cfg.compact) {
        root.setAttribute('role', 'img');
        if (st === 'none') {
          root.innerHTML = '';
          root.removeAttribute('aria-label');
          root.hidden = true;
          return;
        }
        root.hidden = false;
        root.innerHTML = '<span class="appr-dot" aria-hidden="true"></span>' +
          '<span class="appr-word" aria-hidden="true">' + word() + '</span>';
        root.setAttribute('aria-label', 'Persetujuan: ' + label());
        return;
      }
      root.hidden = false;
      root.setAttribute('role', 'group');
      root.setAttribute('aria-label', 'Persetujuan: ' + label());
      var html = '<span class="appr-head"><span class="appr-dot" aria-hidden="true"></span>' +
        '<span class="appr-word">' + word() + '</span>';
      if (approvers.length) {
        html += '<span class="appr-frac" aria-hidden="true">' +
          count('approved') + '/' + approvers.length + ' menyetujui</span>';
      }
      html += '</span>';
      if (approvers.length) {
        html += '<ul class="appr-list">';
        approvers.slice(0, 5).forEach(function (a) {
          var rowWord = st === 'rejected' && a.state === 'waiting'
            ? 'Tidak lagi ditunggu' : ROW[a.state];
          html += '<li><span class="appr-row is-' + a.state + '">' +
            '<span class="appr-row-dot" aria-hidden="true"></span>' +
            '<span class="appr-row-name">' + esc(a.name) + '</span>' +
            '<span class="appr-row-state">' + rowWord + '</span></span></li>';
        });
        if (approvers.length > 5) {
          html += '<li class="appr-more">+' + (approvers.length - 5) + ' orang lagi</li>';
        }
        html += '</ul>';
      }
      root.innerHTML = html;
    }
    function announce(prev) {
      var st = state();
      if (st === prev) return;
      if (st === 'approved' || st === 'rejected' || st === 'changes') {
        pop(root.querySelector('.appr-head') || root, 0, 1.34);
        statusSay(status, st === 'approved'
          ? 'Status: Persetujuan lengkap, ' + approvers.length + ' dari ' +
            approvers.length + ' menyetujui'
          : 'Status: ' + label());
      } else if (st === 'pending' && prev !== 'none') {
        statusSay(status, 'Status: Menunggu persetujuan lagi, ' +
          count('approved') + ' dari ' + approvers.length + ' menyetujui');
      } else if (st === 'none') {
        statusSay(status, 'Status: Tidak perlu persetujuan lagi');
      }
    }
    render();
    return {
      state: state,
      approved: function () { return count('approved'); },
      waiting: function () { return count('waiting'); },
      total: function () { return approvers.length; },
      label: label,
      approvers: function () {
        return approvers.map(function (a) {
          return { id: a.id, name: a.name, state: a.state };
        });
      },
      set: function (list) {
        var next = clean(list);
        if (next === null) return false;
        var prev = state();
        approvers = next;
        render();
        announce(prev);
        if (cfg.onChange) cfg.onChange(state(), count('approved'), approvers.length);
        return true;
      },
      decide: function (id, st) {
        if (!ROW[st]) return false;
        var hit = approvers.filter(function (a) { return a.id === String(id); })[0];
        if (!hit) return false;
        if (hit.state === st) return true;
        var prev = state();
        hit.state = st;
        render();
        announce(prev);
        if (cfg.onChange) cfg.onChange(state(), count('approved'), approvers.length);
        return true;
      }
    };
  }

  /* recurrence: how a card comes back. The pattern is said in
     words, never as a code, with the next occurrence named
     beside it. Three computed states (none, active, ended);
     the next occurrence is the first one after today, today's
     instance being the card itself. The start day anchors the
     phase of every interval above one, and a monthly day past
     the month's end clamps to its last day instead of skipping
     the month. Compact shortens the pattern and hides none;
     ended still shows so nobody waits for a copy that is not
     coming. It reports the rhythm; spawning is the product's. */
  function recurrence(root, cfg) {
    cfg = cfg || {};
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    var MONTH = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
      'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var DAY = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var status = statusEl(root, cfg);
    function parse(v) {
      if (v === null || v === undefined || v === '') return null;
      var y, m, d;
      if (v instanceof Date) {
        if (isNaN(v.getTime())) return undefined;
        y = v.getFullYear(); m = v.getMonth(); d = v.getDate();
      } else if (typeof v === 'string') {
        var hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
        if (!hit) return undefined;
        y = +hit[1]; m = +hit[2] - 1; d = +hit[3];
        var probe = new Date(Date.UTC(y, m, d));
        if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== m ||
            probe.getUTCDate() !== d) return undefined;
      } else {
        return undefined;
      }
      return { y: y, m: m, d: d, utc: Date.UTC(y, m, d) };
    }
    function ofUtc(utc) {
      var t = new Date(utc);
      return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), utc: utc };
    }
    function isoOf(p) {
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      return p.y + '-' + pad(p.m + 1) + '-' + pad(p.d);
    }
    function weekday(p) { return new Date(p.utc).getUTCDay(); }
    var today = parse(cfg.today);
    if (!today) today = parse(new Date());
    function clean(rule) {
      if (rule === null || rule === undefined) return null;
      if (typeof rule !== 'object' || Array.isArray(rule)) return undefined;
      if (['daily', 'weekly', 'monthly'].indexOf(rule.freq) < 0) return undefined;
      var interval = rule.interval === undefined ? 1 : rule.interval;
      if (!Number.isInteger(interval) || interval < 1 || interval > 12) return undefined;
      var start = parse(rule.start);
      if (start === undefined) return undefined;
      if (!start) start = today;
      var ends = parse(rule.ends);
      if (ends === undefined) return undefined;
      if (ends && ends.utc < start.utc) return undefined;
      var out = { freq: rule.freq, interval: interval, start: start, ends: ends };
      if (rule.freq === 'weekly') {
        var days = rule.weekdays === undefined ? [weekday(start)] : rule.weekdays;
        if (!Array.isArray(days) || !days.length) return undefined;
        var seen = {}, uniq = [];
        for (var i = 0; i < days.length; i++) {
          if (!Number.isInteger(days[i]) || days[i] < 0 || days[i] > 6) return undefined;
          if (!seen[days[i]]) { seen[days[i]] = true; uniq.push(days[i]); }
        }
        uniq.sort(function (a, b) { return ((a + 6) % 7) - ((b + 6) % 7); });
        out.weekdays = uniq;
      }
      if (rule.freq === 'monthly') {
        var monthDay = rule.monthDay === undefined ? start.d : rule.monthDay;
        if (!Number.isInteger(monthDay) || monthDay < 1 || monthDay > 31) return undefined;
        out.monthDay = monthDay;
      }
      return out;
    }
    var rule = clean(cfg.rule);
    if (rule === undefined) rule = null;
    function exported() {
      if (!rule) return null;
      var out = { freq: rule.freq, interval: rule.interval,
        start: isoOf(rule.start), ends: rule.ends ? isoOf(rule.ends) : null };
      if (rule.weekdays) out.weekdays = rule.weekdays.slice();
      if (rule.monthDay) out.monthDay = rule.monthDay;
      return out;
    }
    function matches(p) {
      if (rule.freq === 'daily') {
        return Math.round((p.utc - rule.start.utc) / 86400000) % rule.interval === 0;
      }
      if (rule.freq === 'weekly') {
        if (rule.weekdays.indexOf(weekday(p)) < 0) return false;
        function monday(q) { return q.utc - ((weekday(q) + 6) % 7) * 86400000; }
        var weeks = Math.round((monday(p) - monday(rule.start)) / 604800000);
        return weeks % rule.interval === 0;
      }
      var months = (p.y - rule.start.y) * 12 + (p.m - rule.start.m);
      var last = new Date(Date.UTC(p.y, p.m + 1, 0)).getUTCDate();
      return months % rule.interval === 0 && p.d === Math.min(rule.monthDay, last);
    }
    function nextDay() {
      if (!rule) return null;
      var from = Math.max(today.utc + 86400000, rule.start.utc);
      for (var i = 0; i < 1500; i++) {
        var p = ofUtc(from + i * 86400000);
        if (rule.ends && p.utc > rule.ends.utc) return null;
        if (matches(p)) return p;
      }
      return null;
    }
    function joinNames(list) {
      if (list.length < 3) return list.join(' dan ');
      return list.slice(0, -1).join(', ') + ', dan ' + list[list.length - 1];
    }
    function pattern() {
      if (!rule) return 'Tidak berulang';
      if (rule.freq === 'daily') {
        return rule.interval === 1 ? 'Setiap hari' : 'Tiap ' + rule.interval + ' hari';
      }
      if (rule.freq === 'monthly') {
        return 'Tanggal ' + rule.monthDay + ' tiap ' +
          (rule.interval === 1 ? 'bulan' : rule.interval + ' bulan');
      }
      var names = rule.weekdays.map(function (d) { return DAY[d]; });
      if (rule.interval > 1) {
        return 'Tiap ' + rule.interval + ' minggu pada ' + joinNames(names);
      }
      var key = rule.weekdays.join(',');
      if (key === '1,2,3,4,5,6,0') return 'Setiap hari';
      if (key === '1,2,3,4,5') return 'Setiap hari kerja';
      if (key === '6,0') return 'Setiap akhir pekan';
      return 'Setiap ' + joinNames(names);
    }
    function compactPattern() {
      if (rule && rule.freq === 'monthly') {
        return 'Tgl ' + rule.monthDay + ' tiap ' +
          (rule.interval === 1 ? 'bulan' : rule.interval + ' bulan');
      }
      return pattern().replace(/^Setiap /, 'Tiap ');
    }
    function long(p) { return p.d + ' ' + MONTH[p.m] + ' ' + p.y; }
    function short(p) {
      return p.d + ' ' + MON[p.m] + (p.y !== today.y ? ' ' + p.y : '');
    }
    var state = 'none', next = null, label = 'Tidak berulang';
    function render() {
      next = nextDay();
      state = !rule ? 'none' : next ? 'active' : 'ended';
      label = state === 'none' ? 'Tidak berulang'
        : state === 'active'
          ? pattern() + ', berikutnya ' + DAY[weekday(next)] + ', ' + long(next)
          : pattern() + ', sudah berakhir ' + long(rule.ends);
      ['none', 'active', 'ended'].forEach(function (s) {
        root.classList.remove('recur-' + s);
      });
      if (!/(^|\s)recur(\s|$)/.test(root.className)) root.className += ' recur';
      root.classList.toggle('is-compact', !!cfg.compact);
      root.classList.add('recur-' + state);
      root.setAttribute('data-state', state);
      if (next) root.setAttribute('data-next', isoOf(next));
      else root.removeAttribute('data-next');
      if (cfg.compact && state === 'none') {
        root.innerHTML = '';
        root.removeAttribute('role');
        root.removeAttribute('aria-label');
        root.removeAttribute('title');
        root.hidden = true;
        return;
      }
      root.hidden = false;
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', 'Pengulangan: ' + label);
      if (cfg.compact) {
        root.setAttribute('title', 'Pengulangan: ' + label);
        root.innerHTML = '<span class="recur-dot" aria-hidden="true"></span>' +
          '<span class="recur-word" aria-hidden="true">' +
          esc(state === 'ended' ? 'Berulang selesai' : compactPattern()) + '</span>';
        return;
      }
      root.removeAttribute('title');
      var word = state === 'active' ? pattern()
        : state === 'ended' ? pattern() + ', sudah berakhir' : 'Tidak berulang';
      var html = '<span class="recur-dot" aria-hidden="true"></span>' +
        '<span class="recur-word" aria-hidden="true">' + esc(word) + '</span>';
      if (state === 'active') {
        html += '<time class="recur-next" aria-hidden="true" datetime="' + isoOf(next) +
          '">berikutnya ' + short(next) + '</time>';
      } else if (state === 'ended') {
        html += '<time class="recur-next" aria-hidden="true" datetime="' +
          isoOf(rule.ends) + '">berakhir ' + short(rule.ends) + '</time>';
      }
      root.innerHTML = html;
    }
    render();
    return {
      state: function () { return state; },
      pattern: pattern,
      next: function () { return next ? isoOf(next) : null; },
      label: function () { return label; },
      rule: exported,
      set: function (nextRule) {
        var cleaned = clean(nextRule);
        if (cleaned === undefined) return false;
        var before = JSON.stringify(exported());
        var held = rule;
        rule = cleaned;
        if (JSON.stringify(exported()) === before) { rule = held; return true; }
        render();
        pop(root, 0, 1.34);
        statusSay(status, state === 'active'
          ? 'Status: Kartu berulang, ' +
            pattern().charAt(0).toLowerCase() + pattern().slice(1) +
            ', berikutnya ' + DAY[weekday(next)] + ', ' + long(next)
          : state === 'ended'
            ? 'Status: Pengulangan selesai, berakhir ' + long(rule.ends)
            : 'Status: Pengulangan dihapus');
        if (cfg.onChange) cfg.onChange(state, next ? isoOf(next) : null);
        return true;
      }
    };
  }

  window.Obsidian = Object.assign(window.Obsidian || {}, {
    motion: motion, appear: appear, vanish: vanish, toggleShown: toggleShown, pop: pop, morph: morph,
    snap: snap, play: play, Roller: Roller, grow: grow, toast: toast, segmented: segmented, popover: popover,
    icon: icon, installIcons: installIcons, esc: esc, el: h,
    tabs: tabs, progress: progress, pagination: pagination, select: select,
    pring: pring, notice: notice, breadcrumb: breadcrumb, kbd: kbd,
    drawer: drawer, palette: palette, filterbar: filterbar,
    slider: slider, stepper: stepper, calendar: calendar,
    checkbox: checkbox, timepicker: timepicker, table: table,
    daterange: daterange, colorpicker: colorpicker, treeview: treeview, memberpicker: memberpicker,
    taginput: taginput, dropzone: dropzone, editabletext: editabletext, notificationlist: notificationlist,
    reaction: reaction, sidebar: sidebar, pagehead: pagehead, statusbar: statusbar,
    banner: banner, confirmdialog: confirmdialog, propertylist: propertylist, codeblock: codeblock,
    sparkline: sparkline, priority: priority, deadline: deadline, estimate: estimate,
    wiplimit: wiplimit, blockedby: blockedby, cardage: cardage, workload: workload,
    approval: approval, recurrence: recurrence
  });
})();
