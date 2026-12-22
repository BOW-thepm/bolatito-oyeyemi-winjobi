import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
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
  /** The project the work comes from, and its case study. */
  project: string;
  href: string;
  /** What the visual shows, after the project's name. */
  caption: string;
  media: ReactNode;
  /** The visual's proportions where the cards do not stack (16:9 unless given). */
  ratio?: string;
}

const image = (src: string, alt: string, width: number, height: number) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading="lazy"
    decoding="async"
    className="block size-full object-contain transition-[scale] duration-700 ease-(--ease-out) group-hover:scale-[1.02] motion-reduce:transition-none"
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
    ratio: "aspect-[4/3] sm:aspect-[16/10]",
    media: (
      <div
        role="img"
        aria-label={`bubblr's design system: the ${ds.typeface} typeface and ${ds.swatches.length} colour tokens`}
        className="grid size-full grid-cols-[1fr_1.25fr] gap-[5%] bg-[#0E1024] p-[clamp(1.25rem,5%,2.25rem)] text-[#F2F3FB]"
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
        <ul className="grid min-h-0 grid-cols-3 grid-rows-3 gap-2">
          {ds.swatches.map((s) => (
            <li key={s.name} className="flex min-h-0 min-w-0 flex-col">
              <span
                className="block min-h-6 flex-1 rounded-[10px] ring-1 ring-[#2A2E50]"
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
    ratio: "aspect-[4/3] sm:aspect-video",
    media: (
      <div className="flex size-full items-center justify-center gap-[2.5%] bg-[radial-gradient(80%_70%_at_50%_100%,#2b2a6b,#0b0c1d_70%)] px-[5%]">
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

/** The query under which the cards stack (matches the `stack` variant in styles/app.css). */
const STACK_QUERY =
  "(min-width: 48rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

/**
 * While the cards stack, each card learns how many cards now lie over it (`--depth`, 0 to 4,
 * fractional while one slides in), so it can recede: a little smaller and dimmer each time.
 */
function useStackDepth() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const media = window.matchMedia(STACK_QUERY);
    const cards = Array.from(ol.children) as HTMLElement[];
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!media.matches) {
        for (const c of cards) c.style.removeProperty("--depth");
        return;
      }
      // How far each card has slid into its place in the stack, from 0 to 1.
      const travel = window.innerHeight * 0.55;
      const arrived = cards.map((c) => {
        const top = c.getBoundingClientRect().top;
        const rest = parseFloat(getComputedStyle(c).top) || 0;
        return Math.min(1, Math.max(0, 1 - (top - rest) / travel));
      });
      cards.forEach((c, i) => {
        const depth = arrived.slice(i + 1).reduce((sum, a) => sum + a, 0);
        c.style.setProperty("--depth", depth.toFixed(3));
        c.toggleAttribute("data-active", arrived[i]! > 0.5 && (arrived[i + 1] ?? 0) < 0.5);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Keyboard focus: browsers do not reliably scroll a stacked (sticky) card into view, so
    // bring the focused card to its own place in the stack.
    const onFocus = (e: FocusEvent) => {
      if (!media.matches) return;
      const card = (e.target as HTMLElement).closest("li");
      const i = card ? cards.indexOf(card) : -1;
      if (!card || i === -1) return;
      const styles = getComputedStyle(ol);
      const gap = parseFloat(styles.rowGap) || 0;
      let top = ol.getBoundingClientRect().top + window.scrollY;
      for (const c of cards.slice(0, i)) {
        top += c.offsetHeight + (parseFloat(getComputedStyle(c).marginBottom) || 0) + gap;
      }
      const target = top - (parseFloat(getComputedStyle(card).top) || 0);
      // After the browser's own focus scrolling, which would otherwise win.
      requestAnimationFrame(() => window.scrollTo({ top: target, behavior: "instant" }));
    };

    update();
    ol.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      ol.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
    };
  }, []);
  return list;
}

/**
 * Services (02): five numbered cards, each with genuine work from the portfolio's case
 * studies. On larger screens they stack as the page scrolls: each card slides up over the
 * last and settles a tab's height below it, so every earlier card's number and title stay
 * readable while the newest one is the focus. On phones, short screens and with reduced
 * motion they are a plain list.
 */
export function Services() {
  const list = useStackDepth();
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-(--header-height)">
      <Container size="wide" className="pb-section">
        <SectionIndex index={services.index} aside={services.aside} />

        <div className="mt-block grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2
            id="services-title"
            data-reveal
            className="max-w-4xl text-[clamp(2.5rem,6vw,6rem)] leading-[1] font-semibold tracking-[-0.04em] lg:col-span-8"
          >
            <MixedTitle parts={services.title} />
          </h2>
          <p data-reveal className="max-w-[34ch] text-lead text-fg-muted lg:col-span-4">
            {services.intro}
          </p>
        </div>

        <ol
          ref={list}
          className="mt-block flex flex-col gap-4 [--tab:3.75rem] stack:gap-24 stack:pb-[12vh]"
        >
          {services.items.map((service, i) => {
            const v = visuals[service.id];
            return (
              <li
                key={service.id}
                data-reveal
                className="service-item group/card stack:sticky stack:top-[calc(var(--header-height)+1.5rem+var(--i)*var(--tab))]"
                style={{ "--i": i, "--count": services.items.length } as CSSProperties}
              >
                <article
                  aria-labelledby={`service-${service.id}`}
                  className="service-card group relative overflow-hidden rounded-[1.75rem] border border-line bg-[#111115] shadow-[0_-24px_48px_-28px_rgb(0_0_0/0.9)]"
                >
                  {/* Tab: what stays visible once the next card stacks over this one. */}
                  <header className="flex h-(--tab) items-center gap-5 border-b border-line px-5 sm:px-7">
                    <span className="text-small text-fg-subtle tabular-nums transition-colors duration-500 group-hover:text-accent group-data-active/card:text-accent">
                      {pad(i + 1)}
                    </span>
                    <h3
                      id={`service-${service.id}`}
                      className="min-w-0 flex-1 truncate font-display text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] font-medium tracking-[-0.02em] text-fg"
                    >
                      {service.title}
                    </h3>
                    <Link
                      to={v.href}
                      className="hidden shrink-0 text-small text-fg-muted underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:text-accent sm:block"
                    >
                      View {v.project}
                      <span aria-hidden> →</span>
                    </Link>
                  </header>

                  <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-12 md:gap-8 stack:h-[min(26rem,calc(100svh-var(--header-height)-3rem-5*var(--tab)-3rem))] stack:grid-rows-[minmax(0,1fr)]">
                    <div className="flex flex-col justify-between gap-6 md:col-span-5 lg:col-span-4">
                      <p className="max-w-[38ch] text-body text-fg-muted lg:text-[1.0625rem]">
                        {service.description}
                      </p>
                      <p className="text-caption text-fg-subtle">
                        {v.project} · {v.caption}
                        <Link
                          to={v.href}
                          className="mt-2 block text-fg-muted underline-offset-4 hover:text-accent hover:underline sm:hidden"
                        >
                          View {v.project}
                          <span aria-hidden> →</span>
                        </Link>
                      </p>
                    </div>
                    <figure className="min-h-0 md:col-span-7 lg:col-span-8">
                      <div
                        className={cn(
                          v.ratio ?? "aspect-video",
                          "overflow-hidden rounded-media bg-surface ring-1 ring-line stack:aspect-auto stack:h-full stack:max-h-full",
                        )}
                      >
                        <div className="service-media size-full">
                          <div className="size-full">{v.media}</div>
                        </div>
                      </div>
                    </figure>
                  </div>

                  {/* Recedes as cards stack over it (see useStackDepth). */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-canvas opacity-[calc(min(var(--depth,0),2)*0.22)]"
                  />
                </article>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
