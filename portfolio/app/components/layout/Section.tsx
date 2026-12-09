import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

/** Vertical rhythm wrapper: consistent spacing between page sections. */
export function Section({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("py-section", className)} {...props} />;
}
