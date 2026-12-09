import { caseStudies } from "./projects";

/** Every path rendered to static HTML at build time. Coming-soon projects get no page. */
export const prerenderPaths = [
  "/",
  "/projects",
  "/about",
  "/contact",
  "/styleguide",
  "/404",
  ...caseStudies.map((p) => `/projects/${p.slug}`),
];
