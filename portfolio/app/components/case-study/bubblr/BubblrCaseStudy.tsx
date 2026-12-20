import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Container } from "~/components/layout/Container";
// Baloo 2, bubblr's typeface, self-hosted for the typography sample (SIL Open Font License).
import "@fontsource/baloo-2/latin-400.css";
import "@fontsource/baloo-2/latin-500.css";
import "@fontsource/baloo-2/latin-600.css";
import "@fontsource/baloo-2/latin-700.css";
import { ButtonLink } from "~/components/ui/Button";
import {
  bubblrSections,
  bubblrStory as story,
  type AlbumSlide,
  type BubblrSectionId,
  type Shot,
} from "~/content/case-studies/bubblr";
import { cn } from "~/lib/cn";
import { useReveal } from "~/lib/useReveal";
import { BackLink, Facts, ImmersiveBackdrop } from "../CaseHero";
import { SectionNav, useActiveSection } from "../CaseStudyView";

/**
 * Bubblr's case study. It reproduces the original Bubblr page (the owner's AppDeploy
 * screenshots) section by section, with its own copy, images and image order, inside the shared
 * case-study framework: the immersive opening used by Cosmic Defender, the details row, the
 * sticky section navigation and the shared section labels. Frames follow the original page's
 * layout (16:9 hero, dark panels for the device renders, a 4:5 Impact photo); images are never
 * enlarged past their pixel size.
 */
const sectionIds = bubblrSections.map((s) => s.id);
const navItems = bubblrSections.map((s) => ({ id: s.id, label: s.nav }));

export function BubblrCaseStudy({ title }: { title: string }) {
  useReveal();
  const active = useActiveSection(sectionIds);

  return (
    <article style={{ "--tone": story.tone } as CSSProperties} className="overflow-x-clip">
      <Opening title={title} />
      <Container className="grid gap-x-14 pb-section lg:grid-cols-[11rem_minmax(0,1fr)]">
        <SectionNav sections={navItems} active={active} />
        <div>
          <BrandDesign />
          <Problem />
          <Audience />
          <DesignSystem />
          <Onboarding />
          <HomePage />
          <ExplorePage />
          <Profile />
          <Impact />
        </div>
      </Container>
    </article>
  );
}

/* ---------------------------------------------------------------- building blocks */

const kindClass = {
  photo: "rounded-media border border-line bg-surface",
  device: "drop-shadow-[0_30px_60px_rgb(0_0_0/0.55)]",
} as const;

/** One of the owner's images at no more than its own pixel width, never cropped. */
function ShotImage({
  shot,
  className,
  style,
  eager = false,
}: {
  shot: Shot;
  className?: string;
  style?: CSSProperties;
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
      style={{ maxWidth: `min(100%, ${shot.width}px)`, ...style }}
      className={cn("mx-auto block h-auto w-full", kindClass[shot.kind], className)}
    />
  );
}

/** The dark panel product renders sit on, as in the original page. */
const panel =
  "relative isolate overflow-hidden rounded-card border border-line bg-[radial-gradient(60%_60%_at_50%_45%,color-mix(in_oklab,var(--tone)_12%,transparent),transparent_75%),var(--color-surface)]";

function labelOf(id: BubblrSectionId) {
  return bubblrSections.find((s) => s.id === id)!.label;
}

/** A section of the original page: anchor, shared label style and vertical rhythm. */
function Section({
  id,
  title,
  children,
}: {
  id: BubblrSectionId;
  /** A heading under the label, where the original has one. */
  title?: string;
  children: ReactNode;
}) {
  const dot = <span aria-hidden className="size-2 rounded-[2px] bg-(--tone)" />;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-[calc(var(--header-height)+2rem)] pt-section"
    >
      {title ? (
        <div data-reveal>
          <p className="flex items-center gap-3 text-label font-medium text-fg-muted">
            {dot}
            {labelOf(id)}
          </p>
          <h2 id={`${id}-heading`} className="mt-5 max-w-[22ch] text-h2 text-balance">
            {title}
          </h2>
        </div>
      ) : (
        <h2
          id={`${id}-heading`}
          data-reveal
          className="flex items-center gap-3 font-sans text-label font-medium text-fg-muted"
        >
          {dot}
          {labelOf(id)}
        </h2>
      )}
      <div className="mt-block space-y-block">{children}</div>
    </section>
  );
}

/** A section's original text. */
function Copy({ children }: { children: ReactNode }) {
  return (
    <p data-reveal className="max-w-reading text-lead text-pretty text-fg-muted">
      {children}
    </p>
  );
}

