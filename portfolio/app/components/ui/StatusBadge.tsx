import { cn } from "~/lib/cn";

/**
 * "Coming soon" badge for upcoming projects. It reads as a status label, not a lock:
 * full-strength accent text, a small dot, no icon implying the content is unavailable.
 */
export function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border border-accent/40 bg-canvas/80 px-3 py-1",
        "text-caption font-medium tracking-[0.08em] text-accent uppercase",
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-pill bg-accent" />
      Coming soon
    </span>
  );
}
