import { bubblr } from "./bubblr";
import { cosmicDefender } from "./cosmic-defender";
import { msc } from "./msc";
import { paydayhub } from "./paydayhub";
import { propertyBoss } from "./property-boss";
import type { CaseStudy } from "./types";

const all: Record<string, CaseStudy> = {
  bubblr,
  paydayhub,
  "cosmic-defender": cosmicDefender,
  msc,
  "property-boss": propertyBoss,
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return all[slug];
}

export const caseStudyContent = all;
