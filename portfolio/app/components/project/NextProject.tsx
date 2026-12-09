import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import { displayMeta, getNextCaseStudy } from "~/content/projects";

/** Large "Next project" link closing every case study, following the approved sequence. */
export function NextProject({ currentSlug }: { currentSlug: string }) {
  const next = getNextCaseStudy(currentSlug);
  const meta = displayMeta(next);
  return (
    <nav aria-label="Next project" className="border-t border-line">
      <Container className="py-section">
        <p className="text-eyebrow">Next project</p>
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-5 flex items-end justify-between gap-6"
        >
          <span className="flex items-center gap-3 font-display text-h1">
            {next.title}
            <ArrowUpRight
              aria-hidden
              className="size-[0.7em] transition-transform duration-(--duration-base) ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
          {meta && <span className="pb-2 text-small text-fg-subtle">{meta.year}</span>}
        </Link>
      </Container>
    </nav>
  );
}
