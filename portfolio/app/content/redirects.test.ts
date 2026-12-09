import { describe, expect, it } from "vitest";
import vercel from "../../vercel.json";
import { comingSoon, projectAnchor } from "./projects";

describe("vercel.json redirects", () => {
  it("sends every coming-soon slug to its card on /projects", () => {
    const expected = comingSoon.map((p) => ({
      source: `/projects/${p.slug}`,
      destination: `/projects#${projectAnchor(p.slug)}`,
      permanent: false,
    }));
    expect(vercel.redirects).toEqual(expect.arrayContaining(expected));
    expect(vercel.redirects).toHaveLength(expected.length);
  });
});
