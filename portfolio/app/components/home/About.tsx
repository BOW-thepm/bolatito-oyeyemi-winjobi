import { ChevronDown, FileText } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import { buttonStyles } from "~/components/ui/Button";
import { about } from "~/content/home";
import { profile } from "~/content/profile";
import { cn } from "~/lib/cn";
import { MixedTitle, SectionIndex } from "./SectionIndex";

const tabs = ["About", "Education"] as const;
/** Paragraphs shown before See more; the rest of the original text follows it. */
const VISIBLE = 2;

/**
 * Former About section in the owner's editorial layout (no portrait): a large headline,
 * then a numbered About / Education list on the left that switches the text on the right.
 * Built as a vertical tab list: arrow keys, Home and End move between the two entries.
 * See more reveals the rest of the original About text and See less folds it again.
 */
export function About() {
  const [tab, setTab] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (next: number) => {
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const onTabKey = (e: KeyboardEvent) => {
    const last = tabs.length - 1;
    const keys: Record<string, number> = {
      ArrowDown: tab === last ? 0 : tab + 1,
      ArrowRight: tab === last ? 0 : tab + 1,
      ArrowUp: tab === 0 ? last : tab - 1,
      ArrowLeft: tab === 0 ? last : tab - 1,
      Home: 0,
      End: last,
    };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
  };

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-(--header-height)">
      <Container size="wide" className="py-section">
        <SectionIndex index={about.index} aside={about.aside} />

        <h2
          id="about-title"
          data-reveal
          className="mt-block max-w-5xl text-[clamp(2.25rem,4.8vw,4.75rem)] leading-[1] font-semibold tracking-[-0.04em]"
        >
          <MixedTitle parts={about.title} />
        </h2>

        <div className="mt-block grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div
            data-reveal
            role="tablist"
            aria-label="About"
            aria-orientation="vertical"
            className="flex flex-col border-t border-line lg:col-span-4"
          >
            {tabs.map((label, i) => {
              const selected = tab === i;
              return (
                <button
                  key={label}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(i)}
                  onKeyDown={onTabKey}
                  className={cn(
                    "group relative flex items-baseline gap-6 border-b border-line py-6 text-left transition-colors duration-(--duration-base)",
                    selected ? "text-fg" : "text-fg-subtle hover:text-fg-muted",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-px left-0 h-px bg-brand transition-[width] duration-(--duration-slow) ease-(--ease-out)",
                      selected ? "w-full" : "w-0",
                    )}
                  />
                  <span
                    className={cn(
                      "text-caption tracking-[0.2em] tabular-nums",
                      selected ? "text-accent" : "text-fg-subtle",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.375rem,2vw,1.875rem)] leading-none font-medium tracking-[-0.03em]">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <div
              role="tabpanel"
              id={`${id}-panel`}
              aria-labelledby={`${id}-tab-${tab}`}
              tabIndex={0}
              key={tab}
              className="panel-in rounded-[2px] outline-offset-8 focus-visible:outline-2 focus-visible:outline-accent"
            >
              {tab === 0 ? (
                <div className="max-w-[62ch] text-lead text-fg-muted">
                  <div className="space-y-6">
                    {profile.about.slice(0, VISIBLE).map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {/* The rest of the original text, revealed by See more. */}
                  <div id={`${id}-more`} hidden={!expanded} className="panel-in mt-6 space-y-6">
                    {profile.about.slice(VISIBLE).map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${id}-more`}
                    onClick={() => setExpanded((v) => !v)}
                    className="group mt-8 inline-flex min-h-11 items-center gap-2 text-small font-medium text-accent transition-colors hover:text-fg"
                  >
                    {expanded ? "See less" : "See more"}
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "size-4 transition-transform duration-(--duration-base)",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>
                </div>
              ) : (
                <div className="max-w-[62ch] space-y-12">
                  <div>
                    <h3 className="font-sans text-caption tracking-[0.2em] text-accent uppercase">
                      Formal Education
                    </h3>
                    <ul className="mt-4 text-lead text-fg">
                      {about.formalEducation.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-sans text-caption tracking-[0.2em] text-accent uppercase">
                      Professional Training &amp; Certifications
                    </h3>
                    <ul className="mt-4 border-t border-line">
                      {profile.certifications.map((c) => (
                        <li key={c} className="border-b border-line py-4 text-lead text-fg-muted">
                          {c}
                        </li>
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
      </Container>
    </section>
  );
}
