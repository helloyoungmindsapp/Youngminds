# Innovation School landing page — `/innovation-school/`

Static page (HTML + CSS + vanilla JS, no build step), same conventions as `/youngpreneur-ai/` and `/startup-idea-session/`.
Nothing outside this folder is changed except one entry in `/sitemap.xml`.

| File | What it is |
|---|---|
| `index.html` | 15 parts: header, hero (explainer video), highlight badges, illustrated journey, domains & tools, Quiet Status Beacon story, Design Thinking wheel, competitions + InnoFest, mentoring + hardware kit, proof, demo, fees, FAQ, final contact, footer |
| `styles.css` | YoungMinds foundations (Gabarito, 1200px container, ink borders + offset shadows, shared FAQ / consent / sticky CTA) with the Innovation School identity: blue `#3C52D6` foundation, yellow `#FED700` accent, coral `#F93F51` identity (`#D3283A` for white-text buttons, `#C21B2E` coral text), off-white `#FAFAF7`, charcoal `#171717`, soft yellow / blue / coral / mint backgrounds |
| `config.js` | **Everything to configure**: booking URL, WhatsApp messages, explainer video, domains, Design Thinking copy, kit inventory + hotspots, proof content, Terms URL, GTM |
| `app.js` | Price + CTA wiring, journey board, domains, Design Thinking wheel, kit hotspots, proof cards, menu, sticky CTA, reveals |
| `analytics.js` | Consent-first GTM loader (same as the other pages) + events |
| `assets/brand/` | `innovation-school-logo.svg` (original, untouched) and `innovation-school-logo-web.svg` (transparent copy: the two full-canvas background paths removed, viewBox trimmed to the wordmark; glyphs and colours unchanged) |
| `assets/journey2/` | 14 journey vignettes + the walking character (one consistent character) |
| `assets/beacon/`, `assets/dt2/`, `assets/hero/`, `assets/kit/kit-grade8.svg` | Beacon storyboard frame, Design Thinking artefacts, hero poster, Grade 8 kit illustration |
| `assets/mentor/` | Mubassir MK at NITI Aayog + workshop strip (real photos, cropped from the proposal PDF) |
| `assets/art-src/` | `build_journey_art.py` (current art), `build_og.py` (share image), `build_art.py` (art for the previous version) |

## The two conversion paths

| Path | Buttons | Destination now | Event |
|---|---|---|---|
| **Book a demo** (primary) | header, hero, demo section, final section, mobile sticky bar (`data-book`) | WhatsApp +91 94960 40431 with *"Hi YoungMinds! I'd like to book the Innovation School demo session. Child's grade: … Preferred day/time: …"* — or `config.bookingUrl` once a booking page exists | `demo_cta_clicked` |
| **Contact us on WhatsApp** (secondary) | final section, footer (`data-wa`) | WhatsApp +91 94960 40431 with *"Hi YoungMinds! I would like to know more about the Innovation School programme for my child."* — never the booking form | `whatsapp_contact_clicked` |

Both are WhatsApp today because no separate Innovation School booking page exists; they open different pre-filled messages and are tracked separately. The YoungPreneurAi Google Form is not used.

### Demo price
The page does not show a demo price, and must not describe the demo as free. The booking and payment process is unchanged.

## The journey (signature section)

One student (a girl with two hair buns, a blue hoodie with yellow drawstrings and a coral backpack; drawn by one function, so she stays consistent) walks a board-game road through 14 stops: **Welcome → 6 Tinkering stops → 6 Innovation stops → InnoFest**.
- **Desktop:** the board has four rows on a yellow (Tinkering) and blue (Innovation) landscape, with a phase gate at the turn. Scrolling walks her along the road; the road fills in coral behind her; each milestone illustration comes into colour as she reaches it; the phase key highlights the current phase; she hands over to the InnoFest scene at the end. Tap a stop to walk there. No pinning: it never traps scrolling.
- **Mobile:** a vertical road down the centre, with illustrations and labels alternating sides, phase banners, and the same student walking down.
- **Reduced motion / no JavaScript:** every milestone is shown in full colour, with no walking character.
- Stop text and positions are in `index.html` (`<li class="st" style="--x;--y">`, board units 1200 × 1130).

