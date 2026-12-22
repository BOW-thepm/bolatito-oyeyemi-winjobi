# Project instructions: portfolio rebuild

The portfolio is being rebuilt in `portfolio/` (see `portfolio/README.md`). The legacy
Lovable site at the repository root stays in place and keeps serving production until the
owner approves the replacement.

## Strict development rules (approval document, section 14)

- Work exclusively on `portfolio-redesign`.
- Never commit directly to `main`.
- Never overwrite the production website.
- Do not delete the original application before the replacement is approved.
- Do not publish unfinished work to production.
- Keep implementation changes organised and reviewable.
- Report technical blockers before making architectural compromises.
- Do not silently change approved design decisions.
- Do not invent project content or assets.
- Do not replace the circular carousel with a conventional grid.
  (Owner revision: the homepage's Selected Body of Work uses a horizontal flex carousel
  instead of the circular one. Neither may become a vertical list or static grid.)

## Phases and approval checkpoints

1. Foundation (done)
2. Design approval: homepage, Projects carousel (now the FlexCarousel), reusable
   case-study layout
3. Bubblr case study
4. PaydayHub, Cosmic Defender, MSC
5. Home, Projects, About (the Contact page was folded into the homepage)
6. QA

Do not start a phase, or skip an approval checkpoint, without the owner's explicit
approval.

## Phase 2 requirements: header and footer branding

- **Header:** the real BOW logo (`portfolio/public/brand/bow-logo.svg`, same file as the
  legacy `public/bow-logo.svg`) with the full name "Bolatito Oyeyemi Winjobi" **beside** it,
  not underneath, as one cohesive lockup. Balanced proportions, alignment and spacing. The
  name must be legible without overwhelming the navigation. Adapt the spacing on mobile but
  keep the identity. Never replace the logo with typed text.
- **Footer:** remove the plain-text "BOW." and use the real logo with original proportions
  and colours and generous whitespace. Owner revision: a moderate signature size (40px
  tall, 48px from md), not the dominant element of the footer. Never stretch, distort or
  recreate it with text. Keep the footer's information hierarchy balanced around it.
- **Consistency:** the same header and footer on Home, Projects, About, Contact and every
  case study.
- **Asset note:** the logo is a vector trace of `public/bow-logo.png` (1732×548). Both files
  show stepped edges at large sizes. Ask the owner for a clean source file before showing
  the footer logo larger than about 100px tall.

## Phase 2 revision (owner direction)

- Preserve about 80% of the former portfolio's content (repository root, `src/components`):
  Hero, About, Skills & expertise, Toolkit, Selected work, Testimonials, FAQ, Contact.
  Keep its wording; only minor adjustments (noted in `portfolio/app/content/home.ts`).
- **Editorial hero** (owner direction, December 2026, replacing the former typographic hero):
  Instrument Serif headline, regular and italic, "Product [portrait] Designer" (dominant) and
  "based in [Lagos] Lagos", with two matching rounded frames (subtle purple border) set inside
  the lines of type. Both frames use the owner's own photographs, as supplied
  (`assets/images/hero/Copper-Haired Woman in Green Polo.webp` and
  `assets/images/hero/image(20261222-214817).webp`, Lagos at night), cropped with
  `object-fit: cover` (face and chin kept whole; bridge, lights and reflections kept). Never
  replace them with AI or stock images. Thin strokes that stop at
  chosen points, crosshairs, corner marks and one purple segment; no full grid. Keep the meta
  row, availability, tagline, two actions and figures row.
- **Selected work uses the React Bits `FlexCarousel` (JS + CSS, `ogl`) exactly as supplied
  by the owner**, not a recreation. It keeps the liquid-glass bending, card movement, drag,
  click-to-focus, captions and counter, with a non-WebGL fallback, keyboard and
  screen-reader access, reduced-motion support and no rendering while off screen.
  Owner's config (keep exactly): `preset="liquid" intro="rise" cardHeight={0.5} gap={12}
