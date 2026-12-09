/**
 * The eight portfolio projects, in the order fixed by the approval document.
 *
 * A project is either a full case study or "coming soon". Coming-soon projects can only
 * carry a name, category and year: the type has no room for descriptions, outcomes or
 * case-study content, so none can be added by accident.
 */

interface ProjectBase {
  slug: string;
  title: string;
  category: string;
  year: string;
}

export interface CaseStudyProject extends ProjectBase {
  status: "case-study";
}

export interface ComingSoonProject extends ProjectBase {
  status: "coming-soon";
}

export type Project = CaseStudyProject | ComingSoonProject;

/**
 * Carousel order: the four case studies first, then the four upcoming projects.
 * Case-study categories and years come from the legacy data and the supplied references;
 * they are still to be confirmed before launch (see the Phase 1 report).
 */
export const projects: readonly Project[] = [
  { slug: "bubblr", title: "Bubblr", category: "Social", year: "2026", status: "case-study" },
  {
    slug: "paydayhub",
    title: "PaydayHub",
    category: "Fintech",
    year: "2025",
    status: "case-study",
  },
  {
    slug: "cosmic-defender",
    title: "Cosmic Defender",
    category: "Web Game",
    year: "2026",
    status: "case-study",
  },
  {
    slug: "msc",
    title: "Medicare Supply Chain (MSC)",
    category: "E-commerce",
    year: "2025",
    status: "case-study",
  },
  {
    slug: "todo-plus-plus",
    title: "Todo++",
    category: "Product Design / Hardware",
    year: "2024",
    status: "coming-soon",
  },
  {
    slug: "jeangenie",
    title: "JeanGenie",
    category: "Fashion / Ecommerce",
    year: "2024",
    status: "coming-soon",
  },
  { slug: "feetz", title: "Feetz", category: "E-commerce", year: "2025", status: "coming-soon" },
  {
    slug: "refucare",
    title: "RefuCare",
    category: "Healthcare",
    year: "2024",
    status: "coming-soon",
  },
];

export const caseStudies = projects.filter((p): p is CaseStudyProject => p.status === "case-study");
export const comingSoon = projects.filter(
  (p): p is ComingSoonProject => p.status === "coming-soon",
);

/** Next-project sequence for case-study pages (approved): Bubblr → MSC → Cosmic Defender → PaydayHub → Bubblr. */
export const caseStudySequence = ["bubblr", "msc", "cosmic-defender", "paydayhub"] as const;

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextCaseStudy(slug: string): CaseStudyProject {
  const i = caseStudySequence.indexOf(slug as (typeof caseStudySequence)[number]);
  if (i === -1) throw new Error(`"${slug}" is not in the case-study sequence`);
  const nextSlug = caseStudySequence[(i + 1) % caseStudySequence.length];
  const next = caseStudies.find((p) => p.slug === nextSlug);
  if (!next) throw new Error(`Case study "${nextSlug}" is missing from projects`);
  return next;
}

/** Element id used to bring a project into view on /projects (used by legacy redirects). */
export const projectAnchor = (slug: string) => `project-${slug}`;
