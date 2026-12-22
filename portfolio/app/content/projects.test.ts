import { describe, expect, it } from "vitest";
import {
  caseStudies,
  caseStudySequence,
  comingSoon,
  draftCaseStudies,
  cardCaption,
  displayMeta,
  getNextCaseStudy,
  getProject,
  projectAnchor,
  projects,
} from "./projects";
import { prerenderPaths } from "./routes";

describe("project content", () => {
  it("lists the nine approved projects in carousel order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "bubblr",
      "paydayhub",
      "cosmic-defender",
      "msc",
      "todo-plus-plus",
      "jeangenie",
      "feetz",
      "refucare",
      "property-boss",
    ]);
  });

  it("has five case studies (Property Boss, ninth, open for review) and four coming soon", () => {
    expect(caseStudies).toHaveLength(5);
    expect(comingSoon).toHaveLength(4);
    expect(projects.slice(0, 4).every((p) => p.status === "case-study")).toBe(true);
    expect(projects.slice(4, 8).every((p) => p.status === "coming-soon")).toBe(true);
    expect(projects[8]?.status).toBe("case-study");
  });

  it("uses unique slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("keeps the confirmed coming-soon categories and years", () => {
    expect(comingSoon.map((p) => [p.title, p.meta.category, p.meta.year])).toEqual([
      ["Todo++", "Product Design / Hardware", "2024"],
      ["JeanGenie", "Fashion / Ecommerce", "2024"],
      ["Feetz", "E-commerce", "2025"],
      ["RefuCare", "Healthcare", "2024"],
    ]);
  });

  it("never displays case-study category or year until the owner confirms them", () => {
    for (const p of caseStudies) {
      // Property Boss's category and year were confirmed by the owner.
      if (p.slug === "property-boss") continue;
      expect(p.meta.status).toBe("unconfirmed");
      expect(displayMeta(p)).toBeNull();
    }
    for (const p of comingSoon) expect(displayMeta(p)).not.toBeNull();
  });

  it("captions carousel cards with the name and the confirmed year only", () => {
    expect(projects.map(cardCaption)).toEqual([
      "Bubblr · 2026",
      "PaydayHub",
      "Cosmic Defender",
      "MSC",
      "Todo++ · 2024",
      "JeanGenie · 2024",
      "Feetz · 2025",
      "RefuCare · 2024",
      "Property Boss · 2026",
    ]);
  });

  it("cycles next-project links Bubblr → MSC → Cosmic Defender → PaydayHub → Property Boss → Bubblr", () => {
    expect(caseStudySequence).toHaveLength(caseStudies.length);
    expect(getNextCaseStudy("bubblr").slug).toBe("msc");
    expect(getNextCaseStudy("msc").slug).toBe("cosmic-defender");
    expect(getNextCaseStudy("cosmic-defender").slug).toBe("paydayhub");
    expect(getNextCaseStudy("paydayhub").slug).toBe("property-boss");
    expect(getNextCaseStudy("property-boss").slug).toBe("bubblr");
    expect(() => getNextCaseStudy("feetz")).toThrow();
  });

  it("looks projects up by slug", () => {
    expect(getProject("msc")?.title).toBe("Medicare Supply Chain (MSC)");
    expect(getProject("nope")).toBeUndefined();
    expect(getProject(undefined)).toBeUndefined();
    expect(projectAnchor("feetz")).toBe("project-feetz");
  });

  it("prerenders case studies but never coming-soon pages", () => {
    for (const p of caseStudies) expect(prerenderPaths).toContain(`/projects/${p.slug}`);
    for (const p of comingSoon) expect(prerenderPaths).not.toContain(`/projects/${p.slug}`);
  });

  it("marks Property Boss as content awaiting the owner's confirmation", () => {
    expect(draftCaseStudies).toEqual(["property-boss"]);
    expect(getProject("property-boss")?.status).toBe("case-study");
  });
});
