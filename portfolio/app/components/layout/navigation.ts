/** Primary navigation. Home is reached through the logo. */
export const primaryNav = [
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

/**
 * Footer navigation. About is reached from the header only (owner's decision); the
 * former portfolio's Testimonials link is kept.
 */
export const footerNav = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "Contact", to: "/contact" },
] as const;
