/* =====================================================================
   Innovation School landing page — analytics (no dependencies)

   Same architecture as /youngpreneur-ai/analytics.js and
   /startup-idea-session/analytics.js:
   - Consent Mode defaults to denied; GTM (GTM-5N65PMRQ) loads ONLY after
     the visitor clicks Accept. Decline loads nothing.
   - Consent choice shared with the other pages (same localStorage key).
   - Events wait in a queue until the visitor answers the banner.
   - No names, grades typed by parents, phone numbers or form data are
     ever sent. Only page interactions are recorded.
   - A booking-button click is interest, NOT a completed booking.
     "Booking completed" cannot be verified from this page (WhatsApp /
     external booking page), so no such event is sent.

   Events (all carry page_name="innovation_school" + page_path):
     CONVERSION PATHS (tracked separately; a click is interest, never a booking):
     demo_cta_clicked                any ₹199 demo booking button (cta_location, destination, booking_channel, demo_price)
     whatsapp_contact_clicked        the WhatsApp contact CTA / footer link (cta_location)
     booking_completed               NOT sent: bookings happen on WhatsApp / the external booking page and
                                     cannot be verified here. Send it only from the booking system.
     ENGAGEMENT:
     is_page_view, is_section_view (section_id, section_name, section_order), is_scroll_depth (scroll_percentage)
     is_journey_start / is_journey_phase_view / is_journey_complete (journey_mode, phase_name)
     is_journey_milestone_select     milestone tapped (milestone_id, phase_name, milestone_index)
     is_domain_view                  domain tile hovered, once each (domain)
     is_highlight_open               hero highlight card opened, once each (highlight, interaction: tap | hover)
     is_dt_stage_select              Design Thinking stage picked by the visitor (automatic steps are not tracked) (dt_stage, stage_index, interaction)
     is_video_play / is_video_50 / is_video_complete   once per video (video_id, video_location)
     is_fees_view, is_faq_open (faq_id)
   Debug: add ?ym_debug=1 to the URL to log every event in the console.
   ===================================================================== */
