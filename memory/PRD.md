# Markaz Al Salam Academy — Prototype PRD

## Original Problem Statement
Build a 13-screen multi-screen prototype following an exact navigation flow spec, matching
uploaded HTML/PNG reference screens for the **Markaz Al Salam Academy / Al Salam Islamic
Center** brand (Serene Wisdom design system).

## User Choices Confirmed
- **Scope**: Frontend-only prototype (no FastAPI/Mongo backend).
- **Auth**: Mocked — any 6-digit OTP and any access code is accepted.
- **Content**: Realistic Islamic academy mock content (Qur'an, Hadith, Aqeedah, Manners).
- **Languages**: English + Arabic (RTL) with toggle.
- **Brand**: "Markaz Al Salam Academy" / "Al Salam Islamic Center" — `مركز السلام الإسلامي`.

## User Personas
- **Student** (e.g., Ahmed bin Rashid, ID `MAS-2048`) — primary learner browsing communities,
  resuming courses, attending live classes, taking memorisation tests.

## Architecture
- **React 19** + **React Router 7** for client-side routing across the 13 screens.
- **AppContext** holds language (en/ar) + mocked user state, persisted in localStorage.
- **TailwindCSS** customised with `brand-*` colour tokens (#DAECB8 green, #FAD8DF pink,
  #AEDBE1 blue, #F6D6C8 peach, #faf9fb / #F7FBFC surfaces).
- **Fonts**: Julius Sans One (display), Quicksand (body/UI), Noto Naskh Arabic (Arabic body).
- **No backend** — all data is in `/app/frontend/src/data/mockData.js`.

## Implemented Screens (May 26, 2026)
1. **/login** (01) — Split welcome card with phone input + WhatsApp green CTA.
2. **/otp** (02) — 6-box OTP, countdown timer, resend / contact support.
3. **/access-code** (03) — Shield icon, single text field, key flourish.
4. **/onboarding** (04) — 3-step indicator, language/name/gender/level form, interest pills.
5. **/communities** (05) — 2×2 grid of pastel community cards with progress bars.
6. **/invite-result** (06) — Community Invitation card with features grid + support banner.
7. **/dashboard** (07) — Dark-green Markaz header, live class hero, expandable communities.
8. **/my-courses** (08) — 2×2 grid of Resume-course cards with progress bars.
9. **/course/:id** (09) — Course hero with progress + collapsible learning path modules.
10. **/course/:id/lesson/:lessonId** (10) — Video player UI, materials list, prev/mark-complete.
11. **/course/:id/test/:testId** (12) — Memorisation submission with audio waveform + Arabic MCQ.
12. **/live-classes** (16) — Today's Live Class card + Upcoming list with join CTAs.
13. **/profile** (19) — Avatar, stats, enrolled communities, contact + logout panels.

## Test Coverage
- **Iteration 1** (`/app/test_reports/iteration_1.json`): **100% — 34/34 assertions passed**
  covering every xpath → target route mapping in the spec plus Arabic RTL toggle.
  Zero console errors across all 13 screens.

## Prioritised Backlog (Deferred — P1/P2)
- **P1**: Replace mocked nav with real auth (Twilio WhatsApp OTP, JWT or Emergent Google Auth).
- **P1**: Persist onboarding selections + enrolled communities to a FastAPI/Mongo backend.
- **P2**: Real video player (HLS), real audio waveform, real PDF preview for materials.
- **P2**: Notifications bell live data; calendar export for live classes.
- **P2**: Full Arabic content for every screen string (currently full coverage for primary copy,
  some secondary helper text falls back to English).
- **P2**: Mobile bottom-nav variant; reduce dashboard hero density on phones.

## Next Action Items
1. Approve current prototype look/feel and brand wording.
2. Decide if the next milestone is **real auth integration** or **backend data + persistence**.
3. Confirm final Arabic copy for testimonial / hero microcopy.
