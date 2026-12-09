import portraitStanding from "~/assets/images/portrait-standing.webp";
import { Container } from "~/components/layout/Container";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { ButtonLink } from "~/components/ui/Button";
import { profile } from "~/content/profile";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "About", path: "/about" });

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-pill border border-line-strong px-3.5 py-1.5 text-small text-fg"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  return (
    <>
      <Container
        size="wide"
        className="grid gap-12 pt-[calc(var(--spacing-section)*0.9)] pb-section lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20"
      >
        <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start">
          <img
            src={portraitStanding}
            alt={`Portrait of ${profile.name}`}
            width={736}
            height={1147}
            className="mx-auto aspect-[4/5] w-full max-w-[26rem] rounded-media object-cover object-top lg:max-w-none"
          />
        </div>
        <div>
          <SectionLabel>About</SectionLabel>
          <h1 className="mt-6 max-w-[16ch] text-h1 text-balance">
            Designing with empathy, shipping with intent.
          </h1>
          <div className="mt-10 max-w-reading space-y-6 text-lead text-fg-muted [&>p:first-child]:text-fg">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={profile.resumeUrl} size="lg">
              View résumé
            </ButtonLink>
            <ButtonLink href="/#contact" variant="secondary" size="lg">
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </Container>

      <section aria-label="Skills, tools and education" className="border-t border-line">
        <Container size="wide" className="grid gap-14 py-section md:grid-cols-3 md:gap-10">
          <div>
            <h2 className="text-eyebrow">Skills</h2>
            <div className="mt-6">
              <Chips items={profile.skills} />
            </div>
          </div>
          <div>
            <h2 className="text-eyebrow">Tools</h2>
            <div className="mt-6">
              <Chips items={profile.tools} />
            </div>
          </div>
          <div>
            <h2 className="text-eyebrow">Education</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {profile.certifications.map((c) => {
                const [course, school] = c.split(" — ");
                return (
                  <li key={c} className="py-4">
                    <p className="text-body text-fg">{course}</p>
                    {school && <p className="mt-1 text-small text-fg-muted">{school}</p>}
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