## Sections removed (vs the previous version)
Brand statement band, positioning block, grade explorer ("What They Build"), the long 24-week phase cards, the 8-item competition list with filters, the parent portfolio mock-up, the multi-card mentor section and repeated programme explanations.

## Media that needs replacing

| Slot | Now | Needed |
|---|---|---|
| Journey / beacon / DT illustrations | Original SVGs (replaceable by file name) | Optional approved artwork, or real photos of the Quiet Status Beacon build |
| Hardware kit (`config.kit.photo`) | Illustration of the Grade 8 kit | Real top-down kit photo (4:3), then adjust hotspot x / y |
| Competition logos | Typographic badges | Official logos, only with each organiser's permission |
| InnoFest | Illustration | Real InnoFest photos or video |
| Proof (`config.studentStories`, `config.testimonials`) | Hidden on the live site; placeholders on previews | Real student projects, parent testimonials and student videos (written parent consent) |
| Field photos (`assets/mentor/field-workshops-kerala.webp`) | Low-resolution crop from the PDF | Original full-resolution photos (and consent for the students visible) |

## Content requiring confirmation

1. **WhatsApp number**: the page uses the verified company number 94960 40431; the old proposal PDF printed 94978 40431.
2. **Demo price**: not shown on the page. The team shares it with parents when they book.
3. **"10+ projects"**: as instructed; earlier materials said "15+ builds". Confirm per grade.
4. **1:1 mentoring**: the current Grade 8 curriculum is 1:1, 60 minutes a week; the earlier proposal described cohorts of 10–15. The page shows 1:1 only. Confirm for all grades.
5. **Programme length and split**: the page says **1 year (~30 weeks)** and shows no phase lengths. The Grade 8 plan is 16 Tinkering + 8 Innovation weekly sessions with InnoFest in Week 24, plus a 30-week backbone with flex weeks. Confirm per grade how the remaining weeks are used before publishing phase lengths.
6. **Domains & tools**: shown as examples from the Grade 8 plan (electronics, sensors, robotics, 3D design, block coding + Python, web/apps, IoT, AI/computer vision). Animation, digital design and data science (from the handwritten list) are **not** shown because they're not in the current plan. Confirm the domains for other grades.
7. **Hardware kit**: hotspots list the Grade 8 kit (curriculum hardware table / invoice). Confirm the kits for Grades 3–7 and 9–12, and any delivery charges.
8. **Fees**: ₹21,500 (Grades 3–5) and ₹23,000 (Grades 6–9) "per programme", with instalments. Confirm they still apply with 1:1 mentoring. The page says Grades 3–12 on purpose: Grades 10–12 will be served by crash courses planned under Innovation School, so no fee is shown for them until those launch (decided 24 Dec 2026).
9. **Language**: Malayalam (from the proposal).
10. **Between-session "Field Missions"**: mentioned in the FAQ ("a short hands-on mission between sessions"), from the curriculum. Confirm expected time.
11. **Competitions shown**: ATL Marathon, Young Innovators Programme, School Youth Ideathon, Codeavour. Verify eligibility for each.
12. **InnoFest** schedule and YoungInnovator certification requirements.
13. **Mubassir MK credentials**: Certified Regional Mentor of Change (AIM · NITI Aayog); 1,000+ students coached.
14. **Beacon code sample**: from `D:\Youngminds\Innovation School\Do_Not_Disturb_Status_Beacon\…ino` (switches a red LED via ON/OFF). It's labelled as the project's version 1, not as a specific student's work.
15. **Terms & Conditions**: no page exists; the footer link appears once `config.legal.termsUrl` is set.

