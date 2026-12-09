import { PageIntro } from "~/components/layout/PageIntro";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "About", path: "/about" });

// Phase 1 shell; headline carried over from the legacy About section. Full page in Phase 5.
export default function About() {
  return <PageIntro label="About" title="Designing with empathy, shipping with intent." />;
}
