import { Container } from "~/components/layout/Container";
import { toolkit } from "~/content/home";
import { MixedTitle, SectionIndex } from "./SectionIndex";

/** Former "Tools that shape the work" grid, as an editorial index of the same 18 entries. */
export function Toolkit() {
  return (
    <section aria-labelledby="toolkit-title" className="bg-surface/40">
      <Container size="wide" className="py-section">
        <SectionIndex index={toolkit.index} aside={toolkit.aside} />
        <h2
          id="toolkit-title"
          data-reveal
          className="mt-block max-w-3xl text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
        >
          <MixedTitle parts={toolkit.title} />
        </h2>
        <ul
          data-reveal
          className="mt-block grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 lg:grid-cols-6"
        >
          {toolkit.tools.map((tool, i) => (
            <li
              key={tool}
              className="group flex min-h-24 items-center justify-between gap-3 bg-canvas p-5 transition-colors duration-(--duration-base) hover:bg-raised md:min-h-28 md:p-6"
            >
              <span className="text-small font-medium text-fg md:text-body">{tool}</span>
              <span className="text-caption text-fg-subtle tabular-nums transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