## Analytics

Same consent banner, consent key and GTM container (`GTM-5N65PMRQ`) as the other pages; nothing loads before **Accept**. All events carry `page_name: "innovation_school"`, `page_path`.

| Event | When | Parameters |
|---|---|---|
| `is_demo_cta_click` | any demo booking button | `cta_location` (header / hero / demo_section / final / mobile_sticky), `cta_text`, `destination_url` |
| `is_whatsapp_enrolment_click` | any WhatsApp contact / enrolment link | `cta_location` (fees_enrolment / final_contact / footer), `cta_text`, `destination_url` |
| `is_section_view` | Hero, Journey, Design Thinking, Beyond Programme, Mentorship, Hardware Kit, Real Learning, Pricing, FAQ (≥ 50 % visible for 1 s, once each) | `section_id`, `section_name`, `section_order` |
| `is_scroll_depth` | 25 / 50 / 75 / 90 % | `scroll_percentage` |
| `is_journey_phase_view` / `is_journey_phase_click` | phase reached on screen (once per phase) / journey stop tapped | `journey_phase` (start / tinkering / innovation / showcase), `phase_order`, `milestone_name` (click) |
| `is_design_thinking_stage_click` | stage clicked or chosen by keyboard; automatic wheel steps are never sent | `stage_name`, `stage_order`, `interaction` |
| `is_faq_open` | FAQ opened, once per question | `faq_question`, `faq_id` |
| also | `is_journey_start` / `_complete`, `is_domain_view`, `is_highlight_open`, `is_video_*` (only if a video is set) | |
| **not sent** | `is_demo_form_submit` (booking happens in WhatsApp, so a submission can't be verified), `is_pricing_card_interaction` (fee cards are static), `is_opportunity_card_click` (cards aren't links) | |

`destination_url` never includes the query string, so the pre-filled WhatsApp message is not sent. No names, phone numbers or form inputs are sent.
GTM: tags "GA4 - Google tag (innovation-school)" and "GA4 - Event - Innovation School (is_*)". Import file: `D:\startup-idea-sessionnalytics\gtm-import-innovation-school.json`.

A click is interest, not a booking.

### Switching on GA4 for this page (decisions for YoungMinds)

The live GTM container only fires on `/startup-idea-session/` and `/youngpreneur-ai/`. On `/innovation-school/`, GTM
loads after **Accept**, but **no tag fires, so nothing reaches GA4** (checked on the live site, 1 Dec 2026).

1. **Legal check first.** This page is for Grades 3–12 (about ages 8–18), younger than the other pages. The open DPDP
   under-18 review (due Feb 2027) applies, and a cookie-banner "Accept" is not verifiable parental consent. Get a
   lawyer's OK before step 3.
2. **Privacy policy.** Branch `feature/innovation-school-analytics` updates `/privacy-policy/` to cover this page.
   Changes: three pages instead of two, Innovation School measurement, ages "8 to 18, or their parents",
   Cookie settings available on all three pages, and the date. Deploy it **before** publishing GTM.
3. **GTM (`GTM-5N65PMRQ`)**: create a new workspace and make these changes:
   - **Google tag** (G-41KZ12WXRK): change the page-view trigger regex to
     `^/(startup-idea-session|youngpreneur-ai|innovation-school)/?$`.
   - **Data Layer Variables** (Version 2); add any that don't exist yet:
     `page_name`, `cta_location`, `destination`, `booking_channel`, `demo_price`, `section_id`, `section_name`,
     `section_order`, `scroll_percentage`, `journey_mode`, `phase_name`, `milestone_id`, `milestone_index`,
     `dt_stage`, `stage_index`, `domain`, `highlight`, `interaction`, `video_id`, `video_location`, `faq_id`.
   - **Trigger** "IS – events": Custom Event, event name (regex)
     `^(is_.*|demo_cta_clicked|whatsapp_contact_clicked)$`, with the condition Page Path matches RegEx
     `^/innovation-school/?$`.
   - **GA4 Event tag** "IS – GA4 events": event name `{{Event}}`, parameters = the variables above, firing on
     "IS – events".
   - Leave Meta Pixel paused, and keep ad storage denied.
