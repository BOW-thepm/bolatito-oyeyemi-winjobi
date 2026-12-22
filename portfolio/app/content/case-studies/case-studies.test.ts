import { describe, expect, it } from "vitest";
import { caseStudies, draftCaseStudies } from "~/content/projects";
import { caseStudyContent } from "./index";

describe("case-study content", () => {
  it("exists for every case-study project and draft, and nothing else", () => {
    expect(Object.keys(caseStudyContent).sort()).toEqual(
      [...caseStudies.map((p) => p.slug), ...draftCaseStudies].sort(),
    );
  });

  it("gives every section a unique anchor", () => {
    for (const study of Object.values(caseStudyContent)) {
      const ids = study.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("never states an unconfirmed category or year as a fact", () => {
    // Bubblr's details (2026, Mobile App, Social Media, End-to-End UI/UX Design) were confirmed
    // by the owner with the original page (December 2026). MSC's opening details are
    // reproduced from its original page, supplied by the owner as the source of truth, and so
    // are PaydayHub's (2025, Fintech, confirmed by the owner with its original page). Property
    // Boss's year and category (2026, Real Estate) were confirmed by the owner.
    const confirmed = ["bubblr", "msc", "paydayhub", "property-boss"];
    for (const study of Object.values(caseStudyContent)) {
      if (confirmed.includes(study.slug)) continue;
      const facts = JSON.stringify(study.facts);
      expect(facts).not.toMatch(/\b20\d\d\b|Fintech|Web Game|E-commerce|"Social/);
    }
  });
});
