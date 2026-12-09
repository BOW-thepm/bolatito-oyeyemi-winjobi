import { ChevronDown, FileText } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import portraitSeated from "~/assets/images/portrait-seated.webp";
import { Container } from "~/components/layout/Container";
import { buttonStyles } from "~/components/ui/Button";
import { about } from "~/content/home";
import { profile } from "~/content/profile";
import { cn } from "~/lib/cn";
import { MixedTitle, SectionIndex } from "./SectionIndex";

const tabs = ["About", "Education"] as const;

/** Former About section: headline, About / Education tabs, see more, résumé. */
export function About() {
  const [tab, setTab] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (tab + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const paragraphs = expanded ? profile.about : profile.about.slice(0, 2);

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-(--header-height)">
      <Container size="wide" className="py-section">
        <SectionIndex index={about.index} aside={about.aside} />

        <div className="mt-block grid gap-12 lg:grid-cols-12 lg:gap-16">
          <figure data-reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-media">
              <img
                src={portraitSeated}
                alt={`${profile.name}, seated`}
                width={736}
                height={909}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-(--ease-out) hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 flex justify-between text-caption tracking-[0.12em] text-fg-subtle uppercase">
              <span>{profile.name}</span>
              <span>{profile.role}</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <h2
              id="about-title"
              data-reveal
              className="text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
            >
              <MixedTitle parts={about.title} />
            </h2>

            <div data-reveal className="mt-12">
              <div role="tablist" aria-label="About" className="flex gap-8 border-b border-line">
                {tabs.map((label, i) => (
                  <button
                    key={label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${id}-tab-${i}`}
                    aria-selected={tab === i}
                    aria-controls={`${id}-panel-${i}`}
                    tabIndex={tab === i ? 0 : -1}
                    onClick={() => setTab(i)}
                    onKeyDown={onTabKey}
                    className={cn(
                      "-mb-px flex items-baseline gap-3 border-b-2 pb-4 text-body transition-colors duration-(--duration-base)",
                      tab === i
                        ? "border-brand text-fg"
                        : "border-transparent text-fg-subtle hover:text-fg-muted",
                    )}
                  >
                    <span className="text-caption tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {label}
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                id={`${id}-panel-${tab}`}
                aria-labelledby={`${id}-tab-${tab}`}
                tabIndex={0}
                className="pt-8"
              >
                {tab === 0 ? (
                  <div className="space-y-6 text-lead text-fg-muted">
                    {paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpanded((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-small font-medium text-accent transition-colors hover:text-fg"
                    >
                      {expanded ? "See less" : "See more"}
                      <ChevronDown
                        aria-hidden
                        className={cn("size-4 transition-transform", expanded && "rotate-180")}
                      />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-10">
                    <div className="border-l-2 border-brand pl-6">
                      <h3 className="font-sans text-caption tracking-[0.2em] text-accent uppercase">
                        Formal Education
                      </h3>
                      <ul className="mt-3 text-lead text-fg-muted">
                        {about.formalEducation.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-l-2 border-brand pl-6">
                      <h3 className="font-sans text-caption tracking-[0.2em] text-accent uppercase">
                        Professional Training &amp; Certifications
                      </h3>
                      <ul className="mt-3 space-y-2 text-lead text-fg-muted">
                        {profile.certifications.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-12 flex flex-wrap gap-3">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ size: "lg" })}
                >
                  <FileText aria-hidden className="size-4" />
                  {about.resumeLabel}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <Link to="/#work" className={buttonStyles({ variant: "secondary", size: "lg" })}>
                  {about.processLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