4. **GA4**: register these as event-scoped custom dimensions, if they don't exist yet: `page_name`, `cta_location`,
   `phase_name`, `dt_stage`, `domain`, `faq_id`, `interaction`. Optionally mark `demo_cta_clicked` and
   `whatsapp_contact_clicked` as key events, labelled as clicks, not bookings.
5. **Test** in GTM Preview on `https://www.youngminds.app/innovation-school/?ym_debug=1`:
   - **Accept**: `page_view`, then one `demo_cta_clicked` per demo click and one `whatsapp_contact_clicked` per
     WhatsApp click, all visible in GA4 DebugView.
   - **Decline**: nothing loads.
   - **Cookie settings → Decline**: tracking stops.
   - The other two pages still report as before.
6. Publish the GTM version with a note ("v5: Innovation School").

## Local preview

```bash
python -m http.server 5175 --directory D:/youngminds-website
```

Open `http://localhost:5175/innovation-school/?ym_debug=1`.

## Post-build updates (25 Nov 2026)

1. **Hero**: copy and hierarchy from the proposal's red hero. "Your child on an international stage." (bold white), "This is possible." (yellow highlight), "Not someday. Before they turn 18." (bold white). The hero is now YoungMinds blue so the white type reads; the programme description is unchanged.
2. **Eyebrow**: GRADES 3–12 · 24 WEEKS · 1:1 PERSONALIZED MENTORING (yellow on blue, coral dot).
3. **Highlights**: the ₹199 badge is removed (the ₹199 CTA is unchanged); four cards remain.
4. **Roadmap**: two rows, 3 + 3 milestones. Tinkering: Explore technologies · Build different projects · Become a confident maker. Innovation: Discover a real problem · Build a solution · Test and improve. Plus Welcome and InnoFest. Titles only; the board is about half its previous height.
5. **"Version 1, in code" card**: removed completely.
6. **How it gets there (mobile)**: a vertical sequence with full 4:3 illustrations (no cropping) beside the text.
7. **Highlight cards**: tap / click to open, hover preview on mouse devices, Esc or tap outside to close, keyboard accessible (`aria-expanded`). Event: `is_highlight_open`.
8. **Design Thinking**: an automatic loop of five circular icons (heart, target, lightbulb, build, checklist), 3.5 s per stage with a timer ring, restarting after Test. Each stage has an icon, a name and one sentence. Pauses on hover / focus / off-screen and with a Pause button. No automatic movement with reduced motion. Visitors can pick a stage; only their picks are tracked.
9. **Competitions**: NASA Space Apps Challenge, Skill India competitions, ATL Marathon, Young Innovators Programme, School Youth Ideathon and Codeavour, with level tags (International / National / Kerala), InnoFest and a no-guarantee line.
10. **Mentorship**: "Personalised mentorship. Every step of the journey." — individual guidance, weekly live sessions, project feedback, independent thinking. Mubassir MK's name, photo and credentials are removed from this section (his photo file is no longer used on the page).
11. **Hardware kit**: one picture and one message: "Everything they need to start building." Hotspots and component descriptions are removed.
12. **Footer**: the same markup and CSS values as `/youngpreneur-ai/` (brand + links row, then copyright + cookie settings, `#f7faf8` background). YoungPreneurAi's footer has no social icons, so none are shown. The Terms link appears once `config.legal.termsUrl` is set.