squeeze={0.2} focusOnClick captions` in a 100% × 560px box. The source files in
  `app/components/react-bits/FlexCarousel/` must not be edited (they are excluded from
  Prettier); the portfolio wrapper is `app/components/project/WorkFlexCarousel.tsx`.
  Coming-soon projects never open the focus view or navigate. Card images
  (`scripts/render-carousel-covers.mjs`): each project's name appears once, inside its card
  (MSC shown as "MSC"); Bubblr, PaydayHub and Property Boss use the owner's approved images as
  supplied (`bubblr/TV - 1(1).webp`, `paydayhub/paydayhub-thumbnail.webp`,
  `property-boss/property-boss-devices-in-cinematic-rocks.webp`, shown whole; Property Boss stays
  opens its case study, open for the owner's review), MSC a crop of its genuine export, all others owner-approved text-led covers. Under the card (owner revision): project
  name · year (`cardCaption()`), e.g. "Bubblr · 2026"; the name alone while the year is
  unconfirmed. The Projects page uses the same carousel
  (owner revision: it replaces the circular ring).
- Splash screen once per session, with a reduced-motion alternative, never blocking the site.
- Testimonials (owner revision, December 2026): "Kind words / Letters from collaborators", a
  wall of digital envelopes (`app/components/testimonials/TestimonialWall.tsx`, reusable,
  data-driven): rounded folders with a dark sculpted front panel over an accent gradient, the
  letter sliding up from behind it, two per row on desktop. Never paper, stamps or postal
  envelopes, and never a slider, carousel or plain card grid. Letters live in
  `app/content/testimonials.ts`, verbatim (paragraphs as supplied); `testimonialsFor(slug)` gives
  a project's letters (the `testimonials` case-study block shows them). Nnamdi Chidozie Nna's letter
  is about Property Boss but, by owner direction, appears only on the homepage wall, not on
  the case study. Hover opens with a mouse; tap, click, Enter or Space keeps one open; Escape
  closes; every quote stays readable by screen readers.
- Services (owner revision, December 2026) replaces Skills & expertise: no scores, bars or
  levels. Section **(02)**, after About (01), introduced like the other sections. Five numbered
  services in the original editorial row design (owner revision: number, title and description
  on the left, the work shown whole on the right, rules between rows; no boxed cards and no
  "View [project]" links), in `app/components/home/Services.tsx`, copy in `home.ts`. Each shows
  genuine portfolio work (Bubblr, PaydayHub, MSC; the design-system panel is set from Bubblr's
  documented tokens). On larger screens the rows stack as the page scrolls (sticky, each
  settling a tab below the last, earlier ones receding); on phones, short screens and with
  reduced motion they are a plain list. Section order: About 01, Services 02, Toolkit 03, Selected work 04,
  Testimonials 05, FAQ 06, Contact 07.
- Smart cursor: fine pointers only, never replaces the native cursor.
- Header: Home and Projects only. Footer: no About link.
- Contact: the homepage's closing section only (heading, copy, email, Start a
  conversation; no social links). The standalone `/contact` page was removed and redirects
  to `/#contact`.
- About section: owner's editorial layout, no portrait (numbered About / Education list on
  the left, the original text on the right, with See more / See less for the rest).
- The full revised plan is in `portfolio/docs/phase-2-plan.md`.

## Phase 3: Bubblr (owner direction)

- The owner's screens in `portfolio/app/assets/images/bubblr/` are the final product and the
  authority for features and navigation (creators, spaces, Home / Explore / Search / Profile,
  video and reactions, parental control). Never edit those originals; web copies come from
  `portfolio/scripts/bubblr_presentation.py` (the guardian email is removed in the copies).
  The original page's own exports (album screens, transparent Brand Design phone and Parental
  Control hand) are in `bubblr/original-page/`, also never edited.
- `bubblr/TV - 1(1).webp` is the owner-approved artwork: Bubblr's carousel card and fallback
  cover. Use it exactly as supplied: never re-encode, crop, recolour or recreate it, and always
  show it whole. (Owner revision: it is no longer the case-study opening.)
