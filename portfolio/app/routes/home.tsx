import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import portraitSeated from "~/assets/images/portrait-seated.webp";
import portraitStanding from "~/assets/images/portrait-standing.webp";
import { Container } from "~/components/layout/Container";
import { SectionLabel } from "~/components/layout/SectionLabel";
import { ProjectCover } from "~/components/project/ProjectCover";
import { ButtonLink } from "~/components/ui/Button";
import { TextLink } from "~/components/ui/TextLink";
import { getCaseStudy } from "~/content/case-studies";
import { profile } from "~/content/profile";
import { caseStudies, projects } from "~/content/projects";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ path: "/" });

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 right-0 -z-10 h-[44rem] w-[60rem] max-w-full bg-[radial-gradient(50%_50%_at_60%_35%,rgb(160_108_224/0.18),transparent_70%)]"
        />
        <Container
          size="wide"
          className="grid items-center gap-12 pt-[calc(var(--spacing-section)*0.7)] pb-section lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16"
        >
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-pill border border-line-strong px-3 py-1.5 text-[0.75rem] text-fg-muted sm:px-3.5 sm:text-small">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-pill bg-[#4fc28a]/60 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-pill bg-[#4fc28a]" />
              </span>
              Open to freelance and full-time opportunities
            </p>
            <h1 className="mt-8 text-display text-balance">
              <span className="block text-fg-muted">{profile.role}</span>
              {profile.name}
            </h1>
            <p className="mt-8 max-w-[36rem] text-lead text-fg-muted">{profile.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/projects" size="lg">
                View projects
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Get in touch
              </ButtonLink>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[28px] border border-line bg-[linear-gradient(160deg,rgb(160_108_224/0.22),transparent_55%)]"
            />
            <img
              src={portraitStanding}
              alt={`Portrait of ${profile.name}`}
              width={736}
              height={1147}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-media object-cover object-top"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-pill bg-canvas/85 px-3.5 py-1.5 text-caption tracking-[0.06em] text-fg-muted uppercase">
              {profile.location}
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Selected case studies */}
      <section aria-labelledby="work-heading" className="border-t border-line">
        <Container size="wide" className="py-section">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>Selected work</SectionLabel>
              <h2 id="work-heading" className="mt-5 text-h2">
                Case studies
              </h2>
            </div>
            <TextLink href="/projects" className="text-small text-fg-muted hover:text-fg">
              See all {projects.length} projects
            </TextLink>
          </div>
          <ul className="mt-block grid gap-x-6 gap-y-12 md:grid-cols-2">
            {caseStudies.map((project, i) => (
              <li key={project.slug}>
                <Link to={`/projects/${project.slug}`} className="group block">
                  <div className="overflow-hidden rounded-media">
                    <ProjectCover
                      project={project}
                      className="aspect-[4/3] transition-transform duration-(--duration-slow) ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <p className="font-display text-small text-fg-subtle tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-h3 text-fg">{project.title}</h3>
                      <p className="mt-2 line-clamp-2 max-w-[44ch] text-small text-fg-muted">
                        {getCaseStudy(project.slug)?.hero.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-7 size-5 shrink-0 text-fg-muted transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* About teaser */}
      <section aria-labelledby="about-heading" className="border-t border-line">
        <Container
          size="wide"
          className="grid items-center gap-12 py-section md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20"
        >
          <img
            src={portraitSeated}
            alt={`${profile.name} seated`}
            width={736}
            height={909}
            loading="lazy"
            className="mx-auto aspect-[4/5] w-full max-w-[24rem] rounded-media object-cover md:max-w-none"
          />
          <div>
            <SectionLabel>About</SectionLabel>
            <h2 id="about-heading" className="mt-5 max-w-[20ch] text-h2">
              Creating intuitive, intentional digital experiences.
            </h2>
            <p className="mt-6 max-w-reading text-body text-fg-muted">{profile.about[0]}</p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="secondary">
                More about me
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact band */}
      <section aria-labelledby="contact-heading" className="border-t border-line">
        <Container size="wide" className="py-section text-center">
          <SectionLabel className="justify-center">Contact</SectionLabel>
          <h2 id="contact-heading" className="mx-auto mt-6 max-w-[16ch] text-h1 text-balance">
            Have an idea? Let&rsquo;s build it.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={`mailto:${profile.email}`} size="lg">
              {profile.email}
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact details
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
