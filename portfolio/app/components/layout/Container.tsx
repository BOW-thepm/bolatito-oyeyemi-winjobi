import type { ComponentProps } from "react";
import { cn } from "~/lib/cn";

const widths = {
  reading: "max-w-reading",
  content: "max-w-content",
  wide: "max-w-wide",
} as const;

/** Centres content at one of three approved widths, with responsive side padding. */
export function Container({
  size = "content",
  className,
  ...props
}: ComponentProps<"div"> & { size?: keyof typeof widths }) {
  return <div className={cn("mx-auto w-full page-x", widths[size], className)} {...props} />;
}
