import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Container } from "~/components/layout/Container";
import { testimonials } from "~/content/home";
import { SectionIndex } from "./SectionIndex";

const pad = (n: number) => String(n).padStart(2, "0");

/** Former Testimonials section: one quote at a time, original wording and attribution. */
export function Testimonials() {
  const items = testimonials.items;
  const [index, setIndex] = useState(0);
  const t = items[index]!;
  const move = (d: number) => setIndex((i) => (i + d + items.length) % items.length);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="scroll-mt-(--header-height)"
    >
      <Container size="wide" className="py-section">
        <SectionIndex
          index={testimonials.index}
          aside={`${pad(index + 1)} / ${pad(items.length)}`}
        />
        <h2 id="testimonials-title" className="sr-only">
          Testimonials
        </h2>

        <div data-reveal className="mt-block grid gap-10 lg:grid-cols-12">
          <span
            aria-hidden
            className="font-display text-[clamp(6rem,12vw,11rem)] leading-[0.7] text-brand lg:col-span-2"
          >
            “
          </span>
          <figure
            key={index}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            className="rise lg:col-span-10"
          >
            <blockquote>
              <p className="text-[clamp(1.25rem,2.1vw,1.875rem)] leading-[1.45] font-light tracking-[-0.01em] text-fg">
                {t.content}
              </p>
            </blockquote>
            <figcaption className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
              <div className="flex items-center gap-4">
                {t.avatar ? (
                  <img
                    src={t.avatar}
                    alt=""
                    width={160}
                    height={160}
                    loading="lazy"
                    className="size-12 rounded-pill object-cover"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="grid size-12 place-items-center rounded-pill bg-raised font-display"
                  >
                    {t.name[0]}
                  </span>
                )}
                <div>
                  <p className="font-display text-body font-medium text-fg">{t.name}</p>
                  <p className="text-small text-fg-muted">
                    {t.position} · {t.company}
                  </p>
                </div>
              </div>
              {items.length > 1 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => move(-1)}
                    className="grid size-11 place-items-center rounded-pill border border-line-strong transition-colors hover:bg-raised"
                  >
                    <ArrowLeft aria-hidden className="size-4" />
                    <span className="sr-only">Previous testimonial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => move(1)}
                    className="grid size-11 place-items-center rounded-pill border border-line-strong transition-colors hover:bg-raised"
                  >
                    <ArrowRight aria-hidden className="size-4" />
                    <span className="sr-only">Next testimonial</span>
                  </button>
                </div>
              )}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
