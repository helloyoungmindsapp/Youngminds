/* =====================================================================
   YoungMinds.app homepage (/) and About page (/about/): behaviour.
   No dependencies, no analytics, no cookies, no storage.
   Everything here improves pages that already work as plain HTML.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.YM_SITE || {};
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- links from config.js ---------- */
  function waUrl(key) {
    return "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(C.whatsappMessages[key] || "");
  }
  $$("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    if (key.slice(0, 3) === "wa:") {
      a.href = waUrl(key.slice(3));
    } else if (C.links && C.links[key]) {
      a.href = C.links[key];
    }
  });

  /* ---------- offer dates ---------- */
  function sayDate(iso) {
    var p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || "");
    if (!p) return "";
    return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
      .format(new Date(Date.UTC(+p[1], p[2] - 1, +p[3])));
  }
  if (C.whatsOn) {
    $$("[data-grant-closes]").forEach(function (n) { n.textContent = sayDate(C.whatsOn.grant.closesOn); });
    $$("[data-grant-opens]").forEach(function (n) { n.textContent = sayDate(C.whatsOn.grant.opensOn); });
    // a tab left open past the closing day updates when the visitor comes back to it
    document.addEventListener("visibilitychange", function () { if (!document.hidden) C.applyStatus(); });
  }
  $$("[data-year]").forEach(function (n) {
    var y = new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date());
    if (/^\d{4}$/.test(y)) n.textContent = y;
  });

  /* ---------- phone menu ---------- */
  (function () {
    var btn = $(".menu-btn"), nav = $("#site-nav");
    if (!btn || !nav) return;
    function set(open, refocus) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (!open && refocus) btn.focus();
    }
    var isOpen = function () { return btn.getAttribute("aria-expanded") === "true"; };
    btn.addEventListener("click", function () {
      set(!isOpen());
      if (isOpen()) { var first = $("a", nav); if (first) first.focus(); }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen()) set(false, true); });
    document.addEventListener("click", function (e) { if (isOpen() && !e.target.closest(".site-head")) set(false); });
    document.addEventListener("focusin", function (e) { if (isOpen() && !e.target.closest(".site-head")) set(false); });
    window.matchMedia("(min-width: 48rem)").addEventListener("change", function () { set(false); });
  })();

  /* ---------- Home, on the homepage itself: glide back to the top ---------- */
  $$("a[data-top]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);   // campaign tags stay
    });
  });

  /* ---------- only one thing plays at a time (the silent mentoring clip aside) ---------- */
  document.addEventListener("play", function (e) {
    if (e.target.muted) return;
    $$("video, audio").forEach(function (m) { if (m !== e.target && !m.muted && !m.paused) m.pause(); });
  }, true);

  /* ---------- films: the link to the video file opens it in a player on the page ---------- */
  (function () {
    var box, video, title, fail, from;
    if (!window.HTMLDialogElement) return;
    function build() {
      box = document.createElement("dialog");
      box.className = "player";
      box.setAttribute("aria-labelledby", "player-title");
      box.innerHTML = '<div class="player-top"><p id="player-title"></p><button class="player-close" type="button" aria-label="Close video"><svg class="ico" aria-hidden="true"><use href="#i-close"/></svg></button></div>' +
        '<video controls playsinline preload="auto"></video>' +
        '<p class="player-fail" role="status" hidden>This video could not be loaded here. <a>Open the video file</a></p>';
      document.body.appendChild(box);
      video = $("video", box); title = $("#player-title", box); fail = $(".player-fail", box);
      $(".player-close", box).addEventListener("click", function () { box.close(); });
      box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
      box.addEventListener("close", function () {
        video.pause(); video.removeAttribute("src"); video.load();
        if (from) from.focus({ preventScroll: true });
        float();
      });
      video.addEventListener("loadedmetadata", function () {
        if (video.videoWidth) box.style.setProperty("--shape", video.videoWidth / video.videoHeight);
      });
      video.addEventListener("error", failed);
    }
    function failed() {
      if (!video.getAttribute("src")) return;
      video.hidden = true; fail.hidden = false;
      $("a", fail).href = from.href;
    }
    $$("[data-film]").forEach(function (link) {
      var name = link.getAttribute("data-film");
      link.setAttribute("role", "button");
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("keydown", function (e) { if (e.key === " ") { e.preventDefault(); link.click(); } });
      link.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        if (!box) build();
        from = link; title.textContent = name;
        video.hidden = false; fail.hidden = true;
        video.setAttribute("aria-label", name);
        video.src = link.href;
        box.showModal();
        var p = video.play();
        if (p) p.catch(function (err) { if (err && err.name === "NotSupportedError") failed(); });
        float();
      });
    });
  })();

  /* ---------- voice notes ---------- */
  $$("[data-voice]").forEach(function (box) {
    var name = box.getAttribute("data-voice");
    var audio = $("audio", box), btn = $("button", box), use = $("use", btn), range = $("input", box);
    var time = $(".voice-time", box), bars = $$("rect", box), total = +range.max;
    var clock = function (s) { s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); };
    audio.hidden = true;
    function paint(t) {
      range.value = t;
      range.setAttribute("aria-valuetext", clock(t) + " of " + clock(total));
      time.textContent = t > 0 || !audio.paused ? clock(t) + " of " + clock(total) : clock(total);
      bars.forEach(function (b, i) { b.classList.toggle("on", t > 0 && i / bars.length < t / total); });
    }
    function state() {
      use.setAttribute("href", audio.paused ? "#i-play" : "#i-pause");
      btn.setAttribute("aria-label", (audio.paused ? "Play " : "Pause ") + name);
    }
    btn.addEventListener("click", function () {
      if (!audio.paused) { audio.pause(); return; }
      var p = audio.play();
      if (p) p.catch(function () { state(); });
    });
    range.addEventListener("input", function () { audio.currentTime = +range.value; paint(+range.value); });
    audio.addEventListener("loadedmetadata", function () { if (isFinite(audio.duration)) { total = Math.floor(audio.duration + .1); range.max = total; } });
    audio.addEventListener("timeupdate", function () { paint(Math.min(audio.currentTime, total)); });
    audio.addEventListener("play", state);
    audio.addEventListener("pause", state);
    audio.addEventListener("ended", function () { audio.currentTime = 0; state(); paint(0); });
    audio.addEventListener("error", function () {
      if ($(".voice-fail", box)) return;
      var p = document.createElement("p");
      p.className = "voice-fail"; p.setAttribute("role", "status");
      p.textContent = "This voice note could not be loaded.";
      box.appendChild(p);
    });
    paint(0);
  });

  /* ---------- rows of cards: previous, next, swipe, arrow keys ---------- */
  $$("[data-rail]").forEach(function (rail) {
    var pager = $('[data-rail-pager="' + rail.id + '"]');
    var items = $$(":scope > li", rail), prev = $("[data-prev]", pager), next = $("[data-next]", pager), status = $("[role=status]", pager);
    var pad = function () { return parseFloat(getComputedStyle(rail).paddingLeft); };
    var end = function () { return rail.scrollWidth - rail.clientWidth; };
    var at = function (i) { return Math.min(end(), items[i].offsetLeft - items[0].offsetLeft); };
    var idle = function () { return end() < 8; };
    // cards that are fully in view
    function seen() {
      var l = rail.scrollLeft, r = l + rail.clientWidth, p = pad(), first = -1, last = -1;
      items.forEach(function (n, i) {
        var a = n.offsetLeft - items[0].offsetLeft + p;
        if (a >= l + p - 8 && a + n.offsetWidth <= r + 1) { if (first < 0) first = i; last = i; }
      });
      if (first < 0) { items.forEach(function (n, i) { if (at(i) <= l + 8) first = last = i; }); }
      return [first, last];
    }
    function paint(say) {
      var s = seen(), l = rail.scrollLeft;
      pager.toggleAttribute("data-idle", idle());
      prev.setAttribute("aria-disabled", String(l < 4));
      next.setAttribute("aria-disabled", String(l > end() - 4));
      if (say) status.textContent = (s[0] === s[1] ? s[0] + 1 : s[0] + 1 + " to " + (s[1] + 1)) + " of " + items.length;
    }
    function go(dir) {
      var s = seen(), i;
      if (dir > 0) i = Math.min(items.length - 1, s[1] + 1);
      else {
        i = Math.max(0, s[0] - 1);
        while (i > 0 && at(s[0]) - at(i - 1) <= rail.clientWidth - 2 * pad()) i--;
      }
      rail.scrollTo({ left: at(i), behavior: calm.matches ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    rail.addEventListener("keydown", function (e) {
      if (e.target !== rail || idle() || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault(); go(e.key === "ArrowLeft" ? -1 : 1);
    });
    // tabbing into a card brings the whole card into view
    rail.addEventListener("focusin", function (e) {
      var i = items.findIndex(function (n) { return n.contains(e.target); });
      if (i < 0 || !e.target.matches(":focus-visible")) return;
      var r = items[i].getBoundingClientRect(), box = rail.getBoundingClientRect();
      if (r.left < box.left || r.right > box.right) rail.scrollTo({ left: at(i), behavior: "auto" });
    });
    var t, size = function () { rail.tabIndex = idle() ? -1 : 0; paint(false); };
    rail.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(function () { paint(true); }, 90); }, { passive: true });
    window.addEventListener("resize", size);
    if (document.fonts) document.fonts.ready.then(size);
    size();
  });

  /* ---------- moving gallery ---------- */
  $$("[data-wall]").forEach(function (wall) {
    var btn = $(".wall-btn", wall), rows = $$(".wall-row", wall), stopped = false, near = true;
    function state() {
      wall.toggleAttribute("data-stopped", stopped);
      wall.toggleAttribute("data-away", !near || document.hidden);
      $("span", btn).textContent = stopped ? "Resume gallery" : "Pause gallery";
      $("use", btn).setAttribute("href", stopped ? "#i-play" : "#i-pause");
    }
    function layout() {
      var move = !calm.matches;
      rows.forEach(function (row) {
        var track = $(".wall-track", row), group = track.firstElementChild, w = group.getBoundingClientRect().width;
        if (!w) return;
        var need = move ? 1 + Math.ceil(row.clientWidth / w) : 1;
        track.style.setProperty("--loop", -w + "px");
        while (track.children.length > need) track.lastElementChild.remove();
        while (track.children.length < need) {
          var copy = group.cloneNode(true);
          copy.setAttribute("aria-hidden", "true"); copy.setAttribute("inert", "");
          $$("img", copy).forEach(function (img) { img.alt = ""; });
          track.appendChild(copy);
        }
        if (move) row.scrollLeft = 0;
      });
      btn.hidden = !move;
      wall.toggleAttribute("data-moving", move);
      state();
    }
    btn.addEventListener("click", function () { stopped = !stopped; state(); });
    document.addEventListener("visibilitychange", state);
    calm.addEventListener("change", layout);
    window.addEventListener("resize", layout);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (list) { near = list[list.length - 1].isIntersecting; state(); }).observe(wall);
      // fetch the photos a little early so none arrives late while the row is moving
      var early = new IntersectionObserver(function (list) {
        if (!list.some(function (e) { return e.isIntersecting; })) return;
        early.disconnect();
        $$("img", wall).forEach(function (img) { img.loading = "eager"; });
      }, { rootMargin: "700px 0px" });
      early.observe(wall);
    }
    layout();
  });

  /* ---------- silent mentoring clip: plays only while it is on screen ---------- */
  $$("[data-clip]").forEach(function (box) {
    if (!("IntersectionObserver" in window)) return;
    var video, use, wants = !calm.matches, inView = false, btn = document.createElement("button");
    btn.type = "button"; btn.className = "clip-btn";
    btn.innerHTML = '<svg aria-hidden="true"><use href="#i-play"/></svg>';
    use = $("use", btn);
    function state() {
      var on = video && !video.paused;
      use.setAttribute("href", on ? "#i-pause" : "#i-play");
      btn.setAttribute("aria-label", (on ? "Pause" : "Play") + " the mentoring clip");
    }
    function drop() { if (video) video.remove(); video = null; btn.remove(); }   // the picture stays
    function sync() {
      if (!inView || !wants) { if (video) video.pause(); return; }
      if (!video) {
        video = document.createElement("video");
        video.muted = true; video.loop = true; video.playsInline = true; video.preload = "auto";
        video.setAttribute("muted", ""); video.setAttribute("aria-hidden", "true"); video.tabIndex = -1;
        video.style.opacity = 0;                  // no black frame before the first picture
        video.addEventListener("playing", function () { this.style.opacity = ""; });
        video.addEventListener("play", state); video.addEventListener("pause", state);
        video.addEventListener("error", drop);
        video.src = box.getAttribute("data-clip");
        box.insertBefore(video, btn);
      }
      var p = video.play();
      if (p) p.catch(function (err) { if (err.name === "NotAllowedError") { wants = false; state(); } });
    }
    btn.addEventListener("click", function () { wants = !video || video.paused; sync(); state(); });
    calm.addEventListener("change", function () { wants = !calm.matches; if (calm.matches && video) { video.remove(); video = null; } sync(); state(); });
    box.appendChild(btn); state();
    new IntersectionObserver(function (list) { inView = list[list.length - 1].isIntersecting; sync(); }, { threshold: .25 }).observe(box);
  });

  window.addEventListener("load", function () { requestAnimationFrame(function () { root.classList.add("glide"); }); });

  /* ---------- links to a question open it ---------- */
  function openFromHash() {
    var el = /^#faq-[a-z]+$/.test(location.hash) && $(location.hash);
    if (el) { el.open = true; el.scrollIntoView(); }
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  /* ---------- floating WhatsApp: hidden wherever it would get in the way ---------- */
  var floater = $(".float"), busy = new Set();
  function float() {
    if (floater) floater.classList.toggle("show", busy.size === 0 && !$(".player[open]"));
  }
  if (floater && "IntersectionObserver" in window) {
    floater.hidden = false;
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) busy.add(e.target); else busy.delete(e.target); });
      float();
    });
    $$("[data-no-float]").forEach(function (n) { busy.add(n); seen.observe(n); });
  }
})();
