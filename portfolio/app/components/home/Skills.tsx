import type { CSSProperties } from "react";
import { Container } from "~/components/layout/Container";
import { skills } from "~/content/home";

/** Former Skills & expertise list: name, level word, a bar and the number, as before. */
export function Skills() {
  return (
    <section aria-labelledby="skills-title">
      <Container size="wide" className="pb-section">
        <div data-reveal className="flex items-baseline justify-between gap-6 pb-10">
          <h2 id="skills-title" className="text-h2">
            {skills.title}
          </h2>
          <span className="text-caption tracking-[0.2em] text-fg-subtle uppercase">
            {skills.aside}
          </span>
        </div>
        <ul data-reveal className="divide-y divide-line border-y border-line">
          {skills.items.map((skill, i) => (
            <li
              key={skill.name}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 md:grid-cols-12 md:py-6"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="font-display text-h3 text-fg md:col-span-3">{skill.name}</span>
              <span className="text-right text-small text-fg-muted tabular-nums md:order-last md:col-span-1">
                {skill.level}
              </span>
              <span className="col-span-2 text-caption tracking-[0.2em] text-fg-subtle uppercase md:col-span-2">
                {skill.description}
              </span>
              <span
                role="meter"
                aria-label={`${skill.name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.level}
                className="relative col-span-2 h-px bg-line-strong md:col-span-6"
              >
                <span
                  className="skill-bar absolute inset-y-[-0.5px] left-0 h-[2px] bg-[linear-gradient(to_right,var(--color-brand),var(--color-accent))]"
                  style={{ width: `${skill.level}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
