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

  it("has six case studies (RefuCare and Property Boss open for review) and three coming soon", () => {
    expect(caseStudies).toHaveLength(6);
    expect(comingSoon).toHaveLength(3);
    expect(projects.slice(0, 4).every((p) => p.status === "case-study")).toBe(true);
    expect(projects.slice(4, 7).every((p) => p.status === "coming-soon")).toBe(true);
    expect(projects.slice(7).every((p) => p.status === "case-study")).toBe(true);
  });

  it("uses unique slugs", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });

  it("keeps the confirmed coming-soon categories and years", () => {
    expect(comingSoon.map((p) => [p.title, p.meta.category, p.meta.year])).toEqual([
      ["Todo++", "Product Design / Hardware", "2024"],
      ["JeanGenie", "Fashion / Ecommerce", "2024"],
      ["Feetz", "E-commerce", "2025"],
    ]);
  });

  it("never displays case-study category or year until the owner confirms them", () => {
    for (const p of caseStudies) {
      // RefuCare's and Property Boss's category and year were confirmed by the owner.
      if (p.slug === "property-boss" || p.slug === "refucare") continue;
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

  it("cycles next-project links Bubblr → MSC → Cosmic Defender → PaydayHub → Property Boss → RefuCare → Bubblr", () => {
    expect(caseStudySequence).toHaveLength(caseStudies.length);
    expect(getNextCaseStudy("bubblr").slug).toBe("msc");
    expect(getNextCaseStudy("msc").slug).toBe("cosmic-defender");
    expect(getNextCaseStudy("cosmic-defender").slug).toBe("paydayhub");
    expect(getNextCaseStudy("paydayhub").slug).toBe("property-boss");
    expect(getNextCaseStudy("property-boss").slug).toBe("refucare");
    expect(getNextCaseStudy("refucare").slug).toBe("bubblr");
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

  it("marks Property Boss and RefuCare as content awaiting the owner's confirmation", () => {
    expect(draftCaseStudies).toEqual(["property-boss", "refucare"]);
    expect(getProject("property-boss")?.status).toBe("case-study");
    expect(getProject("refucare")?.status).toBe("case-study");
  });
});
