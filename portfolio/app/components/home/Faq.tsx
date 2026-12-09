import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { Container } from "~/components/layout/Container";
import { faq } from "~/content/home";
import { cn } from "~/lib/cn";
import { MixedTitle, SectionIndex } from "./SectionIndex";

/** Former FAQ: same questions and answers, as a single-open accordion. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-(--header-height)">
      <Container size="wide" className="py-section">
        <SectionIndex index={faq.index} aside={faq.aside} />
        <div className="mt-block grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div data-reveal className="lg:col-span-5">
            <h2
              id="faq-title"
              className="text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
            >
              <MixedTitle parts={faq.title} />
            </h2>
            <p className="mt-6 max-w-md text-lead text-fg-muted">{faq.lead}</p>
          </div>

          <ul data-reveal className="border-t border-line lg:col-span-7">
            {faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className="border-b border-line">
                  <h3 className="font-sans">
                    <button
                      type="button"
                      id={`${id}-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-baseline gap-5 py-6 text-left"
                    >
                      <span className="text-caption text-fg-subtle tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-display text-h3 text-fg transition-colors group-hover:text-accent">
                        {item.q}
                      </span>
                      <Plus
                        aria-hidden
                        className={cn(
                          "size-5 shrink-0 self-center text-fg-muted transition-transform duration-500 ease-(--ease-out)",
                          isOpen && "rotate-45 text-accent",
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    id={`${id}-a-${i}`}
                    role="region"
                    aria-labelledby={`${id}-q-${i}`}
                    hidden={!isOpen}
                    className="pr-10 pb-7 pl-10 text-body text-fg-muted md:text-lead"
                  >
                    {item.a}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
