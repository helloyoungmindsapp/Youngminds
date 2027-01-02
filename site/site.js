/* =====================================================================
   YoungMinds.app homepage, About, Contact and Terms pages: behaviour.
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

  /* ---------- contact page: writes the message into WhatsApp. The visitor sends it; nothing is stored ---------- */
  (function () {
    var form = $("#message-form");
    if (!form || !C.whatsappNumber) return;
    var words = $("#m-text", form), fail = $("#m-error", form), sent = $(".ask-sent", form);
    form.noValidate = true;
    function problem(on) {
      fail.hidden = !on;
      if (on) { words.setAttribute("aria-invalid", "true"); words.setAttribute("aria-describedby", "m-error"); }
      else { words.removeAttribute("aria-invalid"); words.removeAttribute("aria-describedby"); }
    }
    words.addEventListener("input", function () { if (words.value.trim()) problem(false); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = words.value.trim(), who = $("input[type=radio]:checked", form), name = $("#m-name", form).value.trim(), lines = [];
      if (!text) { problem(true); words.focus(); return; }
      if (name) lines.push("Name: " + name);
      if (who) lines.push("I am a: " + who.value);
      if ($("#m-about", form).value) lines.push("About: " + $("#m-about", form).value);
      var a = $("a", sent);
      a.href = "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent("Hi YoungMinds,\n\n" + text + (lines.length ? "\n\n" + lines.join("\n") : ""));
      sent.hidden = false;
      a.click();
    });
  })();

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

  /* ---------- vision and mission cards: dots wake around the cursor and fade behind it ----------
     Needs a real cursor; a finger, a keyboard or a "less motion" setting leaves the cards as they are. */
  if ("ResizeObserver" in window) $$(".goal").forEach(function (card) {
    var GAP = 22, REACH = 175;
    var vision = card.classList.contains("vision");
    var colour = vision ? "#364BCD" : "#FFFFFF";
    var drift = vision ? 7 : -7;                  // the vision gathers its dots, the mission spreads them
    var field, pen, w = 0, h = 0, cols = 0, rows = 0, warm = [], size = [];
    var x = 0, y = 0, toX = 0, toY = 0, leanX = 0, leanY = 0, over = false, off = false, frame = 0, last = 0;

    function fit() {
      var sharp = Math.min(window.devicePixelRatio || 1, 2), wide = card.clientWidth, n;
      if (wide !== w) { warm = []; cols = Math.ceil(wide / GAP) + 1; }
      w = wide; h = card.clientHeight; rows = Math.ceil(h / GAP) + 1;
      for (n = warm.length; n < cols * rows; n++) warm[n] = 0;
      field.width = Math.round(w * sharp); field.height = Math.round(h * sharp);
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      var at = card.getBoundingClientRect(), lines = [], words = document.createRange();   // dots stay small behind the words
      var texts = document.createTreeWalker(card, NodeFilter.SHOW_TEXT), t;
      while ((t = texts.nextNode())) if (t.data.trim()) { words.selectNodeContents(t); lines.push.apply(lines, words.getClientRects()); }
      for (n = 0; n < cols * rows; n++) {
        var px = spotX(n) + at.left, py = spotY(n) + at.top;
        size[n] = lines.some(function (b) { return px > b.left - 14 && px < b.right + 14 && py > b.top - 11 && py < b.bottom + 11; }) ? 2 : 6;
      }
      wake();
    }
    function spotX(n) { var r = Math.floor(n / cols); return (n % cols + (r % 2 ? .5 : 0)) * GAP; }
    function spotY(n) { return Math.floor(n / cols) * GAP + GAP / 2; }
    function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); } }
    function draw(now) {
      var dt = Math.min(Math.max(now - last, 1), 50), moving = false, i;
      var ease = function (ms) { return 1 - Math.exp(-dt / ms); };
      var follow = ease(70), rise = ease(90), fall = ease(380), lean = ease(200);
      last = now;
      x += (toX - x) * follow; y += (toY - y) * follow;
      if (Math.abs(toX - x) + Math.abs(toY - y) > .3) moving = true;
      pen.clearRect(0, 0, w, h); pen.fillStyle = colour; pen.beginPath();
      for (i = 0; i < cols * rows; i++) {
        var px = spotX(i), py = spotY(i);
        var dx = x - px, dy = y - py, d = Math.sqrt(dx * dx + dy * dy) || 1;
        var near = over && d < REACH ? 1 - d / REACH : 0, want = near * near * (3 - 2 * near);
        var step = (want - warm[i]) * (want > warm[i] ? rise : fall);
        warm[i] += step;
        if (Math.abs(step) > .0008) moving = true;
        if (warm[i] < .02) continue;
        var s = .5 + warm[i] * size[i], k = drift * warm[i] / d;
        pen.moveTo(px + dx * k + s, py + dy * k); pen.arc(px + dx * k, py + dy * k, s, 0, 6.2832);
      }
      pen.fill();
      if (!vision) {
        var goX = over ? (toX / w - .5) * 84 : 0, goY = over ? (toY / h - .5) * 56 : 0;
        leanX += (goX - leanX) * lean; leanY += (goY - leanY) * lean;
        if (Math.abs(goX - leanX) + Math.abs(goY - leanY) > .1) moving = true;
        card.style.setProperty("--lean-x", leanX.toFixed(1) + "px"); card.style.setProperty("--lean-y", leanY.toFixed(1) + "px");
      }
      frame = moving ? requestAnimationFrame(draw) : 0;
    }
    function track(e) {
      if (off || e.pointerType === "touch" || calm.matches) { over = false; return; }
      if (!field) {
        field = document.createElement("canvas"); field.className = "goal-field"; field.setAttribute("aria-hidden", "true");
        pen = field.getContext("2d");
        if (!pen) { off = true; return; }
        card.appendChild(field); fit(); new ResizeObserver(fit).observe(card);
      }
      var at = card.getBoundingClientRect();
      toX = e.clientX - at.left; toY = e.clientY - at.top;
      if (!over) { over = true; x = toX; y = toY; }
      wake();
    }
    card.addEventListener("pointermove", track);
    card.addEventListener("pointerleave", function () { over = false; if (field) wake(); });
  });

  /* ---------- our journey: a road from pin to pin ----------
     Desktop: hover a stop, or follow the road with the cursor; a click keeps that stop.
     Phone: the road fills as the page scrolls; a tap jumps to a stop. Keyboard: Tab moves from pin to pin. */
  if ("ResizeObserver" in window) $$(".way").forEach(function (way) {
    var stops = $$("li", way), pins = $$(".pin", way), wide = window.matchMedia("(min-width: 60rem)");
    var NS = "http://www.w3.org/2000/svg", STEP = 5;
    var svg = make("svg"), ground = make("g", "#DDDDE5"), road = make("path", "#D9DAE4"), done = make("path", "#FED700"), line = make("path", "none"), cart = make("g");
    var ruler = make("path"), spots = [], at = [], total = 0;
    var kept = stops.length - 1, peek = null, goal = 0, now = 0, speed = 0, seen = false, tapped = -1, frame = 0, last = 0, reached = -2, first = true;

    function make(tag, fill) { var n = document.createElementNS(NS, tag); if (fill) n.setAttribute("fill", fill); return n; }
    svg.setAttribute("class", "route"); svg.setAttribute("aria-hidden", "true");
    line.setAttribute("stroke", "#fff"); line.setAttribute("stroke-width", "2.5"); line.setAttribute("stroke-dasharray", "9 11"); line.setAttribute("stroke-linecap", "round");
    cart.innerHTML = '<circle r="15" fill="#1A1A2E" stroke="#fff" stroke-width="3"/><path d="M-5.500-6.500 8 0-5.500 6.500-2.500 0Z" fill="#FED700" stroke="#FED700" stroke-width="1.500" stroke-linejoin="round"/>';
    [ground, road, done, line, cart].forEach(function (n) { svg.appendChild(n); });
    way.insertBefore(svg, way.firstChild);

    /* the road: measured from where the pins stand, so it fits any width and any text size */
    function lay() {
      var left = way.getBoundingClientRect().left, room = root.clientWidth, h = way.offsetHeight, big = wide.matches;
      var tips = pins.map(function (p, i) { return { x: stops[i].offsetLeft + p.offsetLeft + p.offsetWidth / 2 + left, y: stops[i].offsetTop + p.offsetTop + p.offsetHeight + way.firstElementChild.nextElementSibling.offsetTop }; });
      var a = tips[0], z = tips[tips.length - 1], place, d, i, k, p, q, n;
      svg.setAttribute("width", room); svg.setAttribute("height", h); svg.setAttribute("viewBox", "0 0 " + room + " " + h); svg.style.left = -left + "px";
      d = big ? "M-30 " + (a.y + 46) + "C" + a.x * .35 + " " + (a.y + 34) + " " + a.x * .55 + " " + a.y + " " + a.x + " " + a.y : "M" + a.x + " " + (a.y - 2) + "L" + a.x + " " + a.y;
      place = at.length ? toPlace(now) : null; at = [];
      tips.forEach(function (t, i) {
        if (i) {
          p = tips[i - 1]; k = big ? (t.x - p.x) * 1.12 : (t.y - p.y) * .55;
          d += big ? "C" + (p.x + k) + " " + p.y + " " + (t.x - k) + " " + t.y + " " + t.x + " " + t.y : "C" + p.x + " " + (p.y + k) + " " + t.x + " " + (t.y - k) + " " + t.x + " " + t.y;
        }
        ruler.setAttribute("d", d); at.push(ruler.getTotalLength());
      });
      var words = stops[stops.length - 1].querySelector("h3 + p"), exit = Math.max(z.y + 52, stops[stops.length - 1].offsetTop + words.offsetTop + words.offsetHeight + 26);
      d += big ? "C" + (z.x + (room - z.x) * .5) + " " + z.y + " " + (z.x + (room - z.x) * .6) + " " + (z.y - 34) + " " + (room + 30) + " " + (z.y - 38) : "L" + z.x + " " + Math.max(z.y, exit - 36) + "C" + z.x + " " + (exit + 10) + " " + (z.x + 60) + " " + (exit + 6) + " " + (room + 30) + " " + exit;
      ruler.setAttribute("d", d); line.setAttribute("d", d); total = ruler.getTotalLength(); spots = [];
      for (i = 0, n = Math.ceil(total / STEP); i <= n; i++) { q = ruler.getPointAtLength(total * i / n); spots.push({ x: q.x, y: q.y, l: total * i / n }); }
      spots.forEach(function (s, i) {
        var b = spots[Math.max(i - 1, 0)], c = spots[Math.min(i + 1, spots.length - 1)], m = Math.hypot(c.x - b.x, c.y - b.y) || 1;
        s.nx = -(c.y - b.y) / m; s.ny = (c.x - b.x) / m;
        s.w = big ? Math.max(3, 9 + (s.y - z.y) / Math.max(a.y - z.y, 1) * 15) : 11;       // wide up close, narrow in the distance
      });
      ground.innerHTML = tips.map(function (t, i) { var r = pins[i].offsetWidth * .3; return '<ellipse cx="' + t.x + '" cy="' + t.y + '" rx="' + r + '" ry="' + r * .28 + '" fill="#1A1A2E" fill-opacity=".16"/>'; }).join("");
      road.setAttribute("d", ribbon(total)); svg.insertBefore(line, cart); svg.insertBefore(ground, cart);
      aim(); if (calm.matches || !wide.matches && !seen) now = goal; else if (place !== null) now = fromPlace(place);
      paint(); wake();
    }
    /* progress counted in stops, so a resized window or a turned phone keeps its place */
    function toPlace(l) { for (var i = 0; i < at.length; i++) if (l < at[i]) { var b = i ? at[i - 1] : 0; return i - 1 + (l - b) / (at[i] - b); } return at.length - 1; }
    function fromPlace(u) { var i = Math.floor(u) + 1, b = i ? at[i - 1] : 0; return i < at.length ? b + (u - i + 1) * (at[i] - b) : at[at.length - 1]; }
    function spot(l) {
      var i = Math.min(Math.floor(l / total * (spots.length - 1)), spots.length - 2), a = spots[i], b = spots[i + 1], t = (l - a.l) / (b.l - a.l);
      return { i: i, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, nx: a.nx, ny: a.ny, w: a.w + (b.w - a.w) * t };
    }
    function ribbon(l) {
      var e = spot(l), list = spots.slice(0, e.i + 1).concat(e), one = [], two = [];
      list.forEach(function (s) { one.push((s.x + s.nx * s.w).toFixed(1) + " " + (s.y + s.ny * s.w).toFixed(1)); two.unshift((s.x - s.nx * s.w).toFixed(1) + " " + (s.y - s.ny * s.w).toFixed(1)); });
      return "M" + one.join("L") + "L" + two.join("L") + "Z";
    }
    function paint() {
      var s = spot(now), size = Math.min(1.1, Math.max(.72, s.w / 18)), newest = -1;
      size *= Math.max(0, Math.min(1, (Math.min.apply(null, at.map(function (l) { return Math.abs(l - now); })) - 8) / 26));   // tucks in behind a pin
      done.setAttribute("d", ribbon(now));
      cart.setAttribute("transform", "translate(" + s.x.toFixed(1) + " " + s.y.toFixed(1) + ") scale(" + size.toFixed(2) + ") rotate(" + (Math.atan2(-s.nx, s.ny) * 180 / Math.PI).toFixed(1) + ")");
      at.forEach(function (l, i) { if (now >= l - 8) newest = i; });
      if (newest !== reached) { reached = newest; stops.forEach(function (li, i) { li.classList.toggle("on", i <= newest); li.classList.toggle("here", i === newest); }); }
    }
    function aim() {
      if (peek !== null) goal = typeof peek === "number" ? at[peek] : peek.l;
      else if (wide.matches || calm.matches || tapped >= 0) goal = at[kept];
      else {
        var y = window.innerHeight * .62 - way.getBoundingClientRect().top, best = 0;
        spots.forEach(function (s, i) { if (s.l <= at[at.length - 1] && s.y <= y) best = i; });
        goal = spots[best].l;
      }
      goal = Math.min(goal, at[at.length - 1]);          // the road goes on after today; the journey so far does not
    }
    function wake() { if (!frame && seen && Math.abs(goal - now) + Math.abs(speed) > .4) { last = performance.now(); frame = requestAnimationFrame(drive); } }
    function drive(t) {
      var dt = Math.min(Math.max(t - last, 1), 40) / 1000, pull = first && wide.matches ? 11 : 34, i;
      last = t;
      if (calm.matches) { now = goal; speed = 0; }
      for (i = 0; i < 4; i++) { speed += (pull * (goal - now) - 2 * Math.sqrt(pull) * speed) * dt / 4; now += speed * dt / 4; }
      if (Math.abs(goal - now) < .4 && Math.abs(speed) < 3) { now = goal; speed = 0; first = false; }
      now = Math.max(0, Math.min(now, at[at.length - 1])); paint();
      frame = now === goal ? 0 : requestAnimationFrame(drive);
    }
    function look(p) { peek = p; first = first && p === null; aim(); wake(); }
    function keep(i) { kept = i; tapped = window.scrollY; pins.forEach(function (p, n) { p.setAttribute("aria-pressed", String(n === i)); }); first = false; aim(); wake(); }

    way.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || !wide.matches || !seen) return;
      var li = e.target.closest("li"), box, x, y, best = null, gap = 70;
      box = svg.getBoundingClientRect(); x = e.clientX - box.left; y = e.clientY - box.top;
      spots.forEach(function (s) { var d = Math.hypot(s.x - x, s.y - y); if (d < gap) { gap = d; best = s; } });
      look(li && (e.target.closest(".pin") || !best || gap > best.w + 8) ? stops.indexOf(li) : best);
    });
    way.addEventListener("pointerleave", function () { look(null); });
    pins.forEach(function (p, i) {
      p.addEventListener("focus", function () { if (p.matches(":focus-visible")) look(i); });
      p.addEventListener("blur", function () { look(null); });
    });
    way.addEventListener("click", function (e) { var li = e.target.closest("li"); if (li) keep(stops.indexOf(li)); });
    window.addEventListener("scroll", function () {
      if (wide.matches || !seen) return;
      if (tapped >= 0 && Math.abs(window.scrollY - tapped) > 40) tapped = -1;
      aim(); wake();
    }, { passive: true });
    new ResizeObserver(lay).observe(way);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lay);
    new IntersectionObserver(function (list, me) {
      if (!list[list.length - 1].isIntersecting) return;
      me.disconnect(); seen = true; aim(); wake();
    }, { threshold: .3 }).observe(way);
  });

  window.addEventListener("load", function () { requestAnimationFrame(function () { root.classList.add("glide"); }); });

  /* ---------- links to a question open it ---------- */
  function openFromHash() {
    var el = /^#faq-[a-z]+$/.test(location.hash) && $(location.hash);
    if (el) { el.open = true; el.scrollIntoView(); }
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();

  /* ---------- web chat (Convyflow): its round button steps aside while one of our buttons is underneath it ---------- */
  (function () {
    if (!$('script[src*="/webchat/embed.js"]') || !("IntersectionObserver" in window)) return;
    var under = new Set(), watch, wait;
    function bubble() {
      var host = document.getElementById("convyflow-widget");
      return host && host.shadowRoot && host.shadowRoot.querySelector(".cf-bubble");
    }
    function settle() {
      var b = bubble();
      if (!b) return;
      var away = under.size > 0 && b.getRootNode().activeElement !== b;
      b.style.transition = "transform .25s, box-shadow .25s, opacity .18s, visibility .18s";
      b.style.opacity = away ? "0" : "";
      b.style.visibility = away ? "hidden" : "";
    }
    function start() {
      var edge = window.innerWidth <= 480 ? 16 : 24, far = edge + 56 + 4, near = edge - 4;   // the button is 56px wide
      if (watch) watch.disconnect();
      under.clear();
      watch = new IntersectionObserver(function (list) {
        list.forEach(function (e) { if (e.isIntersecting) under.add(e.target); else under.delete(e.target); });
        settle();
      }, { rootMargin: (far - window.innerHeight) + "px " + -near + "px " + -near + "px " + (far - document.documentElement.clientWidth) + "px" });
      $$(".btn, .link, .nav a, .pager button").forEach(function (n) { watch.observe(n); });
    }
    start();
    window.addEventListener("resize", function () { clearTimeout(wait); wait = setTimeout(start, 150); });
    // closing the chat on a phone puts the page back where it was: jump there, do not glide down from the top
    document.addEventListener("click", function (e) { root.classList.toggle("glide", e.target.id !== "convyflow-widget"); }, true);
    // its greeting shows for 8 seconds; drop it as soon as it would cover a card, link, button or the hero picture
    function greeting() {
      var b = bubble(), g = b && b.getRootNode().querySelector(".cf-greeting-popup");
      if (!g) return false;
      var r = g.getBoundingClientRect();
      var covers = $$("a, button, input, summary, .card, .founders").some(function (n) {
        var q = n.getBoundingClientRect();
        return q.width && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top && getComputedStyle(n).visibility !== "hidden";
      });
      if (covers || b.style.visibility === "hidden") g.remove();
      return true;
    }
    function found() {
      var b = bubble(), look = document.createElement("style");
      if (!b) return false;
      // theirs has no keyboard focus ring, and on short laptop screens the phone number field was out of sight
      look.textContent = ".cf-bubble:focus-visible { outline: 3px solid var(--blue); outline-offset: 3px; }" +
        "@media (min-width: 481px) and (max-height: 760px) { .cf-prechat__header { padding: 18px 24px 8px; } .cf-prechat__title { font-size: 20px; margin-bottom: 2px; }" +
        " .cf-prechat__title br { display: none; } .cf-prechat__form-content { gap: 8px; } .cf-prechat__form-footer { padding-top: 4px; } .cf-prechat__submit { padding: 10px; } }" +
        // the greeting sits beside the button, level with its middle (56px button, 24px from the corner)
        "@media (min-width: 481px) { .cf-greeting-popup { right: 92px !important; bottom: 52px !important; translate: 0 50%; max-width: min(26rem, 32vw) !important; } }";
      b.getRootNode().appendChild(look);
      settle();
      if (greeting()) var check = setInterval(function () { if (!greeting()) clearInterval(check); }, 100);
      return true;
    }
    // the chat may load before or after this file
    if (!found()) new MutationObserver(function (list, mo) { if (found()) mo.disconnect(); }).observe(document.body, { childList: true });
  })();
})();
