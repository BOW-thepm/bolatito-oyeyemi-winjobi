import adebosipoBadiru from "~/assets/images/adebosipo-badiru.webp";
import sajadHaidary from "~/assets/images/sajad-haidary.webp";

/**
 * Testimonials, shown as letters on the testimonial wall (components/testimonials). Every
 * quote is verbatim: paragraphs as supplied, no edits. Add a letter here to add it to the wall;
 * the presentation needs no change.
 *
 * - Sajad Haidary and Adebosipo Badiru: the two quotes with a named, attributable source in the
 *   former portfolio (src/components/TestimonialsSection.tsx), wording unchanged. Its third
 *   quote ("Amaka Obi, Product Manager, Fintech Startup") is still held back until the owner
 *   confirms it is genuine: it names no company and has no photo.
 * - Nnamdi Chidozie Nna: supplied by the owner (December 2026) for Property Boss.
 */

/** Paper colours of the envelopes (see TestimonialWall). */
export type LetterPaper = "cream" | "ivory" | "green" | "charcoal" | "lavender";

export interface Testimonial {
  /** Stable id, used for anchors and the open state. */
  id: string;
  /** The full quote, one string per paragraph, exactly as supplied. */
  quote: readonly string[];
  name: string;
  role: string;
  company: string;
  /** The project the letter is about: its case study can show it (`testimonialsFor`). */
  project?: string;
  /** Photo of the person, shown in the signature. */
  avatar?: string;
  /** Optional visual accent: the envelope's paper and the mark on its seal and stamp. */
  accent?: { paper?: LetterPaper; mark?: string };
}

export const testimonials: readonly Testimonial[] = [
  {
    id: "sajad-haidary",
    quote: [
      "I had the pleasure of working with Bow on the UI/UX design of our healthcare application, and I can confidently say that she is a talented and dedicated designer who brings both creativity and precision to her work. From day one, Bow showed a deep understanding of user-centered design principles and transformed complex healthcare workflows into intuitive, seamless experiences for our users. Her attention to detail, responsiveness to feedback, and collaborative spirit made the entire design process smooth and efficient.",
    ],
    name: "Sajad Haidary",
    role: "Technical Manager and Team Lead",
    company: "RefuCare",
    project: "refucare",
    avatar: sajadHaidary,
    accent: { paper: "cream", mark: "RC" },
  },
  {
    id: "adebosipo-badiru",
    quote: [
      "Working with BOW on the PaydayHub project was an absolute game-changer. She designed both our main landing page (paydayhubonline.com) and the complete customer dashboard portal with incredible attention to detail. BOW has a rare talent for balancing high-end, modern aesthetics with clean, user-centric UX. She took complex financial workflows, like user onboarding, loan applications and repayment tracking, and transformed them into seamless, intuitive screens that our users love. The landing page design immediately elevated our brand authority and boosted our conversion rates. If you need a world-class UI/UX designer who truly understands user behaviour and modern fintech branding, I cannot recommend BOW highly enough!",
    ],
    name: "Adebosipo Badiru",
    role: "MD/CEO",
    company: "PaydayHub Online",
    project: "paydayhub",
    avatar: adebosipoBadiru,
    accent: { paper: "charcoal", mark: "PH" },
  },
  {
    id: "nnamdi-chidozie-nna",
    quote: [
      "Working with Bolatito on the product design for PropertyBoss Africa Limited has been an absolute pleasure. From the outset, she showed professionalism, deep expertise, and a proactive hands-on approach to every stage of our design process.",
      "She brought thoughtful solutions to the table to make navigating PropertyBoss seamless for our users. Any team looking for a dedicated, sharp, and user-focused product designer would be lucky to have her.",
    ],
    name: "Nnamdi Chidozie Nna",
    role: "Founder & Chief Executive Officer",
    company: "PropertyBoss",
    project: "property-boss",
    accent: { paper: "green", mark: "PB" },
  },
];

/** The letters about one project, for its case study. */
export const testimonialsFor = (project: string) =>
  testimonials.filter((t) => t.project === project);
