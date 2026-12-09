import { ArrowLeft } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import { bubblrChapters, bubblrStory as story, type Shot } from "~/content/case-studies/bubblr";
import { cn } from "~/lib/cn";
import { useReveal } from "~/lib/useReveal";

/**
 * Bubblr's own editorial case-study layout. It uses the shared tokens, header, footer and
 * next-project link, but composes its sections freely: an oversized opening, alternating
 * text and image rows, full-width product stages and a clearly marked validation section.
 * Images are never cropped or enlarged past their pixel size.
 */
export function BubblrCaseStudy({ title }: { title: string }) {
  useReveal();

  return (
    <article style={{ "--tone": story.tone } as CSSProperties} className="overflow-x-clip">
      <Opening title={title} />
      <Overview />
      <Context />
      <Research />
      <Strategy />
      <Architecture />
      <Interaction />
      <Identity />
      <System />
      <Validation />
      <Closing />
    </article>
  );
}

/* ---------------------------------------------------------------- building blocks */

const kindClass = {
  photo: "rounded-media border border-line bg-surface",
  light: "rounded-media",
  device: "drop-shadow-[0_30px_60px_rgb(0_0_0/0.55)]",
} as const;

/** One of the owner's images at no more than its own pixel width, never cropped. */
function ShotImage({
  shot,
  className,
  eager = false,
}: {
  shot: Shot;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ maxWidth: `min(100%, ${shot.width}px)` }}
      className={cn("mx-auto block h-auto w-full", kindClass[shot.kind], className)}
    />
  );
}

/** A soft pool of the project tone behind floating device renders. */
function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_50%,color-mix(in_oklab,var(--tone)_20%,transparent),transparent_72%)]",
        className,
      )}
    />
  );
}

function chapterNumber(id: string) {
  return String(bubblrChapters.findIndex((c) => c.id === id) + 1).padStart(2, "0");
}

/** Numbered chapter heading: oversized index, label, then the original section title. */
function ChapterHead({ id, className }: { id: string; className?: string }) {
  const chapter = bubblrChapters.find((c) => c.id === id)!;
  return (
    <header data-reveal className={className}>
      <p className="flex items-baseline gap-4">
        <span
          aria-hidden
          className="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-semibold tracking-[-0.04em] text-(--tone) tabular-nums"
        >
          {chapterNumber(id)}
        </span>
        <span className="text-label font-medium tracking-[0.08em] text-fg-muted uppercase">
          <span className="sr-only">Chapter {chapterNumber(id)}: </span>
          {chapter.label}
        </span>
      </p>
      <h2 id={`${id}-heading`} className="mt-6 max-w-[20ch] text-h1 text-balance">
        {chapter.title}
      </h2>
    </header>
  );
}

function Chapter({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("scroll-mt-[calc(var(--header-height)+2rem)] pt-section", className)}
    >
      {children}
    </section>
  );
}

function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("max-w-reading text-lead text-fg-muted", className)}>{children}</p>;
}

function Dot() {
  return <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-pill bg-(--tone)" />;
}

/* ---------------------------------------------------------------- opening */

