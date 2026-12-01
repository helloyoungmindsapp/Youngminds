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
  var preview = !!C.showContentPlaceholders || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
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
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting; });
      var on = null; navLinks.forEach(function (a) { if (!on && vis[a.hash.slice(1)]) on = a; });
      navLinks.forEach(function (a) { a.classList.toggle("on", a === on); if (a === on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { var t = document.getElementById(a.hash.slice(1)); if (t) nio.observe(t); });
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
    if (!ev.src) { if (preview) $(".hv-ph", fig).hidden = false; return; }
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

    function onScreen() { var r = section.getBoundingClientRect(), vh = window.innerHeight || 800; return r.bottom > vh * 0.25 && r.top < vh * 0.75; }
    function setActive(i) {
      if (i === current) return;
      current = i;
      stops.forEach(function (s, j) { s.classList.toggle("active", j === i); if (!reduceMotion) s.classList.toggle("reached", j <= i); });
      boardEl.classList.toggle("done", i === stops.length - 1); // at InnoFest the finale illustration takes over
      var ph = i >= 0 ? stops[i].getAttribute("data-phase") : "start";
      section.setAttribute("data-now", ph);
      if (i < 0 || !onScreen()) return;
      if (!started) { started = true; emit(boardEl, "is:journeystart", { mode: mode }); }
      if (!seenPhase[ph]) { seenPhase[ph] = true; emit(boardEl, "is:phaseview", { phase: ph, mode: mode }); }
      if (i === stops.length - 1 && !completed) { completed = true; emit(boardEl, "is:journeycomplete", { mode: mode }); }
    }
    function bob() { if (reduceMotion || !walker) return; walker.classList.add("bob"); clearTimeout(bobT); bobT = setTimeout(function () { walker.classList.remove("bob"); }, 260); }

    function measure() {
      mode = desktop.matches ? "board" : "path";
      geo.vh = window.innerHeight; geo.top = absTop(boardEl); geo.h = boardEl.offsetHeight || 1;
      if (mode === "path") {
        geo.listTop = absTop(list); geo.listH = list.offsetHeight || 1;
        geo.stopMid = stops.map(function (s) { return absTop(s) + s.offsetHeight / 2; });
      }
      current = -1; cur = null; update();
    }
    /* Pace: the walk spans the board's height plus ~45% of a screen (medium speed), and the student
       follows the scroll with easing (no jumps); she never moves unless the visitor scrolls.        */
    var SPAN = 0.45, START = 0.85, cur = null, goal = 0, easing = false;
    function target() {
      var y = window.pageYOffset; lastY = y;
      if (mode === "board") return clamp01((y + geo.vh * START - geo.top) / (geo.h + geo.vh * SPAN));
      return clamp01((y + geo.vh * 0.55 - geo.listTop) / geo.listH);
    }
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
        geo.stopMid.forEach(function (m, j) { if (m <= line) k2 = j; });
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
      var d = goal - cur;
      if (Math.abs(d) < 0.0006) { cur = goal; render(cur); easing = false; return; }
      cur += d * 0.11; render(cur); bob();
      nextFrame(step);
    }
    function update() {
      ticking = false;
      if (reduceMotion) { setActive(stops.length - 1); return; }
      goal = target();
      if (cur === null || !window.requestAnimationFrame) { cur = goal; render(cur); return; }
      if (!easing) { easing = true; nextFrame(step); }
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
        var to;
        if (mode === "board") to = (stopLen[i] / total) * (geo.h + geo.vh * SPAN) - geo.vh * START + geo.top + 2;
        else to = geo.stopMid[i] - geo.vh * 0.55 + 2;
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

  /* ---------- World-stage ladder (after the road) ---------- */
  (function world() {
    var w = $("#world"); if (!w) return;
    if (reduceMotion || !("IntersectionObserver" in window)) { w.classList.add("go"); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { w.classList.add("go"); io.disconnect(); emit(w, "is:worldstage", {}); } }, { threshold: .4 });
    io.observe(w);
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
    var MS = 3500, cur = 0, turns = 0, timer = null, hold = false, visible = false;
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
    box.addEventListener("mouseenter", function () { hold = true; sync(); });
    box.addEventListener("mouseleave", function () { hold = false; sync(); });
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

  /* ---------- Student & parent proof (real, consented content only) ---------- */
  (function proof() {
    var box = $("#proof-items"); if (!box) return;
    var stories = (C.studentStories || []).filter(function (s) { return s && s.name && s.title && s.consentConfirmed === true; });
    var reviews = (C.testimonials || []).filter(function (r) { return r && r.name && (r.text || r.src); });
    if (!stories.length && !reviews.length) {
      if (!preview) return;
      ["Student project photo or video", "Parent testimonial", "Student video review"].forEach(function (t) {
        var c = el("article", "pcard is-placeholder"); c.innerHTML = '<div class="media"><div class="content-needed"><b>Content needed</b>' + t + "</div></div><b>Real, consented content only</b>"; box.appendChild(c);
      });
      box.hidden = false; return;
    }
    stories.forEach(function (s, i) {
      var c = el("article", "pcard"), m = el("div", "media"), id = "story_" + (i + 1);
      if (s.video) {
        var b = el("button", "play-btn"); b.type = "button"; b.setAttribute("aria-label", "Play video: " + s.name + ", " + s.title);
        if (s.poster || s.image) { var im = new Image(); im.src = s.poster || s.image; im.alt = ""; im.loading = "lazy"; m.appendChild(im); }
        b.innerHTML = '<span class="play">' + PLAY + "</span>";
        b.addEventListener("click", function () { var v = document.createElement("video"); v.src = s.video; v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("data-video-id", id); v.setAttribute("data-video-location", "proof"); bindVideo(v, box, id, "proof"); m.innerHTML = ""; m.appendChild(v); v.play().catch(function () {}); });
        m.appendChild(b);
      } else if (s.image) { var i2 = new Image(); i2.src = s.image; i2.alt = s.name + "'s project: " + s.title; i2.loading = "lazy"; m.appendChild(i2); }
      c.appendChild(m); c.appendChild(el("span", "tag", "Student project")); c.appendChild(el("b", "", s.title));
      if (s.summary) c.appendChild(el("p", "", s.summary)); c.appendChild(el("p", "", s.name + (s.grade ? " · Grade " + s.grade : "")));
      box.appendChild(c);
    });
    reviews.forEach(function (r, i) {
      var c = el("article", "pcard"), id = "testimonial_" + (i + 1);
      c.appendChild(el("span", "tag", r.role || "Parent"));
      if (r.type === "video" && r.src) {
        var m = el("div", "media"), v = document.createElement("video"); v.src = r.src; v.controls = true; v.preload = "none"; v.playsInline = true; if (r.poster) v.poster = r.poster;
        v.setAttribute("data-video-id", id); v.setAttribute("data-video-location", "proof"); bindVideo(v, box, id, "proof"); m.appendChild(v); c.appendChild(m);
      } else c.appendChild(el("p", "", "“" + r.text + "”"));
      c.appendChild(el("b", "", r.name)); box.appendChild(c);
    });
    box.hidden = false;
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
    var rv = $$(".section-head, .bd, .dom, .story li, .dtw, .comp-chips li, .world, .mk-card, .field, .demo-panel, .fee, .fee-incl, .faq-item, .final-panel");
    var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (n, i) { if (n.getBoundingClientRect().top < window.innerHeight) return; n.classList.add("rv"); n.style.transitionDelay = (i % 4) * 70 + "ms"; rio.observe(n); });
    window.addEventListener("scroll", function () { rv.forEach(function (n) { if (!n.classList.contains("in") && n.getBoundingClientRect().top < window.innerHeight * 1.1) n.classList.add("in"); }); }, { passive: true });
  }

  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();
})();
