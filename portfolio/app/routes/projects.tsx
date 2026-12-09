import { PageIntro } from "~/components/layout/PageIntro";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Projects", path: "/projects" });

// Phase 1 shell. The circular project carousel is presented for approval in Phase 2.
export default function Projects() {
  return <PageIntro label="Projects" title="Selected work" />;
}
