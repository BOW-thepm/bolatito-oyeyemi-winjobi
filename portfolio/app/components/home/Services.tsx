import type { ReactNode } from "react";
import { Link } from "react-router";
// Baloo 2, bubblr's own typeface, for the design-system specimen (SIL Open Font License).
import "@fontsource/baloo-2/latin-700.css";
import bubblrHome from "~/assets/images/bubblr-presentation/home-2.webp";
import onboardingChoose from "~/assets/images/bubblr-presentation/onboarding-choose-what-to-explore.webp";
import onboardingEmail from "~/assets/images/bubblr-presentation/onboarding-grown-up-email.webp";
import onboardingName from "~/assets/images/bubblr-presentation/onboarding-name-entry.webp";
import onboardingWaiting from "~/assets/images/bubblr-presentation/onboarding-waiting-for-approval.webp";
import mscOverview from "~/assets/images/msc-presentation/msc-hero-1-overview.webp";
import paydayhubDevices from "~/assets/images/paydayhub/paydayhub-thumbnail.webp";
import { Container } from "~/components/layout/Container";
import { bubblrStory } from "~/content/case-studies/bubblr";
import { services } from "~/content/home";
import { cn } from "~/lib/cn";

/*
 * Services: an editorial list of five numbered services, each with genuine work from the
 * portfolio's case studies beside it (never stock imagery or invented screens). The images are
 * shown whole; the design-system specimen is set from bubblr's own documented tokens.
 */

type ServiceId = (typeof services.items)[number]["id"];

interface Visual {
  /** The project the work comes from, and its case study. */
  project: string;
  href: string;
  /** What the visual shows, after the project's name. */
  caption: string;
  media: ReactNode;
}

const image = (src: string, alt: string, width: number, height: number) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading="lazy"
    decoding="async"
    className="block h-auto w-full transition-[scale] duration-700 ease-(--ease-out) group-hover:scale-[1.02] motion-reduce:transition-none"
  />
);

const onboardingFlow = [
  { src: onboardingName, alt: "bubblr onboarding: What should we call you?" },
  { src: onboardingChoose, alt: "bubblr onboarding: Choose what your child can explore" },
  { src: onboardingEmail, alt: "bubblr onboarding: Now let's loop in a grown-up" },
  { src: onboardingWaiting, alt: "bubblr onboarding: We emailed your grown-up!" },
];

const ds = bubblrStory.designSystem;

