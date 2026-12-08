# YoungPreneur product page — `/youngpreneur/`

The programme was renamed from **YoungPreneurAi** to **YoungPreneur** in December 2026, and the page moved
from `/youngpreneur-ai/` to `/youngpreneur/`. The old address (`/youngpreneur-ai/index.html`) is an instant
redirect stub: GitHub Pages cannot send a real 301, so it uses `location.replace` + meta refresh + a canonical
link. `/youngpreneur-ai/assets/voices/` stays because `/100-young-founders/` still plays those videos.
This page is separate from `/100-young-founders/`, which has its own application flow.

Files: `index.html` (all copy, prices, FAQ), `styles.css`, `config.js` (links, media, analytics settings,
the single place to edit), `app.js` (behaviour), `analytics.js` (consent + GTM events).

## Brand

- Colours: green `#005438`, yellow `#FDD20C`, white, black: the original YoungPreneur palette.
  The 100 Young Founders purple is not used on this page. Font: Gabarito.
- Logo: `assets/brand/youngpreneur-logo.svg`, the approved artwork, unchanged. Shown on white only,
  never narrower than 180 px, never stretched or recoloured.
- Share image: `assets/og-youngpreneur.png` (1200×630).

## Sections (in order)

1 Hero (identifier, "Cohort 5 Open | Age 11–18 Years", headline, explainer) + four highlight cards (`#benefits`) ·
2 Startup ideas from previous cohorts (`#projects`: Feva, then Nehan below, each a full-width video + story card) ·
2b "Real Words. Real Experiences." (`#reviews`: the previous site's five written reviews, verbatim, initial circles, endless right-to-left scroll that pauses on hover/focus/touch and stops for reduced motion) · 3 Programme format: the winding-road journey ·
4 What students gain · 5 Skills · 6 Tools and frameworks · 7 How mentoring works (`#mentoring`) ·
8 Led by mentors: Mubassir MK (`#mentors`) · 9 Pricing (two cards + WhatsApp help line) · 10 FAQ · 11 Final CTA.

## Offers and destinations

| Offer | Button | Destination |
| --- | --- | --- |
| General entry | "Build something →" (hero, `data-hero="build_something"`) | `/100-young-founders/`, same tab |
| Seven-Day Founder Experience, ~~₹2,000~~ ₹999 | "Start your 7-day experience" (`data-trial`) | `/100-young-founders/` (`config.bookingFormUrl`), same tab |
| Full YoungPreneur Programme, ~~₹40,000~~ ₹19,999 | "Apply for the full programme" in pricing (`data-full-wa`) | WhatsApp, official number, pre-filled message `config.fullProgramme.whatsappMessage` |
| Full YoungPreneur Programme | "Apply for YoungPreneur" (final section + mobile sticky bar) | `/100-young-founders/`, same tab (still `data-offer="full_programme"`, so `yp_full_programme_click` fires) |
| General questions | "WhatsApp us", "Chat with Us on WhatsApp" under pricing (`data-wa`) | WhatsApp, `config.contact.whatsappMessage` |

The ₹99 session is no longer offered. No refund, credit or instalment terms are shown; add them only once confirmed.

## Media

- Explainer: `assets/explainer/youngpreneur-explainer-720p.mp4` (approved final of 4 Dec 2026, re-encoded
  for the web) + `youngpreneur-explainer-en.vtt` captions. Loads only on tap. Its cover is the
  approved thumbnail of 8 Dec 2026 (`assets/explainer/thumbnail-*.webp`, resized from
  `YoungPreneur-thumbnail-1920x1080.png`).
- Student videos: `assets/voices/feva-idea.mp4`, `nehan-idea.mp4`. Covers `assets/covers/*-cover-v2-480/720.webp`
  are the supplied green "YoungPreneur Student" covers (Dec 2026), resized only. The videos sit inside the
  `#projects` cards; app.js dispatches their events on `#projects`, so analytics is unchanged.
- Journey characters: `assets/journey/journey-students.webp`, `journey-founders.webp`.

## Analytics

Consent first: GTM `GTM-5N65PMRQ` loads only after Accept; `ad_storage` stays denied.
Events (all `yp_*`, `page_name=youngpreneur_ai`, kept for continuity; `page_path=/youngpreneur/`):

| Event | When |
| --- | --- |
| `yp_page_view` | on load |
| `yp_hero_cta_click` | any hero button (`cta_name`: `build_something` / `full_programme`) |
| `yp_full_programme_click` | any ₹19,999 "Apply" button (`cta_location`: hero / pricing / final / sticky) |
| `yp_999_trial_click` | any ₹999 button (`cta_location`: pricing / final) |
| `yp_whatsapp_click` | any WhatsApp link (`offer_type`: full_programme / general) |
| `yp_video_play`, `yp_video_50`, `yp_video_complete` | explainer (`hero`), Feva / Nehan project videos (`student_voices`) |
| `yp_journey_phase_click`, `yp_journey_phase_view` | journey milestones (click/keyboard; scroll) |
| `yp_section_view` | each section ≥50 % visible for 1 s |
| `yp_faq_open`, `yp_scroll_depth` | FAQ opened; 25/50/75/90 % |

**URL dependency:** the GA4 event tag in GTM fires only where the page path matches `/youngpreneur-ai/`.
It must also match `/youngpreneur/` (e.g. regex `^/youngpreneur(-ai)?/?$`) before or when this page goes live,
or GA4 receives nothing from it. The same applies to the Looker report filter and the unpublished Meta workspace.

Local previews (localhost / 127.0.0.1) never load GTM, even after Accept; add `?ym_gtm=1` to test tags locally
on purpose. Clicks are interest, not applications or payments. Debug: add `?ym_debug=1` to the URL.
