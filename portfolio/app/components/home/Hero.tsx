import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
// The owner's own photographs for the headline's two frames (December 2026), used as supplied.
import portrait from "~/assets/images/hero/Copper-Haired Woman in Green Polo.webp";
import lagos from "~/assets/images/hero/image(20261222-214817).webp";
import { Container } from "~/components/layout/Container";
import { buttonStyles } from "~/components/ui/Button";
import { hero } from "~/content/home";
import { profile } from "~/content/profile";
import { cn } from "~/lib/cn";

const delay = (s: number) => ({ "--rise-delay": `${s}s` }) as CSSProperties;

/**
 * Homepage hero (owner direction, December 2026): an editorial serif headline, "Product
 * [portrait] Designer / based in [Lagos] Lagos", with two matching rounded frames set inside
 * the lines of type, and thin strokes, crosshairs and corner marks giving it structure.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[min(calc(100svh-var(--header-height)),56rem)] flex-col overflow-hidden"
    >
      {/* Atmosphere: the BOW purple, low and to the right, and a faint wash at the top left. */}
      <div
        aria-hidden
        className="absolute -top-48 right-[-12%] -z-10 h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(160_108_224/0.17),transparent)]"
      />
      <div
        aria-hidden
        className="absolute bottom-[-20rem] left-[-14rem] -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(160_108_224/0.07),transparent)]"
      />

      <Container size="wide" className="flex flex-1 flex-col pt-8 pb-10 md:pt-10">
        {/* Meta row */}
        <div
          className="rise flex items-center justify-between text-caption tracking-[0.2em] text-fg-subtle uppercase"
          style={delay(0)}
        >
          <span>{hero.meta}</span>
          <span className="inline-flex items-center gap-2.5 text-fg-muted">
            <span aria-hidden className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-pill bg-brand opacity-60 motion-reduce:animate-none" />
              <span className="relative size-1.5 rounded-pill bg-brand" />
            </span>
            {hero.availability}
          </span>
        </div>

        {/* Headline, framed by the strokes */}
        <div className="relative mb-4 flex flex-1 items-center pt-20 pb-16 md:pt-24 md:pb-20">
          <Strokes />
          <h1
            id="hero-title"
            className="relative w-full font-serif leading-[0.9] font-normal tracking-[-0.02em] text-fg [--hero:clamp(3.4rem,16.5vw,6.5rem)] md:[--hero:clamp(5rem,10.6vw,11.5rem)]"
          >
            <span className="sr-only">{profile.name}, </span>
            <span
              className="rise flex flex-wrap items-center gap-x-[0.16em] gap-y-[0.08em] text-(length:--hero)"
              style={delay(0.05)}
            >
              <span>{hero.title.lead}</span>
              <Frame delayS={0.3}>
                <img
                  src={portrait}
                  alt=""
                  width={1254}
                  height={1254}
                  fetchPriority="high"
                  className="size-full object-cover object-[50%_38%]"
                />
              </Frame>
              <span className="italic">{hero.title.trail}</span>
            </span>
            <span
              className="rise flex flex-wrap items-center gap-x-[0.16em] gap-y-[0.08em] text-[calc(var(--hero)*0.6)] md:justify-end md:pr-[4%]"
              style={{ ...delay(0.18), marginTop: "calc(var(--hero) * 0.12)" }}
            >
              <span className="text-fg-muted italic">{hero.title.basedIn}</span>
              <Frame delayS={0.45}>
                <img
                  src={lagos}
                  alt=""
                  width={736}
                  height={1308}
                  className="size-full object-cover object-[50%_34%]"
                />
              </Frame>
              <span>{hero.title.city}</span>
            </span>
          </h1>
        </div>

        {/* Description and actions */}
        <div className="grid items-end gap-8 md:grid-cols-12">
          <p
            className="rise max-w-[30ch] text-lead text-fg-muted md:col-span-6"
            style={delay(0.35)}
          >
            {hero.description}
          </p>
          <div
            className="rise flex flex-wrap gap-3 md:col-span-6 md:justify-end"
            style={delay(0.45)}
          >
            <Link
              to={hero.primaryAction.href}
              className={cn(buttonStyles({ size: "lg" }), "group")}
            >
              {hero.primaryAction.label}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              to={hero.secondaryAction.href}
              className={buttonStyles({ variant: "secondary", size: "lg" })}
            >
              {hero.secondaryAction.label}
            </Link>
          </div>
        </div>

        {/* Figures row, on a rule with ticks at its column breaks */}
        <div className="mt-12">
          <div aria-hidden className="relative">
            <div className="rule-draw h-px bg-line-strong" style={delay(0.4)} />
            <span className="absolute top-0 left-0 h-2 w-px bg-fg-subtle/60" />
            <span className="absolute top-0 right-0 h-2 w-px bg-fg-subtle/60" />
          </div>
          <div
            className="rise flex flex-wrap items-end justify-between gap-6 pt-6"
            style={delay(0.6)}
          >
            <dl className="flex items-stretch">
              {hero.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={cn(
                    "flex flex-col-reverse pr-8 md:pr-14",
                    i > 0 && "border-l border-line pl-8 md:pl-14",
                    i === 2 && "hidden sm:flex",
                  )}
                >
                  <dt className="mt-1.5 text-caption tracking-[0.2em] text-fg-subtle uppercase">
                    {s.label}
                  </dt>
                  <dd className="font-serif text-[clamp(2rem,3vw,2.75rem)] leading-none text-fg">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="#about"
              className="group flex items-center gap-2 text-caption tracking-[0.2em] text-fg-subtle uppercase transition-colors hover:text-fg"
            >
              Scroll
              <ArrowDownRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * A rounded horizontal frame set within a line of the headline. Both frames share one size,
 * taken from the headline's main size, so they match whichever line they sit in.
 */
function Frame({ children, delayS }: { children: ReactNode; delayS: number }) {
  return (
    <span
      aria-hidden
      className="frame-open relative inline-block shrink-0 overflow-hidden rounded-pill bg-surface align-middle shadow-[0_18px_40px_-18px_rgb(0_0_0/0.8)] ring-1 ring-brand/45 ring-offset-0"
      style={{
        ...delay(delayS),
        width: "calc(var(--hero) * 1.46)",
        height: "calc(var(--hero) * 0.84)",
      }}
    >
      {children}
      {/* A soft inner edge so the photograph sits in the dark page rather than on it. */}
      <span className="pointer-events-none absolute inset-0 rounded-pill shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06),inset_0_-12px_24px_-12px_rgb(10_10_12/0.6)]" />
    </span>
  );
}

/**
 * The hero's linework: a few thin strokes that stop at chosen points, two crosshairs where
 * lines would meet, corner marks and one short purple segment. Decorative only.
 */
function Strokes() {
  const line = "absolute bg-[rgb(255_255_255/0.08)]";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Top stroke: from the left edge to a crosshair, with a short purple lead. */}
      <span
        className={cn(line, "stroke-x top-6 left-0 h-px w-[58%] origin-left md:top-8")}
        style={delay(0.25)}
      />
      <span
        className="stroke-x absolute top-6 left-0 h-px w-16 origin-left bg-brand/70 md:top-8"
        style={delay(0.5)}
      />
      <Crosshair className="top-6 left-[58%] md:top-8" />

      {/* Right stroke: a vertical that drops from above the headline and stops short. */}
      <span
        className={cn(line, "stroke-y top-0 right-[7%] hidden h-[34%] w-px origin-top md:block")}
        style={delay(0.35)}
      />
      <span className="absolute top-[34%] right-[7%] hidden size-1 translate-x-1/2 rounded-full bg-fg-subtle md:block" />

      {/* Left stroke: a short vertical rising from the bottom line. */}
      <span
        className={cn(
          line,
          "stroke-y bottom-6 left-[22%] hidden h-[30%] w-px origin-bottom md:bottom-8 lg:block",
        )}
        style={delay(0.55)}
      />

      {/* Bottom stroke: from a crosshair to the right edge, with the city's coordinates. */}
      <Crosshair className="bottom-6 left-[22%] md:bottom-8" />
      <span
        className={cn(line, "stroke-x right-0 bottom-6 left-[22%] h-px origin-right md:bottom-8")}
        style={delay(0.45)}
      />
      <span
        className="rise absolute right-0 bottom-8 hidden text-[0.6875rem] tracking-[0.18em] text-fg-subtle uppercase tabular-nums sm:block md:bottom-11"
        style={delay(0.8)}
      >
        {hero.coordinates}
      </span>

      {/* Corner marks */}
      <Corner className="top-0 right-0 border-t border-r" />
      <Corner className="bottom-0 left-0 border-b border-l" />
    </div>
  );
}

function Crosshair({ className }: { className: string }) {
  return (
    <span className={cn("absolute size-3 -translate-x-1/2 -translate-y-1/2", className)}>
      <span className="rise absolute inset-0" style={delay(0.7)}>
        <span className="absolute top-1/2 left-0 h-px w-full bg-fg-muted/50" />
        <span className="absolute top-0 left-1/2 h-full w-px bg-fg-muted/50" />
      </span>
    </span>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span className={cn("rise absolute size-3.5 border-brand/60", className)} style={delay(0.75)} />
  );
}
