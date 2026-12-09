import { PageIntro } from "~/components/layout/PageIntro";
import { ButtonLink } from "~/components/ui/Button";
import { TextLink } from "~/components/ui/TextLink";
import { profile } from "~/content/profile";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Contact", path: "/contact" });

// Phase 1 shell with working contact links; copy carried over from the legacy Contact section.
export default function Contact() {
  return (
    <PageIntro
      label="Contact"
      title="Have an idea? Let's build it."
      lead="Open to freelance projects, collaborations and full-time roles."
    >
      <div className="mt-10">
        <ButtonLink href={`mailto:${profile.email}`} size="lg">
          {profile.email}
        </ButtonLink>
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-body">
        {profile.social.map((s) => (
          <li key={s.label}>
            <TextLink href={s.href}>{s.label}</TextLink>
          </li>
        ))}
      </ul>
    </PageIntro>
  );
}