- **Source of truth (owner revision, December 2026):** the original Bubblr case-study page
  (AppDeploy), supplied as screenshots. Its sections, labels, copy, metadata, colour values and
  image order are reproduced verbatim in `app/content/case-studies/bubblr.ts`; never paraphrase,
  rename or add. Order: overview (2026 • Social Media, bubblr, intro, View prototype, hero photo,
  Year / Platform / Category / Scope), Brand Design, Problem Statement, Target Audience, Design
  System, Splash and Onboarding, Home page, Explore page, Profile, bubblr Impact & Solution, then
  Next project MSC · 2026. Bubblr's details are owner-confirmed and shown on its page. Albums
  keep the original slides (onboarding 01–04, Home 01–03, Explore 01–03) and per-slide captions;
  only Home advances by itself (pausable, still under reduced motion). View prototype links to
  the original Figma prototype.
- Bubblr has its own component (`app/components/case-study/bubblr/`) inside the shared
  framework: Cosmic Defender's immersive opening, the shared details row, section navigation
  and section labels. Other case studies keep the shared layout. Missing visuals are omitted,
  never replaced by placeholders.
- Copy changes and open questions: `portfolio/docs/bubblr-asset-checklist.md`.

## Content and assets

- Project data lives only in `portfolio/app/content/projects.ts`.
- Case-study categories and years are **unconfirmed**, except Bubblr's (2026, Social Media,
  confirmed by the owner; shown in the carousel caption and on Bubblr's own page). Keep them `status: "unconfirmed"`
  and hidden (`displayMeta()` returns null) until the owner confirms them. Never present
  them as verified facts.
- Confirmed coming-soon details: Todo++ (Product Design / Hardware, 2024), JeanGenie
  (Fashion / Ecommerce, 2024), Feetz (E-commerce, 2025). RefuCare (Healthcare, 2024) and
  Property Boss (Real Estate, 2026; the ninth project, added by the owner) are now case studies
  open for review.
  Coming-soon cards show only cover, name, category, year and a Coming Soon badge. They are
  not clickable, have no descriptions, and use typography-led covers.
- Next-project sequence: Bubblr → MSC → Cosmic Defender → PaydayHub → Property Boss → RefuCare →
  Bubblr.
- Property Boss case study is **open for the owner's review** (owner direction, December 2026):
  it opens from the carousel and is in the next-project sequence, but its content is unconfirmed
  (`draftCaseStudies` in `projects.ts`), so the page keeps a draft notice and noindex until she
  approves it. Content:
  `app/content/case-studies/property-boss.ts`, from the live product (propboss-web.vercel.app);
  captures in `app/assets/images/property-boss/live-site/`; open questions in
  `portfolio/docs/property-boss-asset-checklist.md`. No invented role, research or outcomes.
- RefuCare case study is **open for the owner's review** (owner direction, December 2026), like
  Property Boss: draft notice and noindex until she approves it (`draftCaseStudies`). Content:
  `app/content/case-studies/refucare.ts`, from the former portfolio's RefuCare entry (no outcome
  claims) and the owner's full-page Figma export (`refucare/original/Desktop - Landing page.png`,
  never edited). Its opening is the landing-page video (owner direction; `CaseVideo.tsx`: shown
  whole, muted, looping, play / pause and seek, plays only on screen, no autoplay with reduced
  motion), a scroll through that export made by `scripts/refucare_presentation.py`; the owner's
  own recording may replace it. Its carousel card is the case study's mobile mockup
  (`refucare/mobile-web.webp`) until she supplies a replacement. Open questions:
  `portfolio/docs/refucare-asset-checklist.md`.
- Typography (owner revision, December 2026): section headings, leads and case-study type were
  reduced slightly (`styles/tokens.css` and the home sections); the hero headline keeps its size.
- Text: keep it short (owner direction, December 2026). Proposed cuts to the verbatim Bubblr, MSC
  and PaydayHub pages wait for approval in `portfolio/docs/content-reduction-proposal.md`.
- No Lovable-hosted asset paths, no AI-generated imagery, no fabricated interfaces or
  screenshots, and no invented outcomes, metrics or testimonials.

## Checks before committing (run in `portfolio/`)

`npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test`, `npm run test:e2e`
