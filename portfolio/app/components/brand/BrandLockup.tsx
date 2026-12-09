import { Link } from "react-router";
import { profile } from "~/content/profile";
import { cn } from "~/lib/cn";

/** Intrinsic size of /brand/bow-logo.svg; used so the logo never stretches or shifts layout. */
export const LOGO_WIDTH = 866;
export const LOGO_HEIGHT = 274;

/**
 * Header brand lockup: the original BOW logo with the full name set beside it.
 * The logo file is used exactly as supplied — scaled by height only, never recoloured.
 */
export function BrandLockup({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${profile.name}, home`}
      className={cn("group flex items-center gap-3 sm:gap-4", className)}
    >
      <img
        src="/brand/bow-logo.svg"
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        className="aspect-[866/274] h-7 w-auto shrink-0 sm:h-8"
      />
      <span aria-hidden className="h-6 w-px shrink-0 bg-line-strong sm:h-7" />
      <span className="font-display text-[0.8125rem] leading-tight font-medium tracking-[-0.01em] text-fg transition-colors duration-(--duration-base) group-hover:text-accent sm:text-[0.9375rem]">
        {profile.name}
      </span>
    </Link>
  );
}

/**
 * Footer logo: the same file, original proportions, at a moderate signature size (40px tall,
 * 48px from md) so it balances the footer rather than dominating it (owner's direction).
 */
export function FooterLogo() {
  return (
    <Link to="/" aria-label={`${profile.name}, home`} className="inline-flex">
      <img
        src="/brand/bow-logo.svg"
        alt=""
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        loading="lazy"
        className="aspect-[866/274] h-10 w-auto max-w-none md:h-12"
      />
    </Link>
  );
}
