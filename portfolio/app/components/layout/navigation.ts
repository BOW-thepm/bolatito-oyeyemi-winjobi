/** Primary navigation (owner's direction): Home and Projects only. */
export const primaryNav = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
] as const;

/**
 * Footer navigation, with the former portfolio's Testimonials link. No About link. Contact
 * is the homepage's closing section (the standalone Contact page was removed).
 */
export const footerNav = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "Contact", to: "/#contact" },
] as const;
