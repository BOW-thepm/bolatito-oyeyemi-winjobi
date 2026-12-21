import applicationLoanDetails from "~/assets/images/paydayhub-presentation/paydayhub-application-1-loan-details.webp";
import applicationGuarantor from "~/assets/images/paydayhub-presentation/paydayhub-application-2-guarantor.webp";
import applicationReview from "~/assets/images/paydayhub-presentation/paydayhub-application-3-review.webp";
import designDocuments from "~/assets/images/paydayhub-presentation/paydayhub-design-1-document-management.webp";
import designApply from "~/assets/images/paydayhub-presentation/paydayhub-design-2-apply-for-loan.webp";
import heroDashboard from "~/assets/images/paydayhub-presentation/paydayhub-hero-1-dashboard.webp";
import heroLanding from "~/assets/images/paydayhub-presentation/paydayhub-hero-2-landing.webp";
import heroBackdrop from "~/assets/images/paydayhub-presentation/paydayhub-hero-backdrop.webp";
import responsiveDesktop from "~/assets/images/paydayhub-presentation/paydayhub-responsive-1-apply-for-loan-desktop.webp";
import type { CaseStudy, Shot } from "./types";

/**
 * Source of truth: the owner's original PaydayHub case-study page (AppDeploy, December 2026),
 * supplied as screenshots and read from the page itself. Every label, paragraph, card, figure
 * and alt text below is verbatim from it, in its order; the images are the page's own exports
 * (app/assets/images/paydayhub/original-page/, never edited). Web copies come from
 * scripts/paydayhub_presentation.py, which only covers the guarantor's phone number.
 * Open points are listed in docs/paydayhub-asset-checklist.md.
 */

const phone = (src: string, alt: string): Shot => ({
  src,
  alt,
  width: 291,
  height: 600,
  kind: "device",
});

export const paydayhub: CaseStudy = {
  slug: "paydayhub",
  // The original page's PaydayHub accent (#9B88F3).
  tone: "#9b88f3",
  hero: {
    variant: "story",
    eyebrow: ["2025", "Fintech"],
    summary:
      "PaydayHub is a digital lending experience. This redesign focused on reducing cognitive load, improving financial clarity and creating a more confident path from discovering a loan to completing an application.",
    action: { label: "Visit live site", href: "https://paydayhubonline.com/" },
    album: [
      {
        shots: [
          {
            src: heroDashboard,
            alt: "PaydayHub dashboard overview",
            width: 700,
            height: 502,
            kind: "photo",
          },
        ],
      },
      {
        shots: [
          {
            src: heroLanding,
            alt: "PaydayHub landing page",
            width: 900,
            height: 646,
            kind: "photo",
          },
        ],
      },
    ],
    albumBackdrop: { src: heroBackdrop, alt: "", width: 900, height: 603, kind: "photo" },
  },
  facts: [
    { label: "Year", value: "2025" },
    { label: "Platform", value: "Mobile & Desktop" },
    { label: "Project", value: "Fintech Redesign" },
    { label: "Scope", value: "UX · UI · Interaction" },
  ],
  sections: [
    {
      id: "product",
      label: "The overview",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "PaydayHub provides short-term financing and loan products. The redesign treats borrowing as a decision-making journey rather than a collection of pages.",
          ],
        },
        {
          type: "tags",
          items: [
            "Financial clarity",
            "Trust",
            "Reduced friction",
            "Responsive UX",
            "Guided application",
          ],
        },
      ],
    },
    {
      id: "challenges",
      label: "The challenges",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "When money is involved, users need to understand what they are getting, what it costs, what is required and what happens next. The opportunity was to turn that complexity into a clearer product experience.",
          ],
        },
        {
          type: "cards",
          columns: 3,
          numbered: true,
          items: [
            {
              title: "Too much to process",
              body: "Important information can compete for attention when presented without a strong hierarchy.",
            },
            {
              title: "Trust matters",
              body: "Financial decisions require transparency and a visual experience that feels credible.",
            },
            {
              title: "Applications create friction",
              body: "Long forms can make the journey feel more difficult than it needs to be.",
            },
          ],
        },
      ],
    },
    {
      id: "process",
      label: "Process",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "I moved from understanding the existing journey to structuring the experience around the questions users naturally ask. Each phase informed the next.",
          ],
        },
        {
          type: "approach",
          label: "Design approach",
          title: "Understand → Structure → Simplify → Validate",
          body: "The process was less about decorating screens and more about removing uncertainty from a financial decision.",
          steps: [
            "Understand the existing experience",
            "Identify friction and information gaps",
            "Reframe the journey around user intent",
            "Build and refine the interface",
          ],
          phases: [
            {
              label: "Discover",
              title: "Understand",
              body: "Mapped the existing product journey, content structure and key moments where users need clarity before continuing.",
            },
            {
              label: "Define",
              title: "Structure",
              body: "Reorganized information around the user's decision: what is this, can I qualify, what will I repay, and what happens next?",
            },
            {
              label: "Design",
              title: "Simplify",
              body: "Turned complex information into clearer hierarchy, progressive disclosure, reusable components and guided forms.",
            },
            {
              label: "Refine",
              title: "Validate",
              body: "Refined layouts, responsive behavior and interaction patterns so the final experience remained clear across key screens.",
            },
          ],
        },
      ],
    },
    {
      id: "design",
      label: "Design",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "Important financial information is surfaced when users need it: loan amount, repayment, eligibility, requirements and next steps.",
          ],
        },
        {
          type: "screens",
          shots: [
            phone(designDocuments, "Document management screen"),
            phone(designApply, "Apply for loan screen"),
          ],
        },
      ],
    },
    {
      id: "application",
      label: "Application",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "The application is broken into manageable stages so users can understand what is required, track progress and review information before submitting.",
          ],
        },
        {
          type: "screens",
          shots: [
            phone(applicationLoanDetails, "Loan details step"),
            phone(applicationGuarantor, "Guarantor step"),
            phone(applicationReview, "Review application step"),
          ],
        },
      ],
    },
    {
      id: "responsive",
      label: "Responsive",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "The hierarchy adapts to smaller screens while keeping the most important financial information and primary actions easy to reach.",
          ],
        },
        {
          type: "album",
          label: "Responsive",
          slides: [
            {
              shots: [
                {
                  src: responsiveDesktop,
                  alt: "Apply for loan dashboard, desktop view",
                  width: 900,
                  height: 640,
                  kind: "photo",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      blocks: [
        {
          type: "prose",
          paragraphs: [
            "The redesign focused on improving clarity, confidence, efficiency, consistency and responsive usability. No performance metrics are claimed without validated product analytics.",
          ],
        },
        {
          type: "cards",
          columns: 3,
          numbered: true,
          items: [
            {
              title: "Clarity",
              body: "Financial information is easier to scan and understand.",
            },
            {
              title: "Confidence",
              body: "Users get stronger visibility into what happens before they commit.",
            },
            {
              title: "Consistency",
              body: "Reusable components create a scalable product experience.",
            },
          ],
        },
        {
          type: "quote",
          text: "“Good financial experiences don't simply help people complete transactions. They help people feel confident about the decisions they're making.”",
        },
        // The owner's figures, exactly as on the original page (confirmed December 2026).
        {
          type: "stats",
          items: [
            { value: "10,000+", label: "Users reached" },
            { value: "4", label: "Loan categories" },
            { value: "15%", label: "Drop-off reduction" },
            { value: "Live", label: "Production experience" },
          ],
        },
      ],
    },
  ],
};
