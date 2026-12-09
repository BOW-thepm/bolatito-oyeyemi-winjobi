import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "~/lib/cn";

export const buttonStyles = cva(
  [
    "inline-flex items-center justify-center gap-2 rounded-pill font-medium whitespace-nowrap",
    "transition-[background-color,border-color,color,transform] duration-(--duration-base) ease-out",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        /** White pill — the primary call to action in the references ("Play live experience"). */
        primary: "bg-light text-on-light hover:bg-fg-muted",
        /** Hairline outline pill for secondary actions. */
        secondary: "border border-line-strong text-fg hover:border-fg-muted hover:bg-raised",
        ghost: "text-fg-muted hover:bg-raised hover:text-fg",
      },
      size: {
        md: "h-11 px-5 text-small",
        lg: "h-12 px-6 text-body",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariants = VariantProps<typeof buttonStyles>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonVariants) {
  return (
    <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...props} />
  );
}

type ButtonLinkProps = ButtonVariants & {
  href: string;
  children: ReactNode;
  className?: string;
};

/** A link styled as a button. External URLs open in a new tab and are announced as such. */
export function ButtonLink({ href, children, className, variant, size }: ButtonLinkProps) {
  const classes = cn(buttonStyles({ variant, size }), className);
  if (/^(https?:|mailto:)/.test(href)) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
        {newTab && (
          <>
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </>
        )}
      </a>
    );
  }
  return (
    <Link to={href} className={classes}>
      {children}
    </Link>
  );
}
