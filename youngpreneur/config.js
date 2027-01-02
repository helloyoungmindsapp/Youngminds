/* =====================================================================
   YoungPreneur product page (/youngpreneur/) — SINGLE PLACE TO EDIT
   LINKS, PRICES AND MEDIA.

   The programme was renamed from "YoungPreneurAi" to "YoungPreneur"
   (Dec 2026) and moved from /youngpreneur-ai/ to /youngpreneur/; the old
   address redirects here.

   Rule: only switch something on once it is confirmed. Nothing here may
   describe a benefit, guarantee, refund term, instalment plan, credential
   or review that YoungMinds has not confirmed.
   ===================================================================== */
window.YP_CONFIG = {
  /* ---------------- SEVEN-DAY FOUNDER EXPERIENCE (₹999, was ₹2,000) ----------------
     Since Jan 2027 every ₹999 button scrolls to the application form on this
     page (#apply), and the application records that the visitor came from a
     ₹999 button. It replaced /100-young-founders/, whose campaign has ended.
     The link is also written in index.html.
     Click tracking: yp_999_trial_click (a click, not an application).
     No refund / credit terms are shown until confirmed.                     */
  bookingFormUrl: "#apply",

  /* ---------------- FULL YOUNGPRENEUR PROGRAMME (₹19,999, was ₹40,000) ----------------
     The pricing "Apply for the full programme" button opens a WhatsApp chat with the official number
     (contact below) and this pre-filled message the visitor can edit.
     Also written in index.html for no-JS. Click tracking:
     yp_full_programme_click (a click, not a confirmed application).
     Prices are written in index.html (pricing cards + FAQ).                 */
  fullProgramme: {
    whatsappMessage:
      "Hi YoungMinds! I'm interested in joining the YoungPreneur 100-Day Full Programme (₹19,999). I'd like to know more about the enrolment process.",
  },

  /* ---------------- APPLICATION FORM (#apply, apply.js) ----------------
     endpoint: the YoungPreneur Google Apps Script web app. It writes to the private
     spreadsheet "YoungPreneur – Application Responses 2027". The URL is not a secret:
     it can only add a validated application, never read one.
     consentVersion: change it together with the consent text in apply.js AND
     APP.consentVersion in the Apps Script.                                         */
  application: {
    endpoint: "https://script.google.com/macros/s/AKfycbyjDzg5YDC4O9-RutTqdfh2EeWuN6CXcDHU-TgDVo93yW9e7xXeYDf8B0OqHQu2oq7tFg/exec",
    consentVersion: "YP-CONSENT-2027-01-v1",
  },

  contact: {
    whatsappNumber: "919496040431",
    whatsappMessage: "Hi YoungMinds! I have a question about YoungPreneur.",
  },

  /* ---------------- HERO: APPROVED EXPLAINER VIDEO ----------------
     "YoungPreneur-web-1080p30-clean.mp4", approved as final on 4 Dec 2026
     (youngpreneur-explainer/out/final/FINAL-2026-12-04), re-encoded for the
     web at 1280×720 (picture and sound otherwise unchanged). Captions: the
     approved 25-cue SRT converted to WebVTT. Loads only when the visitor
     taps play.                                                              */
  explainerVideo: {
    src: "assets/explainer/youngpreneur-explainer-720p.mp4",
    captions: "assets/explainer/youngpreneur-explainer-en.vtt",
  },

  /* ---------------- ANALYTICS ----------------
     Same GTM container as the other YoungMinds pages. Nothing loads until
     the visitor accepts. Event names are unchanged (yp_*); see analytics.js. */
  analytics: {
    gtmId: "GTM-5N65PMRQ",
    requireConsent: true, // keep true: the audience is 11–18
    debug: false,         // or add ?ym_debug=1 to the URL
  },
};
