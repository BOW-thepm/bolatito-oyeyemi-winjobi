import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/cn";

const styles =
  "underline decoration-line-strong underline-offset-4 transition-colors duration-(--duration-base) hover:decoration-current";

/** Inline text link. External URLs get an arrow, open in a new tab and say so to screen readers. */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  if (/^https?:/.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(styles, "inline-flex items-center gap-1", className)}
      >
        {children}
        <ArrowUpRight aria-hidden className="size-[0.9em]" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={cn(styles, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={cn(styles, className)}>
      {children}
    </Link>
  );
}
