import { cn } from "~/lib/cn";

/** Editorial section signpost: "(01) About" on the left, a short aside on the right. */
export function SectionIndex({
  index,
  aside,
  className,
}: {
  index: string;
  aside?: string;
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "flex items-baseline justify-between gap-6 border-b border-line pb-4 text-caption tracking-[0.2em] text-fg-subtle uppercase",
        className,
      )}
    >
      <span className="flex items-center gap-3">
        <span aria-hidden className="size-1.5 rounded-[2px] bg-brand" />
        {index}
      </span>
      {aside && <span className="hidden sm:block">{aside}</span>}
    </div>
  );
}

/** Headline with selected phrases set in light italic, as the former portfolio did. */
export function MixedTitle({ parts }: { parts: readonly string[] }) {
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="font-sans font-light text-fg-muted italic">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
