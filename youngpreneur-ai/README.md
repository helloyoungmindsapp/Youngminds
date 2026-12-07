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

1 Hero + approved explainer video · 2 Student projects (Feva, Nehan) · 3 Programme format ·
4 100-day journey (tabs) · 5 Outcomes · 6 Skills · 7 Mentorship · 8 Pitch Day & seed fund ·
9 Team · 10 Student voices + session reviews · 11 Pricing · 12 FAQ · 13 Final CTA.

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
  The old `assets/voices/*-cover.webp` (burned-in old name) are not used here but are still referenced by
  `/100-young-founders/`, so keep them.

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
| `yp_video_play`, `yp_video_50`, `yp_video_complete` | explainer (`hero`), student videos (`student_voices`), review videos (`reviews_slider`) |
| `yp_journey_phase_click`, `yp_journey_phase_view` | journey tabs |
| `yp_student_review_interaction` | review slider next / previous / scroll |
| `yp_section_view` | each section ≥50 % visible for 1 s |
| `yp_faq_open`, `yp_scroll_depth` | FAQ opened; 25/50/75/90 % |

`yp_99_session_click` was retired with the ₹99 offer. Clicks are interest, not applications or payments.
Debug: add `?ym_debug=1` to the URL.
