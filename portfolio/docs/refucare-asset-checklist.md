# RefuCare case study: sources and open questions

Status: **open for the owner's review** (December 2026). The page opens from the carousels
and follows Property Boss in the next-project sequence, but it carries a draft notice and is
not indexed by search engines until Bolatito approves its content (`draftCaseStudies` in
`app/content/projects.ts`).

## Sources

- **Landing page:** the owner's full-page screenshot of the RefuCare website (supplied
  December 2026), kept as supplied in `app/assets/images/refucare/original/`. The web copy
  only removes the screenshot's own browser bar (`scripts/refucare_presentation.py`), because
  the case study draws its own browser frame. The ten section headings listed on the page
  were read from this screenshot.
- **Overview, challenge and approach:** the former portfolio's RefuCare entry
  (`src/data/projects.ts` at the repository root), wording kept. Its outcome line ("strong
  validation from target users", "significantly faster") is **not** used: no results or
  figures are claimed.
- **Mobile mockup (opening image):** the former portfolio's
  `public/lovable-uploads/refucare-hero.png`, re-encoded only.
- **Year and industry:** 2024, Healthcare, confirmed by the owner.
- **Role:** "UI/UX design", as Sajad Haidary's testimonial states it. His letter stays on the
  homepage's testimonial wall and is not repeated on the case study.

## The browser-frame presentation

The landing page runs inside a browser frame (`app/components/case-study/BrowserTour.tsx`):
a real scrollable viewport that rests on the opening screen, scrolls by itself to the footer
and offers a replay. Visitors can scroll it themselves at any time, which pauses the tour; it
plays only while on screen and never starts by itself with reduced motion.

**Limitation:** the screenshot is 372 × 2000 pixels. Its headings can be read but its body
copy cannot, so the page is shown as an image rather than rebuilt in HTML (rebuilding it
would mean inventing its text). It is sharp on phones but soft in the larger desktop frame.
The live site (refucare.ca) did not answer from this environment.

## Open questions for the owner

1. **A full-resolution export** of the landing page (for example a Figma frame exported at
   1440 px wide, PNG or WebP, top to footer) would make the desktop frame sharp. Dropping it
   in place of `original/refucare-landing-page.webp` and rerunning the script is all it needs.
   With the page's copy, the page could also be rebuilt as live HTML inside the frame.
2. **Is refucare.ca the live address?** The frame shows it, as the screenshot's own address
   bar does.
3. **Role and scope:** what did you design (website, mobile web app, booking flows), with whom,
   and when?
4. **Process, research and outcomes:** none are stated; add only what you can confirm.
5. **Sajad Haidary's testimonial:** should it also appear on the case study?
