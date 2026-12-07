# YoungPreneur product page — `/youngpreneur-ai/`

The programme was renamed from **YoungPreneurAi** to **YoungPreneur** in December 2026.
The URL stays `/youngpreneur-ai/` (existing links, SEO, analytics history). The page is separate
from `/100-young-founders/`, which has its own application flow.

Files: `index.html` (all copy, prices, FAQ), `styles.css`, `config.js` (links, media, reviews, analytics
settings, the single place to edit), `app.js` (behaviour), `analytics.js` (consent + GTM events).

## Brand

- Logo: `assets/brand/youngpreneur-logo.svg`, the approved artwork from the brand book, copied unchanged
  (YoungMinds.app endorsement, arrow in the first "o"). Shown on white only, never narrower than 180 px,
  never stretched or recoloured.
- Colours: green `#005438`, yellow `#FDD20C`, white, black. Font: Gabarito.
- Share image: `assets/og-youngpreneur.png` (1200×630).

## Sections (in order)

1 Hero ("Cohort 5 Open · Age 11–18 Years", approved explainer) + four hook cards (`#benefits`, swipeable on
mobile) · 2 Startup ideas from previous cohorts (Feva, Nehan: their videos, covers and story) ·
3 Programme format: the interactive winding-road journey (carried over from the previous page, recoloured) ·
4 What students gain · 5 Skills (four categories) · 6 Tools and frameworks · 7 Led by mentors ·
8 Pricing (two cards) · 9 FAQ · 10 Final CTA.

The Startup Idea Session reviews slider was removed in the V2 brief (its videos stay under
`/startup-idea-session/`).

## Offers and destinations

| Offer | Button | Destination |
| --- | --- | --- |
| Full YoungPreneur Programme, ~~₹40,000~~ ₹19,999 | "Apply …" (`data-full-wa`) | WhatsApp, official number, pre-filled message `config.fullProgramme.whatsappMessage` |
| Seven-Day Founder Experience, ~~₹2,000~~ ₹999 | "Start your 7-day experience" (`data-trial`) | Google Form `config.bookingFormUrl` (temporary) |
| General questions | "WhatsApp us" (`data-wa`) | WhatsApp, `config.contact.whatsappMessage` |

The ₹99 session is no longer offered. No refund, credit or instalment terms are shown; add them only once confirmed.

## Media

- Explainer: `assets/explainer/youngpreneur-explainer-720p.mp4` (approved final of 4 Dec 2026, re-encoded
  for the web) + `youngpreneur-explainer-en.vtt` captions. Loads only on tap.
- Explainer stills (`assets/explainer/*-720/1280.webp`) are used as captioned illustrations where no real
  photo exists yet.
- Student videos: `assets/voices/feva-idea.mp4`, `nehan-idea.mp4`; stills in `assets/stills/`.
  Covers `assets/covers/*-cover-480/720.webp` are the approved covers cropped just above their
  burned-in "YoungPreneurAi Student" bar. The original `assets/voices/*-cover.webp` are still used by
  `/100-young-founders/`, so keep them.
- Journey characters: `assets/journey/journey-students.webp`, `journey-founders.webp`.

## Content placeholders

Elements marked `data-placeholder` say "Content needed: …". They show on local previews
(localhost / 127.0.0.1) or when `config.showContentPlaceholders` is true, and are hidden on the live site.
Replace each with real content, then delete the placeholder element.

## Analytics

Consent first: GTM `GTM-5N65PMRQ` loads only after Accept; `ad_storage` stays denied.
Events (all `yp_*`, `page_name=youngpreneur_ai`):

| Event | When |
| --- | --- |
| `yp_page_view` | on load |
| `yp_hero_cta_click` | any hero button (`cta_name`: `full_programme` / `explore_programme`) |
| `yp_full_programme_click` | any ₹19,999 "Apply" button (`cta_location`: hero / pricing / final / sticky) |
| `yp_999_trial_click` | any ₹999 button (`cta_location`: pricing / final) |
| `yp_whatsapp_click` | any WhatsApp link (`offer_type`: full_programme / general) |
| `yp_video_play`, `yp_video_50`, `yp_video_complete` | explainer (`hero`), Feva / Nehan project videos (`student_voices`) |
| `yp_journey_phase_click`, `yp_journey_phase_view` | journey milestones (click/keyboard; scroll) |
| `yp_section_view` | each section ≥50 % visible for 1 s |
| `yp_faq_open`, `yp_scroll_depth` | FAQ opened; 25/50/75/90 % |

`yp_99_session_click` was retired with the ₹99 offer; `yp_student_review_interaction` with the reviews slider.
Local previews (localhost / 127.0.0.1) never load GTM, even after Accept, so testing can't send data to
GA4; add `?ym_gtm=1` to test tags locally on purpose (the consent banner then appears as usual). Clicks are interest, not applications or payments.
Debug: add `?ym_debug=1` to the URL.
