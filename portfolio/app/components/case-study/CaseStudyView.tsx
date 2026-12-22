import { Info, PencilRuler } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { Container } from "~/components/layout/Container";
import type { CaseStudy } from "~/content/case-studies/types";
import { cn } from "~/lib/cn";
import { CaseBlock } from "./CaseBlocks";
import { CaseHero } from "./CaseHero";
import { StoryOpening } from "./StoryOpening";

/** Highlights the section currently in view. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | undefined>(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        const first = visible[0];
        if (first) setActive(first.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

/** Sticky list of a case study's sections, highlighting the one in view (wide screens). */
export function SectionNav({
  sections,
  active,
}: {
  sections: readonly { id: string; label: string }[];
  active: string | undefined;
}) {
  return (
    <nav aria-label="Case study sections" className="hidden lg:block">
      <ol className="sticky top-[calc(var(--header-height)+3rem)] mt-section space-y-1 border-l border-line">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 pl-4 text-small transition-colors duration-(--duration-base)",
                active === s.id
                  ? "border-(--tone) text-fg"
                  : "border-transparent text-fg-subtle hover:text-fg-muted",
              )}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The reusable case-study layout: hero, notices, then the project's own sequence of sections. */
export function CaseStudyView({ study, title }: { study: CaseStudy; title: string }) {
  const ids = study.sections.map((s) => s.id);
  const active = useActiveSection(ids);

  return (
    <article style={{ "--tone": study.tone } as CSSProperties}>
      {study.hero.variant === "story" ? (
        <StoryOpening
          title={title}
          eyebrow={study.hero.eyebrow ?? []}
          intro={study.hero.summary}
          action={study.hero.action}
          video={study.hero.video}
          album={
            study.hero.album && {
              label: `${title} overview`,
              slides: study.hero.album,
              backdrop: study.hero.albumBackdrop,
            }
          }
          facts={study.facts}
        />
      ) : (
        <CaseHero study={study} title={title} />
      )}

      {(study.notice || study.draft) && (
        <Container className="mt-block space-y-3">
          {study.notice && (
            <p className="flex gap-3 rounded-card border border-line bg-surface px-5 py-4 text-small text-fg-muted">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-fg-subtle" />
              {study.notice}
            </p>
          )}
          {study.draft && (
            <p className="flex gap-3 rounded-card border border-accent/30 bg-accent/5 px-5 py-4 text-small text-fg-muted">
              <PencilRuler aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              {study.draft}
            </p>
          )}
        </Container>
      )}

      <Container className="grid gap-x-14 pb-section lg:grid-cols-[11rem_minmax(0,1fr)]">
        <SectionNav sections={study.sections} active={active} />

        <div>
          {study.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-[calc(var(--header-height)+2rem)] pt-section"
            >
              {section.title ? (
                <>
                  <p className="flex items-center gap-3 text-label font-medium text-fg-muted">
                    <span aria-hidden className="size-2 rounded-[2px] bg-(--tone)" />
                    {section.label}
                  </p>
                  <h2
                    id={`${section.id}-heading`}
                    className="mt-5 max-w-[22ch] text-h2 text-balance"
                  >
                    {section.title}
                  </h2>
                </>
              ) : (
                <h2
                  id={`${section.id}-heading`}
                  className="flex items-center gap-3 font-sans text-label font-medium text-fg-muted"
                >
                  <span aria-hidden className="size-2 rounded-[2px] bg-(--tone)" />
                  {section.label}
                </h2>
              )}
              <div className="mt-block space-y-block">
                {section.blocks.map((block, i) => (
                  <CaseBlock key={i} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
