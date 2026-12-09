import { bubblr } from "./bubblr";
import { cosmicDefender } from "./cosmic-defender";
import { msc } from "./msc";
import { paydayhub } from "./paydayhub";
import type { CaseStudy } from "./types";

const all: Record<string, CaseStudy> = {
  bubblr,
  paydayhub,
  "cosmic-defender": cosmicDefender,
  msc,
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return all[slug];
}

export const caseStudyContent = all;
