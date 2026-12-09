import type { MetaDescriptor } from "react-router";
import { site } from "~/content/site";

interface PageMeta {
  /** Page title without the site suffix; omit for the home page. */
  title?: string;
  description?: string;
  /** Path beginning with "/", used for canonical and og:url when VITE_SITE_URL is set. */
  path: string;
  noindex?: boolean;
}

export function pageMeta({ title, description = site.description, path, noindex }: PageMeta) {
  const fullTitle = title ? `${title} — ${site.titleSuffix}` : site.titleSuffix;
  const tags: MetaDescriptor[] = [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { name: "twitter:card", content: "summary_large_image" },
  ];
  if (site.url) {
    tags.push(
      { tagName: "link", rel: "canonical", href: `${site.url}${path}` },
      { property: "og:url", content: `${site.url}${path}` },
    );
  }
  if (noindex) tags.push({ name: "robots", content: "noindex" });
  return tags;
}