### Added to "Content requiring confirmation"
- **Hero claims**: "Your child on an international stage. This is possible. Not someday. Before they turn 18." is aspirational copy from the proposal. Confirm you're comfortable with it (participation and selection are never guaranteed; the competitions section says so).
- **Duration** in the hero is now "1 year (~30 weeks)" (see the last section).
- **Skill India competitions**: confirm which competition(s) are meant (e.g. IndiaSkills) and eligibility for school students.
- **NASA Space Apps Challenge**: confirm local event participation and age rules.
- **Competition logos**: add official logos only with the organisers' permission (typographic badges until then).
- **Kit photo**: a real photo of the kit (config.kit.photo).

## Design & UX refinements (1 Dec 2026)

1. **Design Thinking**: a circular wheel (inline SVG) after the supplied DesignThinking reference. Five coloured arrow segments (Empathise yellow, Define coral-orange, Ideate pink, Prototype blue, Test green) run clockwise around a central "Design Thinking" circle. It advances every 3.5 s: the active segment lifts, its icon animates, a coral pathway arc travels round to it, and the caption below shows its name and one sentence. There are no visible controls (the pause button is removed). It pauses on hover / keyboard focus and off-screen. Visitors can tap or arrow-key between segments. With reduced motion it doesn't move on its own. The wheel stays circular on mobile.
2. **Mentoring + kit**: the cards align at the top. Mentor points are compact 2×2 pills, and the kit uses a simpler illustration (`assets/kit/kit-simple.svg`) in a fixed 176px frame with the caption inside it. Heights stay natural (no forced equal heights). The cards stack on mobile.
3. **Fees**: a "Hardware kit included" badge sits above both prices (₹21,500 / ₹23,000 unchanged).
4. **Journey finale**: InnoFest is now a milestone ("InnoFest showcase"). Below the road, "From their first build to the world stage." shows a rising ladder: Project demonstration → InnoFest (YoungMinds Innovation Showcase) → School & regional platforms → National competitions → International innovation challenges. The scene changes from InnoFest to the same student on an international stage (`assets/journey2/v14-world.svg`), with "Opportunities, not guarantees…". Event: `is_world_stage_view`.
5. **Beyond the programme**: one compact grid with InnoFest featured plus the six competitions as small labelled chips and a one-line disclaimer.
6. **Mobile length**: 14,478px → 11,809px at 375px wide (about 10,800 on the live site, where the proof placeholders are hidden). Achieved with tighter section padding and headings, 2-column domain tiles (tools hidden on mobile), a 2-column beacon storyboard (titles only), side-by-side fee cards, shorter supporting copy, a compact competition grid and tighter journey spacing.
7. **Journey pace**: the walk now spans the board height plus about 45% of a screen (medium pace), and the student follows the scroll with easing (no jumps). It never moves on its own, never pins, and works the same on desktop and mobile.

## Latest updates (1 Dec 2026, second round)

- **Hero**: the supporting sentence is now "24 weeks to turn curiosity into a real innovation project — built, tested and presented on stage." The old paragraph is removed from the hero; the meta description in `<head>` is unchanged SEO text.
- **World-stage block**: the "Opportunities, not guarantees…" line is removed. The competition section keeps its own one-line note.
- **Design Thinking**: circular wheel, automatic, no pause button (unchanged from the previous round).
- **Mentoring + kit**: shorter kit copy, the picture cropped to fill its frame. The cards are 380px vs 432px, top-aligned.
- **Pricing**: Junior / Senior are tap/click cards (hover preview on desktop). Selecting one lifts it and reveals a short description and a "Book a ₹199 demo" button (`demo_cta_clicked`, cta_location `fees_junior` / `fees_senior`). The kit badge and prices are unchanged. Event: `is_fee_card_open`.
- **Below pricing**: "Not sure which programme is right for your child?" with **Talk to us on WhatsApp** (official number; message from `config.contact.feesMessage`: "Hi YoungMinds! I would like to know more about Innovation School and the programme fees."). Event: `whatsapp_contact_clicked`, cta_location `fees_contact`.
- **The person behind Innovation School**: a dark profile card after mentoring + kit, using the new clear photo (`assets/mentor/mubassir-mk-profile.webp`, a 4:5 crop of `founders-mu.jpg`, no other edits). Shows only what youngminds.app already publishes: "Co-founder, YoungMinds.app", "Certified Regional Mentor of Change, AIM · NITI Aayog", his published quote and his LinkedIn. He is not shown as a student's mentor.
- **See it happening**: a real photo collage from `Downloads\Photo Ref` (robotics session with a mentor, classroom sticky-note ideation, mentor handing out materials, TinkerCamp group). WebP at 640 / 1200 px with `srcset`, lazy-loaded; originals are not altered. 3-column mosaic on desktop, 2-column stack on mobile.
- **Mobile**: fee cards stack as compact rows and the leader card uses a side photo (768px → 495px). Live mobile length is about 12,000px; the new leader card and photo collage add content that wasn't there before.
- **Removed** (no longer used): `assets/mentor/mubassir-mk-niti-aayog.webp`, `assets/mentor/field-workshops-kerala.webp`.
- **Photo consent**: the collage shows identifiable children. Confirm parental consent for publishing these photos.

