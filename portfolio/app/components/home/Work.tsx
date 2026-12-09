import { Container } from "~/components/layout/Container";
import { WorkFlexCarousel } from "~/components/project/WorkFlexCarousel";
import { TextLink } from "~/components/ui/TextLink";
import { projects } from "~/content/projects";
import { work } from "~/content/home";
import { MixedTitle, SectionIndex } from "./SectionIndex";

/** Former "Selected work" section, presented with the React Bits FlexCarousel. */
export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-(--header-height) overflow-hidden"
    >
      <Container size="wide" className="pt-section">
        <SectionIndex index={work.index} aside={work.aside} />
        <div data-reveal className="mt-block flex flex-wrap items-end justify-between gap-6">
          <h2
            id="work-title"
            className="max-w-3xl text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
          >
            <MixedTitle parts={work.title} />
          </h2>
          <TextLink href="/projects" className="text-small text-fg-muted hover:text-fg">
            All projects
          </TextLink>
        </div>
      </Container>
      {/* Full-bleed: the carousel runs edge to edge, as an endless row. */}
      <div data-reveal className="pt-block pb-section">
        <WorkFlexCarousel projects={projects} />
      </div>
    </section>
  );
}
