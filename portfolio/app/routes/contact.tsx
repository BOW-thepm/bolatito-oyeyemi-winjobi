import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Container } from "~/components/layout/Container";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { ButtonLink } from "~/components/ui/Button";
import { profile } from "~/content/profile";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Contact", path: "/contact" });

// Copy carried over from the legacy Contact section. No form: email and profiles only.
export default function Contact() {
  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -z-10 h-[36rem] w-[70rem] max-w-full -translate-x-1/2 bg-[radial-gradient(50%_55%_at_50%_0%,rgb(160_108_224/0.18),transparent_72%)]"
      />
      <Container size="wide" className="pt-[calc(var(--spacing-section)*0.9)] pb-section">
        <SectionLabel>Contact</SectionLabel>
        <h1 className="mt-6 max-w-[14ch] text-display text-balance">
          Have an idea? Let&rsquo;s build it.
        </h1>
        <p className="mt-8 max-w-reading text-lead text-fg-muted">
          Open to freelance projects, collaborations and full-time roles.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="group mt-block flex items-center justify-between gap-6 border-y border-line py-8 md:py-10"
        >
          <span className="flex min-w-0 items-center gap-4">
            <Mail aria-hidden className="size-6 shrink-0 text-accent md:size-8" />
            <span className="truncate font-display text-h2 text-fg transition-colors group-hover:text-accent">
              {profile.email}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden
            className="size-7 shrink-0 text-fg-muted transition-transform duration-(--duration-base) group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-fg"
          />
        </a>

        <div className="mt-block grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-eyebrow">Find me online</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {profile.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between card px-5 py-4 transition-colors hover:border-line-strong hover:bg-raised"
                  >
                    <span className="text-body text-fg">{s.label}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5">
            <h2 className="text-eyebrow">Based in</h2>
            <p className="mt-5 flex items-center gap-3 text-body text-fg">
              <MapPin aria-hidden className="size-4 text-fg-muted" />
              {profile.location}
            </p>
            <h2 className="mt-10 text-eyebrow">Résumé</h2>
            <div className="mt-5">
              <ButtonLink href={profile.resumeUrl} variant="secondary">
                View résumé
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