function Opening({ title }: { title: string }) {
  return (
    <header className="relative isolate">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(60%_60%_at_15%_10%,color-mix(in_oklab,var(--tone)_18%,transparent),transparent_70%),radial-gradient(40%_45%_at_95%_30%,color-mix(in_oklab,#45c7ff_12%,transparent),transparent_70%)]"
      />
      <Container size="wide" className="pt-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-small text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft aria-hidden className="size-4" />
          All projects
        </Link>
      </Container>

      <Container size="wide" className="pt-[calc(var(--spacing-section)*0.45)]">
        <p className="rise flex items-center gap-3 text-label font-medium text-fg-muted">
          <span aria-hidden className="size-2 rounded-pill bg-(--tone)" />
          Case study
        </p>
        <h1 className="rise mt-4 font-display text-[clamp(5.5rem,1rem+19vw,17rem)] leading-[0.82] font-semibold tracking-[-0.055em] text-fg [--rise-delay:80ms]">
          {title}
        </h1>

        {/* Owner-approved artwork, shown whole and at its own proportions. */}
        <figure className="rise relative isolate mt-10 [--rise-delay:140ms] lg:mt-14">
          <Glow className="scale-110" />
          <ShotImage shot={story.hero} eager className="shadow-black/50 shadow-2xl" />
        </figure>

        <div data-reveal className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <p className="text-[clamp(1.25rem,1.05rem+0.9vw,1.875rem)] leading-[1.4] text-balance text-fg lg:col-span-7">
            {story.summary}
          </p>
          <dl className="grid content-start gap-6 border-t border-line pt-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {story.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-eyebrow">{f.label}</dt>
                <dd className="mt-1.5 text-body text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Case study chapters" className="mt-14 border-t border-line pt-6">
          <ol className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {bubblrChapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="group flex gap-3 text-small text-fg-muted transition-colors hover:text-fg"
                >
                  <span className="font-display text-(--tone) tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="group-hover:underline group-hover:underline-offset-4">
                    {c.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </header>
  );
}

/* ---------------------------------------------------------------- overview */

function Overview() {
  return (
    <section aria-labelledby="overview-heading" className="pt-section">
      <Container size="wide">
        <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:gap-14">
          <h2
            id="overview-heading"
            className="text-label font-medium tracking-[0.08em] text-fg-muted uppercase lg:col-span-3"
          >
            Overview
          </h2>
          <p className="font-display text-h3 leading-[1.45] text-fg lg:col-span-9">
            {story.description}
          </p>
        </div>

        <figure data-reveal className="mt-block">
          <ShotImage shot={story.lifestyle} />
        </figure>

        <div className="mt-section grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="space-y-12 lg:col-span-6">
            <div>
              <h3 className="flex items-center gap-3 font-display text-h3 text-fg">
                <span aria-hidden className="h-px w-8 bg-(--tone)" />
                The challenge
              </h3>
              <p className="mt-4 text-body text-fg-muted">{story.challenge}</p>
            </div>
            <div>
              <h3 className="flex items-center gap-3 font-display text-h3 text-fg">
                <span aria-hidden className="h-px w-8 bg-(--tone)" />
                The solution
              </h3>
              <p className="mt-4 text-body text-fg-muted">{story.solution}</p>
            </div>
          </div>
          <div data-reveal className="lg:col-span-6">
            <ShotImage shot={story.challengeShot} />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- 01–08 */

function Context() {
  const c = story.context;
  return (
    <Chapter id="context">
      <Container size="wide" className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <ChapterHead id="context" />
          <Prose className="mt-8">{c.body}</Prose>
        </div>
        <div data-reveal className="relative isolate py-8 lg:col-span-6">
          <Glow />
          <ShotImage shot={c.shot} />
        </div>
      </Container>
    </Chapter>
  );
}

function Research() {
  const r = story.research;
  const [wide, inset] = r.shots;
  return (
    <Chapter id="research">
      <Container size="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <ChapterHead id="research" className="lg:col-span-6" />
          <Prose className="lg:col-span-6 lg:self-end">{r.body}</Prose>
        </div>

        <div className="mt-block grid items-end gap-6 md:grid-cols-12">
          <div data-reveal className="md:col-span-8">
            <ShotImage shot={wide} />
          </div>
          <div data-reveal className="[--reveal-delay:120] md:col-span-4">
            <ShotImage shot={inset} />
          </div>
        </div>

        <ol className="mt-block grid gap-4 sm:grid-cols-2">
          {r.points.map((point, i) => (
            <li
              key={point}
              data-reveal
              style={{ "--reveal-delay": i * 80 } as CSSProperties}
              className="flex gap-5 card border-[color-mix(in_oklab,var(--tone)_24%,transparent)] bg-[color-mix(in_oklab,var(--tone)_5%,var(--color-surface))] p-6 md:p-8"
            >
              <span className="font-display text-h3 text-(--tone) tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-body text-fg">{point}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Chapter>
  );
}

function Strategy() {
  const s = story.strategy;
  return (
    <Chapter id="strategy">
      <Container size="wide">
        <ChapterHead id="strategy" />
        <p
          data-reveal
          className="mt-block max-w-[28ch] font-display text-h2 text-balance text-fg md:max-w-[34ch]"
        >
          {s.statement}
        </p>
        <div className="mt-block grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="relative isolate py-8 lg:col-span-5">
            <Glow />
            <ShotImage shot={s.shot} />
          </div>
          <Prose className="lg:col-span-6 lg:col-start-7">{s.body}</Prose>
        </div>
      </Container>
    </Chapter>
  );
}

function Architecture() {
  const a = story.architecture;
  return (
    <Chapter id="architecture">
      <Container size="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <ChapterHead id="architecture" className="lg:col-span-5" />
          <Prose className="lg:col-span-7 lg:self-end">{a.body}</Prose>
        </div>

        <ul className="mt-block grid gap-4 md:grid-cols-3">
          {a.cards.map((card, i) => (
            <li
              key={card.title}
              data-reveal
              style={{ "--reveal-delay": i * 80 } as CSSProperties}
              className="card p-6 md:p-7"
            >
              <h3 className="font-display text-h3 text-fg">{card.title}</h3>
              <p className="mt-3 text-small text-fg-muted">{card.body}</p>
              {"points" in card && (
                <ul className="mt-4 space-y-2 text-small text-fg-muted">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <Dot />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="relative isolate mt-block grid items-end gap-10 rounded-[28px] border border-line bg-[linear-gradient(180deg,color-mix(in_oklab,var(--tone)_7%,var(--color-surface)),var(--color-canvas))] px-6 py-10 sm:grid-cols-[1.2fr_0.7fr_1fr] md:px-10 md:py-14">
          {a.shots.map((shot, i) => (
            <div key={shot.src} data-reveal style={{ "--reveal-delay": i * 100 } as CSSProperties}>
              <ShotImage shot={shot} />
            </div>
          ))}
        </div>
      </Container>
    </Chapter>
  );
}

function Interaction() {
  const x = story.interaction;
  return (
    <Chapter id="interaction">
      <Container size="wide">
        <ChapterHead id="interaction" />
        <div className="relative isolate mt-block grid items-end gap-10 rounded-[28px] border border-line bg-[radial-gradient(70%_80%_at_50%_100%,color-mix(in_oklab,var(--tone)_16%,transparent),transparent_75%)] px-6 py-10 sm:grid-cols-[0.8fr_1fr_1.35fr] md:px-10 md:py-14">
          {x.shots.map((shot, i) => (
            <div key={shot.src} data-reveal style={{ "--reveal-delay": i * 100 } as CSSProperties}>
              <ShotImage shot={shot} />
            </div>
          ))}
        </div>
        <div className="mt-block grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Prose className="lg:col-span-5">{x.body}</Prose>
          <div data-reveal className="relative isolate py-6 lg:col-span-7">
            <Glow />
            <ShotImage shot={x.profiles} />
          </div>
        </div>
      </Container>
    </Chapter>
  );
}

function Identity() {
  const v = story.identity;
  const [profile, photo] = v.shots;
  return (
    <Chapter id="identity">
      <Container size="wide" className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="relative isolate order-2 py-8 lg:order-1 lg:col-span-4">
          <Glow />
          <ShotImage shot={profile} />
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
          <ChapterHead id="identity" />
          <Prose className="mt-8">{v.body}</Prose>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {v.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-body text-fg">
                <Dot />
                {pt}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10 max-w-md">
            <ShotImage shot={photo} className="mx-0" />
          </div>
        </div>
      </Container>
    </Chapter>
  );
}

function System() {
  const s = story.system;
  return (
    <Chapter id="system">
      <Container size="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <ChapterHead id="system" className="lg:col-span-5" />
          <Prose className="lg:col-span-7 lg:self-end">{s.body}</Prose>
        </div>
        <div
          data-reveal
          className="relative isolate mt-block rounded-[28px] border border-line bg-[linear-gradient(180deg,var(--color-surface),var(--color-canvas))] px-4 py-10 md:px-10 md:py-16"
        >
          <Glow />
          <ShotImage shot={s.shot} />
        </div>
      </Container>
    </Chapter>
  );
}

function Validation() {
  const v = story.validation;
  return (
    <Chapter id="validation">
      <Container size="wide" className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <ChapterHead id="validation" />
          <Prose className="mt-8">{v.body}</Prose>

          <div data-reveal className="mt-10 space-y-4">
            <div className="card p-6">
              <h3 className="font-display text-h3 text-fg">Verified findings</h3>
              {v.verified.length > 0 ? (
                <ul className="mt-4 space-y-3 text-body text-fg-muted">
                  {v.verified.map((f) => (
                    <li key={f} className="flex gap-3">
                      <Dot />
                      {f}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-small text-fg-muted">None confirmed yet.</p>
              )}
            </div>

            <div className="rounded-card border border-dashed border-line-strong p-6">
              <h3 className="flex flex-wrap items-center gap-3 font-display text-h3 text-fg">
                Awaiting confirmation
                <span className="rounded-pill border border-line-strong px-2.5 py-0.5 font-sans text-caption tracking-[0.06em] text-fg-muted uppercase">
                  Not yet verified
                </span>
              </h3>
              <ul className="mt-4 space-y-3 text-body text-fg-muted">
                {v.awaiting.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 size-2 shrink-0 rounded-pill border border-fg-subtle"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div data-reveal className="lg:col-span-6 lg:self-center">
          <ShotImage shot={v.shot} />
        </div>
      </Container>
    </Chapter>
  );
}

function Closing() {
  return (
    <section aria-label="Bubblr in use" className="pt-section pb-section">
      <Container size="wide">
        <figure data-reveal className="relative isolate py-6">
          <Glow className="scale-110" />
          <ShotImage shot={story.closing} className="shadow-black/50 shadow-2xl" />
        </figure>
      </Container>
    </section>
  );
}
