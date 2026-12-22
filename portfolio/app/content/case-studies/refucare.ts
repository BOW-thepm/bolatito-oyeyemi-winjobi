import landingPage from "~/assets/images/refucare/landing-page.webp";
import mobileWeb from "~/assets/images/refucare/mobile-web.webp";
import type { CaseStudy } from "./types";

/**
 * RefuCare (DRAFT, awaiting the owner's approval, December 2026).
 *
 * Sources, and nothing else:
 * - The owner's full-page screenshot of the RefuCare landing page (December 2026), shown
 *   inside the browser frame; only its own browser bar is removed
 *   (scripts/refucare_presentation.py). The section headings listed below are read from it.
 * - The former portfolio's RefuCare entry (src/data/projects.ts at the repository root):
 *   description, challenge, approach and tags, wording kept. Its outcome line ("strong
 *   validation", "significantly faster") is not used: no figures or results are claimed.
 * - The former portfolio's mobile mockup (public/lovable-uploads/refucare-hero.png).
 * - Year and industry confirmed by the owner (2024, Healthcare). The role, "UI/UX design", is
 *   as Sajad Haidary's testimonial states it (content/testimonials.ts).
 *
 * The screenshot is 372 pixels wide: its body copy cannot be read, so the page is not
 * rebuilt as HTML (that would mean inventing its text). Open questions:
 * docs/refucare-asset-checklist.md.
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
    album: [
      {
        shots: [
          {
            src: mobileWeb,
            alt: "RefuCare in a mobile browser on two phones: the clinic finder, with Book Now on each clinic, and the home screen, “New to Canada?”.",
            width: 1536,
            height: 1024,
            kind: "photo",
          },
        ],
      },
    ],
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
        {
          type: "browserTour",
          url: "refucare.ca",
          label: "The RefuCare landing page",
          image: {
            src: landingPage,
            alt: "The full RefuCare landing page, from the opening screen, “Find your way to care.”, to the footer.",
            width: 372,
            height: 1979,
          },
          caption:
            "The landing page from top to footer. Scroll inside the frame to explore it at your own pace.",
        },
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
  ],
};
