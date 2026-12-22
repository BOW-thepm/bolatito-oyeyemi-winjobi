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

  it("splits into four case studies followed by five coming-soon projects", () => {
    expect(caseStudies).toHaveLength(4);
    expect(comingSoon).toHaveLength(5);
    expect(projects.slice(0, 4).every((p) => p.status === "case-study")).toBe(true);
    expect(projects.slice(4).every((p) => p.status === "coming-soon")).toBe(true);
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
      ["Property Boss", "Real Estate", "2026"],
    ]);
  });

  it("never displays case-study category or year until the owner confirms them", () => {
    for (const p of caseStudies) {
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

  it("cycles next-project links Bubblr → MSC → Cosmic Defender → PaydayHub → Bubblr", () => {
    expect(caseStudySequence).toHaveLength(caseStudies.length);
    expect(getNextCaseStudy("bubblr").slug).toBe("msc");
    expect(getNextCaseStudy("msc").slug).toBe("cosmic-defender");
    expect(getNextCaseStudy("cosmic-defender").slug).toBe("paydayhub");
    expect(getNextCaseStudy("paydayhub").slug).toBe("bubblr");
    expect(() => getNextCaseStudy("feetz")).toThrow();
  });

  it("looks projects up by slug", () => {
    expect(getProject("msc")?.title).toBe("Medicare Supply Chain (MSC)");
    expect(getProject("nope")).toBeUndefined();
    expect(getProject(undefined)).toBeUndefined();
    expect(projectAnchor("feetz")).toBe("project-feetz");
  });

  it("prerenders case studies and drafts for review, but no other coming-soon pages", () => {
    for (const p of caseStudies) expect(prerenderPaths).toContain(`/projects/${p.slug}`);
    expect(draftCaseStudies).toEqual(["property-boss"]);
    for (const p of comingSoon)
      expect(prerenderPaths.includes(`/projects/${p.slug}`)).toBe(
        draftCaseStudies.includes(p.slug),
      );
  });

  it("keeps a draft case study coming soon and out of the next-project sequence", () => {
    expect(getProject("property-boss")?.status).toBe("coming-soon");
    expect(caseStudySequence).not.toContain("property-boss");
  });
});