## Founder card + pricing refinements (1 Dec 2026, third round)

- **Founder card**: shows the full, uncropped award photo (`assets/mentor/mubassir-mk-award-{800,1400}.webp`, resized from `founders-mu.jpg` with nothing else changed). The frame matches the photo's 2072:1312 shape, uses `object-fit: contain`, and sits in a wider left column. On mobile the photo is on top and the text below. "Connect on LinkedIn" is removed.
- **Pricing cards**: the "Book a ₹199 demo" buttons inside the Junior and Senior cards are removed (the `fees_junior`/`fees_senior` CTAs no longer exist). Tapping a card still shows its description. Every other ₹199 demo CTA is unchanged (header, hero, demo section, final, mobile sticky).
- **Below pricing**: the strip is now for enrolment: "Ready to enrol your child? Talk to our team about joining Innovation School." with **Enquire about enrolment on WhatsApp →**. It uses the official number; the message comes from `config.contact.feesMessage` ("Hi YoungMinds! I'm interested in enrolling my child in Innovation School. Please share the admission details."). Event: `whatsapp_contact_clicked`, cta_location `fees_enrolment` (was `fees_contact`).
- **Mobile pricing**: each card is now stacked vertically like desktop: grade, name, kit badge, price, "per programme", then "Tap to see details".
- **Removed** (no longer used): `assets/mentor/mubassir-mk-profile.webp` (the old portrait crop).

## Positioning: innovations over demonstrations (1 Dec 2026)

- **Journey finale**: the last stop is now **"A real innovation"** (`assets/journey2/v13-showcase.svg`). It shows her working beacon on display, a project board (problem, solution, tested) and judges listening. There is no InnoFest branding or event art.
- **Destination block**: "Innovations over demonstrations" / **Their Idea. Their Innovation. Their Stage.**, with "A working solution, tested with real people and ready to be presented on bigger platforms."
  - The ladder runs: a real problem, an original idea, a working prototype (highlighted), tested and improved, bigger platforms.
  - The art crossfades from her building the prototype (`v11-build.svg`) to presenting it to a judging panel and visitors (`v14-innovation-stage.svg`).
- **Beyond the programme**: there is no InnoFest card, and none of the opportunity cards is highlighted.
  - The six cards are identical apart from their left border colour (mint for Kerala, red for international, blue for national), in this order: YIP (Kerala · K-DISC · Government of Kerala), NASA Space Apps Challenge, Codeavour, Skill India Competitions, ATL Marathon, School Youth Ideathon.
  - The grid has 3 columns on desktop, 2 on tablet (≤1000px) and 1 on small phones (≤560px).
  - The eligibility disclaimer under the cards is removed.
