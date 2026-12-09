import { useLocation } from "react-router";
import { Container } from "~/components/layout/Container";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { WorkFlexCarousel } from "~/components/project/WorkFlexCarousel";
import { caseStudies, comingSoon, projects } from "~/content/projects";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Projects", path: "/projects" });

/**
 * All projects, in the same React Bits FlexCarousel as the homepage's Selected work, so
 * the two read as one portfolio. `/projects#project-<slug>` (the coming-soon redirects)
 * brings that project to the centre.
 */
export default function Projects() {
  const { hash } = useLocation();
  const startSlug = hash.startsWith("#project-") ? hash.slice("#project-".length) : undefined;

  return (
    <>
      <Container size="wide" className="pt-[calc(var(--spacing-section)*0.9)]">
        <SectionLabel>Projects</SectionLabel>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="max-w-[16ch] text-h1">Selected work</h1>
          <p className="text-small text-fg-muted">
            {caseStudies.length} case studies · {comingSoon.length} coming soon
          </p>
        </div>
      </Container>
      <div className="pt-block pb-section">
        <WorkFlexCarousel projects={projects} label="Projects" startSlug={startSlug} />
      </div>
    </>
  );
}
