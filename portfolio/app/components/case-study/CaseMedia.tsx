import { ImageIcon } from "lucide-react";
import { isPending, type Media } from "~/content/case-studies/types";
import { cn } from "~/lib/cn";

const ratios = {
  wide: "aspect-[16/9]",
  tall: "aspect-[4/5]",
  square: "aspect-square",
} as const;

/**
 * A case-study image. Genuine exports render at their intrinsic size; a position whose asset
 * has not been supplied yet renders as a clearly labelled empty frame, so the layout can be
 * reviewed without any placeholder imagery standing in for real work.
 */
export function CaseMedia({
  media,
  className,
  eager = false,
}: {
  media: Media;
  className?: string;
  eager?: boolean;
}) {
  if (isPending(media)) {
    return (
      <div
        role="img"
        aria-label={`Image pending: ${media.pending}`}
        className={cn(
          "relative grid place-items-center overflow-hidden rounded-media border border-dashed border-line-strong bg-surface",
          ratios[media.ratio ?? "wide"],
          className,
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,color-mix(in_oklab,var(--tone,var(--color-brand))_12%,transparent),transparent_70%)]"
        />
        <div className="relative flex flex-col items-center gap-3 px-6 text-center">
          <ImageIcon aria-hidden className="size-5 text-fg-subtle" />
          <p className="text-caption tracking-[0.08em] text-fg-subtle uppercase">Image pending</p>
          <p className="max-w-[28ch] text-small text-fg-muted">{media.pending}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-auto w-full rounded-media border border-line bg-surface", className)}
    />
  );
}
