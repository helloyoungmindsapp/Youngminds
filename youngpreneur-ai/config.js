/* =====================================================================
   YoungPreneur product page (/youngpreneur-ai/) — SINGLE PLACE TO EDIT
   LINKS, PRICES, MEDIA AND CONTENT THAT IS STILL WAITING FOR CONFIRMATION.

   The programme was renamed from "YoungPreneurAi" to "YoungPreneur"
   (Dec 2026). The URL stays /youngpreneur-ai/ for existing links, SEO and
   analytics continuity.

   Rule: only switch something on once it is confirmed. Nothing here may
   describe a benefit, guarantee, refund term, instalment plan, credential
   or review that YoungMinds has not confirmed.
   ===================================================================== */
window.YP_CONFIG = {
  /* Placeholder slots (mentor profiles, project screenshots, student
     work photos, named templates) are clearly labelled "Content needed".
     They show on local previews (localhost / 127.0.0.1) or when this is
     true, and are hidden on the live site. Keep false on the live site.   */
  showContentPlaceholders: false,

  /* ---------------- SEVEN-DAY FOUNDER EXPERIENCE (₹999, was ₹2,000) ----------------
     TEMPORARY BOOKING FORM (since 22 Nov 2026): every ₹999 button opens this
     Google Form. The URL is also written in index.html (no-JS fallback).
     Click tracking: yp_999_trial_click (a click, not a form submission).
     No refund / credit terms are shown until confirmed.                     */
  bookingFormUrl: "https://forms.gle/kXyv9iSWpZmeNMRKA",

  /* ---------------- FULL YOUNGPRENEUR PROGRAMME (₹19,999, was ₹40,000) ----------------
     Every "Apply" button opens a WhatsApp chat with the official number
     (contact below) and this pre-filled message the visitor can edit.
     Also written in index.html for no-JS. Click tracking:
     yp_full_programme_click (a click, not a confirmed application).
     Prices are written in index.html (pricing cards + FAQ).                 */
  fullProgramme: {
    whatsappMessage:
      "Hi YoungMinds! I'm interested in joining the YoungPreneur 100-Day Full Programme (₹19,999). I'd like to know more about the enrolment process.",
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
