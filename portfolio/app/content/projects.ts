/**
 * The nine portfolio projects, in the order fixed by the approval document (Property Boss,
 * the ninth, added by the owner in December 2026).
 *
 * A project is either a full case study or "coming soon". Coming-soon projects can only
 * carry a name, category and year: the type has no room for descriptions, outcomes or
 * case-study content, so none can be added by accident.
 */

/** Category and year, once the owner has confirmed them. Only these are ever displayed. */
export interface ConfirmedMeta {
  status: "confirmed";
  category: string;
  year: string;
}

/**
 * Proposed values awaiting the owner's confirmation. They are kept here so they can be
 * confirmed by changing `status`, but the field names differ on purpose: nothing that
 * renders `category` or `year` can show them by accident. Use `displayMeta()`.
 */
export interface UnconfirmedMeta {
  status: "unconfirmed";
  proposedCategory: string;
  proposedYear: string;
  /** The year alone, where the owner has confirmed it but not the category. */
  confirmedYear?: string;
}

export type ProjectMeta = ConfirmedMeta | UnconfirmedMeta;

interface ProjectBase {
  slug: string;
  title: string;
  /** Shorter name for project cards, where the owner asked for one (MSC). */
  shortTitle?: string;
}

export interface CaseStudyProject extends ProjectBase {
  status: "case-study";
  meta: ProjectMeta;
}

/** Coming-soon details were confirmed by the owner, so their type only accepts confirmed meta. */
export interface ComingSoonProject extends ProjectBase {
  status: "coming-soon";
  meta: ConfirmedMeta;
}

export type Project = CaseStudyProject | ComingSoonProject;

/**
 * Carousel order: the four case studies first, then the four upcoming projects.
 * Case-study categories and years are proposals from the legacy data and references and are
 * NOT confirmed by the owner: they stay "unconfirmed" (and hidden) until she confirms them.
 */
export const projects: readonly Project[] = [
  {
    slug: "bubblr",
    title: "Bubblr",
    status: "case-study",
    // Year confirmed by the owner (December 2026); the category is not.
    meta: {
      status: "unconfirmed",
      proposedCategory: "Social",
      proposedYear: "2026",
      confirmedYear: "2026",
    },
  },
  {
    slug: "paydayhub",
    title: "PaydayHub",
    status: "case-study",
    meta: { status: "unconfirmed", proposedCategory: "Fintech", proposedYear: "2025" },
  },
  {
    slug: "cosmic-defender",
    title: "Cosmic Defender",
    status: "case-study",
    meta: { status: "unconfirmed", proposedCategory: "Web Game", proposedYear: "2026" },
  },
  {
    slug: "msc",
    title: "Medicare Supply Chain (MSC)",
    shortTitle: "MSC",
    status: "case-study",
    meta: { status: "unconfirmed", proposedCategory: "E-commerce", proposedYear: "2025" },
  },
  {
    slug: "todo-plus-plus",
    title: "Todo++",
    status: "coming-soon",
    meta: { status: "confirmed", category: "Product Design / Hardware", year: "2024" },
  },
  {
    slug: "jeangenie",
    title: "JeanGenie",
    status: "coming-soon",
    meta: { status: "confirmed", category: "Fashion / Ecommerce", year: "2024" },
  },
  {
    slug: "feetz",
    title: "Feetz",
    status: "coming-soon",
    meta: { status: "confirmed", category: "E-commerce", year: "2025" },
  },
  {
    slug: "refucare",
    title: "RefuCare",
    // Open for the owner's review (December 2026); see draftCaseStudies below.
    status: "case-study",
    meta: { status: "confirmed", category: "Healthcare", year: "2024" },
  },
  {
    slug: "property-boss",
    title: "Property Boss",
    // Open for the owner's review (December 2026); see draftCaseStudies below.
    status: "case-study",
    meta: { status: "confirmed", category: "Real Estate", year: "2026" },
  },
];

export const caseStudies = projects.filter((p): p is CaseStudyProject => p.status === "case-study");
export const comingSoon = projects.filter(
  (p): p is ComingSoonProject => p.status === "coming-soon",
);

/**
 * Next-project sequence for case-study pages: Bubblr → MSC → Cosmic Defender → PaydayHub →
 * Property Boss → RefuCare (both added for the owner's review) → Bubblr.
 */
export const caseStudySequence = [
  "bubblr",
  "msc",
  "cosmic-defender",
  "paydayhub",
  "property-boss",
  "refucare",
] as const;

/**
 * Case studies open for the owner's review whose content she has not yet confirmed: they can
 * be opened from the carousel like any case study, but their page carries a draft notice and
 * is not indexed by search engines until she approves the content.
 */
export const draftCaseStudies: readonly string[] = ["property-boss", "refucare"];

export const isDraftCaseStudy = (slug: string) => draftCaseStudies.includes(slug);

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

/** The name shown on project cards: the short name where there is one. */
export const cardTitle = (project: Project) => project.shortTitle ?? project.title;

/** Category and year to display, or null while they are unconfirmed (then show nothing). */
export function displayMeta(project: Project): { category: string; year: string } | null {
  return project.meta.status === "confirmed"
    ? { category: project.meta.category, year: project.meta.year }
    : null;
}

/** The confirmed year, or null while it is unconfirmed. */
export function displayYear(project: Project): string | null {
  return project.meta.status === "confirmed"
    ? project.meta.year
    : (project.meta.confirmedYear ?? null);
}

/**
 * Carousel caption under a card (owner's convention): project name and year, e.g.
 * "Bubblr · 2026". The name alone while the year is unconfirmed.
 */
export function cardCaption(project: Project): string {
  const year = displayYear(project);
  return year ? `${cardTitle(project)} · ${year}` : cardTitle(project);
}
