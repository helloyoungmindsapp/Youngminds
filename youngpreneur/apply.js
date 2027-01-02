/* =====================================================================
   YoungPreneur — application form (#apply), no dependencies
   Question flow, wording and founder-task logic carried over from the
   2026 "100 Young Founders" form; that page is not used or needed.

   Steps: 1 who · 2 experience (multi) · 3 goal (single) · 4 founder task ·
          5 contact details · 6 confirmation

   Answers go only to YP_CONFIG.application.endpoint (Google Apps Script →
   private Google Sheet). Nothing typed here is sent to analytics, and nothing
   is saved in the browser. analytics.js listens for one event on #apply:
     yp:application { kind: started | step | submitted | success | error, detail }
   where detail is only a step name or an error code.
   ===================================================================== */
(function () {
  "use strict";
  var CFG = window.YP_CONFIG || {}, C = CFG.application || {};
  var section = document.getElementById("apply"), panel = document.getElementById("apply-panel");
  if (!section || !panel) return;
  var $ = function (s) { return panel.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(panel.querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function emit(kind, detail) { section.dispatchEvent(new CustomEvent("yp:application", { detail: { kind: kind, detail: detail || "" } })); }

  /* ---------- content (tasks must match TASK_COPY in the backend) ---------- */
  var COPY = {
    sold: "Ask three potential customers what they would pay for what you sold. Write down their answers.",
    built: "Show your project to three people who might use it. Ask what they use today and what is difficult about it.",
    organised: "Think of an event or team you organised. Write down three things you would do differently.",
    taught: "Explain something you know to a beginner in two minutes. Note where they get confused.",
    noticed: "For the next three days, note things that annoy you or waste your time. Pick one you would like to fix.",
    notyet: "For the next three days, write down everyday problems at home or school. Bring one you would like to solve.",
    product: "Build something people can use.",
    sale: "Find your first paying customer.",
    problem: "Solve a real everyday problem.",
    capability: "Discover what you can build on your own."
  };
  var EXPERIENCE = [
    ["sold", "Sold something — snacks, crafts or anything else"],
    ["built", "Made something — a model, app or school project"],
    ["organised", "Led a team or organised an event"],
    ["taught", "Helped someone learn a new skill"],
    ["noticed", "Noticed a problem and tried to fix it"],
    ["notyet", "Not yet — this would be my first", "Not yet — this would be their first"]
  ];
  var OUTCOMES = [
    ["product", "Built my own product", "Built something of their own"],
    ["sale", "Made my first sale", "Made their first sale"],
    ["problem", "Solved a problem that matters to me", "Solved a problem that matters to them"],
    ["capability", "Find out what I can build on my own", "Find out what they can build on their own"]
  ];
  var FIELDS = [
    { k: "student_name", label: "Student's full name", err: "Enter the student’s name.", ac: "off", max: 80 },
    { k: "student_age", label: "Student's age", err: "Choose an age from 11 to 18." },
    { k: "parent_name", label: "Parent or guardian's name", err: "Enter the parent or guardian’s name.", ac: "off", max: 80 },
    { k: "parent_whatsapp", label: "Parent or guardian's WhatsApp number", err: "Enter a 10-digit Indian mobile number.", type: "tel", ac: "tel-national", max: 16 },
    { k: "email", label: "Email address", optional: true, err: "Check the email address, or leave it blank.", type: "email", ac: "email", max: 120 },
    { k: "city_state", label: "City and state", err: "Enter your city and state.", ac: "off", max: 100 }
  ];
  var MSG = {
    not_open: "Applications are paused at the moment. Please message us on WhatsApp instead.",
    duplicate: "We already have an application for this student with this WhatsApp number. Our team will be in touch, so there’s no need to apply again.",
    too_many: "Several applications have been sent from this number. Please try again in an hour.",
    busy: "We’re receiving a lot of applications right now. Please try again in a minute.",
    too_fast: "That was quick! Please check your details and press Submit again.",
    network: "We couldn’t reach our server. Your answers are still here, so please try again.",
    generic: "Something went wrong and your application wasn’t sent. Your answers are still here, so please try again."
  };

  /* ---------- state (in memory only) ---------- */
  var params = new URLSearchParams(location.search), utm = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"].forEach(function (k) {
    var v = params.get(k); if (v) utm[k] = v.slice(0, 100);
  });
  var fromParentLink = params.get("aud") === "parent"; // "Send this to a parent" links
  function blank() { return { step: 1, audience: null, evidence: [], outcome: null, details: {}, consent: false, requestId: null, formShownAt: 0, busy: false, ref: null, interest: S ? S.interest : "", cta: S ? S.cta : "" }; }
  var S; S = blank();
  if (fromParentLink) { S.audience = "parent"; S.step = 2; }
  var started = false, reported = {};

  // Which button brought the visitor here (stored with the application, e.g. ₹999 or full programme)
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#apply"]'); if (!a) return;
    S.interest = a.getAttribute("data-offer") || S.interest;
    S.cta = a.getAttribute("data-cta") || S.cta;
  });

  /* ---------- view helpers ---------- */
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function title(t) { return '<h3 class="ap-title" tabindex="-1">' + t + "</h3>"; }
  function progress(n) {
    var seg = ""; for (var i = 1; i <= 3; i++) seg += '<span class="' + (i <= n ? "on" : "") + '"></span>';
    return '<div class="ap-progress"><p>Step ' + n + ' of 3</p><div class="ap-track" role="progressbar" aria-label="Application progress" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + n + '">' + seg + "</div></div>";
  }
  function back(n) {
    return '<button type="button" class="ap-back" data-back="' + n + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>';
  }
  function singles(name, arr, current) {
    return '<div class="ap-options" role="group" aria-label="' + name + '">' + arr.map(function (o) {
      var sel = o[0] === current;
      return '<button type="button" class="ap-option' + (sel ? " is-selected" : "") + '" data-choice="' + o[0] + '" aria-pressed="' + sel + '"><span class="ap-ind">' + CHECK + "</span><span>" + o[1] + "</span></button>";
    }).join("") + "</div>";
  }
  function waLink() {
    var c = CFG.contact || {};
    return "https://wa.me/" + (c.whatsappNumber || "919496040431") + (c.whatsappMessage ? "?text=" + encodeURIComponent(c.whatsappMessage) : "");
  }
  function firstTask() {
    return COPY[EXPERIENCE.filter(function (o) { return S.evidence.indexOf(o[0]) > -1; })[0][0]];
  }

  /* ---------- steps ---------- */
  function view() {
    var parent = S.audience === "parent";
    if (S.step === 1) return progress(1) + title("Who is interested in joining?") + '<p class="ap-sub">Get a first founder task based on your answers.</p>' +
      singles("Who is interested in joining?", [["student", "I'm a student, aged 11–18"], ["parent", "I'm a parent or guardian"]], S.audience);

    if (S.step === 2) return back(1) + progress(2) + title(parent ? "Which of these has your child already done?" : "Which of these have you already done?") +
      '<p class="ap-sub" id="ap-q2-help">Pick any that apply. There is no wrong answer here.</p>' +
      '<div class="ap-options" role="group" aria-describedby="ap-q2-help">' + EXPERIENCE.map(function (o) {
        return '<label class="ap-option ap-multi"><input type="checkbox" value="' + o[0] + '"><span class="ap-ind">' + CHECK + "</span><span>" + (parent && o[2] || o[1]) + "</span></label>";
      }).join("") + "</div>" +
      '<p class="ap-count" aria-live="polite"></p>' +
      '<button type="button" class="btn btn-green btn-lg btn-block" data-next>Continue <span class="arrow" aria-hidden="true">→</span></button>';

    if (S.step === 3) { var q3 = parent ? "What would you like your child to do in 100 days?" : "What would you like to do in 100 days?";
      return back(2) + progress(3) + title(q3) + '<p class="ap-sub">Pick the one that matters most.</p>' +
        singles(q3, OUTCOMES.map(function (o) { return [o[0], parent ? o[2] : o[1]]; }), S.outcome); }

    if (S.step === 4) return back(3) + '<div class="ap-task">' + title(parent ? "Their first founder task" : "Your first founder task") +
      '<p class="ap-task-text">' + firstTask() + '</p><p class="ap-goal"><b>' + (parent ? "Their goal" : "Your goal") + "</b>" + (parent && S.outcome === "capability" ? "Discover what they can build on their own." : COPY[S.outcome]) + "</p></div>" +
      '<p class="ap-nextstep"><b>Next step</b>' + (parent
        ? "Try this task with your child, then share your details to apply. Our team will contact you on WhatsApp."
        : "Make a start on this task, then share your details to apply. Our team will contact your parent or guardian on WhatsApp.") + "</p>" +
      '<div class="ap-actions"><button type="button" class="btn btn-green btn-lg btn-block" data-next>Continue to apply <span class="arrow" aria-hidden="true">→</span></button>' +
      (parent ? "" : '<button type="button" class="btn btn-ghost btn-lg btn-block" data-share>Send this to a parent</button>') + "</div>";

    if (S.step === 5) return back(4) + title("Where can we reach you?") +
      '<p class="ap-sub">Last step. Our team will use these details to contact ' + (parent ? "you" : "your parent or guardian") + " about YoungPreneur.</p>" +
      '<form class="ap-form" novalidate>' + FIELDS.map(fieldHtml).join("") +
      '<div class="ap-wide"><label class="ap-consent"><input id="ap-consent" type="checkbox"' + (S.consent ? " checked" : "") + ' aria-describedby="ap-err-consent ap-consent-note"><span>I am the parent or guardian, or I have their permission. I agree that YoungMinds may contact us about this application on WhatsApp, by phone or by email, and store these answers for that purpose.</span></label>' +
      '<p class="ap-err" id="ap-err-consent"></p><p class="ap-note" id="ap-consent-note">We’ll ask the parent or guardian to confirm on WhatsApp first. Read our <a href="/privacy-policy/#applications" target="_blank" rel="noopener">Privacy Policy</a>.</p></div>' +
      '<div class="ap-hp" aria-hidden="true"><label for="ap-website">Website</label><input id="ap-website" name="website" tabindex="-1" autocomplete="off"></div>' +
      '<div class="ap-wide"><div class="ap-msg" role="alert"></div><button class="btn btn-green btn-lg btn-block" type="submit">Submit application</button></div></form>';

    return '<div class="ap-done"><span class="ap-tick">' + CHECK + "</span>" + title("Thank you! Your application is in.") +
      '<p class="ap-sub">Our team will message ' + (S.doneParent ? "you" : "your parent or guardian") + " on WhatsApp to confirm the application and explain the next steps.</p>" +
      '<p class="ap-ref">Your reference: <b>' + esc(S.ref) + "</b></p></div>" +
      '<div class="ap-task"><h4>' + (S.doneParent ? "While you wait: their first founder task" : "While you wait: your first founder task") + '</h4><p class="ap-task-text">' + esc(S.doneTask) + "</p></div>" +
      '<div class="ap-actions"><a class="btn btn-green btn-lg btn-block" data-wa="application" target="_blank" rel="noopener" href="' + esc(waLink()) + '">Have a question? WhatsApp us</a>' +
      '<button type="button" class="ap-again" data-again>Apply for another student</button></div>';
  }

  function fieldHtml(f) {
    var id = "ap-" + f.k, v = S.details[f.k] || "", a = ' id="' + id + '" name="' + f.k + '" aria-describedby="ap-err-' + f.k + '"' + (f.optional ? "" : " required"), ctl;
    if (f.k === "student_age") {
      ctl = '<select class="ap-input"' + a + '><option value="">Select</option>';
      for (var i = 11; i <= 18; i++) ctl += "<option" + (String(i) === v ? " selected" : "") + ">" + i + "</option>";
      ctl += "</select>";
    } else {
      ctl = '<input class="ap-input"' + a + ' type="' + (f.type || "text") + '"' + (f.type === "tel" ? ' inputmode="tel"' : "") + ' autocomplete="' + f.ac + '" maxlength="' + f.max + '" value="' + esc(v) + '">';
      if (f.type === "tel") ctl = '<div class="ap-tel"><span aria-hidden="true">+91</span>' + ctl + "</div>";
    }
    return '<div class="ap-field ap-f-' + f.k + '"><label for="' + id + '">' + f.label + (f.optional ? " <i>(optional)</i>" : "") + "</label>" + ctl + '<p class="ap-err" id="ap-err-' + f.k + '"></p></div>';
  }

  function render(animate) {
    panel.innerHTML = '<div class="ap-body' + (animate ? " enter" : "") + '">' + view() + "</div>";
    bind();
  }
  function go(n) {
    S.step = n; render(true);
    // keep the top of the card in view, without moving the page when it already is
    var top = panel.getBoundingClientRect().top, header = document.querySelector(".site-header");
    var min = header ? header.offsetHeight : 0;
    if (top < min || top > window.innerHeight * 0.5) panel.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
    var h = $(".ap-title"); if (h) h.focus({ preventScroll: true });
  }
  function answered(n) {
    if (!started) { started = true; emit("started"); }
    emit("step", "step_" + n);
  }

  function bind() {
    $$("[data-back]").forEach(function (b) { b.onclick = function () { if (!S.busy) go(+b.getAttribute("data-back")); }; });
    var next = $("[data-next]");
    if (S.step === 1 || S.step === 3) $$("[data-choice]").forEach(function (b) {
      b.onclick = function () {
        S[S.step === 1 ? "audience" : "outcome"] = b.getAttribute("data-choice");
        answered(S.step); go(S.step + 1);
      };
    });
    if (S.step === 2) {
      var boxes = $$("input[type=checkbox]");
      var sync = function () {
        boxes.forEach(function (i) { i.checked = S.evidence.indexOf(i.value) > -1; i.closest(".ap-option").classList.toggle("is-selected", i.checked); });
        next.disabled = !S.evidence.length;
        $(".ap-count").textContent = S.evidence.length ? S.evidence.length + " selected" : "";
      };
      boxes.forEach(function (c) {
        c.onchange = function () {
          // "Not yet" and the other answers exclude each other
          if (c.checked) S.evidence = c.value === "notyet" ? ["notyet"] : S.evidence.filter(function (x) { return x !== "notyet"; }).concat(c.value);
          else S.evidence = S.evidence.filter(function (x) { return x !== c.value; });
          sync();
        };
      });
      sync();
      next.onclick = function () { answered(2); go(3); };
    }
    if (S.step === 4) {
      next.onclick = function () { go(5); };
      if ($("[data-share]")) $("[data-share]").onclick = share;
    }
    if (S.step === 5) bindForm();
    if (S.step === 6) $("[data-again]").onclick = function () { S = blank(); go(1); };
  }

  function share() {
    var local = location.protocol === "file:" || location.origin === "null";
    var url = (local ? "https://www.youngminds.app/youngpreneur/" : location.origin + location.pathname) + "?aud=parent&ref=share#apply";
    var text = "I found YoungPreneur: 100 days of weekly 1:1 mentorship, building my own startup, and an Investor Pitch Day at the end. Can we look at it together?";
    if (navigator.share) navigator.share({ text: text, url: url }).catch(function () {});
    else window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank", "noopener");
  }

  /* ---------- contact details ---------- */
  function normPhone(v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }
  function valid(f, v) {
    if (!v) return !!f.optional;
    if (f.k === "student_age") return +v >= 11 && +v <= 18;
    if (f.k === "parent_whatsapp") return /^[6-9][0-9]{9}$/.test(normPhone(v));
    if (f.k === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (/_name$|^city/.test(f.k)) return v.length >= 2 && /[^\d\s.,'’\-_]/.test(v);
    return true;
  }
  function showField(f, ok) {
    $("#ap-err-" + f.k).textContent = ok ? "" : f.err;
    $("#ap-" + f.k).setAttribute("aria-invalid", String(!ok));
    return ok;
  }
  function checkField(f) { return showField(f, valid(f, $("#ap-" + f.k).value.trim())); }
  function bindForm() {
    if (!S.formShownAt) S.formShownAt = Date.now();
    FIELDS.forEach(function (f) {
      var el = $("#ap-" + f.k), touched = false;
      var onInput = function () { S.details[f.k] = el.value; if (touched) checkField(f); };
      el.addEventListener("input", onInput);
      el.addEventListener("change", onInput);
      el.addEventListener("blur", function () { if (el.value.trim() || touched) { touched = true; checkField(f); } });
    });
    $("#ap-consent").onchange = function () { S.consent = this.checked; if (S.consent) $("#ap-err-consent").textContent = ""; };
    $("form").onsubmit = submit;
  }
  function message(text) { var m = $(".ap-msg"); if (m) m.innerHTML = text ? "<p>" + esc(text) + "</p>" : ""; }

  function api(body) {
    if (!C.endpoint) return Promise.resolve({ ok: false, code: "not_open" });
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 30000);
    return fetch(C.endpoint, {
      method: "POST", credentials: "omit", redirect: "follow", signal: ctrl && ctrl.signal,
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // simple request: Apps Script has no CORS preflight
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, code: "network" }; })
      .then(function (j) { clearTimeout(timer); return j || { ok: false, code: "generic" }; });
  }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); crypto.getRandomValues(b);
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
  }

  function submit(e) {
    e.preventDefault();
    if (S.busy) return;
    message("");
    var bad = FIELDS.filter(function (f) { S.details[f.k] = $("#ap-" + f.k).value.trim(); return !checkField(f); }).map(function (f) { return "#ap-" + f.k; });
    $("#ap-err-consent").textContent = S.consent ? "" : "Please tick this box to continue.";
    if (!S.consent) bad.push("#ap-consent");
    if (bad.length) { $(bad[0]).focus(); return; }

    // one ID per application: a double tap or a retry after a lost connection can't add a second row
    if (!S.requestId) S.requestId = uuid();
    var btn = $("button[type=submit]"), idle = btn.innerHTML, d = S.details, task = firstTask(), parent = S.audience === "parent";
    S.busy = true; btn.disabled = true; btn.setAttribute("aria-busy", "true");
    btn.innerHTML = '<span class="ap-spin" aria-hidden="true"></span>Submitting…';
    if (!reported[S.requestId]) { reported[S.requestId] = true; emit("submitted"); }

    api({
      action: "submit", origin: location.origin, request_id: S.requestId,
      audience: S.audience, experience: S.evidence, outcome: S.outcome,
      details: { student_name: d.student_name, student_age: d.student_age, parent_name: d.parent_name, parent_whatsapp: normPhone(d.parent_whatsapp), email: d.email, city_state: d.city_state },
      consent: S.consent === true, consent_version: C.consentVersion,
      elapsed_ms: Date.now() - S.formShownAt, website: $("#ap-website").value,
      page_source: location.pathname, interest: S.interest, cta_source: S.cta, utm: utm
    }).then(function (r) {
      if (r.ok && r.submission_id) {
        emit("success"); // only after the backend confirmed the row was stored
        S = blank(); // nothing personal stays in memory
        S.ref = r.submission_id; S.doneTask = task; S.doneParent = parent;
        go(6);
        return;
      }
      S.busy = false; btn.disabled = false; btn.setAttribute("aria-busy", "false"); btn.innerHTML = idle;
      emit("error", MSG[r.code] || r.code === "validation" ? r.code : "generic");
      if (r.code === "validation" && r.errors) {
        var hit = FIELDS.filter(function (f) { if (r.errors[f.k]) showField(f, false); return r.errors[f.k]; });
        if (hit.length) { $("#ap-" + hit[0].k).focus(); return; }
      }
      message(MSG[r.code] || MSG.generic);
    });
  }

  render(false);
})();
