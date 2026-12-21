import { Container } from "~/components/layout/Container";
import { TestimonialWall } from "~/components/testimonials/TestimonialWall";
import { testimonials as section } from "~/content/home";
import { testimonials } from "~/content/testimonials";
import { MixedTitle, SectionIndex } from "./SectionIndex";

const pad = (n: number) => String(n).padStart(2, "0");

/** Testimonials: "Letters from collaborators", a wall of envelopes holding each letter. */
export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="scroll-mt-(--header-height)"
    >
      <Container size="wide" className="py-section">
        <SectionIndex index={section.index} aside={`${pad(testimonials.length)} letters`} />
        <div data-reveal className="mt-block grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-caption font-medium tracking-[0.22em] text-accent uppercase">
              {section.eyebrow}
            </p>
            <h2
              id="testimonials-title"
              className="mt-4 max-w-3xl text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
            >
              <MixedTitle parts={section.title} />
            </h2>
          </div>
          <p className="max-w-[38ch] text-body text-fg-muted lg:col-span-4 lg:justify-self-end">
            {section.intro}
          </p>
        </div>
        <div data-reveal className="mt-section">
          <TestimonialWall items={testimonials} />
        </div>
      </Container>
    </section>
  );
}
