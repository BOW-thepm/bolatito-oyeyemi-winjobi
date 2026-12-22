import landingVideo from "~/assets/images/refucare/landing-page.mp4";
import landingPoster from "~/assets/images/refucare/landing-page-poster.webp";
import mobileWeb from "~/assets/images/refucare/mobile-web.webp";
import type { CaseStudy } from "./types";

/**
 * RefuCare (DRAFT, awaiting the owner's approval, December 2026).
 *
 * Sources, and nothing else:
 * - The owner's full-page Figma export of the landing page, "Desktop - Landing page.png"
 *   (1440 x 7750, December 2026), kept as supplied in refucare/original/. The opening video is
 *   a scroll through it, top to footer, with only frames cropped from it
 *   (scripts/refucare_presentation.py). The section headings listed below are read from it.
 * - The former portfolio's RefuCare entry (src/data/projects.ts at the repository root):
 *   description, challenge, approach and tags, wording kept. Its outcome line ("strong
 *   validation", "significantly faster") is not used: no figures or results are claimed.
 * - The former portfolio's mobile mockup (public/lovable-uploads/refucare-hero.png), also
 *   RefuCare's carousel card until the owner supplies a replacement.
 * - Year and industry confirmed by the owner (2024, Healthcare). The role, "UI/UX design", is
 *   as Sajad Haidary's testimonial states it (content/testimonials.ts).
 *
 * Open questions: docs/refucare-asset-checklist.md.
 */
export const refucare: CaseStudy = {
  slug: "refucare",
  // RefuCare's own cyan, as used on its landing page.
  tone: "#4fbcd6",
  hero: {
    variant: "story",
    eyebrow: ["2024", "Healthcare"],
    summary:
      "Helping newcomers to Canada find, book and navigate clinics with ease, in an unfamiliar healthcare system.",
    // The landing page, scrolled from the hero to the footer: a recording made from the
    // owner's full-page Figma export (scripts/refucare_presentation.py).
    video: {
      src: landingVideo,
      poster: landingPoster,
      width: 1440,
      height: 900,
      label:
        "The RefuCare landing page in a browser, scrolling from the opening screen, “Find your way to care.”, through every section to the footer.",
    },
  },
  draft:
    "Draft for review: role, contribution, timeline and content are awaiting Bolatito's confirmation.",
  facts: [
    { label: "Year", value: "2024" },
    { label: "Industry", value: "Healthcare" },
    { label: "Platform", value: "Web, desktop and mobile" },
    { label: "Role", value: "UI/UX design" },
  ],
  sections: [
    {
      id: "overview",
      label: "Overview",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "RefuCare is a healthcare companion designed to simplify clinic discovery and appointment booking for newcomers navigating an unfamiliar healthcare system.",
            "It combines clear information architecture, accessible UI patterns and local-aware features to reduce friction and anxiety.",
          ],
        },
        { type: "tags", items: ["Healthcare", "UX/UI", "Accessibility", "Mobile web"] },
      ],
    },
    {
      id: "challenge",
      label: "The challenge",
      blocks: [
        {
          type: "statement",
          text: "Newcomers to Canada often struggle to understand how the healthcare system works, where to find clinics, and how to book appointments.",
        },
      ],
    },
    {
      id: "approach",
      label: "The approach",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "A mobile-first experience centred on quick clinic discovery, transparent information about services and walk-in policies, and simple booking flows.",
          ],
        },
      ],
    },
    {
      id: "landing-page",
      label: "The landing page",
      blocks: [
        { type: "prose", paragraphs: ["Its ten sections, in the order a visitor meets them:"] },
        {
          type: "bullets",
          items: [
            "Find your way to care.",
            "Start with what you need.",
            "A clearer path to care.",
            "Find the kind of care you need.",
            "Know the rules that can change from place to place.",
            "Because the hardest part is sometimes simply knowing where to begin.",
            "Useful answers for your first year in Canada.",
            "Healthcare feels different when you know your next step.",
            "Before you take the next step.",
            "Start with the care you need today.",
          ],
        },
      ],
    },
    {
      id: "mobile",
      label: "On a phone",
      blocks: [
        {
          type: "media",
          media: {
            src: mobileWeb,
            alt: "Two phones showing RefuCare in a mobile browser: the clinic finder and the home screen with appointment booking, emergency room and family doctor.",
            width: 1536,
            height: 1024,
          },
          caption: "The clinic finder and the home screen, in a mobile browser.",
        },
      ],
    },
  ],
};
