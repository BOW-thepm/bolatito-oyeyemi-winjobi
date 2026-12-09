import type { ReactNode } from "react";
import { cn } from "~/lib/cn";

/** Small accent label with a square marker — the section signpost used in every reference. */
export function SectionLabel({
  children,
  as: Tag = "p",
  id,
  className,
}: {
  children: ReactNode;
  as?: "p" | "h2" | "span";
  id?: string;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "flex items-center gap-3 font-sans text-label font-medium text-accent",
        className,
      )}
    >
      <span aria-hidden className="size-2 shrink-0 rounded-[2px] bg-brand" />
      {children}
    </Tag>
  );
}
