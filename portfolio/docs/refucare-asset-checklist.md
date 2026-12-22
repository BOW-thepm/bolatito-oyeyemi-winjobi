# RefuCare case study: sources and open questions

Status: **open for the owner's review** (December 2026). The page opens from the carousels
and follows Property Boss in the next-project sequence, but it carries a draft notice and is
not indexed by search engines until Bolatito approves its content (`draftCaseStudies` in
`app/content/projects.ts`).

## Sources

- **Landing page (full resolution):** the owner's Figma export, `Desktop - Landing page.png`
  (1440 × 7750, supplied December 2026 in a ZIP that held only this file), kept as supplied
  in `app/assets/images/refucare/original/`.
- **Opening video:** `refucare/landing-page.mp4` (1440 × 900, 41 s, H.264, no sound, 1.5 MB)
  and its poster, made from the export by `scripts/refucare_presentation.py`: the export's own
  browser bar stays fixed while the page scrolls beneath it, resting on the hero and at the
  footer. Frames are only cropped from the export; nothing is redrawn. No separate video was
  supplied; the owner's own recording can replace this file.
- **Earlier screenshot:** the 372-pixel screenshot (`original/refucare-landing-page.webp`) and
  its copy (`landing-page.webp`) are kept but no longer shown.
- **Overview, challenge and approach:** the former portfolio's RefuCare entry
  (`src/data/projects.ts` at the repository root), wording kept. Its outcome line ("strong
  validation from target users", "significantly faster") is **not** used: no results or
  figures are claimed.
- **Mobile mockup:** the former portfolio's `public/lovable-uploads/refucare-hero.png`,
  re-encoded only. It is RefuCare's carousel card on the homepage and Projects page (owner
  direction) until she supplies a replacement, and the "On a phone" section of the case study.
- **Year and industry:** 2024, Healthcare, confirmed by the owner.
- **Role:** "UI/UX design", as Sajad Haidary's testimonial states it. His letter stays on the
  homepage's testimonial wall and is not repeated on the case study.

## The opening video

`app/components/case-study/CaseVideo.tsx`: shown whole at 16:10 (never cropped), muted and
looping, playing by itself only while on screen; play / pause and a seek bar over its lower
edge. With reduced motion it never starts by itself. The browser-frame tour
(`BrowserTour.tsx`, the `browserTour` block) is no longer used on the page and is kept for
reuse.

## Open questions for the owner

1. **Your own video:** if you have a recording of the live site, it can replace
   `landing-page.mp4` (same name, or update `refucare.ts`).
2. **A replacement thumbnail** for the carousels, when you have one.
3. **Is www.refucare.ca the live address?** The export's address bar shows it; the site did not
   answer from this environment.
4. **Role and scope:** what did you design (website, mobile web app, booking flows), with whom,
   and when?
5. **Process, research and outcomes:** none are stated; add only what you can confirm.
6. **Sajad Haidary's testimonial:** should it also appear on the case study?
