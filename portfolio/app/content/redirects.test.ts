import { describe, expect, it } from "vitest";
import vercel from "../../vercel.json";
import { comingSoon, isDraftCaseStudy, projectAnchor } from "./projects";

describe("vercel.json redirects", () => {
  it("sends every coming-soon slug to its card on /projects, except drafts for review", () => {
    const expected = comingSoon
      .filter((p) => !isDraftCaseStudy(p.slug))
      .map((p) => ({
        source: `/projects/${p.slug}`,
        destination: `/projects#${projectAnchor(p.slug)}`,
        permanent: false,
      }));
    expect(vercel.redirects).toEqual(expect.arrayContaining(expected));
    expect(vercel.redirects).toHaveLength(expected.length + 1);
    expect(vercel.redirects.map((r) => r.source)).not.toContain("/projects/property-boss");
  });

  it("sends the removed Contact page to the homepage's Contact section", () => {
    expect(vercel.redirects).toContainEqual({
      source: "/contact",
      destination: "/#contact",
      permanent: false,
    });
  });
});
