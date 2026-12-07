/* =====================================================================
   YoungPreneur product page — behaviour (no dependencies)
   Progressive enhancement: without JavaScript every link works (hrefs are
   written in index.html), the first journey phase is shown, and the FAQ and
   skills (native <details>) work. Analytics lives in analytics.js and
   listens for the custom events dispatched here:
     #hero-video   yp:video   { kind: play|complete, video_id, content_type }
     #voices       yp:video   { kind: play|complete, video_id, content_type }
     #jmap         yp:phase   { phase, index }           (tab chosen by the visitor)
     #jmap         yp:phaseview { phase, index, mode }   (phase on screen)
     #slider-track yp:review  { interaction, review_id }
   ===================================================================== */
(function () {
  "use strict";
  var C = window.YP_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function emit(node, name, detail) { if (node) node.dispatchEvent(new CustomEvent(name, { detail: detail })); }

  /* ---------- Content placeholders: local previews only ---------- */
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (C.showContentPlaceholders || local) document.documentElement.classList.add("show-placeholders");

  /* ---------- CTA destinations (from config.js) ---------- */
  function waLink(msg) {
    var n = (C.contact && C.contact.whatsappNumber) || "919496040431";
    return "https://wa.me/" + n + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }
  var fp = C.fullProgramme || {};
  $$("a[data-full-wa]").forEach(function (a) { a.href = waLink(fp.whatsappMessage); a.target = "_blank"; a.rel = "noopener"; });
  if (C.bookingFormUrl) $$("a[data-trial]").forEach(function (a) { a.href = C.bookingFormUrl; a.target = "_blank"; a.rel = "noopener"; });
  $$("a[data-wa]").forEach(function (a) { a.href = waLink(C.contact && C.contact.whatsappMessage); });

  /* ---------- Header shadow + mobile sticky CTA ---------- */
  var header = $(".site-header"), sticky = $("#sticky-cta"), hero = $("#hero"), pricing = $("#pricing"), finalCta = $("#apply");
  var stickyLink = sticky && $("a", sticky);
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (!sticky || !hero) return;
    var vh = window.innerHeight;
    var pastHero = hero.getBoundingClientRect().bottom < 0;
    var inOffers = [pricing, finalCta].some(function (s) { if (!s) return false; var r = s.getBoundingClientRect(); return r.top < vh && r.bottom > 0; });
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
    v.src = opts.src; v.controls = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.preload = "auto";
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

  /* ---------- 10 Student videos ---------- */
  (function voices() {
    var sec = $("#voices"); if (!sec) return;
    $$(".v-play", sec).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = $("img", btn);
        mountVideo(btn, { src: btn.getAttribute("data-src"), poster: img && img.currentSrc, label: btn.getAttribute("aria-label").replace(/^Play video: /, ""), id: btn.getAttribute("data-video-id"), contentType: "idea_showcase", location: "student_voices", target: sec });
      });
    });
  })();

  /* ---------- 04 Journey: tabs with a 100-day progress track ---------- */
  (function journey() {
    var map = $("#jmap"); if (!map) return;
    var tabs = $$(".jtab", map), fill = $(".jfill", map), current = 0;
    function select(i, opts) {
      current = i;
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      var t = tabs[i];
      if (fill) { map.style.setProperty("--from", t.getAttribute("data-from")); map.style.setProperty("--to", t.getAttribute("data-to")); }
      if (opts && opts.focus) t.focus();
      if (opts && opts.user) emit(map, "yp:phase", { phase: t.getAttribute("data-phase"), index: i + 1 });
      if (onScreen) announce();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, { user: true }); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = tabs.length, j = null;
        if (k === "ArrowRight" || k === "ArrowDown") j = (i + 1) % n;
        else if (k === "ArrowLeft" || k === "ArrowUp") j = (i - 1 + n) % n;
        else if (k === "Home") j = 0; else if (k === "End") j = n - 1;
        if (j !== null) { e.preventDefault(); select(j, { focus: true, user: true }); }
      });
    });
    // Phase views: the visible phase while the journey is on screen (once per phase, analytics dedupes).
    var onScreen = false;
    function announce() { var t = tabs[current]; emit(map, "yp:phaseview", { phase: t.getAttribute("data-phase"), index: current + 1, mode: "tabs" }); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (x) { onScreen = x.isIntersecting && x.intersectionRatio >= 0.4; if (onScreen) announce(); });
      }, { threshold: [0, 0.4, 0.8] }).observe(map);
    }
    select(0);
  })();

  /* ---------- 10 Reviews slider ---------- */
  (function reviews() {
    var track = $("#slider-track"), slider = $("#slider"); if (!track || !slider) return;
    var prog = (C.programmeReviews || []).filter(function (r) { return r && (r.text || r.src); });
    var sess = (C.sessionReviews || []).filter(function (r) { return r && (r.text || r.src); });
    var items = prog.map(function (r) { return { r: r, prog: true }; }).concat(sess.map(function (r) { return { r: r, prog: false }; }));
    var PLAY = '<span class="v-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span>';
    items.forEach(function (it, i) {
      var r = it.r, li = el("li", "rv");
      li.setAttribute("data-review-id", (it.prog ? "programme_" : "session_") + (i + 1));
      if (r.type === "video" && r.src) {
        li.classList.add("rv-video");
        var media = el("div", "rv-media"), btn = el("button"); btn.type = "button";
        btn.setAttribute("aria-label", "Play video: " + (r.alt || "student review"));
        if (r.poster) { var p = new Image(); p.alt = ""; p.loading = "lazy"; p.decoding = "async"; p.src = r.poster; p.onerror = function () { this.remove(); }; btn.appendChild(p); }
        btn.insertAdjacentHTML("beforeend", PLAY);
        btn.addEventListener("click", function () {
          var v = mountVideo(btn, { src: r.src, poster: r.poster, label: r.alt || "Student review video", target: null });
          v.setAttribute("data-review-id", li.getAttribute("data-review-id"));
          emit(track, "yp:review", { interaction: "video_play", review_id: li.getAttribute("data-review-id") });
        });
        media.appendChild(btn); li.appendChild(media);
      } else {
        var txt = el("p", "rv-text", r.text); li.appendChild(txt);
        var who = el("p", "rv-who", r.name || "");
        who.appendChild(el("span", null, [r.age ? "Age " + r.age : "", r.role || ""].filter(Boolean).join(" · ")));
        li.appendChild(who);
      }
      track.appendChild(li);
    });
    function step() { var c = $(".rv", track); return c ? c.getBoundingClientRect().width + 16 : 300; }
    $$(".sbtn").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = Number(b.getAttribute("data-dir"));
        slider.scrollBy({ left: d * step(), behavior: reduceMotion ? "auto" : "smooth" });
        emit(track, "yp:review", { interaction: d < 0 ? "previous" : "next" });
      });
    });
    var startLeft = null, swiped = false;
    slider.addEventListener("scroll", function () {
      if (startLeft === null) startLeft = slider.scrollLeft;
      if (!swiped && Math.abs(slider.scrollLeft - startLeft) > 40) { swiped = true; emit(track, "yp:review", { interaction: "scroll" }); }
    }, { passive: true });
  })();
})();
