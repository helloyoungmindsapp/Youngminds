/* =====================================================================
   YoungMinds.app homepage (/) and About page (/about/)
   SINGLE PLACE TO EDIT LINKS, WHATSAPP MESSAGES, OFFERS AND DATES.

   The same addresses are also written in the two HTML files so that every
   link still works without JavaScript. When you change one here, change it
   there too (search the HTML for the data-link name).

   Rule: only switch something on once it is confirmed.
   ===================================================================== */
window.YM_SITE = {
  /* ---------------- WHATSAPP ----------------
     Official support number, the same one used on /youngpreneur/ and
     /innovation-school/. Messages only pre-fill the chat. The visitor edits
     and sends them; nothing is sent automatically.                          */
  whatsappNumber: "919496040431",
  whatsappMessages: {
    choose: "Hi YoungMinds, could you help me choose a starting point for my child?",
    tinker: "Hi YoungMinds, which Tinker@Home sessions can my child join?",
    grant: "Hi YoungMinds, I have a question about the Innovation Grant.",
    seed: "Hi YoungMinds, could you tell me about the seed fund for student startups?",
    question: "Hi YoungMinds, I have a question before my child joins.",
    story: "Hi YoungMinds, I read your story. Could you help me choose a starting point for my child?",
    hello: "Hi YoungMinds, I would like to know more.",
  },

  /* ---------------- DESTINATIONS ---------------- */
  links: {
    youngpreneur: "/youngpreneur/",
    youngpreneurProjects: "/youngpreneur/#projects",
    youngpreneurFees: "/youngpreneur/#pricing",
    innovationSchool: "/innovation-school/",
    innovationSchoolFees: "/innovation-school/#fees",
    innovationSchoolDemo: "/innovation-school/#demo",
    youngFounders: "/100-young-founders/",
    grantForm: "https://forms.gle/GDSxtbARGofUtgaR9",
    tinkergram: "https://www.tinkergram.org/",
    tinkergramJoin: "https://www.tinkergram.org/register/",
    login: "https://youngminds-app.wise.live/login",
    signup: "https://youngminds-app.wise.live/signup",
    privacy: "/privacy-policy/",
    founderLinkedin: "https://www.linkedin.com/in/mubassirmk/",
    facebook: "https://www.facebook.com/youngminds.app1",
    instagram: "https://www.instagram.com/youngminds.app",
    linkedin: "https://www.linkedin.com/company/youngmindsapp",
    youtube: "https://www.youtube.com/@youngminds_app",
  },

  /* ---------------- TINKER@HOME ----------------
     On 31 December 2026 the store (https://my.youngminds.app/store) had no
     Tinker@Home listing, so the button opens WhatsApp and says "Ask about
     sessions". Paste the Tinker@Home page address below and every
     Tinker@Home link switches to it, with the label "See sessions".         */
  tinkerAtHomeUrl: "",

  /* ---------------- WHAT'S ON ----------------
     Drives the "What's on" menu item, the dark announcement strip and the
     "Running now and coming soon" cards on both pages.

     enabled   false removes the item everywhere. When all three are false
               the whole section and its menu link disappear.
     opensOn   first day the grant is shown as open, "YYYY-MM-DD" or ""
     closesOn  last day the grant is shown, "YYYY-MM-DD"
     Days are counted in India time, so an item that closes on 31 January is
     still shown on 31 January and is gone on 1 February.                    */
  timeZone: "Asia/Kolkata",
  whatsOn: {
    grant: { enabled: true, opensOn: "", closesOn: "2027-01-31" },
    seedFund: { enabled: true },
    tinkergram: { enabled: true },
  },
};

/* ---------------------------------------------------------------------
   Do not edit below. Runs before the page is drawn, so nothing jumps.
   Local previews only: ?ym_date=2027-02-01 shows the page on another day.
   --------------------------------------------------------------------- */
(function () {
  "use strict";
  var C = window.YM_SITE, root = document.documentElement;
  root.classList.add("js");

  function today() {
    var test = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && /[?&]ym_date=(\d{4}-\d\d-\d\d)\b/.exec(location.search);
    if (test) return test[1];
    var parts = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: C.timeZone, year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    return parts.year + "-" + parts.month + "-" + parts.day;
  }
  C.grantStatus = function () {
    var g = C.whatsOn.grant, day;
    if (!g.enabled) return "off";
    if (!/^\d{4}-\d\d-\d\d$/.test(g.closesOn)) return "unknown";
    day = today();
    if (day > g.closesOn) return "off";
    if (g.opensOn && day < g.opensOn) return "soon";
    return "open";
  };
  C.applyStatus = function () {
    var status, w = C.whatsOn;
    try { status = C.grantStatus(); } catch (e) { status = "unknown"; }
    root.setAttribute("data-grant", status);
    root.classList.toggle("no-seed", !w.seedFund.enabled);
    root.classList.toggle("no-tinkergram", !w.tinkergram.enabled);
    root.classList.toggle("no-events", status === "off" && !w.seedFund.enabled && !w.tinkergram.enabled);
  };
  C.applyStatus();
})();
