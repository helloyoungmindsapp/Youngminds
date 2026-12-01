/* =====================================================================
   Innovation School landing page — SINGLE PLACE TO EDIT PRICES, LINKS,
   MEDIA, IDs AND CONTENT THAT IS STILL WAITING FOR CONFIRMATION.

   Rule: only switch something on once it is confirmed. Nothing here may
   describe a student, result, credential, kit component or review that
   YoungMinds has not confirmed. "CONFIRM" items are listed in README.md.
   ===================================================================== */
window.IS_CONFIG = {
  /* true = show clearly labelled "content needed" slots on the LIVE site.
     Local previews (localhost / 127.0.0.1) always show them. Keep false.   */
  showContentPlaceholders: false,

  /* ---------------- DEMO PRICE (one place, used everywhere) ----------------
     Every element with data-demo-price on the page shows this value, and the
     WhatsApp booking message uses it. The same text is written in index.html
     so the page reads correctly without JavaScript; if the price changes,
     update it here AND search index.html for the old value (meta description,
     Open Graph text) — see README.md → "Changing the demo price".           */
  demo: {
    price: "₹199",
    durationMinutes: 60,
    format: "Live online",
    language: "Malayalam",
  },

  /* ---------------- PATH 1: ₹199 DEMO BOOKING (primary CTA) ----------------
     bookingUrl: paste the final booking page (Wise.live, payment page, form)
     here and EVERY [data-book] button switches to it. Empty = WhatsApp chat
     with the booking message below. Never use the YoungPreneurAi booking link.  */
  bookingUrl: "",
  bookingOpensInNewTab: true,
  bookingWhatsappMessage:
    "Hi YoungMinds! I'd like to book the {price} Innovation School demo session.\n\n" +
    "Child's grade:\n" +
    "Preferred day/time:",

  /* ---------------- PATH 2: WHATSAPP CONTACT (secondary CTA, footer) ----------------
     Official YoungMinds.app WhatsApp number — the one on youngminds.app, the
     ₹99 Startup Idea Session page and /youngpreneur-ai/. CONFIRM: the old
     proposal PDF printed 94978 40431; it is NOT used until confirmed.       */
  contact: {
    whatsappNumber: "919496040431",
    whatsappMessage: "Hi YoungMinds! I would like to know more about the Innovation School programme for my child.",
    // Enrolment enquiry button under the fees (data-wa-msg="fees")
    feesMessage: "Hi YoungMinds! I'm interested in enrolling my child in Innovation School. Please share the admission details.",
  },

  /* ---------------- LEGAL ----------------
     No Terms & Conditions page exists on youngminds.app yet (the homepage
     link points to "#"). Paste its URL here and the footer link appears.   */
  legal: { termsUrl: "" },

  /* ---------------- HERO: EXPLAINER VIDEO ----------------
     ASSET REQUIRED. Until src is set, the hero shows the poster illustration
     (labelled "Explainer video placeholder" on local previews only).
       src      "assets/hero/innovation-school-explainer.mp4" (H.264, ≤ 20 MB, 1–3 min)
       poster   "assets/hero/innovation-school-explainer.webp" (16:9 frame)
       captions optional .vtt subtitles
     Click to play, with controls, sound on, no autoplay.                    */
  explainerVideo: {
    src: "",
    poster: "",
    title: "How Innovation School works",
    duration: "",
    captions: "",
  },

  /* ---------------- DOMAINS AND TOOLS ----------------
     Breadth examples taken from the current Grade 8 plan (Innovation School
     Grade 8 curriculum, Oct 2026). CONFIRM per grade before publishing more.
     Deliberately NOT shown (on the handwritten list, not in the current plan):
     animation, digital design, data science.                                 */
  domains: [
    { key: "electronics", name: "Electronics & physical computing", tools: ["Microcontroller boards", "LEDs, buttons, buzzers"], tone: "yellow",
      icon: '<path d="M6 8h12v8H6zM9 8V5M12 8V5M15 8V5M9 16v3M12 16v3M15 16v3"/>' },
    { key: "sensors", name: "Sensors & measurement", tools: ["Light, distance, temperature"], tone: "blue",
      icon: '<circle cx="12" cy="12" r="3"/><path d="M6 6a8.5 8.5 0 000 12M18 6a8.5 8.5 0 010 12M8.8 8.8a4.5 4.5 0 000 6.4M15.2 8.8a4.5 4.5 0 010 6.4"/>' },
    { key: "robotics", name: "Robotics", tools: ["Servos", "Rover chassis"], tone: "coral",
      icon: '<rect x="6" y="8" width="12" height="9" rx="2"/><path d="M12 8V5M9 12h.01M15 12h.01M8 20v-3M16 20v-3"/>' },
    { key: "3d", name: "3D design & fabrication", tools: ["Tinkercad", "Cardboard prototyping"], tone: "mint",
      icon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>' },
    { key: "coding", name: "Block coding & Python", tools: ["Scratch / PictoBlox", "Python"], tone: "blue",
      icon: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>' },
    { key: "web_apps", name: "Web & app making", tools: ["Simple web pages", "MIT App Inventor"], tone: "yellow",
      icon: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10 18h4"/>' },
    { key: "iot", name: "Connected devices (IoT)", tools: ["Wi-Fi dashboards", "Sensor logging"], tone: "mint",
      icon: '<path d="M5 12.5a10 10 0 0114 0M8 15.5a5.5 5.5 0 018 0"/><circle cx="12" cy="18.5" r="1"/>' },
    { key: "ai", name: "AI & computer vision", tools: ["Image classifiers", "Guided GenAI tools"], tone: "coral",
      icon: '<path d="M12 4l1.8 4.6L18 10l-4.2 1.4L12 16l-1.8-4.6L6 10l4.2-1.4zM18 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>' },
  ],

  /* ---------------- HARDWARE KIT ----------------
     One picture only (parents need one message: the kit is included).
     photo: ASSET REQUIRED — a real, attractive kit photo (4:3). Until then the
     illustration assets/kit/kit-grade8.svg is shown, captioned as an illustration.  */
  kit: {
    photo: "",
    photoAlt: "",
    caption: "Illustration. Kit contents are matched to each grade.",
  },

  /* ---------------- STUDENT & PARENT PROOF ----------------
     Real, consented content only (written parent/guardian consent for minors).
       studentStories: { name, grade, title, summary, image, video, poster, consentConfirmed: true }
       testimonials:   { name, role, text }  or  { type: "video", name, role, src, poster }
     EMPTY = those blocks stay hidden on the live site (placeholders on previews). */
  studentStories: [],
  testimonials: [],

  /* ---------------- ANALYTICS ----------------
     Same GTM container as the other YoungMinds pages. Nothing loads until the
     visitor accepts cookies. See README.md → "Analytics" before switching on. */
  analytics: {
    gtmId: "GTM-5N65PMRQ",
    requireConsent: true, // keep true: the audience is children
    debug: false,         // or add ?ym_debug=1 to the URL
  },
};
