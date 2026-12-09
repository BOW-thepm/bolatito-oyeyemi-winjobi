import { ArrowLeft } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import {
  bubblrSections,
  bubblrStory as story,
  type BubblrSectionId,
  type Shot,
} from "~/content/case-studies/bubblr";
import { cn } from "~/lib/cn";
import { useReveal } from "~/lib/useReveal";

/**
 * Bubblr's own editorial case-study layout. It follows the original case study's sequence
 * section by section (opening, details, challenge, problem statement, research, typography and
 * colour, splash and onboarding, home, explore, profile, parental control, closing) and
 * re-presents it: alternating text and image rows, full-width product stages and photographs.
 * Images are never cropped or enlarged past their pixel size.
 */
export function BubblrCaseStudy({ title }: { title: string }) {
  useReveal();

  return (
    <article style={{ "--tone": story.tone } as CSSProperties} className="overflow-x-clip">
      <Opening title={title} />
      <Challenge />
      <Problem />
      <Research />
      <Identity />
      <Onboarding />
      <Home />
      <FullPhoto shot={story.onTheGo} label="Bubblr on the go" />
      <Explore />
      <FullPhoto shot={story.reactions} label="Bubblr reactions" />
      <Profile />
      <Parental />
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

function labelOf(id: BubblrSectionId) {
  return bubblrSections.find((s) => s.id === id)!.label;
}

/** A section of the original case study: anchor, accessible name and vertical rhythm. */
function Section({
  id,
  children,
  className,
}: {
  id: BubblrSectionId;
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

/** The original's section label: a tone dot and a short name. */
function Label({ id, className }: { id: BubblrSectionId; className?: string }) {
  return (
    <h2
      id={`${id}-heading`}
      className={cn(
        "flex items-center gap-3 text-label font-medium tracking-[0.08em] text-fg-muted uppercase",
        className,
      )}
    >
      <span aria-hidden className="size-2 rounded-pill bg-(--tone)" />
      {labelOf(id)}
    </h2>
  );
}

/** Section text, set large: the original reads as a statement under each label. */
function Statement({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mt-6 font-display text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)] leading-[1.45] text-pretty text-fg",
        className,
      )}
    >
      {children}
    </p>
  );
}

function Dot() {
  return <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-pill bg-(--tone)" />;
}

