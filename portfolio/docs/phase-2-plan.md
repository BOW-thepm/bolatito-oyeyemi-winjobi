# Phase 2 plan (revised)

The owner's revision supersedes the first Phase 2 homepage. The new site keeps about 80% of
the former portfolio's content and core experience and presents it in the new dark,
editorial visual system. Nothing is to be invented.

## Sources of truth

- Content: the former portfolio's components at the repository root (`src/components`):
  HeroSection, AboutSection, SkillBars, ToolsSection, ProjectsSection, TestimonialsSection,
  FaqSection, ContactSection, Footer. Carried over in `app/content/home.ts` and
  `app/content/profile.ts`.
- Projects: `app/content/projects.ts` (order, status, confirmed coming-soon details) and the
  case-study files in `app/content/case-studies/`.
- Images: the owner's portraits, the four MSC exports and the two testimonial photos.

## Step 1: revised homepage (for review)

| #   | Section            | Source                        | Presentation                                                                                                                                                                                                                                                            |
| --- | ------------------ | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0   | Splash screen      | BOW logo                      | Bow draws in, wordmark follows, the arrow is released as a beam of light, and the dark splits along it like a door. 2.5s, once per session; ends at once on any key, click, touch or wheel; brief still logo with reduced motion; pure CSS so it cannot block the site. |
| 1   | Hero               | HeroSection                   | Oversized "Product / _functional designer_", meta row, description, Start a project / View work, figures row, Scroll. Standing portrait on large screens.                                                                                                               |
| 2   | About              | AboutSection                  | Headline with italic emphasis, About / Education tabs, See more, Download résumé, See process. Seated portrait.                                                                                                                                                         |
| 3   | Skills & expertise | SkillBars                     | The six skills with level word, bar and number; bars fill on reveal.                                                                                                                                                                                                    |
| 4   | Toolkit            | ToolsSection                  | "Tools that shape the work.", the same 18 entries as a numbered editorial index.                                                                                                                                                                                        |
| 5   | Selected work      | ProjectsSection + projects.ts | Horizontal flex carousel: active panel opens wide with its visual, summary and link; the rest stay narrow. Buttons, numbered steps, ←/→, swipe and drag. Four case studies first, then four Coming Soon projects (not links).                                           |
| 6   | Testimonials       | TestimonialsSection           | One quote at a time, original wording and attribution, prev/next.                                                                                                                                                                                                       |
| 7   | FAQ                | FaqSection                    | The six questions and answers, single-open accordion.                                                                                                                                                                                                                   |
| 8   | Contact            | ContactSection                | "Have an idea? Let's build it.", email, social links.                                                                                                                                                                                                                   |

Shared across the site: header lockup (logo + full name), footer with the real logo (no
About link; Testimonials kept from the former footer; Back to top), smart cursor (fine
pointers only, adds to the native cursor: grows on links, "View" on case studies, "Soon" on
upcoming projects, "Drag" on the carousel), scroll reveals that respect reduced motion.

## Step 2: after homepage approval

- About page and Contact page brought in line with the homepage sections.
- Projects page: decide whether the circular ring stays there or the flex carousel is used.
- Case-study pages restyled to match, then Phase 3 (Bubblr) as planned.

## Waiting on the owner

- Hero figures "03 Years" and "10+ Projects": shown as written on the former site; please
  confirm they are current.
- Testimonial from "Amaka Obi, Product Manager, Fintech Startup": held back until confirmed
  genuine (no company named, no photo).
- Device mockups in `public/lovable-uploads` (PaydayHub, Cosmic Defender, Feetz, JeanGenie,
  RefuCare): their studio scenes look generated. Confirm whether they are approved project
  visuals before they are used.
- Readable copy and design exports for Bubblr, PaydayHub and Cosmic Defender.
- Confirmed categories and years for the four case studies.