- **Brand statement** (its own band after Beyond the programme, text only):
  - Text: "We don't prepare children / just to ~~demonstrate~~." (bold black, slightly smaller) then "We prepare them to / **create real innovations.**" (large, with the last line in `#ef3a5d`).
  - "demonstrate" alone is crossed out by a slightly angled `#ef3a5d` line through the middle of the word (`.strike::after`).
  - Styling: a lavender box (`#E9EAFB`) with the page's ink border and blue offset shadow.
  - It replaced "We turn curious minds into creators of real-world innovations." (deployed in 28fc9f2), which itself replaced an earlier wording.
- **Placeholder cards removed**: the local-preview "Content needed" cards (student project, parent testimonial, student video review) are gone completely.
  - That includes the `#proof-items` block, the `proof()` renderer in `app.js`, the `studentStories` / `testimonials` config and the card CSS.
  - "See it happening" keeps its real photo collage and caption.
  - To add approved student or parent content later, it needs a new block.
  - Official logos aren't used; add them only with permission.
- **Other InnoFest mentions**: the fees list now says "Innovation showcase", and the structured-data description and the analytics section name no longer mention InnoFest.
- **Approved red `#ef3a5d`** is used everywhere:
  - `--coral`, the button and text variables, and all generated art (`CORAL` in `build_journey_art.py`; all SVGs regenerated).
  - Button hover no longer darkens; it lifts the shadow instead.
  - White text on `#ef3a5d` is 3.86:1, below WCAG AA (4.5:1) for normal-size text.
  - The original logo file (`innovation-school-logo.svg`, not used on the page) is untouched.
- **Removed**: `v13-innofest.svg`, `v14-world.svg`.

## Funnel restructure (24 Dec 2026)
- **Page order:** hero + video + highlights → trust strip → example project → photos → journey → skills → domains with the tools strip → Design Thinking → opportunities → philosophy → mentoring + learning platform + kit → leadership → fees → demo → FAQ → final contact → footer.
- **Trust strip:** YoungMinds.app-wide figures, the same as the proof strip in `/youngpreneur/index.html`. Change both together. Never present them as Innovation School figures.
- **Tools and opportunities:** the 12 opportunity cards are informational, not partnerships.
- **Journey pace (replaces the earlier pace notes):** `plan()` in `app.js` works out the scroll points from the milestones' real positions, the sticky header and the phone booking bar, so the final stage is reached in view before the Skills heading. `is_journey_complete` fires only when the visitor scrolled or tapped there and the final stage is at least 80 % visible.
- **Header:** five links on every screen size: What They Learn (`#skills`; stays highlighted through `#domains` and `#learn`), Opportunities, Mentoring & Kit, Fees, FAQs. The project and journey sections keep their ids but have no header link.
- **Analytics:** new `section_id` values `trust_indicators`, `skills`, `tools` and `learning_platform` on the existing `is_section_view` event. Existing IDs and names are unchanged, but `section_order` is the page position, so its values change from this release. Report by `section_name`. No GTM or GA4 change is needed.
- **Skills accordion:** illustration on the left, four categories on the right. Thinking is open on load; one opens at a time and the illustration follows it. Every category opens to the same height, so the page never moves. Event: `is_skill_card_open` (once per category, only when the visitor opens it).
- **Tools strip:** six original logos inside `#domains`, not interactive. It keeps `id="tools"`, so old links and the `tools` section view still work.
- **Removed:** the "Innovations over demonstrations" stage block and its `is_world_stage_view` event. Its artwork (`v14-innovation-stage.svg`) is kept but not used.

## White header and hero (25 December 2026)

- **Header and hero are white**; the sections below keep their colours. Hero order: eyebrow, grade and duration tags, headline, support line, video, caption, buttons, highlights. A pale coral ring sits behind the top-right corner (CSS only). This replaces the earlier blue two-column hero notes above.
- **Logo:** the header uses `assets/brand/innovation-school-logo-light-bg.svg` (black, coral, yellow). The original logo files are unchanged.
- **Explainer video:** set `explainerVideo.src` in `config.js`; the player appears in the same frame with no layout change. Until then only the illustration shows, and the "placeholder" label (and its `showContentPlaceholders` switch) no longer exists.
- **Navigation:** hover and active links show a coral bar under dark text, because coral text that small is hard to read on white.