(function () {
  "use strict";
  var C = window.IS_CONFIG || {};
  var A = C.analytics || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PAGE_NAME = "innovation_school";
  var PAGE_PATH = (location.pathname.replace(/\/+$/, "") || "") + "/";
  var DEBUG = !!A.debug || /[?&]ym_debug=1\b/.test(location.search);
  var GTM_ID = /^GTM-[A-Z0-9]+$/.test(A.gtmId || "") && A.gtmId !== "GTM-XXXXXXXX" ? A.gtmId : "";
  var CONSENT_KEY = "ym_consent_v1"; // shared with the other YoungMinds landing pages

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });

  var consentState = null, queue = [];
  var PARAM_KEYS = ["cta_location", "destination", "booking_channel", "link_purpose", "section_id", "section_name", "section_order",
    "scroll_percentage", "journey_mode", "milestone_id", "week", "phase_name", "milestone_index", "grade", "dt_stage", "stage_index",
    "interaction", "component_name", "components_explored", "domain", "highlight", "plan", "demo_price", "video_id", "video_location", "faq_id"];
  function track(event, params) {
    var data = { event: event, page_name: PAGE_NAME, page_path: PAGE_PATH };
    for (var r = 0; r < PARAM_KEYS.length; r++) data[PARAM_KEYS[r]] = undefined; // never leak values between events
    for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k)) data[k] = params[k];
    if (DEBUG && window.console) console.info("[is-analytics]", event, data, consentState || "waiting for consent");
    if (!GTM_ID || consentState === "denied") return;
    if (consentState !== "granted") { if (queue.length < 100) queue.push(data); return; }
    window.dataLayer.push(data);
  }
  window.isTrack = track; // manual testing only

  /* ---------- Consent + GTM loader (mirrors the other pages) ---------- */
  var gtmLoaded = false;
  var KEEP_PARAMS = /^(utm_(source|medium|campaign|term|content|id)|gclid|gbraid|wbraid|fbclid|_gl|gtm_debug|ym_debug)$/;
  function cleanUrl() {
    if (!location.search || !window.history || !history.replaceState || !window.URLSearchParams) return;
    try {
      var p = new URLSearchParams(location.search), keep = new URLSearchParams(), dropped = false;
      p.forEach(function (v, k) { if (KEEP_PARAMS.test(k)) keep.append(k, v); else dropped = true; });
      if (!dropped) return;
      var qs = keep.toString();
      history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    } catch (e) {}
  }
  function clearAnalyticsCookies() {
    var parts = location.hostname.split("."), domains = [""];
    for (var i = 0; i < parts.length - 1; i++) domains.push("; domain=." + parts.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^(_ga|_ga_.+|_gid|_gat.*)$/.test(name)) return;
      domains.forEach(function (d) { document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d; });
    });
  }
  function setGaDisabled(off) { var tm = window.google_tag_manager || {}; for (var id in tm) if (/^G-[A-Z0-9]+$/.test(id)) window["ga-disable-" + id] = off; }
  function loadGTM() {
    if (gtmLoaded || !GTM_ID) return;
    gtmLoaded = true; cleanUrl();
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
    document.head.appendChild(s);
  }
  function grant() {
    gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    consentState = "granted"; setGaDisabled(false); loadGTM();
    var q = queue; queue = []; q.forEach(function (d) { window.dataLayer.push(d); });
  }
  function deny() {
    consentState = "denied"; queue = [];
    gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    if (typeof window.fbq === "function") window.fbq("consent", "revoke");
    setGaDisabled(true); clearAnalyticsCookies();
  }
  function getChoice() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  (function setupConsent() {
    var banner = $("#consent"), settings = $("#cookie-settings");
    if (!GTM_ID || !banner) return;
    if (settings) settings.hidden = false;
    var choice = getChoice();
    if (A.requireConsent === false || choice === "granted") grant();
    else if (choice === "denied") deny();
    else banner.hidden = false;
    $$("[data-consent]", banner).forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-consent") === "grant" ? "granted" : "denied";
        setChoice(v); banner.hidden = true;
        if (v === "granted") grant(); else deny();
      });
    });
    if (settings) settings.addEventListener("click", function () { banner.hidden = false; });
  })();

  /* =====================================================================
     EVENTS
     ===================================================================== */
  track("is_page_view", {});

  function destOf(a) {
    try { var u = new URL(a.href, location.href); return u.origin === location.origin ? u.pathname + u.hash : u.origin + u.pathname; } // drops ?text=…
    catch (e) { return ""; }
  }
  // The two conversion paths (capture phase; links still open normally). Each click sends exactly one event.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a"); if (!a || !a.href) return;
    if (a.hasAttribute("data-book")) {
      track("demo_cta_clicked", { cta_location: a.getAttribute("data-cta") || "other", destination: destOf(a),
        booking_channel: /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(a.href) ? "whatsapp" : "booking_page",
        demo_price: (C.demo && C.demo.price) || "" });
    } else if (a.hasAttribute("data-wa")) {
      track("whatsapp_contact_clicked", { cta_location: a.getAttribute("data-wa") || "other" });
    }
  }, true);

  // Interaction events dispatched by app.js
  function on(name, fn) { document.addEventListener(name, function (e) { fn(e.detail || {}); }); }
  on("is:journeystart", function (d) { track("is_journey_start", { journey_mode: d.mode }); });
  on("is:milestone", function (d) { track("is_journey_milestone_select", { milestone_id: d.milestone, phase_name: d.phase, milestone_index: d.index }); });
  on("is:phaseview", function (d) { track("is_journey_phase_view", { phase_name: d.phase, journey_mode: d.mode }); });
  on("is:journeycomplete", function (d) { track("is_journey_complete", { journey_mode: d.mode }); });
  on("is:worldstage", function () { track("is_world_stage_view", {}); });
  on("is:domain", function (d) { track("is_domain_view", { domain: d.domain }); });
  on("is:highlight", function (d) { track("is_highlight_open", { highlight: d.highlight, interaction: d.interaction }); });
  on("is:dtstage", function (d) { track("is_dt_stage_select", { dt_stage: d.stage, stage_index: d.index, interaction: d.interaction }); });
  var vSeen = {};
  on("is:video", function (d) {
    var k = d.kind + ":" + d.video_id; if (vSeen[k]) return; vSeen[k] = true;
    track(d.kind === "complete" ? "is_video_complete" : "is_video_play", { video_id: d.video_id, video_location: d.video_location });
  });
  var halfSeen = {};
  document.addEventListener("timeupdate", function (e) {
    var v = e.target; if (!v || v.tagName !== "VIDEO" || !v.duration || v.currentTime / v.duration < 0.5) return;
    var id = v.getAttribute("data-video-id"); if (!id || halfSeen[id]) return; halfSeen[id] = true;
    track("is_video_50", { video_id: id, video_location: v.getAttribute("data-video-location") || "other" });
  }, true);

  // Section views (≥50% of the section, or of the screen for tall ones, for 1 s; once each)
  var SECTIONS = [
    { id: "hero", name: "Hero + Highlights", sel: "section.hero" },
    { id: "journey", name: "Learning Journey", sel: "#journey" },
    { id: "domains", name: "Domains & Tools", sel: "#domains" },
    { id: "beacon", name: "Quiet Status Beacon", sel: "#beacon" },
    { id: "design_thinking", name: "Design Thinking", sel: "#learn" },
    { id: "competitions", name: "Competitions & InnoFest", sel: "#competitions" },
    { id: "mentoring_kit", name: "Mentoring & Hardware Kit", sel: "#mentoring" },
    { id: "proof", name: "Student & Parent Proof", sel: "#proof" },
    { id: "demo", name: "Demo Booking", sel: "#demo" },
    { id: "fees", name: "Programme Fees", sel: "#fees" },
    { id: "faq", name: "FAQ", sel: "#faq" },
    { id: "final_contact", name: "Final Contact", sel: "section.final" },
  ];
  if ("IntersectionObserver" in window) {
    var th = []; for (var ti = 0; ti <= 20; ti++) th.push(ti / 20);
    var timers = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var sx = en.target._isSection; if (!sx || sx.done) return;
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var base = Math.min(en.boundingClientRect.height, vh) || 1;
        var vis = en.isIntersecting && en.intersectionRect.height / base >= 0.5;
        if (vis && !timers.has(en.target)) {
          timers.set(en.target, setTimeout(function () {
            timers.delete(en.target); if (sx.done) return; sx.done = true; io.unobserve(en.target);
            track("is_section_view", { section_id: sx.id, section_name: sx.name, section_order: sx.order });
            if (sx.id === "fees") track("is_fees_view", {});
          }, 1000));
        } else if (!vis && timers.has(en.target)) { clearTimeout(timers.get(en.target)); timers.delete(en.target); }
      });
    }, { threshold: th });
    setTimeout(function () { // after app.js has shown/hidden config-driven sections
      SECTIONS.forEach(function (sx, i) {
        var n = $(sx.sel); if (!n || n.hidden) return;
        sx.order = i + 1; n._isSection = sx; io.observe(n);
      });
    }, 0);
  }

  // FAQ opens — once per question
  var faqSeen = {};
  document.addEventListener("toggle", function (e) {
    var d = e.target; if (!d || d.tagName !== "DETAILS" || !d.open || !d.hasAttribute("data-faq")) return;
    var id = d.getAttribute("data-faq"); if (faqSeen[id]) return; faqSeen[id] = true;
    track("is_faq_open", { faq_id: id });
  }, true);

  // Scroll depth
  (function () {
    var marks = [25, 50, 75, 90], next = 0, ticking = false;
    function check() {
      ticking = false;
      var doc = document.documentElement, max = Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 100;
      while (next < marks.length && pct >= marks[next]) { track("is_scroll_depth", { scroll_percentage: marks[next] }); next++; }
      if (next >= marks.length) window.removeEventListener("scroll", onScroll);
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(check); } }
    window.addEventListener("scroll", onScroll, { passive: true });
  })();
})();
