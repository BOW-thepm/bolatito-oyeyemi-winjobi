import { PageIntro } from "~/components/layout/PageIntro";
import { ButtonLink } from "~/components/ui/Button";
import { profile } from "~/content/profile";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ path: "/" });

// Phase 1 shell. The homepage design is presented for approval in Phase 2.
export default function Home() {
  return (
    <PageIntro label={profile.name} title={profile.role} lead={profile.tagline}>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/projects" size="lg">
          View projects
        </ButtonLink>
        <ButtonLink href="/contact" variant="secondary" size="lg">
          Get in touch
        </ButtonLink>
      </div>
    </PageIntro>
  );
}
