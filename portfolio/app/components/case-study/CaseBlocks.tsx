import { ArrowRight } from "lucide-react";
import { ButtonLink } from "~/components/ui/Button";
import type { Block } from "~/content/case-studies/types";
import { cn } from "~/lib/cn";
import { CaseMedia } from "./CaseMedia";

const columns = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
} as const;

const pad = (i: number) => String(i + 1).padStart(2, "0");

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
  }
}
