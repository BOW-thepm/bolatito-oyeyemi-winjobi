import type { CaseStudy } from "./types";

/**
 * Copy: summary, challenge and solution verbatim from the legacy projects.ts; the two section
 * headings are the ones legible in the PaydayHub reference. The repo's outcome line and the
 * reference's 10,000+ / 15% figures are left out until confirmed. No genuine PaydayHub
 * screens are in the repository, so image positions are labelled pending frames.
 */
export const paydayhub: CaseStudy = {
  slug: "paydayhub",
  tone: "#5b8def",
  draft:
    "Design preview. PaydayHub uses the short description from the current site until the copy from your PaydayHub reference is supplied in readable form. Image frames show where the product screens will go.",
  hero: {
    variant: "editorial",
    summary:
      "PaydayHub is a fintech loan platform designed to simplify access to credit. The experience combines a clean, trustworthy interface with a streamlined application flow, helping users understand loan options, check eligibility, and apply with confidence.",
    media: { pending: "Desktop dashboard", ratio: "wide" },
  },
  facts: [
    { label: "Platform", value: "Mobile & Desktop" },
    { label: "Disciplines", value: "Web Design · UX/UI" },
  ],
  sections: [
    {
      id: "product",
      label: "The product",
      blocks: [
        {
          type: "statement",
          text: "A fintech loan platform that makes applying for low-interest loans fast, transparent, and accessible.",
        },
      ],
    },
    {
      id: "challenge",
      label: "The challenge",
      blocks: [
        {
          type: "split",
          heading: "Borrowing is a high-consideration experience.",
          paragraphs: [
            "Loan applications often feel intimidating or opaque, leaving users uncertain about rates, eligibility, and timelines.",
          ],
        },
      ],
    },
    {
      id: "clarity",
      label: "Solution",
      blocks: [
        {
          type: "split",
          heading: "Designing for financial clarity",
          paragraphs: [
            "A calm, approachable landing experience with clear product tiers, transparent language, and a focused application path that reduces friction.",
          ],
        },
        {
          type: "media",
          media: {
            pending: "Mobile screens — document management and loan application",
            ratio: "wide",
          },
        },
      ],
    },
  ],
};
