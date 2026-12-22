import { CaseVideo, type CaseVideoSource } from "./CaseVideo";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Container } from "~/components/layout/Container";
import { ButtonLink } from "~/components/ui/Button";
import type { AlbumSlide, CaseStudy, Shot } from "~/content/case-studies/types";
import { cn } from "~/lib/cn";
import { BackLink, Facts, ImmersiveBackdrop } from "./CaseHero";

/*
 * The story opening and its building blocks, first made for Bubblr and shared with the case
 * studies that use the same opening (MSC). Each project keeps its own content and imagery; only
 * the visual treatment is shared.
 */

export const kindClass = {
  photo: "rounded-media border border-line bg-surface",
  device: "drop-shadow-[0_30px_60px_rgb(0_0_0/0.55)]",
} as const;

/** One of the owner's images at no more than its own pixel width. */
export function ShotImage({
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
export const panel =
  "relative isolate overflow-hidden rounded-card border border-line bg-[radial-gradient(60%_60%_at_50%_45%,color-mix(in_oklab,var(--tone)_12%,transparent),transparent_75%),var(--color-surface)]";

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
export function Album({
  label,
  slides,
  autoplay = false,
  frame = "panel",
  backdrop,
}: {
  label: string;
  slides: readonly AlbumSlide[];
  autoplay?: boolean;
  /**
   * panel: a section album (dark panel, 16:9 from md, controls below the screens on phones).
   * hero: the opening album, framed like Bubblr's hero image (16:9, media radius, shadow) with
   * the counter and controls over the screens.
   */
  frame?: "panel" | "hero";
  /**
   * hero only: a photo shown dimmed (65% brightness, as in PaydayHub's original) behind the
   * screens, which then sit inset so they are shown whole.
   */
  backdrop?: Shot;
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
  const hero = frame === "hero";
  // Section albums without captions (PaydayHub) need no caption paragraph; Bubblr's albums
  // and the opening albums keep it, so their spacing is unchanged.
  const hasCaption = hero || slides.some((s) => s.caption);
  const inset = hero && backdrop !== undefined;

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
  const side = hero
    ? "absolute top-1/2 z-10 size-9 -translate-y-1/2 md:size-11"
    : "md:absolute md:top-1/2 md:z-10 md:-translate-y-1/2";
  const live = running ? "off" : "polite";

  return (
    <div ref={ref} className="space-y-block">
      {hasCaption && (
        <p
          data-reveal
          aria-live={live}
          className="max-w-reading text-lead text-pretty text-fg-muted"
        >
          {slide.caption}
        </p>
      )}
      <section
        data-reveal={hero ? undefined : true}
        aria-roledescription="carousel"
        aria-label={`${label} album`}
        className={cn(
          panel,
          hero
            ? "shadow-black/50 aspect-video rounded-media shadow-2xl"
            : "flex flex-col px-4 pt-16 pb-6 md:aspect-video md:px-20 md:pt-16 md:pb-12",
        )}
      >
        {/* A single opening image needs no counter (section albums keep theirs, as originals do). */}
        <p
          hidden={hero && count < 2}
          aria-live={live}
          className={cn(
            "bg-black/55 text-white absolute top-4 left-4 z-10 rounded-pill px-3.5 py-1.5 text-caption font-medium tracking-[0.15em] uppercase tabular-nums md:top-5 md:left-5",
            // Over screens, the counter needs the original's dark pill (rgba(0,0,0,.55)).
            hero && "bg-[rgb(0_0_0/0.55)] text-[#fff] backdrop-blur-sm",
          )}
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
        {inset && (
          <img
            src={backdrop.src}
            alt=""
            width={backdrop.width}
            height={backdrop.height}
            decoding="async"
            className="absolute inset-0 size-full object-cover brightness-[0.65]"
          />
        )}
        <div
          className={
            hero
              ? "absolute inset-0"
              : "relative h-[17rem] sm:h-[24rem] md:h-auto md:min-h-0 md:flex-1"
          }
        >
          {slides.map((s, i) => (
            <div
              key={s.shots[0]!.src}
              aria-roledescription="slide"
              aria-label={`${pad(i + 1)} / ${pad(count)}`}
              aria-hidden={i !== index}
              className={cn(
                "absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-(--duration-slow) ease-out motion-reduce:transition-none md:gap-4",
                i === index ? "opacity-100" : "pointer-events-none opacity-0",
                inset && "px-[9%] py-[6%]",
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
        {/* With one slide there is nothing to move to: no controls, as in the original. */}
        {count > 1 && (
          <div className={hero ? "contents" : "mt-6 flex justify-center gap-3 md:contents"}>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className={cn(control, side, hero ? "left-3 md:left-5" : "md:left-5")}
            >
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className={cn(control, side, hero ? "right-3 md:right-5" : "md:right-5")}
            >
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

/**
 * The story opening (Bubblr's hero): back link, metadata line, display title, summary, an
 * optional call to action, then the opening image (16:9) or album, and the details row.
 */
export function StoryOpening({
  title,
  eyebrow,
  intro,
  action,
  image,
  album,
  facts,
  video,
  lowercaseTitle = false,
}: {
  title: string;
  eyebrow: readonly string[];
  intro: string;
  action?: { label: string; href: string };
  /** A single opening image, framed 16:9. */
  image?: Shot;
  /** Or an opening video, shown whole. */
  video?: CaseVideoSource;
  /** Or an opening album, in the same frame. */
  album?: { label: string; slides: readonly AlbumSlide[]; backdrop?: Shot };
  facts: CaseStudy["facts"];
  /** Bubblr's title is lower case, as in its original page and wordmark. */
  lowercaseTitle?: boolean;
}) {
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
          {eyebrow.join(" • ")}
        </p>
        <h1
          className={cn(
            "rise mt-6 text-display text-balance [--rise-delay:80ms]",
            lowercaseTitle && "lowercase",
          )}
        >
          {title}
        </h1>
        <p className="rise mt-8 max-w-reading text-lead text-fg-muted [--rise-delay:140ms]">
          {intro}
        </p>
        {action && (
          <ButtonLink href={action.href} size="lg" className="rise mt-10 [--rise-delay:180ms]">
            {action.label}
          </ButtonLink>
        )}
      </Container>
      <Container size="wide" className="mt-block">
        <figure className="rise [--rise-delay:200ms]">
          {image && (
            <ShotImage
              shot={image}
              eager
              className="shadow-black/50 aspect-video object-cover shadow-2xl"
            />
          )}
          {video && (
            <div className="mx-auto max-w-[68.375rem]">
              <CaseVideo video={video} />
            </div>
          )}
          {/* As wide as Bubblr's opening image (1094px), so both openings share one frame. */}
          {album && (
            <div className="mx-auto max-w-[68.375rem]">
              <Album
                label={album.label}
                slides={album.slides}
                frame="hero"
                backdrop={album.backdrop}
              />
            </div>
          )}
        </figure>
      </Container>
      <Container className="pt-12 pb-12">
        <Facts facts={facts} />
      </Container>
    </header>
  );
}
