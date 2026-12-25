/* =====================================================================
   Innovation School landing page — behaviour (no dependencies)
   Progressive enhancement: without JavaScript every milestone, stage and
   FAQ is readable and every booking / WhatsApp link works.
   Analytics live in analytics.js (this file only dispatches "is:*" events).
   ===================================================================== */
(function () {
  "use strict";
  var C = window.IS_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mq = function (q) { return window.matchMedia ? window.matchMedia(q) : { matches: false }; };
  var reduceMotion = mq("(prefers-reduced-motion: reduce)").matches;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function emit(target, name, detail) { (target || document).dispatchEvent(new CustomEvent(name, { detail: detail || {}, bubbles: true })); }
  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function absTop(n) { return n.getBoundingClientRect().top + window.pageYOffset; }
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>';

  /* ---------- One demo price, everywhere ---------- */
  var price = (C.demo && C.demo.price) || "₹199";
  $$("[data-demo-price]").forEach(function (n) { n.textContent = price; });

  /* ---------- Two conversion paths ----------
     [data-book] → the ₹199 demo booking destination (config.bookingUrl, else WhatsApp with the booking message)
     [data-wa]   → WhatsApp contact with the general enquiry message (never the booking form)          */
  var contact = C.contact || {};
  function waLink(msg) { return "https://wa.me/" + (contact.whatsappNumber || "919496040431") + (msg ? "?text=" + encodeURIComponent(msg) : ""); }
  var bookUrl = C.bookingUrl || waLink((C.bookingWhatsappMessage || "").replace("{price}", price));
  var newTab = !C.bookingUrl || C.bookingOpensInNewTab !== false;
  $$("a[data-book]").forEach(function (a) { a.href = bookUrl; if (newTab) { a.target = "_blank"; a.rel = "noopener"; } else a.removeAttribute("target"); });
  $$("a[data-wa]").forEach(function (a) {
    var msg = a.getAttribute("data-wa-msg") === "fees" && contact.feesMessage ? contact.feesMessage : contact.whatsappMessage;
    a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener";
  });
  var terms = $("a[data-terms]"); if (terms && C.legal && C.legal.termsUrl) { terms.href = C.legal.termsUrl; terms.hidden = false; }

  /* ---------- Header: shadow, mobile menu, active section ---------- */
  var header = $(".site-header"), nav = $("#site-nav"), menuBtn = $("#menu-btn");
  function onScrollHeader() { header && header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScrollHeader, { passive: true }); onScrollHeader();
  function setMenu(open) { if (!menuBtn || !nav) return; nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", String(open)); menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
    document.addEventListener("click", function (e) { if (nav.classList.contains("open") && !header.contains(e.target)) setMenu(false); });
  }
  if ("IntersectionObserver" in window && nav) {
    var navLinks = $$("a", nav), vis = {};
    // a link can cover more than one section: data-also lists the extra ids, separated by spaces
    function ids(a) { return [a.hash.slice(1)].concat((a.getAttribute("data-also") || "").split(" ")).filter(Boolean); }
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
      var on = null; navLinks.forEach(function (a) { if (!on && ids(a).some(function (id) { return vis[id]; })) on = a; });
      navLinks.forEach(function (a) { a.classList.toggle("on", a === on); if (a === on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { ids(a).forEach(function (id) { var t = document.getElementById(id); if (t) nio.observe(t); }); });
  }

  /* ---------- Highlight badges: tap / click toggles, hover previews on mouse devices, Esc closes ---------- */
  (function badges() {
    var list = $("#badges"); if (!list) return;
    var items = $$(".bd", list), hoverable = mq("(hover: hover) and (pointer: fine)").matches, seen = {};
    function set(li, open, how) {
      li.classList.toggle("open", open);
      $(".bd-btn", li).setAttribute("aria-expanded", String(open));
      if (open && how && !seen[li.getAttribute("data-highlight")]) { seen[li.getAttribute("data-highlight")] = true; emit(list, "is:highlight", { highlight: li.getAttribute("data-highlight"), interaction: how }); }
    }
    items.forEach(function (li) {
      var btn = $(".bd-btn", li);
      btn.addEventListener("click", function () {
        var open = !li.classList.contains("open") || li._hover; li._pinned = open; li._hover = false;
        items.forEach(function (o) { if (o !== li) { o._pinned = false; set(o, false); } });
        set(li, open, "tap");
      });
      if (hoverable) {
        li.addEventListener("mouseenter", function () { if (!li.classList.contains("open")) { li._hover = true; set(li, true, "hover"); } });
        li.addEventListener("mouseleave", function () { if (li._hover && !li._pinned) set(li, false); li._hover = false; });
      }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") items.forEach(function (o) { o._pinned = false; set(o, false); }); });
    document.addEventListener("click", function (e) { if (!list.contains(e.target)) items.forEach(function (o) { o._pinned = false; set(o, false); }); });
  })();

  /* ---------- Hero: explainer video (click to play, controls, no autoplay) ---------- */
  (function hero() {
    var fig = $("#hero-video"); if (!fig) return;
    var frame = $(".hv-frame", fig), ev = C.explainerVideo || {}, cap = $("#hv-cap");
    if (ev.title && cap) cap.textContent = ev.title;
    if (!ev.src) return; // poster illustration only
    var poster = $(".hv-poster", fig);
    if (ev.poster) poster.src = ev.poster;
    var btn = el("button", "hv-play"); btn.type = "button"; btn.setAttribute("aria-label", "Play video: " + (ev.title || "How Innovation School works"));
    btn.innerHTML = '<span class="play">' + PLAY + "</span>"; if (ev.duration) btn.appendChild(el("span", "hv-len", ev.duration));
    frame.appendChild(btn);
    btn.addEventListener("click", function () {
      var v = document.createElement("video");
      v.src = ev.src; v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
      v.setAttribute("data-video-id", "explainer"); v.setAttribute("data-video-location", "hero");
      if (ev.poster) v.poster = ev.poster;
      if (ev.captions) { var tr = document.createElement("track"); tr.kind = "captions"; tr.src = ev.captions; tr.srclang = "en"; tr.label = "English"; v.appendChild(tr); }
      bindVideo(v, fig, "explainer", "hero");
      poster.remove(); btn.replaceWith(v); v.play().catch(function () {});
    });
  })();

  function bindVideo(v, target, id, loc) {
    var started = false, ended = false;
    v.addEventListener("play", function () {
      $$("video").forEach(function (o) { if (o !== v) o.pause(); });
      if (!started) { started = true; emit(target, "is:video", { kind: "play", video_id: id, video_location: loc }); }
    });
    v.addEventListener("ended", function () { if (!ended) { ended = true; emit(target, "is:video", { kind: "complete", video_id: id, video_location: loc }); } });
  }

  /* ---------- Journey board: the student walks the road with the visitor's scroll ----------
     Desktop (≥ 861px): an illustrated board (1200 × 1130 units). Scrolling moves the walking
       character along the road; the road fills behind her; each milestone's illustration comes
       into colour as she reaches it; the phase key highlights Tinkering / Innovation.
     Mobile: a vertical illustrated path; the character walks down the centre line.
     It only follows the visitor's own scrolling (never moves by itself, never pins or traps).
     Reduced motion / no JS: every milestone is shown in full, no walking character.          */
  (function journey() {
    var section = $("#journey"), boardEl = $("#board"); if (!section || !boardEl) return;
    var road = $("#road-fill"), walker = $("#walker"), stops = $$(".st", boardEl), list = $("#stops");
    var svgEl = $(".board-svg", boardEl), VB = (svgEl && svgEl.viewBox && svgEl.viewBox.baseVal) || { width: 1200, height: 640 };
    var desktop = mq("(min-width: 861px)");
    if (reduceMotion) { boardEl.classList.add("static"); stops.forEach(function (s) { s.classList.add("reached"); }); }
    var total = road && road.getTotalLength ? road.getTotalLength() : 0, samples = [];
    for (var i = 0; i <= 600 && total; i++) { var pt = road.getPointAtLength(total * i / 600); samples.push({ l: total * i / 600, x: pt.x, y: pt.y }); }
    var stopLen = stops.map(function (s) {
      var x = parseFloat(s.style.getPropertyValue("--x")), y = parseFloat(s.style.getPropertyValue("--y")), best = 0, bd = Infinity;
      samples.forEach(function (p) { var d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y); if (d < bd) { bd = d; best = p.l; } });
      return best;
    });
    var geo = {}, mode = "board", current = -1, lastX = null, ticking = false, lastY = -1, bobT = null;
    var seenPhase = {}, started = false, completed = false;
    /* The student trails the scroll slightly. "earned" is how far the visitor has scrolled with the journey on screen,
       so a brisk scroller still counts when she catches up; jumping past it with a page link does not.
       "walked" is true once an earlier milestone has been reached by scrolling (reset by a page link). */
    var earned = 0, hop = 0, walked = false, last = stops.length - 1;
    document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest('a[href^="#"]')) { hop = Date.now() + 1500; walked = false; } });

    function onScreen() { var r = section.getBoundingClientRect(), vh = window.innerHeight || 800; return r.bottom > vh * 0.25 && r.top < vh * 0.75; }
    function setActive(i) {
      if (i === current) return;
      current = i;
      stops.forEach(function (s, j) { s.classList.toggle("active", j === i); if (!reduceMotion) s.classList.toggle("reached", j <= i); });
      boardEl.classList.toggle("done", i === stops.length - 1); // at the final stop the finale illustration takes over
      var ph = i >= 0 ? stops[i].getAttribute("data-phase") : "start";
      section.setAttribute("data-now", ph);
      if (i === last) { finish(); return; }
      if (i < 0 || !(onScreen() || cur <= earned)) return;
      if (Date.now() > hop) walked = true;
      if (!started) { started = true; emit(boardEl, "is:journeystart", { mode: mode }); }
      if (!seenPhase[ph]) { seenPhase[ph] = true; emit(boardEl, "is:phaseview", { phase: ph, mode: mode }); }
    }
    /* Completion counts only when the visitor walked here and the final milestone is really in view below the header */
    function finish() {
      if (completed || current !== last || !walked || Date.now() < hop || !geo.box) return;
      var b = geo.box[last], y = window.pageYOffset, seen = Math.min(b.bottom, y + geo.low) - Math.max(b.top, y + geo.head);
      if (seen < Math.min(b.bottom - b.top, geo.low - geo.head) * 0.8) return;
      completed = true;
      if (!seenPhase.showcase) { seenPhase.showcase = true; emit(boardEl, "is:phaseview", { phase: "showcase", mode: mode }); }
      emit(boardEl, "is:journeycomplete", { mode: mode });
    }
    function bob() { if (reduceMotion || !walker) return; walker.classList.add("bob"); clearTimeout(bobT); bobT = setTimeout(function () { walker.classList.remove("bob"); }, 260); }

    /* Where a milestone (picture, label and dot) sits on the page, without its scale effect */
    function boxOf(s) {
      var btn = $(".st-btn", s), vig = $(".st-vig", s), y = absTop(s), a = [[vig.offsetTop, vig.offsetHeight]];
      [".st-label", ".st-dot"].forEach(function (q) { var n = $(q, btn); a.push([btn.offsetTop + n.offsetTop, n.offsetHeight]); });
      return { top: y + Math.min.apply(null, a.map(function (r) { return r[0]; })), bottom: y + Math.max.apply(null, a.map(function (r) { return r[0] + r[1]; })) };
    }
    /* Pace: a list of [scroll position, progress] points, worked out from where the milestones really are.
       Each one is reached while it is in view between the sticky header and the phone booking bar. The final one is reached as close to the middle
       of the visible screen as possible, and before the next section's heading comes into view.
       Nothing here depends on what follows the journey except that heading's position.                              */
    var keys = [], TRAIL = 110, TRAIL_UP = 40; // (less on short screens) the student is never more than this many pixels of scrolling behind (down / up)
    function plan() {
      var next = section.nextElementSibling, nextText = next ? absTop(next) + (parseFloat(getComputedStyle(next).paddingTop) || 0) : Infinity;
      var fin = geo.box[last], mid = (geo.head + geo.low) / 2;
      var end = Math.min((fin.top + fin.bottom) / 2 - mid, nextText - geo.low - TRAIL - 10);
      keys = [];
      if (mode === "board") {
        var low = 0; while (low < last && stops[low].style.getPropertyValue("--y") === stops[0].style.getPropertyValue("--y")) low++; // first stop of the lower row
        var a = geo.box[0].bottom + 8 - geo.low, b = Math.max(geo.box[low].bottom + 8 - geo.low, a + 140);
        keys.push([a - 60, 0], [a, stopLen[0] / total], [b, stopLen[low] / total], [Math.max(end, b + 120), 1]);
      } else {
        var v = geo.stopMid.map(function (m) { return (m - geo.listTop) / geo.listH; });
        var f0 = 0.55, f1 = Math.max(f0 - 0.1, (geo.stopMid[last] - end) / geo.vh); // the reading line slides from 55% of the screen to where the final stop is met
        geo.stopMid.forEach(function (m, i) { keys.push([m - (f0 + (f1 - f0) * i / last) * geo.vh, v[i]]); });
        keys.unshift([keys[0][0] - v[0] * geo.listH, 0]);
        keys.push([keys[keys.length - 1][0] + (1 - v[last]) * geo.listH, 1]);
      }
    }
    function between(n, from, to) { // read the points in either direction: scroll -> progress (0, 1) or progress -> scroll (1, 0)
      if (n <= keys[0][from]) return keys[0][to];
      for (var i = 1; i < keys.length; i++) if (n <= keys[i][from]) { var p = keys[i - 1], q = keys[i]; return p[to] + (q[to] - p[to]) * (n - p[from]) / ((q[from] - p[from]) || 1); }
      return keys[keys.length - 1][to];
    }
    function measure() {
      mode = desktop.matches ? "board" : "path";
      geo.vh = window.innerHeight; geo.head = header ? header.offsetHeight : 0; geo.low = geo.vh - ($("#sticky-cta") ? $("#sticky-cta").offsetHeight : 0); geo.top = absTop(boardEl); geo.h = boardEl.offsetHeight || 1;
      if (mode === "path") {
        geo.listTop = absTop(list); geo.listH = list.offsetHeight || 1;
        geo.stopMid = stops.map(function (s) { return absTop(s) + s.offsetHeight / 2; });
      }
      TRAIL = Math.min(110, geo.vh * 0.12); TRAIL_UP = Math.min(40, geo.vh * 0.05);
      geo.box = stops.map(boxOf); plan();
      current = -2; cur = null; update(); // -2: always redraw, even when no milestone is reached yet
    }
    /* The student follows the scroll with easing (no jumps); she never moves unless the visitor scrolls. */
    var cur = null, goal = 0, easing = false, lastT = 0;
    function target(y) { return clamp01(between(y, 0, 1)); }
    function render(v) {
      if (mode === "board") {
        var len = v * total, pt = road.getPointAtLength(len);
        road.style.setProperty("--fill", String(1000 - v * 1000));
        walker.style.left = (pt.x / VB.width * 100) + "%"; walker.style.top = (pt.y / VB.height * 100) + "%";
        if (lastX !== null && Math.abs(pt.x - lastX) > .3) walker.classList.toggle("left", pt.x < lastX);
        lastX = pt.x;
        var k = -1; stopLen.forEach(function (l, j) { if (len + 6 >= l) k = j; });
        setActive(k);
      } else {
        var line = geo.listTop + v * geo.listH, k2 = -1;
        geo.stopMid.forEach(function (m, j) { if (m <= line + 1) k2 = j; });
        setActive(k2);
        list.style.setProperty("--vfill", (v * 100) + "%");
        walker.style.top = (geo.listTop - geo.top + v * geo.listH) + "px";
      }
    }
    function nextFrame(fn) { // rAF, with a timer fallback where rAF is paused or throttled
      var done = false, run = function () { if (!done) { done = true; fn(); } };
      if (window.requestAnimationFrame) requestAnimationFrame(run);
      setTimeout(run, 34);
    }
    function step() {
      var now = Date.now(), k = Math.min(6, Math.max(0.5, (now - lastT) / 16.7)), d = goal - cur; lastT = now;
      var move = Math.max(Math.abs(d) * (1 - Math.pow(0.89, k)), 0.004 * k); // a steady minimum pace, so the last steps are not slow
      if (Math.abs(d) <= move) { cur = goal; render(cur); finish(); easing = false; return; }
      cur += d > 0 ? move : -move; render(cur); finish(); bob();
      nextFrame(step);
    }
    function update() {
      ticking = false;
      var y = lastY = window.pageYOffset;
      if (reduceMotion) { setActive(last); return; }
      goal = target(y);
      if (onScreen() && Date.now() > hop) earned = Math.max(earned, goal);
      if (cur === null || !window.requestAnimationFrame) { cur = goal; render(cur); return; }
      var kept = Math.min(Math.max(cur, target(y - TRAIL)), target(y + TRAIL_UP)); // fast scrolling: keep her close
      if (kept !== cur && Date.now() > hop) { cur = kept; render(cur); } // not while a page link is jumping past
      finish();
      if (!easing) { easing = true; lastT = Date.now(); nextFrame(step); }
    }
    function onScroll() {
      if (ticking) return; ticking = true;
      var done = false, run = function () { if (!done) { done = true; update(); } };
      if (window.requestAnimationFrame) requestAnimationFrame(run);
      setTimeout(run, 90);
    }
    // Tap a milestone: scroll so the student walks there
    stops.forEach(function (s, i) {
      $(".st-btn", s).addEventListener("click", function () {
        emit(boardEl, "is:milestone", { milestone: $(".st-label b", s).textContent, phase: s.getAttribute("data-phase"), index: i + 1 });
        var to = between(mode === "board" ? stopLen[i] / total : (geo.stopMid[i] - geo.listTop) / geo.listH, 1, 0) + 2;
        window.scrollTo({ top: Math.max(0, to), behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
    var reconf = null;
    function schedule() { clearTimeout(reconf); reconf = setTimeout(measure, 120); }
    window.addEventListener("scroll", onScroll, { passive: true });
    setInterval(function () { if (window.pageYOffset !== lastY) update(); }, 250); // safety net if scroll events are throttled
    window.addEventListener("resize", schedule);
    window.addEventListener("load", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    if ("ResizeObserver" in window) { var lh = 0; new ResizeObserver(function () { var h = document.body.offsetHeight; if (Math.abs(h - lh) > 2) { lh = h; schedule(); } }).observe(document.body); }
    measure();
  })();

  /* ---------- Skills accordion: one category open at a time; the illustration follows it ----------
     Thinking is open in the HTML, so loading the page never emits an event. The list keeps the height
     of one open category, so switching (or closing) never moves the sections below. */
  (function skills() {
    var box = $("#skill-set"); if (!box) return;
    var items = $$(".sk-item", box), btns = $$(".sk-btn", box), art = $$(".sk-art img", box), list = $(".sk-list", box), seen = {}, pointer = "";
    function show(i) {
      items.forEach(function (it, n) { it.classList.toggle("open", n === i); btns[n].setAttribute("aria-expanded", String(n === i)); });
      if (i < 0) return; // closing keeps the last illustration
      art.forEach(function (im, n) { im.classList.toggle("on", n === i); if (n === i) im.removeAttribute("aria-hidden"); else im.setAttribute("aria-hidden", "true"); });
    }
    function fit() { // every category opens to the same height (that of the longest one)
      var h = 0;
      $$(".sk-body", box).forEach(function (b) { b.style.minHeight = "0"; h = Math.max(h, b.offsetHeight); b.style.minHeight = ""; });
      box.style.setProperty("--sk-h", h + "px");
      list.style.minHeight = btns.reduce(function (s, b) { return s + b.offsetHeight + 3; }, h + (items.length - 1) * (parseFloat(getComputedStyle(list).rowGap) || 0)) + "px"; // 3 = item borders
    }
    btns.forEach(function (btn, i) {
      btn.addEventListener("pointerdown", function (e) { pointer = e.pointerType; });
      btn.addEventListener("click", function (e) {
        var open = !items[i].classList.contains("open"), name = items[i].getAttribute("data-skill");
        show(open ? i : -1);
        if (!open || seen[name]) return; // once per category, deliberate opens only
        seen[name] = true;
        emit(items[i], "is:examplecard", { name: name, position: i + 1, interaction: e.detail === 0 ? "keyboard" : pointer === "touch" ? "tap" : "click" });
      });
      btn.addEventListener("keydown", function (e) {
        var to = { ArrowDown: (i + 1) % btns.length, ArrowUp: (i + btns.length - 1) % btns.length, Home: 0, End: btns.length - 1 }[e.key];
        if (to === undefined) return; e.preventDefault(); btns[to].focus();
      });
    });
    var w = 0; // re-measure whenever the list itself gets wider or narrower (never on height changes)
    function refit() { if (list.offsetWidth !== w) { w = list.offsetWidth; fit(); } }
    if ("ResizeObserver" in window) new ResizeObserver(refit).observe(list); else window.addEventListener("resize", refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit();
  })();

  /* ---------- Domains and tools ---------- */
  (function domains() {
    var grid = $("#dom-grid"); if (!grid) return;
    (C.domains || []).forEach(function (d) {
      var li = el("li", "dom"); li.setAttribute("data-tone", d.tone || "blue");
      var ic = el("span", "dom-ic"); ic.setAttribute("aria-hidden", "true"); ic.innerHTML = '<svg viewBox="0 0 24 24">' + (d.icon || "") + "</svg>";
      li.appendChild(ic); li.appendChild(el("h3", "", d.name));
      var ul = el("ul"); (d.tools || []).forEach(function (t) { ul.appendChild(el("li", "", t)); }); li.appendChild(ul);
      li.addEventListener("mouseenter", function () { emit(grid, "is:domain", { domain: d.key }); }, { once: true });
      grid.appendChild(li);
    });
  })();

  /* ---------- Design Thinking wheel ----------
     Empathise → Define → Ideate → Prototype → Test → Empathise, clockwise, one stage every 3.5 s.
     The active segment lifts, its icon animates, the outer pathway arc travels to it and the caption
     below shows its name + one sentence. No visible controls: it pauses on hover / keyboard focus and
     while off screen. Visitors can tap a segment. Reduced motion: no automatic movement.          */
  (function dtWheel() {
    var box = $("#dtw"); if (!box) return;
    var segs = $$(".dtw-seg", box), cap = $("#dtw-caption"), orbit = $("#dtw-orbit-on");
    var MS = 1500, cur = 0, turns = 0, timer = null, hold = false, visible = false;
    function show(i, how) {
      var next = (i + segs.length) % segs.length;
      var stepCount = how ? ((next - cur + segs.length) % segs.length) : (next === 0 && cur === segs.length - 1 ? 1 : next - cur);
      turns += stepCount; cur = next;                       // always rotate forward (clockwise)
      segs.forEach(function (g, j) { var on = j === cur; g.setAttribute("aria-selected", String(on)); g.setAttribute("tabindex", on ? "0" : "-1"); });
      if (orbit) orbit.style.setProperty("--rot", (-161 + turns * 72) + "deg");
      if (cap) {
        cap.innerHTML = "<b>" + segs[cur].querySelector(".dtw-label").textContent + "</b>" + segs[cur].getAttribute("data-sentence");
        cap.classList.remove("swap"); void cap.offsetWidth; if (!reduceMotion) cap.classList.add("swap");
      }
      if (how) emit(box, "is:dtstage", { stage: segs[cur].getAttribute("data-stage"), index: cur + 1, interaction: how });
    }
    function sync() {
      clearInterval(timer); timer = null;
      if (!reduceMotion && visible && !hold) timer = setInterval(function () { show(cur + 1); }, MS);
    }
    segs.forEach(function (g, i) {
      g.addEventListener("click", function () { show(i, "click"); sync(); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i, "keyboard"); }
        else if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); show(cur + 1, "keyboard"); segs[cur].focus(); }
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); show(cur - 1 + segs.length, "keyboard"); segs[cur].focus(); }
      });
    });
    box.addEventListener("focusin", function () { hold = true; sync(); });
    box.addEventListener("focusout", function () { hold = false; sync(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; sync(); }, { threshold: .3 }).observe(box);
    else { visible = true; sync(); }
  })();

  /* ---------- Hardware kit: one picture; swap in the real photo when config.kit.photo is set ---------- */
  (function kit() {
    var k = C.kit || {}, img = $("#kit-img"), cap = $("#kit-cap");
    if (img && k.photo) { img.src = k.photo; if (k.photoAlt) img.alt = k.photoAlt; }
    if (cap && k.caption) cap.textContent = k.caption;
  })();

  /* ---------- Mobile sticky booking CTA (hidden over the hero, demo, final section and footer) ---------- */
  var sticky = $("#sticky-cta"), consent = $("#consent");
  if (sticky && "IntersectionObserver" in window) {
    var hide = {}, watch = { hero: $(".hero"), demo: $(".demo-panel"), final: $(".final-panel"), footer: $(".site-footer") };
    var apply = function () {
      var show = !Object.keys(hide).some(function (k) { return hide[k]; }) && !(consent && !consent.hidden) && !(nav && nav.classList.contains("open"));
      sticky.classList.toggle("show", show); sticky.setAttribute("aria-hidden", String(!show));
      $$("a", sticky).forEach(function (a) { a.tabIndex = show ? 0 : -1; });
    };
    var sio = new IntersectionObserver(function (es) { es.forEach(function (e) { hide[e.target._k] = e.isIntersecting; }); apply(); });
    Object.keys(watch).forEach(function (k) { if (watch[k]) { watch[k]._k = k; hide[k] = k === "hero"; sio.observe(watch[k]); } });
    if (consent && "MutationObserver" in window) new MutationObserver(apply).observe(consent, { attributes: true, attributeFilter: ["hidden"] });
    if (menuBtn) menuBtn.addEventListener("click", function () { setTimeout(apply, 0); });
  }

  /* ---------- Scroll reveal (content stays visible if anything fails) ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var rv = $$(".section-head, .bd, .dom, .sk, .tool-strip, .story li, .dtw, .comp, .comp-more, .mk-card, .field, .demo-panel, .fee, .fee-incl, .faq-item, .final-panel");
    var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (n, i) { if (n.getBoundingClientRect().top < window.innerHeight) return; n.classList.add("rv"); n.style.transitionDelay = (i % 4) * 70 + "ms"; rio.observe(n); });
    window.addEventListener("scroll", function () { rv.forEach(function (n) { if (!n.classList.contains("in") && n.getBoundingClientRect().top < window.innerHeight * 1.1) n.classList.add("in"); }); }, { passive: true });
  }

  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
})();
