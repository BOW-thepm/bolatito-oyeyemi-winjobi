import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import { cardTitle, displayMeta, getNextCaseStudy } from "~/content/projects";

/** Large "Next project" link closing every case study, following the approved sequence. */
export function NextProject({
  currentSlug,
  year: yearOverride,
  shortTitle = false,
}: {
  currentSlug: string;
  /** The year a case study's own page shows for the next project (Bubblr's original: MSC 2026). */
  year?: string;
  /** Show the short name (e.g. "MSC"), as Bubblr's original page does. */
  shortTitle?: boolean;
}) {
  const next = getNextCaseStudy(currentSlug);
  const year = yearOverride ?? displayMeta(next)?.year;
  return (
    <nav aria-label="Next project" className="border-t border-line">
      <Container className="py-section">
        <p className="text-eyebrow">Next project</p>
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-5 flex items-end justify-between gap-6"
        >
          <span className="flex items-center gap-3 font-display text-h1">
            {shortTitle ? cardTitle(next) : next.title}
            <ArrowUpRight
              aria-hidden
              className="size-[0.7em] transition-transform duration-(--duration-base) ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
          {year && <span className="pb-2 text-small text-fg-subtle">{year}</span>}
        </Link>
      </Container>
    </nav>
  );
}
