/* =====================================================================
   YoungPreneur product page — behaviour (no dependencies)
   Progressive enhancement: without JavaScript every link works (hrefs are
   written in index.html), all journey phases are shown, and the FAQ
   (native <details>) works. Analytics lives in analytics.js and
   listens for the custom events dispatched here:
     #hero-video   yp:video   { kind: play|complete, video_id, content_type }
     #projects     yp:video   { kind: play|complete, video_id, content_type }
     #jmap         yp:phase   { phase, index }           (milestone chosen by the visitor)
     #jmap         yp:phaseview { phase, index, mode }   (phase reached while on screen)
   ===================================================================== */
(function () {
  "use strict";
  var C = window.YP_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function emit(node, name, detail) { if (node) node.dispatchEvent(new CustomEvent(name, { detail: detail })); }

  /* ---------- CTA destinations (from config.js) ---------- */
  function waLink(msg) {
    var n = (C.contact && C.contact.whatsappNumber) || "919496040431";
    return "https://wa.me/" + n + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  var fp = C.fullProgramme || {};
  $$("a[data-full-wa]").forEach(function (a) { a.href = waLink(fp.whatsappMessage); a.target = "_blank"; a.rel = "noopener"; });
  if (C.bookingFormUrl) {
    // a section of this page (#apply) or a youngminds.app page opens in the same tab; anything else in a new tab
    var sameSite = /^#|^https:\/\/(www\.)?youngminds\.app\//.test(C.bookingFormUrl);
    $$("a[data-trial]").forEach(function (a) { a.href = C.bookingFormUrl; a.target = sameSite ? "" : "_blank"; a.rel = sameSite ? "" : "noopener"; });
  }

  /* ---------- Highlight cards: tap to highlight on touch (hover on desktop is CSS) ---------- */
  (function factCards() {
    var cards = $$(".fact");
    cards.forEach(function (c) {
      c.addEventListener("click", function () {
        var on = !c.classList.contains("is-active");
        cards.forEach(function (x) { x.classList.remove("is-active"); });
        if (!on) return;
        c.classList.add("is-active");
        $$(".acc", c).forEach(function (el) { el.style.animation = "none"; void el.getBoundingClientRect(); el.style.animation = ""; });
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".fact")) cards.forEach(function (x) { x.classList.remove("is-active"); });
    });
  })();
  $$("a[data-wa]").forEach(function (a) { a.href = waLink(C.contact && C.contact.whatsappMessage); });

  /* ---------- Header shadow + mobile sticky CTA ---------- */
  var header = $(".site-header"), sticky = $("#sticky-cta"), hero = $("#hero"), pricing = $("#pricing"), finalCta = $("#final-cta"), applyForm = $("#apply");
  var stickyLink = sticky && $("a", sticky);
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (!sticky || !hero) return;
    var vh = window.innerHeight;
    var pastHero = hero.getBoundingClientRect().bottom < 0;
    var inOffers = [pricing, finalCta, applyForm].some(function (s) { if (!s) return false; var r = s.getBoundingClientRect(); return r.top < vh && r.bottom > 0; });
    var show = pastHero && !inOffers;
    sticky.classList.toggle("show", show);
    sticky.setAttribute("aria-hidden", show ? "false" : "true");
    if (stickyLink) stickyLink.tabIndex = show ? 0 : -1;
    document.body.classList.add("has-sticky");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Video helper: swap a poster button for a <video> on tap ---------- */
  function mountVideo(btn, opts) {
    var v = document.createElement("video");
    v.src = opts.src; v.controls = true; v.setAttribute("controlsList", "nodownload"); v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
    if (opts.poster) v.poster = opts.poster;
    v.setAttribute("aria-label", opts.label || "Video");
    if (opts.id) v.setAttribute("data-video-id", opts.id);
    if (opts.location) v.setAttribute("data-video-location", opts.location);
    if (opts.contentType) v.setAttribute("data-content-type", opts.contentType);
    if (opts.captions) {
      var tr = document.createElement("track");
      tr.kind = "captions"; tr.srclang = "en"; tr.label = "English"; tr.src = opts.captions; tr.default = true;
      v.appendChild(tr);
    }
    var started = false;
    v.addEventListener("play", function () { if (!started) { started = true; emit(opts.target, "yp:video", { kind: "play", video_id: opts.id, content_type: opts.contentType }); } });
    v.addEventListener("ended", function () { emit(opts.target, "yp:video", { kind: "complete", video_id: opts.id, content_type: opts.contentType }); });
    btn.replaceWith(v);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    v.focus && v.focus();
    return v;
  }

  /* ---------- 01 Hero explainer (approved final, 4 Dec 2026) ---------- */
  (function explainer() {
    var fig = $("#hero-video"), btn = fig && $(".hv-play", fig), ev = C.explainerVideo || {};
    if (!btn || !ev.src) return;
    var poster = $("img", btn);
    btn.addEventListener("click", function () {
      mountVideo(btn, { src: ev.src, captions: ev.captions, poster: poster && poster.currentSrc, label: "YoungPreneur explainer video", id: "programme_explainer", contentType: "programme_explainer", location: "hero", target: fig });
    });
  })();

  /* ---------- 02b Written reviews: endless right-to-left scroll (no analytics events) ----------
     The five cards are cloned once (clones are aria-hidden + inert) so the strip loops with no
     gap: when it has moved one full set, it jumps back by exactly that width, which looks identical.
     It stays a normal scroll box, so touch/trackpad swiping and the arrows still work.
     Pauses on hover, keyboard focus, touch and while off-screen; no auto-scroll with reduced motion. */
  (function reviewsCarousel() {
    var track = $("#rv-track"); if (!track) return;
    var sec = track.closest("section") || track;
    var cards = $$(".rv-card", track);
    if (!cards.length) return;
    cards.forEach(function (c) {
      var k = c.cloneNode(true);
      k.setAttribute("aria-hidden", "true"); k.setAttribute("inert", ""); k.classList.add("is-clone");
      track.appendChild(k);
    });
    var firstClone = $(".is-clone", track);
    var SPEED = 30; // px per second: slow enough to read, and it pauses on hover
    var setW = 0, pos = 0, last = 0, hover = false, focus = false, touch = false, inView = true, touchT, holdUntil = 0;
    function measure() { setW = firstClone.offsetLeft - cards[0].offsetLeft; }
    function wrap() {
      if (setW <= 0) return;
      if (pos >= setW) pos -= setW; else if (pos < 0) pos += setW;
      track.scrollLeft = pos;
    }
    function step() { return cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0); }
    measure();

    track.addEventListener("scroll", function () {
      // a swipe or an arrow moved it: follow, and keep inside the first set
      if (Math.abs(track.scrollLeft - pos) > 2) { pos = track.scrollLeft; if ((pos >= setW || pos < 0) && performance.now() > holdUntil) wrap(); }
    }, { passive: true });

    $$(".rv-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var dir = +b.getAttribute("data-rv"), d = step();
        holdUntil = performance.now() + 1500; // let the arrow's smooth scroll finish
        pos = track.scrollLeft;
        if (dir > 0 && pos + d > setW) { pos -= setW; track.scrollLeft = pos; }
        if (dir < 0 && pos - d < 0) { pos += setW; track.scrollLeft = pos; }
        track.scrollBy({ left: d * dir, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });

    sec.addEventListener("mouseenter", function () { hover = true; });
    sec.addEventListener("mouseleave", function () { hover = false; });
    sec.addEventListener("focusin", function () { focus = true; });
    sec.addEventListener("focusout", function (e) { if (!sec.contains(e.relatedTarget)) focus = false; });
    function touchOn() { touch = true; clearTimeout(touchT); }
    function touchOff() { clearTimeout(touchT); touchT = setTimeout(function () { touch = false; pos = track.scrollLeft; }, 2500); }
    track.addEventListener("touchstart", touchOn, { passive: true });
    track.addEventListener("touchend", touchOff, { passive: true });
    track.addEventListener("touchcancel", touchOff, { passive: true });
    window.addEventListener("resize", function () { measure(); pos = track.scrollLeft; wrap(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }).observe(track);
    }

    if (reduceMotion) return;
    function tick(t) {
      var dt = last ? Math.min(t - last, 50) : 0; last = t;
      if (t <= holdUntil) pos = track.scrollLeft;
      if (!hover && !focus && !touch && t > holdUntil && inView && !document.hidden && setW > 0) {
        pos += SPEED * dt / 1000;
        if (pos >= setW) pos -= setW;
        track.scrollLeft = pos;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------- 02 Student project videos (Feva, Nehan) ---------- */
  (function projectVideos() {
    var sec = $("#projects"); if (!sec) return;
    $$(".v-play", sec).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = $("img", btn);
        mountVideo(btn, { src: btn.getAttribute("data-src"), poster: img && img.currentSrc, label: btn.getAttribute("aria-label").replace(/^Play video: /, ""), id: btn.getAttribute("data-video-id"), contentType: "idea_showcase", location: "student_voices", target: sec });
      });
    });
  })();

  /* ---------- 03 Journey: the winding road (ported unchanged from the previous page) ----------
     The journey follows the visitor's own scrolling (it never moves by itself, so it
     cannot fight manual scrolling; a click-triggered smooth scroll is cancelled by
     the browser as soon as the visitor scrolls or touches).
       pin  (desktop): the map pins below the header while a runway scrolls past;
            the road fills and each stop opens when the road reaches it. On short
            windows the map is compacted/scaled down so it still fits.
       free (desktop, window too short even when compacted): no pinning; progress
            follows the map's position in the viewport.
       flow (< 861px): vertical road, all stops open; the road fills and the stop
            you have reached is highlighted.
     Reduced motion: same behaviour, without transitions (CSS removes them).
     Geometry is measured once per layout change (resize, orientation, fonts,
     ResizeObserver) and cached; the scroll handler only reads scrollY.        */
  (function journey() {
    var section = $("#journey"), map = $("#jmap"); if (!map || !section) return;
    var stops = $$(".stop", map), fill = $(".road-fill", map), stopsList = $(".stops", map);
    var runway = $(".jmap-runway", section), road = $(".road", map);
    var desktop = window.matchMedia("(min-width: 861px)");
    var current = -1, mode = "flow", geo = {}, ticking = false, configuring = false;

    // Where each stop sits along the road (0–1000), found from its x position.
    var marks = stops.map(function (s) {
      if (!fill || !fill.getTotalLength) return 0;
      var vx = parseFloat(s.style.getPropertyValue("--vx")), total = fill.getTotalLength(), lo = 0, hi = total;
      for (var i = 0; i < 24; i++) { var mid = (lo + hi) / 2; if (fill.getPointAtLength(mid).x < vx) lo = mid; else hi = mid; }
      return Math.round((lo / total) * 1000);
    });
    var first = marks[0] || 0;
    // Each stop gets a fair share of the scroll; the last stretch holds Pitch Day.
    var KNOTS = [0, 0.33, 0.66, 0.9];

    function setActive(i) {
      if (i === current) return;
      current = i;

      stops.forEach(function (s, j) {
        s.classList.toggle("active", j === i);
        $(".stop-btn", s).setAttribute("aria-expanded", String(mode === "flow" ? true : j === i));
      });
    }
    function setRoad(len) { if (fill) fill.style.setProperty("--fill", String(1000 - len)); }
    function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
    function absTop(el) { return el.getBoundingClientRect().top + window.pageYOffset; }
    function headerOffset() { return (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 68) + 16; }

    function fromProgress(p) {
      var k = 0;
      for (var i = 0; i < KNOTS.length && i < marks.length; i++) if (p >= KNOTS[i]) k = i;
      var nextK = Math.min(k + 1, marks.length - 1);
      var t = nextK === k ? 0 : clamp01((p - KNOTS[k]) / (KNOTS[nextK] - KNOTS[k]));
      setRoad(marks[k] + t * (marks[nextK] - marks[k])); setActive(k);
    }

    /* ----- Measuring (layout reads happen only here) ----- */
    function tallestPanel() { // so the pinned map keeps one height for every stop
      var max = 0, was = current;
      stops.forEach(function (s) { s.classList.add("active"); });
      stops.forEach(function (s) { var p = $(".stop-panel", s); if (p) max = Math.max(max, p.offsetHeight); });
      stops.forEach(function (s, j) { s.classList.toggle("active", j === was); });
      return max;
    }
    function fitDesktop() {
      // Returns true when the pinned map fits the window (compacting/scaling if needed).
      section.classList.remove("is-compact"); map.style.maxWidth = ""; map.style.removeProperty("--panel-h");
      section.classList.add("is-scrub"); // measure exactly the layout that will be pinned (fixed panel height)
      var avail = window.innerHeight - geo.top - 12;
      for (var pass = 0; pass < 4; pass++) {
        map.style.setProperty("--panel-h", tallestPanel() + "px");
        var h = map.offsetHeight;
        if (h <= avail) return true;
        if (!section.classList.contains("is-compact")) { section.classList.add("is-compact"); continue; }
        var roadH = road ? road.getBoundingClientRect().height : 0, rest = h - roadH;
        var target = avail - rest; // height the road may use
        var w = Math.floor(target / 0.3); // road keeps its 1000:300 shape
        if (w < 720) return false; // window far too short to pin a readable map
        map.style.maxWidth = w + "px";
      }
      return map.offsetHeight <= avail;
    }
    function measure() {
      geo.vh = window.innerHeight;
      if (mode === "pin") {
        geo.mapH = map.offsetHeight; geo.runTop = absTop(runway); geo.runH = runway.offsetHeight || 1;
      } else if (mode === "free") {
        geo.mapTop = absTop(map); geo.mapH = map.offsetHeight || 1;
      } else {
        geo.stopTops = stops.map(absTop);
        if (stopsList) { geo.listTop = absTop(stopsList); geo.listH = stopsList.offsetHeight || 1; }
      }
    }
    function configure() {
      if (configuring) return; configuring = true;
      geo = { top: headerOffset() };
      var wantDesktop = desktop.matches;
      section.classList.remove("is-scrub", "is-free");
      section.classList.toggle("is-flow", !wantDesktop);
      if (wantDesktop && runway) {
        mode = fitDesktop() ? "pin" : "free";
        if (mode === "free") { section.classList.remove("is-compact"); map.style.maxWidth = ""; map.style.removeProperty("--panel-h"); }
        section.classList.toggle("is-scrub", mode === "pin");
        section.classList.toggle("is-free", mode === "free");
      } else {
        mode = "flow"; section.classList.remove("is-compact"); map.style.maxWidth = ""; map.style.removeProperty("--panel-h");
      }
      measure();
      current = -1; update();
      configuring = false;
    }

    /* ----- Per-scroll work: arithmetic on cached numbers only ----- */
    // Analytics: announce each phase the first time it is the active phase while the journey is on
    // screen (yp_journey_phase_view). Only reads layout until every phase has been announced.
    var announced = {}, announcedCount = 0;
    function announce() {
      if (current < 0 || announced[current] || announcedCount >= stops.length || configuring) return;
      var r = section.getBoundingClientRect(), vh = window.innerHeight || 800;
      if (r.bottom <= vh * 0.2 || r.top >= vh * 0.8) return; // journey not meaningfully on screen
      announced[current] = true; announcedCount++;
      map.dispatchEvent(new CustomEvent("yp:phaseview", { detail: { phase: stops[current].getAttribute("data-phase"), index: current + 1, mode: mode } }));
    }
    var lastY = -1;
    function update() {
      ticking = false;
      var y = window.pageYOffset; lastY = y;
      if (mode === "pin") fromProgress(clamp01((y + geo.top + geo.mapH - geo.runTop) / geo.runH));
      else if (mode === "free") fromProgress(clamp01((y + geo.vh * 0.75 - geo.mapTop) / (geo.mapH + geo.vh * 0.45))); // map top at 75% of the screen → map bottom at 30%
      else {
        var line = y + geo.vh * 0.55, k = 0;
        geo.stopTops.forEach(function (t, i) { if (t < line) k = i; });
        setActive(k);
        if (stopsList) stopsList.style.setProperty("--vfill", (clamp01((line - geo.listTop) / geo.listH) * 100) + "%");
      }
      announce();
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      // rAF keeps it to one update per frame; the timeout is a safety net for browsers
      // that pause rAF (e.g. background or embedded views) so updates never get stuck.
      var done = false, run = function () { if (!done) { done = true; update(); } };
      if (window.requestAnimationFrame) requestAnimationFrame(run);
      setTimeout(run, 80);
    }

    /* ----- Manual navigation (click / keyboard) ----- */
    function scrollToStop(i) {
      var y;
      if (mode === "pin") y = geo.runTop - geo.top - geo.mapH + Math.min(1, (KNOTS[i] || 0) + 0.02) * geo.runH;
      else if (mode === "free") y = geo.mapTop - geo.vh * 0.75 + Math.min(1, (KNOTS[i] || 0) + 0.02) * (geo.mapH + geo.vh * 0.45);
      if (y !== undefined) window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? "auto" : "smooth" });
    }
    stops.forEach(function (s, i) {
      $(".stop-btn", s).addEventListener("click", function () {
        map.dispatchEvent(new CustomEvent("yp:phase", { detail: { phase: s.getAttribute("data-phase"), index: i + 1 } }));
        if (mode === "flow") { s.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }); return; }
        setActive(i); setRoad(marks[i] || first); // instant feedback, then scroll to that point
        scrollToStop(i);
      });
    });
    map.addEventListener("keydown", function (e) {
      if (mode === "flow" || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
      var next = Math.max(0, Math.min(stops.length - 1, Math.max(0, current) + (e.key === "ArrowRight" ? 1 : -1)));
      if (next !== current) { e.preventDefault(); $(".stop-btn", stops[next]).click(); $(".stop-btn", stops[next]).focus(); }
    });

    /* ----- Wiring ----- */
    var reconf = null;
    function scheduleConfigure() { clearTimeout(reconf); reconf = setTimeout(configure, 120); }
    window.addEventListener("scroll", onScroll, { passive: true });
    // Safety net: some browsers/situations deliver no scroll event for a scroll (e.g. older iOS
    // momentum scrolling, throttled windows). A cheap check of scrollY 5×/s catches up; it does
    // nothing unless the position actually changed.
    setInterval(function () { if (!ticking && !configuring && window.pageYOffset !== lastY) update(); }, 200);
    window.addEventListener("resize", scheduleConfigure);
    window.addEventListener("orientationchange", scheduleConfigure);
    if (desktop.addEventListener) desktop.addEventListener("change", scheduleConfigure);
    else if (desktop.addListener) desktop.addListener(scheduleConfigure);
    window.addEventListener("load", configure); // fonts/images can change heights
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleConfigure);
    if ("ResizeObserver" in window) { // content above the map changing height moves it
      var lastH = 0, lastW = 0;
      new ResizeObserver(function () {
        var h = document.body.offsetHeight, w = document.documentElement.clientWidth;
        if (Math.abs(h - lastH) > 2 || w !== lastW) { lastH = h; lastW = w; if (!configuring) scheduleConfigure(); }
      }).observe(document.body);
    }
    setActive(0); setRoad(first);
    configure();
  })();

})();
