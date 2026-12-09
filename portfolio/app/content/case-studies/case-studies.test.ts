import { describe, expect, it } from "vitest";
import { caseStudies } from "~/content/projects";
import { caseStudyContent } from "./index";

describe("case-study content", () => {
  it("exists for every case-study project and nothing else", () => {
    expect(Object.keys(caseStudyContent).sort()).toEqual(caseStudies.map((p) => p.slug).sort());
  });

  it("gives every section a unique anchor", () => {
    for (const study of Object.values(caseStudyContent)) {
      const ids = study.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("never states an unconfirmed category or year as a fact", () => {
    for (const study of Object.values(caseStudyContent)) {
      const facts = JSON.stringify(study.facts);
      expect(facts).not.toMatch(/\b20\d\d\b|Fintech|Web Game|E-commerce|"Social/);
    }
  });
});