const visuals: Record<ServiceId, Visual> = {
  "product-design": {
    project: "Bubblr",
    href: "/projects/bubblr",
    caption: "A social app for kids, from problem statement to prototype",
    media: image(
      bubblrHome,
      "Two bubblr screens: the creator profiles of Miss Albert and Niko & Jay",
      837,
      670,
    ),
  },
  "web-mobile": {
    project: "PaydayHub",
    href: "/projects/paydayhub",
    caption: "Landing page and customer dashboard, desktop and mobile",
    media: image(
      paydayhubDevices,
      "PaydayHub's website on a laptop beside its customer dashboard on a phone",
      1671,
      941,
    ),
  },
  "audit-redesign": {
    project: "MSC",
    href: "/projects/msc",
    caption: "Redesign of a pharmaceutical procurement platform",
    media: image(
      mscOverview,
      "MSC's redesigned pharmaceutical procurement platform on a laptop and a phone",
      1046,
      602,
    ),
  },
  "design-systems": {
    project: "Bubblr",
    href: "/projects/bubblr",
    caption: "Typography and colour system",
    media: (
      <div
        role="img"
        aria-label={`bubblr's design system: the ${ds.typeface} typeface and ${ds.swatches.length} colour tokens`}
        className="grid aspect-[4/3] grid-cols-[1fr_1.25fr] gap-[5%] bg-[#0E1024] p-[7%] text-[#F2F3FB]"
      >
        <div className="flex flex-col justify-between">
          <p className="text-[0.6875rem] tracking-[0.2em] text-[#9498B8] uppercase">Typeface</p>
          <p
            className="text-[clamp(4rem,9vw,7.5rem)] leading-none font-bold"
            style={{ fontFamily: '"Baloo 2", system-ui, sans-serif' }}
          >
            Aa
          </p>
          <div>
            <p
              className="text-[clamp(1.1rem,2vw,1.5rem)] font-bold"
              style={{ fontFamily: '"Baloo 2", system-ui, sans-serif' }}
            >
              {ds.typeface}
            </p>
            <p className="mt-1 text-[0.75rem] text-[#9498B8]">
              {ds.weights.map((w) => w.value).join(" · ")}
            </p>
          </div>
        </div>
        <ul className="grid grid-cols-3 content-center gap-2">
          {ds.swatches.map((s) => (
            <li key={s.name} className="min-w-0">
              <span
                className="block aspect-[5/4] rounded-[10px] ring-1 ring-[#2A2E50]"
                style={{ background: s.fill }}
              />
              <span className="mt-1 block truncate text-[0.625rem] text-[#9498B8]">{s.name}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  prototyping: {
    project: "Bubblr",
    href: "/projects/bubblr",
    caption: "Onboarding flow from the clickable Figma prototype",
    media: (
      <div className="flex aspect-[4/3] items-center justify-center gap-[2.5%] bg-[radial-gradient(80%_70%_at_50%_100%,#2b2a6b,#0b0c1d_70%)] px-[5%]">
        {onboardingFlow.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            width={248}
            height={500}
            loading="lazy"
            decoding="async"
            className={cn(
              "h-auto w-[22%] transition-[translate] duration-700 ease-(--ease-out) motion-reduce:transition-none",
              i % 2 === 1
                ? "translate-y-[6%] group-hover:translate-y-[2%]"
                : "-translate-y-[2%] group-hover:-translate-y-[6%]",
            )}
          />
        ))}
      </div>
    ),
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Services: what I do, shown through the work itself. Replaces the former skill bars. */
export function Services() {
  return (
    <section aria-labelledby="services-title">
      <Container size="wide" className="pb-section">
        <div
          data-reveal
          className="grid gap-8 border-b border-line pb-12 md:grid-cols-2 md:items-end md:pb-16"
        >
          <h2
            id="services-title"
            className="font-sans text-[clamp(3.25rem,7vw,6rem)] leading-[0.95] font-light tracking-[-0.03em] text-fg italic"
          >
            {services.title}
          </h2>
          <p className="max-w-[34ch] text-[clamp(1.25rem,1.05rem+0.9vw,1.875rem)] leading-[1.3] tracking-[-0.01em] text-fg md:justify-self-end md:text-right">
            {services.intro}
          </p>
        </div>

        <ol>
          {services.items.map((service, i) => {
            const v = visuals[service.id];
            return (
              <li
                key={service.id}
                data-reveal
                className="group grid gap-8 border-b border-line py-12 md:grid-cols-12 md:items-center md:gap-x-8 md:py-16"
              >
                <div className="md:col-span-6 lg:col-span-7">
                  <div className="grid gap-x-8 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                    <div>
                      <span className="block text-small text-fg-subtle tabular-nums transition-colors duration-500 group-hover:text-accent">
                        {pad(i + 1)}
                      </span>
                      <h3 className="mt-4 font-display text-[clamp(1.5rem,1.25rem+1vw,2.125rem)] leading-[1.1] font-medium tracking-[-0.02em] text-fg lg:mt-10">
                        {service.title}
                      </h3>
                    </div>
                    <p className="max-w-[46ch] text-body text-fg-muted lg:self-end lg:text-[1.0625rem]">
                      {service.description}
                    </p>
                  </div>
                </div>
                <figure className="md:col-span-6 lg:col-span-5">
                  <div className="overflow-hidden rounded-media bg-surface ring-1 ring-line">
                    <div className="service-media">
                      <div>{v.media}</div>
                    </div>
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-caption text-fg-subtle">
                    <span>
                      {v.project} · {v.caption}
                    </span>
                    <Link
                      to={v.href}
                      className="shrink-0 text-fg-muted underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:text-accent"
                    >
                      View {v.project}
                      <span aria-hidden> →</span>
                    </Link>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
