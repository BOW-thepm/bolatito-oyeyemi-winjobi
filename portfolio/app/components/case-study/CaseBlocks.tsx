import { ArrowRight } from "lucide-react";
import { TestimonialWall } from "~/components/testimonials/TestimonialWall";
import { ButtonLink } from "~/components/ui/Button";
import type { Block } from "~/content/case-studies/types";
import { testimonialsFor } from "~/content/testimonials";
import { cn } from "~/lib/cn";
import { BrowserTour } from "./BrowserTour";
import { CaseMedia } from "./CaseMedia";
import { Album, ShotImage, panel } from "./StoryOpening";

const columns = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
} as const;

const pad = (i: number) => String(i + 1).padStart(2, "0");

const screenColumns = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" } as const;

/** Renders one content block. Every case study is composed from these. */
export function CaseBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "statement":
      return <p className="max-w-[30ch] font-display text-h2 text-balance text-fg">{block.text}</p>;

    case "prose":
      return (
        <div className="max-w-reading space-y-5 text-lead text-fg-muted">
          {block.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );

    case "split":
      return (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <h3 className="font-display text-h3 text-balance text-fg">{block.heading}</h3>
          <div className="space-y-5 text-body text-fg-muted">
            {block.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      );

    case "cards":
      return (
        <ul className={cn("grid gap-4", columns[block.columns])}>
          {block.items.map((item, i) => (
            <li
              key={item.title ?? item.body}
              className={cn(
                "flex flex-col card p-6 md:p-7",
                block.tone === "accent" &&
                  "border-[color-mix(in_oklab,var(--tone)_28%,transparent)] bg-[color-mix(in_oklab,var(--tone)_6%,var(--color-surface))]",
              )}
            >
              {block.numbered && (
                <span className="font-display text-small text-(--tone) tabular-nums">{pad(i)}</span>
              )}
              {item.title && (
                <h3 className={cn("font-display text-h3 text-fg", block.numbered && "mt-6")}>
                  {item.title}
                </h3>
              )}
              <p className={cn("text-small text-fg-muted", item.title && "mt-3")}>{item.body}</p>
              {item.points && (
                <ul className="mt-4 space-y-2 text-small text-fg-muted">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-pill bg-(--tone)" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <div className="space-y-10">
          {block.chain && (
            <ol
              aria-label="Process"
              className="flex flex-wrap items-center gap-x-2 gap-y-3 text-small"
            >
              {block.chain.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-pill border border-line-strong px-3.5 py-1.5 text-fg">
                    {step}
                  </span>
                  {i < block.chain!.length - 1 && (
                    <ArrowRight aria-hidden className="size-3.5 text-fg-subtle" />
                  )}
                </li>
              ))}
            </ol>
          )}
          <ol className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
            {block.items.map((item, i) => (
              <li key={item.title} className="bg-canvas p-6 md:p-8">
                <span className="font-display text-small text-(--tone) tabular-nums">{pad(i)}</span>
                <h3 className="mt-4 font-display text-h3 text-fg">{item.title}</h3>
                <p className="mt-3 text-small text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      );

    case "questions":
      return (
        <ul className="grid gap-3 sm:grid-cols-2">
          {block.items.map((q) => (
            <li
              key={q}
              className="flex gap-4 rounded-card border border-line px-5 py-4 text-body text-fg"
            >
              <span aria-hidden className="font-display text-(--tone)">
                ?
              </span>
              {q}
            </li>
          ))}
        </ul>
      );

    case "bullets":
      return (
        <ul className="max-w-reading space-y-3 text-body text-fg-muted">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-[2px] bg-(--tone)" />
              {item}
            </li>
          ))}
        </ul>
      );

    case "media":
      return (
        <figure>
          <CaseMedia media={block.media} />
          {block.caption && (
            <figcaption className="mt-4 text-small text-fg-subtle">{block.caption}</figcaption>
          )}
        </figure>
      );

    case "mediaSplit":
      return (
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <CaseMedia media={block.media} className={cn(block.side === "right" && "lg:order-2")} />
          <div className="space-y-6">
            {block.items.map((item) => (
              <div key={item.title ?? item.body}>
                {item.title && <h3 className="font-display text-h3 text-fg">{item.title}</h3>}
                <p className={cn("text-body text-fg-muted", item.title && "mt-3")}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "action":
      return (
        <div>
          <ButtonLink href={block.href} size="lg">
            {block.label}
          </ButtonLink>
        </div>
      );

    case "tags":
      return (
        <ul className="flex flex-wrap gap-2.5">
          {block.items.map((item) => (
            <li
              key={item}
              className="rounded-pill border border-line bg-raised px-4 py-2 text-small text-fg"
            >
              {item}
            </li>
          ))}
        </ul>
      );

    case "approach":
      return (
        <div className="grid overflow-hidden rounded-card border border-line lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          {/* The original's highlighted panel: the project tone with dark text. */}
          <div className="bg-(--tone) p-7 text-[#1a1330] md:p-8">
            <p className="text-caption font-medium tracking-[0.15em] uppercase">{block.label}</p>
            <h3 className="mt-3 font-display text-h3 text-balance">{block.title}</h3>
            <p className="mt-4 text-small">{block.body}</p>
            <ol className="mt-7 border-t border-[rgb(0_0_0/0.15)] text-small">
              {block.steps.map((step, i) => (
                <li key={step} className="border-b border-[rgb(0_0_0/0.15)] py-3">
                  <b className="mr-2 font-semibold tabular-nums">{pad(i)}</b>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2">
            {block.phases.map((phase) => (
              <li key={phase.title} className="bg-canvas p-6 md:p-7">
                <p className="text-caption font-medium tracking-[0.12em] text-[color-mix(in_oklab,var(--tone)_55%,white)] uppercase">
                  {phase.label}
                </p>
                <h3 className="mt-2 font-display text-h3 text-fg">{phase.title}</h3>
                <p className="mt-3 text-small text-fg-muted">{phase.body}</p>
              </li>
            ))}
          </ul>
        </div>
      );

    case "screens":
      return (
        <ul
          className={cn(
            "grid gap-5",
            screenColumns[block.shots.length as keyof typeof screenColumns],
          )}
        >
          {block.shots.map((shot) => (
            <li
              key={shot.src}
              data-reveal
              className={cn(panel, "flex items-center justify-center px-7 py-12")}
            >
              <ShotImage shot={shot} className="max-h-[28.75rem] w-auto" />
            </li>
          ))}
        </ul>
      );

    case "browserTour":
      return (
        <figure>
          <BrowserTour url={block.url} label={block.label} image={block.image} />
          {block.caption && (
            <figcaption className="mx-auto mt-4 max-w-[40rem] text-small text-fg-subtle">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "album":
      return <Album label={block.label} slides={block.slides} />;

    case "testimonials":
      return <TestimonialWall items={testimonialsFor(block.project)} />;

    case "quote":
      return (
        <blockquote className="max-w-[50rem] font-display text-h2 text-balance text-fg">
          <p>{block.text}</p>
        </blockquote>
      );

    case "stats":
      return (
        <dl className="grid overflow-hidden rounded-card border border-line sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse gap-2 border-line bg-surface p-6 not-first:border-t sm:nth-2:border-t-0 sm:nth-[2n]:border-l lg:not-first:border-t-0 lg:not-first:border-l"
            >
              <dt className="text-small text-fg-muted">{item.label}</dt>
              <dd className="font-display text-h3 text-fg tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
  }
}