/** A dark panel holding one transparent device render, anchored to its bottom edge. */
function DevicePanel({ shot, className }: { shot: Shot; className?: string }) {
  return (
    <div data-reveal className={cn(panel, "flex items-end justify-center px-5 pt-6", className)}>
      <ShotImage
        shot={shot}
        className="mx-0 h-full w-auto object-contain object-bottom"
        style={{ maxWidth: `min(100%, ${shot.width}px)` }}
      />
    </div>
  );
}

function Photo({ shot }: { shot: Shot }) {
  return (
    <figure data-reveal>
      <ShotImage shot={shot} />
    </figure>
  );
}

const AUTOPLAY_MS = 4500;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * The original page's image album: one slide at a time, each with one or more screens side by
 * side, previous and next controls, an "Album · 01 / 04" counter, and the slide's own caption in
 * place of the section's paragraph (as in the original). Only the Home page album advances on its
 * own, as in the original; here it pauses on hover or focus, stops for good once the visitor uses
 * the controls, can be paused and played, stays still under reduced motion and only runs on
 * screen. Nothing is announced while it advances by itself.
 */
function Album({
  label,
  slides,
  autoplay = false,
}: {
  label: string;
  slides: readonly AlbumSlide[];
  autoplay?: boolean;
}) {
  const [index, setIndex] = useState(0);
  // null until the visitor chooses: then autoplay runs unless they prefer reduced motion.
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  );
  const playing = choice ?? (autoplay && !reducedMotion);
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = slides.length;
  const pad = (n: number) => String(n).padStart(2, "0");
  const slide = slides[index]!;

  // Pause while the pointer or keyboard focus is inside, and while off screen.
  useEffect(() => {
    const el = ref.current;
    if (!autoplay || !el) return;
    const hold = () => setHeld(true);
    const release = (e: Event) => {
      const next = (e as FocusEvent).relatedTarget as Node | null;
      if (e.type === "focusout" && next && el.contains(next)) return;
      if (e.type === "mouseleave" && el.contains(document.activeElement)) return;
      setHeld(false);
    };
    el.addEventListener("mouseenter", hold);
    el.addEventListener("mouseleave", release);
    el.addEventListener("focusin", hold);
    el.addEventListener("focusout", release);
    const io = new IntersectionObserver(([entry]) => setOnScreen(!!entry?.isIntersecting));
    io.observe(el);
    return () => {
      el.removeEventListener("mouseenter", hold);
      el.removeEventListener("mouseleave", release);
      el.removeEventListener("focusin", hold);
      el.removeEventListener("focusout", release);
      io.disconnect();
    };
  }, [autoplay]);

  const running = autoplay && playing && !held && onScreen;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [running, count]);

  const go = (step: number) => {
    setChoice(false);
    setIndex((i) => (i + step + count) % count);
  };

  const control =
    "grid size-11 place-items-center rounded-pill border border-line-strong bg-canvas/70 text-fg backdrop-blur-sm transition-colors duration-(--duration-base) hover:bg-fg hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tone)";
  const side = "md:absolute md:top-1/2 md:z-10 md:-translate-y-1/2";
  const live = running ? "off" : "polite";

  return (
    <div ref={ref} className="space-y-block">
      <p data-reveal aria-live={live} className="max-w-reading text-lead text-pretty text-fg-muted">
        {slide.caption}
      </p>
      <section
        data-reveal
        aria-roledescription="carousel"
        aria-label={`${label} album`}
        className={cn(
          panel,
          "flex flex-col px-4 pt-16 pb-6 md:aspect-video md:px-20 md:pt-16 md:pb-12",
        )}
      >
        <p
          aria-live={live}
          className="bg-black/55 text-white absolute top-4 left-4 rounded-pill px-3.5 py-1.5 text-caption font-medium tracking-[0.15em] uppercase tabular-nums md:top-5 md:left-5"
        >
          Album · {pad(index + 1)} / {pad(count)}
        </p>
        {autoplay && (
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "Pause album" : "Play album"}
            className={cn(control, "absolute top-3 right-3 z-10 size-9 md:top-4 md:right-4")}
          >
            {playing ? (
              <Pause aria-hidden className="size-3.5" />
            ) : (
              <Play aria-hidden className="size-3.5" />
            )}
          </button>
        )}
        <div className="relative h-[17rem] sm:h-[24rem] md:h-auto md:min-h-0 md:flex-1">
          {slides.map((s, i) => (
            <div
              key={s.shots[0]!.src}
              aria-roledescription="slide"
              aria-label={`${pad(i + 1)} / ${pad(count)}`}
              aria-hidden={i !== index}
              className={cn(
                "absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-(--duration-slow) ease-out motion-reduce:transition-none md:gap-4",
                i === index ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              {s.shots.map((shot) => (
                <ShotImage
                  key={shot.src}
                  shot={shot}
                  className="mx-0 h-auto max-h-full w-auto min-w-0 object-contain"
                  style={{
                    maxWidth:
                      s.shots.length > 1
                        ? `min(${shot.width}px, calc((100% - ${s.shots.length - 1}rem) / ${s.shots.length}))`
                        : `min(100%, ${shot.width}px)`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-3 md:contents">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className={cn(control, side, "md:left-5")}
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className={cn(control, side, "md:right-5")}
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- opening (Overview) */

function Opening({ title }: { title: string }) {
  return (
    <header
      id="overview"
      className="relative isolate scroll-mt-[calc(var(--header-height)+2rem)] overflow-hidden border-b border-line"
    >
      <ImmersiveBackdrop />
      <Container size="wide" className="pt-10">
        <BackLink />
      </Container>
      <Container className="flex flex-col items-center pt-[calc(var(--spacing-section)*0.8)] text-center">
        <p className="rise flex items-center gap-3 text-label font-medium text-fg-muted">
          <span aria-hidden className="size-2 rounded-[2px] bg-(--tone)" />
          {story.eyebrow.join(" • ")}
        </p>
        {/* Lower case, as in the original page and the product's wordmark. */}
        <h1 className="rise mt-6 text-display text-balance lowercase [--rise-delay:80ms]">
          {title}
        </h1>
        <p className="rise mt-8 max-w-reading text-lead text-fg-muted [--rise-delay:140ms]">
          {story.intro}
        </p>
        {/* In the original's position, to the original's destination (opens in a new tab). */}
        {story.prototypeUrl && (
          <ButtonLink
            href={story.prototypeUrl}
            size="lg"
            className="rise mt-10 [--rise-delay:180ms]"
          >
            View prototype
          </ButtonLink>
        )}
      </Container>
      <Container size="wide" className="mt-block">
        <figure className="rise [--rise-delay:200ms]">
          {/* 16:9, as the original frames it. */}
          <ShotImage
            shot={story.heroImage}
            eager
            className="shadow-black/50 aspect-video object-cover shadow-2xl"
          />
        </figure>
      </Container>
      <Container className="pt-12 pb-12">
        <Facts facts={story.facts} />
      </Container>
    </header>
  );
}

/* ---------------------------------------------------------------- the original sections */

function BrandDesign() {
  const b = story.brandDesign;
  return (
    <Section id="brand-design">
      <Copy>{b.body}</Copy>
      <DevicePanel shot={b.shot} className="h-[29rem] md:h-[35rem]" />
    </Section>
  );
}

function Problem() {
  const p = story.problem;
  return (
    <Section id="problem">
      <Copy>{p.body}</Copy>
      <Photo shot={p.shot} />
    </Section>
  );
}

function Audience() {
  const a = story.audience;
  return (
    <Section id="audience">
      <Copy>{a.body}</Copy>
      {/* As in the original: four cards in two columns, then Needs on its own, full width. */}
      <div data-reveal className="space-y-px">
        <PersonaGrid cards={a.cards.slice(0, -1)} className="rounded-b-none sm:grid-cols-2" />
        <PersonaGrid cards={a.cards.slice(-1)} className="rounded-t-none" />
      </div>
    </Section>
  );
}

function PersonaGrid({
  cards,
  className,
}: {
  cards: readonly { title: string; points: readonly string[] }[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-px overflow-hidden rounded-card border border-line bg-line",
        className,
      )}
    >
      {cards.map((card) => (
        <li key={card.title} className="bg-surface p-6 md:p-8">
          <h3 className="flex items-center gap-3 font-display text-lead font-medium text-fg">
            <span aria-hidden className="size-1.5 rounded-pill bg-(--tone)" />
            {card.title}
          </h3>
          <ul className="mt-5 space-y-3 text-small text-fg-muted">
            {card.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
                {pt}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

const baloo = '"Baloo 2", system-ui, sans-serif';

function DesignSystem() {
  const d = story.designSystem;
  return (
    <Section id="design-system" title={d.heading}>
      <div data-reveal className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="card p-6 md:p-8">
          <p className="text-small text-fg-muted">{d.typeface}</p>
          {/* Set in Baloo 2 itself: the sample and each weight in its own weight. */}
          <p
            aria-hidden
            style={{ fontFamily: baloo }}
            className="mt-6 text-[clamp(4.5rem,3.5rem+4vw,7rem)] leading-none font-bold text-fg"
          >
            Aa
          </p>
          <ul
            aria-label={`${d.typeface} weights`}
            style={{ fontFamily: baloo }}
            className="mt-8 space-y-1 text-lead text-fg-muted"
          >
            {d.weights.map((w) => (
              <li key={w.label} style={{ fontWeight: w.value }}>
                {w.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6 md:p-8">
          <p className="text-body text-fg-muted">{d.typefaceBody}</p>
        </div>
      </div>

      <div>
        <ul
          aria-label="Colour swatches"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5"
        >
          {d.swatches.map((s, i) => (
            <li
              key={s.name}
              data-reveal
              style={{ "--reveal-delay": i * 40 } as CSSProperties}
              className="overflow-hidden rounded-card border border-line bg-surface"
            >
              <div
                aria-hidden
                className="h-20 border-b border-line"
                style={{ background: s.fill }}
              />
              <div className="px-4 py-3">
                <p className="text-small font-medium text-fg">{s.name}</p>
                <p className="mt-1 text-caption text-fg-muted tabular-nums">{s.value}</p>
              </div>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-6 max-w-reading text-body text-fg-muted">
          {d.swatchNote}
        </p>
      </div>
    </Section>
  );
}

function Onboarding() {
  const o = story.onboarding;
  return (
    <Section id="onboarding">
      <Album label={labelOf("onboarding")} slides={o.album} />
    </Section>
  );
}

function HomePage() {
  const h = story.home;
  return (
    <Section id="home">
      <Album label={labelOf("home")} slides={h.album} autoplay={h.autoplay} />
      <Photo shot={h.photo} />
    </Section>
  );
}

function ExplorePage() {
  const e = story.explore;
  return (
    <Section id="explore">
      <Album label={labelOf("explore")} slides={e.album} />
      <Photo shot={e.photo} />
    </Section>
  );
}

function TextItem({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-display text-h3 text-fg">{title}</h3>
      <p className="mt-3 text-body text-fg-muted">{body}</p>
    </div>
  );
}

function Profile() {
  const p = story.profile;
  const parental = p.parental;
  return (
    <Section id="profile">
      <Copy>{p.body}</Copy>
      <div data-reveal className="grid items-center gap-8 md:grid-cols-2 lg:gap-10">
        <div className={cn(panel, "px-6 pt-10 md:px-10")}>
          <ShotImage shot={p.shot} className="max-h-[34rem] w-auto" />
        </div>
        <div className="space-y-8">
          {p.points.map((pt) => (
            <TextItem key={pt.title} title={pt.title} body={pt.body} />
          ))}
        </div>
      </div>
      <div data-reveal className="grid items-center gap-8 md:grid-cols-2 lg:gap-10">
        <div className="space-y-8">
          <TextItem title={parental.title} body={parental.body} />
          <ShotImage shot={parental.photo} className="mx-0" />
        </div>
        <DevicePanel shot={parental.shot} className="h-[31rem] md:h-[35rem]" />
      </div>
    </Section>
  );
}

function Impact() {
  const im = story.impact;
  return (
    <Section id="impact">
      <Copy>{im.body}</Copy>
      <div data-reveal className="grid gap-6 md:grid-cols-[minmax(0,1.12fr)_minmax(18rem,0.88fr)]">
        <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
          {im.cards.map((card) => (
            <li key={card.title} className="bg-surface p-6 md:p-8">
              {/* bubblr's primary gradient behind the original's emoji. */}
              <span
                aria-hidden
                className="grid size-11 place-items-center rounded-[12px] bg-[linear-gradient(135deg,#7B5CFF,#45C6FF)] text-[1.25rem] leading-none"
              >
                {card.icon}
              </span>
              <h3 className="mt-6 font-display text-lead font-medium text-fg">{card.title}</h3>
              <p className="mt-3 text-small text-fg-muted">{card.body}</p>
            </li>
          ))}
        </ul>
        {/* 4:5, as the original frames it. */}
        <ShotImage
          shot={im.shot}
          className="aspect-[4/5] h-full min-h-[26rem] object-cover"
          style={{ maxWidth: "100%" }}
        />
      </div>
    </Section>
  );
}
