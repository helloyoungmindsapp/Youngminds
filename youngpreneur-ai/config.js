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
  /* Placeholder slots (mentor profiles, Pitch Day photos, project
     screenshots, parent reviews) are clearly labelled "Content needed".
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

  /* ---------------- REVIEWS ----------------
     programmeReviews: genuine YoungPreneur STUDENT or PARENT reviews
     (permission required; parent's permission for under-18s). EMPTY = none
     collected yet, so the parent slot shows only as a placeholder.
       { name: "", role: "Parent of a YoungPreneur student", text: "" }

     sessionReviews: genuine reviews from students who joined a YoungMinds
     Startup Idea Session (copied unedited from the old session page). They
     are labelled as session experiences — never as programme outcomes —
     and the discontinued session is not offered or priced anywhere.        */
  programmeReviews: [],

  sessionReviews: [
    { type: "video", src: "/startup-idea-session/videos/testimonial-2.mp4", poster: "/startup-idea-session/images/testimonial-2.webp", alt: "Student talking about their Startup Idea Session" },
    { type: "text", name: "Roshan", age: 17, text: "I struggled for a week with my startup idea, but this one-hour session gave me clarity. It was really useful, and I'm excited for the next session!" },
    { type: "text", name: "Labeeb", age: 16, text: "I never thought a simple problem I see every day could become a startup idea. It was something I had never really paid attention to before. This session helped me look at ordinary problems differently and discover an idea I could actually work on." },
    { type: "video", src: "/startup-idea-session/videos/testimonial-1.mp4", poster: "/startup-idea-session/images/testimonial-1.webp", alt: "Student's voice-note feedback about the Startup Idea Session" },
    { type: "text", name: "Sahal", age: 16, text: "It was a great experience! I learned how to turn small problems into solutions and think like a founder. Really insightful and inspiring." },
    { type: "text", name: "Harikrishnan", age: 16, text: "I had a few ideas, but I was stuck. After attending this session, I got more clarity and confidence to move forward!" },
    { type: "video", src: "/startup-idea-session/videos/testimonial-3.mp4", poster: "/startup-idea-session/images/testimonial-3.webp", alt: "Student's voice-note feedback about the Startup Idea Session" },
    { type: "text", name: "Muhammed Kareem", age: 17, role: "LinkedIn review", source: "linkedin",
      text:
        "An Inspiring Learning Experience with YOUNG MINDS APP!\n\n" +
        "The YOUNG MINDS APP session was a valuable experience that taught me how to transform unconventional (even illogical) ideas into creative innovations and meaningful initiatives.\n\n" +
        "It encouraged me to think beyond boundaries, develop an entrepreneurial mindset, and discover opportunities in unexpected places.\n\n" +
        "Excited to keep learning, innovating, and growing as a future entrepreneur!" },
  ],

  /* ---------------- ANALYTICS ----------------
     Same GTM container as the other YoungMinds pages. Nothing loads until
     the visitor accepts. Event names are unchanged (yp_*); see analytics.js. */
  analytics: {
    gtmId: "GTM-5N65PMRQ",
    requireConsent: true, // keep true: the audience is 11–18
    debug: false,         // or add ?ym_debug=1 to the URL
  },
};
