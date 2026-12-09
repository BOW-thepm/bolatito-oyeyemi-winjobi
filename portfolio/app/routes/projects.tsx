import { Container } from "~/components/layout/Container";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { ProjectCarousel } from "~/components/project/ProjectCarousel";
import { caseStudies, comingSoon, projects } from "~/content/projects";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Projects", path: "/projects" });

export default function Projects() {
  return (
    <>
      <Container className="pt-[calc(var(--spacing-section)*0.9)]">
        <SectionLabel>Projects</SectionLabel>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="max-w-[16ch] text-h1">Selected work</h1>
          <p className="text-small text-fg-muted">
            {caseStudies.length} case studies · {comingSoon.length} coming soon
          </p>
        </div>
      </Container>
      <Container size="wide" className="pt-block pb-section">
        <ProjectCarousel projects={projects} />
        <p className="mt-6 text-center text-caption text-fg-subtle">
          Drag, use the arrows or press ← → to turn the ring
        </p>
      </Container>
    </>
  );
}
