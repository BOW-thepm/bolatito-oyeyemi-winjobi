/**
 * Primary navigation. Home is reached through the logo. About is not in the header
 * (owner's decision): the About section lives on the homepage.
 */
export const primaryNav = [
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

/** Footer navigation, with the former portfolio's Testimonials link. No About link. */
export const footerNav = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "Contact", to: "/contact" },
] as const;