/** A dark panel that presents a product render, with the screen's name as a small tag. */
function Stage({
  shot,
  caption,
  className,
  eager,
}: {
  shot: Shot;
  caption: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure
      data-reveal
      className={cn(
        "relative isolate flex flex-col overflow-hidden rounded-[28px] border border-line bg-[linear-gradient(180deg,color-mix(in_oklab,var(--tone)_7%,var(--color-surface)),var(--color-canvas))] px-5 pt-14 pb-8 md:px-10 md:pt-16 md:pb-12",
        className,
      )}
    >
      <figcaption className="absolute top-4 left-4 rounded-pill border border-line-strong bg-canvas/60 px-3 py-1 text-caption text-fg-muted md:top-5 md:left-5">
        {caption}
      </figcaption>
      <div className="relative isolate my-auto">
        <Glow />
        <ShotImage shot={shot} eager={eager} />
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------- opening and details */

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
        {/* Lower case, as in the original case study and the product's wordmark. */}
        <h1 className="rise mt-4 font-display text-[clamp(5.5rem,1rem+19vw,17rem)] leading-[0.82] font-semibold tracking-[-0.055em] text-fg lowercase [--rise-delay:80ms]">
          {title}
        </h1>

        {/* Owner-approved artwork, shown whole and at its own proportions. */}
        <figure className="rise relative isolate mt-10 [--rise-delay:140ms] lg:mt-14">
          <Glow className="scale-110" />
          <ShotImage shot={story.artwork} eager className="shadow-black/50 shadow-2xl" />
        </figure>

        <div data-reveal className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <p className="text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] leading-[1.55] text-pretty text-fg lg:col-span-8">
            {story.description}
          </p>
        </div>

        {/* The original opening photograph. */}
        <figure data-reveal className="mt-block">
          <ShotImage shot={story.lifestyle} />
        </figure>

        {/* Details row. */}
        <dl
          data-reveal
          className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-3 md:mt-12"
        >
          {story.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-eyebrow">{f.label}</dt>
              <dd className="mt-1.5 text-body text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </header>
  );
}

/* ---------------------------------------------------------------- the original sections */

function Challenge() {
  const c = story.challenge;
  return (
    <Section id="challenge">
      <Container size="wide" className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="lg:col-span-5">
          <Label id="challenge" />
          <Statement>{c.body}</Statement>
        </div>
        <div data-reveal className="lg:col-span-7">
          <ShotImage shot={c.shot} />
        </div>
      </Container>
    </Section>
  );
}

function Problem() {
  const p = story.problem;
  return (
    <Section id="problem">
      <Container size="wide">
        <figure data-reveal>
          <ShotImage shot={p.shot} />
        </figure>
        <div data-reveal className="mt-block grid gap-6 lg:grid-cols-12 lg:gap-14">
          <Label id="problem" className="self-start lg:col-span-4 lg:mt-3" />
          <Statement className="mt-0 lg:col-span-8">{p.body}</Statement>
        </div>
      </Container>
    </Section>
  );
}

function Research() {
  const r = story.research;
  return (
    <Section id="research">
      <Container size="wide" className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <Label id="research" />
            <Statement>{r.body}</Statement>
          </div>
        </div>
        <ol className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-7">
          {r.points.map((point, i) => (
            <li
              key={point}
              data-reveal
              style={{ "--reveal-delay": i * 80 } as CSSProperties}
              className="flex flex-col gap-6 card border-[color-mix(in_oklab,var(--tone)_24%,transparent)] bg-[color-mix(in_oklab,var(--tone)_5%,var(--color-surface))] p-6 md:p-8"
            >
              <span className="font-display text-h2 text-(--tone) tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-body text-fg">{point}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function Identity() {
  const v = story.identity;
  return (
    <Section id="identity">
      <Container size="wide">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[28px] border border-line bg-[radial-gradient(80%_90%_at_100%_0%,color-mix(in_oklab,var(--tone)_16%,transparent),transparent_70%),var(--color-surface)] px-6 py-12 md:px-12 md:py-16"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Label id="identity" />
              <Statement>{v.body}</Statement>
            </div>
            <ul className="grid content-end gap-3 lg:col-span-5">
              {v.points.map((pt) => (
                <li
                  key={pt}
                  className="flex gap-3 rounded-card border border-line bg-canvas/50 px-5 py-4 text-body text-fg"
                >
                  <Dot />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Onboarding() {
  const o = story.onboarding;
  return (
    <Section id="onboarding">
      <Container size="wide">
        <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:gap-14">
          <Label id="onboarding" className="self-start lg:col-span-4 lg:mt-3" />
          <Statement className="mt-0 lg:col-span-8">{o.body}</Statement>
        </div>
        <Stage shot={o.shot} caption={o.caption} className="mt-block" />
        <div className="mt-4 grid items-stretch gap-4 md:grid-cols-[1.6fr_1fr]">
          {o.more.map((m) => (
            <Stage key={m.caption} shot={m.shot} caption={m.caption} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function Home() {
  const h = story.home;
  const [videos, profiles] = h.more;
  return (
    <Section id="home">
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="lg:col-span-5">
            <Label id="home" />
            <Statement>{h.body}</Statement>
          </div>
          <Stage shot={h.shot} caption={h.caption} className="lg:col-span-7" />
        </div>
        <div className="mt-4 grid items-stretch gap-4 md:grid-cols-[1fr_1.5fr]">
          <Stage shot={videos.shot} caption={videos.caption} />
          <Stage shot={profiles.shot} caption={profiles.caption} />
        </div>
      </Container>
    </Section>
  );
}

/** One of the original full-width photographs between the product sections. */
function FullPhoto({ shot, label }: { shot: Shot; label: string }) {
  return (
    <section aria-label={label} className="pt-section">
      <Container size="wide">
        <figure data-reveal>
          <ShotImage shot={shot} />
        </figure>
      </Container>
    </section>
  );
}

function Explore() {
  const e = story.explore;
  const [spaces, live] = e.more;
  return (
    <Section id="explore">
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Stage shot={e.shot} caption={e.caption} className="order-2 lg:order-1 lg:col-span-7" />
          <div data-reveal className="order-1 lg:order-2 lg:col-span-5">
            <Label id="explore" />
            <Statement>{e.body}</Statement>
          </div>
        </div>
        <Stage shot={spaces.shot} caption={spaces.caption} className="mt-4" />
        <Stage shot={live.shot} caption={live.caption} className="mt-4" />
      </Container>
    </Section>
  );
}

function Profile() {
  const p = story.profile;
  return (
    <Section id="profile">
      <Container size="wide" className="grid items-center gap-10 md:grid-cols-12 lg:gap-14">
        <Stage shot={p.shot} caption={p.caption} className="md:col-span-6 lg:col-span-5" />
        <div data-reveal className="md:col-span-6 lg:col-span-6 lg:col-start-7">
          {/* The original Profile text cannot be recovered, so the section shows its name only. */}
          <span aria-hidden className="block size-2 rounded-pill bg-(--tone)" />
          <h2
            id="profile-heading"
            className="mt-6 font-display text-[clamp(3rem,2rem+4vw,6rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-fg"
          >
            {labelOf("profile")}
          </h2>
        </div>
      </Container>
    </Section>
  );
}

function Parental() {
  const p = story.parental;
  return (
    <Section id="parental-control">
      <Container size="wide" className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="lg:col-span-6">
          <Label id="parental-control" />
          <Statement>{p.body}</Statement>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-body text-fg">
                <Dot />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ShotImage shot={p.photo} className="mx-0" />
          </div>
        </div>
        <div data-reveal className="lg:col-span-6">
          <ShotImage shot={p.shot} />
        </div>
      </Container>
    </Section>
  );
}

function Closing() {
  const c = story.closing;
  return (
    <section
      id="closing"
      aria-labelledby="closing-heading"
      className="scroll-mt-[calc(var(--header-height)+2rem)] pt-section pb-section"
    >
      <Container size="wide">
        <h2
          id="closing-heading"
          data-reveal
          className="max-w-[26ch] font-display text-h1 text-balance text-fg"
        >
          {story.summary}
        </h2>
        <div className="mt-block grid items-stretch gap-4 lg:grid-cols-12">
          <div data-reveal className="card p-6 md:p-10 lg:col-span-6">
            <p className="text-lead text-fg-muted">{c.body}</p>
          </div>
          <figure data-reveal className="flex items-center lg:col-span-6">
            <ShotImage shot={c.shot} />
          </figure>
        </div>
      </Container>
    </section>
  );
}
