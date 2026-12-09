import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import portraitStanding from "~/assets/images/portrait-standing.webp";
import { Container } from "~/components/layout/Container";
import { hero } from "~/content/home";
import { profile } from "~/content/profile";
import { cn } from "~/lib/cn";
import { buttonStyles } from "~/components/ui/Button";

const delay = (s: number) => ({ "--rise-delay": `${s}s` }) as CSSProperties;

/**
 * The former portfolio's hero concept, kept: oversized "Product / functional designer"
 * with strong scale contrast, the supporting line, two actions and the figures row.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] -z-10 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(160_108_224/0.16),transparent)]"
      />
      <Container size="wide" className="flex flex-1 flex-col pt-8 pb-10 md:pt-10">
        {/* Meta row */}
        <div
          className="rise flex items-center justify-between text-caption tracking-[0.2em] text-fg-subtle uppercase"
          style={delay(0)}
        >
          <span>{hero.meta}</span>
          <span className="inline-flex items-center gap-2.5">
            <span aria-hidden className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-pill bg-brand opacity-60 motion-reduce:animate-none" />
              <span className="relative size-1.5 rounded-pill bg-brand" />
            </span>
            {hero.availability}
          </span>
        </div>

        {/* Title and portrait */}
        <div className="relative flex flex-1 items-center py-14 lg:py-10">
          <h1
            id="hero-title"
            className="relative z-10 w-full font-display leading-[0.9] tracking-[-0.045em]"
          >
            <span className="sr-only">{profile.name}, </span>
            <span
              className="rise block text-[clamp(4.25rem,14.5vw,13.5rem)] font-semibold text-fg"
              style={delay(0.05)}
            >
              {hero.title.lead}
            </span>
            <span
              className="rise mt-2 block font-sans text-[clamp(2.5rem,6.6vw,6.5rem)] leading-[0.95] font-light tracking-[-0.04em] text-fg-muted italic lg:ml-[6%]"
              style={delay(0.18)}
            >
              {hero.title.trail}
            </span>
          </h1>

          <figure
            className="rise absolute top-1/2 right-0 hidden w-[clamp(13rem,19vw,18rem)] -translate-y-1/2 lg:block"
            style={delay(0.3)}
          >
            <img
              src={portraitStanding}
              alt={`Portrait of ${profile.name}`}
              width={736}
              height={1147}
              fetchPriority="high"
              className="aspect-[3/4] w-full rounded-media object-cover object-top"
            />
            <figcaption className="mt-3 flex justify-between text-caption tracking-[0.12em] text-fg-subtle uppercase">
              <span>{profile.shortName}</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>

        {/* Description and actions */}
        <div className="grid items-end gap-8 md:grid-cols-12">
          <p className="rise max-w-md text-lead text-fg-muted md:col-span-6" style={delay(0.35)}>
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

        {/* Figures row */}
        <div className="mt-14">
          <div aria-hidden className="rule-draw h-px bg-line-strong" style={delay(0.4)} />
          <div
            className="rise flex flex-wrap items-end justify-between gap-6 pt-6"
            style={delay(0.6)}
          >
            <dl className="flex items-end gap-10 md:gap-16">
              {hero.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={cn("flex flex-col-reverse", i === 2 && "hidden sm:flex")}
                >
                  <dt className="mt-1 text-caption tracking-[0.2em] text-fg-subtle uppercase">
                    {s.label}
                  </dt>
                  <dd className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-medium text-fg">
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
