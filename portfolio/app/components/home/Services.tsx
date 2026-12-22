import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
// Baloo 2, bubblr's own typeface, for the design-system specimen (SIL Open Font License).
import "@fontsource/baloo-2/latin-700.css";
import bubblrHome from "~/assets/images/bubblr-presentation/home-2.webp";
import onboardingChoose from "~/assets/images/bubblr-presentation/onboarding-choose-what-to-explore.webp";
import onboardingEmail from "~/assets/images/bubblr-presentation/onboarding-grown-up-email.webp";
import onboardingName from "~/assets/images/bubblr-presentation/onboarding-name-entry.webp";
import onboardingWaiting from "~/assets/images/bubblr-presentation/onboarding-waiting-for-approval.webp";
import mscOverview from "~/assets/images/msc-presentation/msc-hero-1-overview.webp";
import paydayhubDevices from "~/assets/images/paydayhub/paydayhub-thumbnail.webp";
import { MixedTitle, SectionIndex } from "~/components/home/SectionIndex";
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
  /** The project the work comes from. */
  project: string;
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

/** The query under which the rows stack (matches the `stack` variant in styles/app.css). */
const STACK_QUERY =
  "(min-width: 48rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

/**
 * While the rows stack, each row learns how many rows now lie over it (`--depth`, 0 to 4,
 * fractional while one slides in), so its content can fade, leaving its number in the tab.
 */
function useStackDepth() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const media = window.matchMedia(STACK_QUERY);
    const rows = Array.from(ol.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!media.matches) {
        for (const r of rows) r.style.removeProperty("--depth");
        return;
      }
      // How far each row has slid into its place in the stack, from 0 to 1.
      const travel = window.innerHeight * 0.55;
      const arrived = rows.map((r) => {
        const top = r.getBoundingClientRect().top;
        const rest = parseFloat(getComputedStyle(r).top) || 0;
        return Math.min(1, Math.max(0, 1 - (top - rest) / travel));
      });
      rows.forEach((r, i) => {
        const depth = arrived.slice(i + 1).reduce((sum, a) => sum + a, 0);
        r.style.setProperty("--depth", depth.toFixed(3));
        r.toggleAttribute("data-active", arrived[i]! > 0.5 && (arrived[i + 1] ?? 0) < 0.5);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);
  return list;
}

/**
 * Services (02): the five numbered services as editorial rows, each with genuine work from
 * the portfolio's case studies beside it. On larger screens the rows stack as the page
 * scrolls: each slides up over the last and settles a tab below it, leaving the earlier
 * rows' numbers in view while the newest is the focus. On phones, short screens and with
 * reduced motion they are a plain list.
 */
export function Services() {
  const list = useStackDepth();
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-(--header-height)">
      <Container size="wide" className="pb-section">
        <SectionIndex index={services.index} aside={services.aside} />

        <div className="mt-block grid gap-6 border-b border-line pb-12 md:pb-16 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="services-title"
            data-reveal
            className="max-w-4xl text-[clamp(2rem,3.8vw,3.75rem)] leading-[1] font-semibold tracking-[-0.04em] lg:col-span-8"
          >
            <MixedTitle parts={services.title} />
          </h2>
          <p data-reveal className="max-w-[34ch] text-lead text-fg-muted lg:col-span-4">
            {services.intro}
          </p>
        </div>

        <ol ref={list} className="[--tab:3.25rem] stack:pb-[10vh]">
          {services.items.map((service, i) => {
            const v = visuals[service.id];
            return (
              <li
                key={service.id}
                data-reveal
                className="service-item group/row border-b border-line stack:sticky stack:top-[calc(var(--header-height)+1rem+var(--i)*var(--tab))] stack:border-t stack:border-b-0"
                style={{ "--i": i, "--count": services.items.length } as CSSProperties}
              >
                <div className="group relative grid gap-8 bg-canvas py-12 md:grid-cols-12 md:items-center md:gap-x-8 md:py-16 stack:items-start stack:pt-4 stack:pb-10 stack:shadow-[0_-24px_48px_-32px_rgb(0_0_0/0.9)]">
                  <div className="md:col-span-6 lg:col-span-7">
                    <div className="grid gap-x-8 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                      <div>
                        <span className="block text-small text-fg-subtle tabular-nums transition-colors duration-500 group-hover:text-accent group-data-active/row:text-accent">
                          {pad(i + 1)}
                        </span>
                        <h3 className="service-fade mt-4 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-[1.1] font-medium tracking-[-0.02em] text-fg lg:mt-10 stack:lg:mt-8">
                          {service.title}
                        </h3>
                      </div>
                      <p className="service-fade max-w-[46ch] text-body text-fg-muted lg:self-end">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <figure className="service-fade md:col-span-6 lg:col-span-5 stack:mt-2 stack:w-full stack:max-w-[calc((100svh-var(--header-height)-20rem)*1.25)] stack:justify-self-end">
                    <div className="overflow-hidden rounded-media bg-surface ring-1 ring-line">
                      <div className="service-media">
                        <div>{v.media}</div>
                      </div>
                    </div>
                    <figcaption className="mt-3 text-caption text-fg-subtle">
                      {v.project} · {v.caption}
                    </figcaption>
                  </figure>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