## Duration and demo price (25 December 2026)

- **Duration:** the hero badge says "1 year (~30 weeks)". It replaces the 24-week figure in the dated notes above.
- **Demo price removed** from every button, the demo section, FAQ, WhatsApp message, search and share descriptions, and the share image. `data-demo-price` and `config.demo.price` no longer exist.
- **Analytics:** event names and IDs are unchanged. The `cta_text` and `faq_question` values follow the visible wording, so report by `cta_location` and `faq_id`.

## Outcome cards and philosophy (28 December 2026)

- **Hero:** no eyebrow, grade or duration badges. "international stage" has a yellow half-height marker. Grades and duration are now in the Fees introduction.
- **Four outcome cards** (`#outcomes`) replace the highlight badges. Text only: no links or buttons. `is_highlight_open` no longer fires, because the badges are gone.
- **Order:** hero and cards, trust strip, philosophy statement (no heading), then the rest of the page as before.
- **Journey:** "Ideate It." and "Prototype It." added to the phase labels.

## Explainer film (29 December 2026)

- **Film:** the approved final film (93.5 s), website version, 1080p, in `assets/explainer/`. It is an exact copy of `InnovationSchool-Website-1080p-SMALLER.mp4` from delivery package V1. It loads only after a tap on play.
- **Cover:** `innovation-school-explainer-thumbnail.webp`, designed from the film's own stage artwork (1:25) with its closing line in the film's lettering (Kalam). The earlier covers (`innovation-school-explainer-cover.webp`, `assets/hero/hero-poster.svg`) are kept but not used.
- **Subtitles and captions with sounds** can be switched on in the player (`explainerVideo.tracks` in `config.js`). Both are off by default.
- **No download option:** the player hides the download button and the right-click menu. This discourages saving; it cannot fully prevent it.
- **Analytics:** the existing `is_video_play`, `is_video_50` and `is_video_complete` events now fire, with `video_id` "explainer".

## File versions (29 December 2026)

- `index.html` loads `styles.css`, `config.js`, `app.js` and `analytics.js` with `?v=…`. **Change the value whenever that file changes**, so returning visitors never get the new page with an old saved stylesheet or script. The value is the first 8 characters of the file's SHA-256.

## Three programmes and kit option (29 December 2026)

- **Fees:** ₹17,500 programme fee for every level, shown with ₹20,000 crossed out. This replaces the fees in the dated notes above.
- **Kit option:** a checkbox on each card, ticked at first, updates the total. Junior (Grades 3–5) ₹4,500, Senior (Grades 6–8) ₹6,000, Pro a customised kit with its price on request. Prices are in `index.html` (`data-fee`, `data-kit`, the visible text and the FAQ answer).
- **Wording:** "Hardware kit included" is gone from the kit section, FAQ and search description, because the kit is now optional.
- **Founder card:** "Founder & CEO, YoungMinds.app".

## New logo (31 December 2026)

- **Logo:** `assets/brand/innovation-school-logo-2026.svg`, exactly as supplied, in the header and on the share image (its top bar is now white). Its own red and yellow stay as supplied; the page colours are unchanged. The earlier logo files are kept but not used.

## Name and film update (31 December 2026)

- **Name:** written as one word, "InnovationSchool", everywhere on the page, in the page title and share text, and in the WhatsApp messages. Analytics names and IDs are unchanged, so reports stay continuous.
- **Film:** `innovationschool-explainer-1080p-v2.mp4`, an exact copy of the website film in delivery package V2. Only the end card changed (new logo). It replaces the V1 film.

## Footer (31 December 2026)

- **Footer:** same layout as the YoungPreneur footer: product logo and one-line description on the left, links on the right, then the copyright line. The trademark notice stays below it.
