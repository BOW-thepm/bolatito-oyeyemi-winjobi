import { caseStudies, draftCaseStudies } from "./projects";

/** Every path rendered to static HTML at build time. Coming-soon projects get no page, except drafts. */
export const prerenderPaths = [
  "/",
  "/projects",
  "/about",
  "/styleguide",
  "/404",
  ...caseStudies.map((p) => `/projects/${p.slug}`),
  // Drafts for the owner's review: reachable by direct link only, never linked or indexed.
  ...draftCaseStudies.map((slug) => `/projects/${slug}`),
];
