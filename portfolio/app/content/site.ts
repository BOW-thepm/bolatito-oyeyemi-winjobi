import { profile } from "./profile";

export const site = {
  name: profile.name,
  titleSuffix: `${profile.name}`,
  description: `${profile.name} (${profile.shortName}) — ${profile.role}. ${profile.tagline}`,
  /** Absolute origin for canonical and Open Graph URLs; set VITE_SITE_URL once the domain is final. */
  url: (import.meta.env?.VITE_SITE_URL as string | undefined)?.replace(/\/$/, ""),
} as const;
