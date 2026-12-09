import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Link } from "react-router";
import { ComingSoonBadge } from "~/components/ui/StatusBadge";
import { getCaseStudy } from "~/content/case-studies";
import { getCover } from "~/content/covers";
import { displayMeta, type Project } from "~/content/projects";
import { cn } from "~/lib/cn";
import { ProjectCover } from "./ProjectCover";

const SWIPE = 48;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Flex carousel for the homepage's Selected Work. Projects sit side by side on one track;
 * the active one opens up to a large panel while the others stay as narrow columns, and
 * the track slides to keep the active panel centred.
 *
 * Move with the arrow buttons, the numbered progress steps, ←/→ keys, a swipe or drag, or
 * by clicking a narrow panel. Tabbing onto a case study makes it active. Case studies link
 * to their page; coming-soon projects are not links.
 */
export function WorkCarousel({ projects }: { projects: readonly Project[] }) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const headingId = useId();
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const go = useCallback((i: number) => setActive(Math.max(0, Math.min(n - 1, i))), [n]);
  const current = projects[active];

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };
  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current || drag.current.moved) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > SWIPE) {
      go(active + (dx < 0 ? 1 : -1));
      drag.current.moved = true;
    }
  };
  const onPointerUp = () => {
    if (drag.current?.moved) suppressClick.current = true;
    drag.current = null;
  };

  return (
    // Arrow keys bubble up from the focusable panels and buttons inside.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      onKeyDown={onKeyDown}
      className="[--active:min(54rem,82vw)] [--card-h:clamp(27rem,46vw,38rem)] [--gap:0.75rem] [--rest:62vw] md:[--active:min(54rem,64vw)] md:[--gap:1rem] md:[--rest:clamp(11rem,16vw,15rem)]"
    >
      <h3 id={headingId} className="sr-only">
        Projects
      </h3>

      <div
        data-cursor="drag"
        className="relative h-(--card-h) touch-pan-y overflow-hidden select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <ul
          className="absolute top-0 left-1/2 flex h-full gap-(--gap) transition-transform duration-[800ms] ease-(--ease-in-out)"
          style={{
            transform: `translateX(calc(-1 * (${active} * (var(--rest) + var(--gap)) + var(--active) / 2)))`,
          }}
        >
          {projects.map((project, i) => (
            <li
              key={project.slug}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              className="h-full shrink-0 transition-[width] duration-[800ms] ease-(--ease-in-out)"
              style={{ width: i === active ? "var(--active)" : "var(--rest)" }}
            >
              <Panel project={project} index={i} isActive={i === active} onActivate={() => go(i)} />
            </li>
          ))}
        </ul>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
        <p className="flex items-baseline gap-4 font-display tabular-nums">
          <span className="text-h3 text-fg">{pad(active + 1)}</span>
          <span className="text-small text-fg-subtle">/ {pad(n)}</span>
          <span className="hidden text-small text-fg-muted sm:inline">{current?.title}</span>
        </p>

        <ol className="order-last flex w-full gap-1.5 md:order-none md:w-auto md:flex-1 md:px-6">
          {projects.map((p, i) => (
            <li key={p.slug} className="flex-1">
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "true" : undefined}
                className="group flex h-6 w-full items-center"
              >
                <span
                  className={cn(
                    "h-0.5 w-full rounded-pill transition-colors duration-(--duration-base)",
                    i === active
                      ? "bg-brand"
                      : i < active
                        ? "bg-fg-subtle"
                        : "bg-line-strong group-hover:bg-fg-subtle",
                  )}
                />
                <span className="sr-only">Show {p.title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            className="grid size-12 place-items-center rounded-pill border border-line-strong text-fg transition-colors duration-(--duration-base) hover:border-fg-muted hover:bg-raised disabled:opacity-35"
          >
            <ArrowLeft aria-hidden className="size-5" />
            <span className="sr-only">Previous project</span>
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === n - 1}
            className="grid size-12 place-items-center rounded-pill border border-line-strong text-fg transition-colors duration-(--duration-base) hover:border-fg-muted hover:bg-raised disabled:opacity-35"
          >
            <ArrowRight aria-hidden className="size-5" />
            <span className="sr-only">Next project</span>
          </button>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {current
          ? `${current.title}${current.status === "coming-soon" ? ", coming soon" : ""}, ${active + 1} of ${n}`
          : ""}
      </p>
    </section>
  );
}

function Panel({
  project,
  index,
  isActive,
  onActivate,
}: {
  project: Project;
  index: number;
  isActive: boolean;
  onActivate: () => void;
}) {
  const isCase = project.status === "case-study";
  const meta = displayMeta(project);
  const summary = isCase ? getCaseStudy(project.slug)?.hero.summary : undefined;
  const cover = getCover(project.slug);
  const hasImage = cover.kind === "image";
  // Approved artwork is shown whole, so it is never zoomed (zooming would crop its edges).
  const whole = cover.kind === "image" && Boolean(cover.contain);

  const body = (
    <>
      <ProjectCover
        project={project}
        bare
        eager={index < 2}
        className={cn(
          "absolute inset-0 transition-transform duration-[1200ms] ease-(--ease-out)",
          isActive || whole ? "scale-100" : "scale-[1.08]",
        )}
      />
      {/* Legibility scrim; heavier on narrow panels and over photography */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent transition-opacity duration-700",
          isActive && !hasImage ? "opacity-70" : "opacity-100",
        )}
      />

      <div className="relative flex h-full flex-col justify-between p-5 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="font-display text-small text-fg-muted tabular-nums">
            {pad(index + 1)}
          </span>
          {project.status === "coming-soon" ? (
            <ComingSoonBadge />
          ) : (
            <span
              aria-hidden
              className={cn(
                "grid size-11 place-items-center rounded-pill bg-light text-on-light transition-[opacity,scale] duration-500",
                isActive ? "scale-100 opacity-100" : "scale-75 opacity-0",
              )}
            >
              <ArrowUpRight className="size-5" />
            </span>
          )}
        </div>

        <div>
          <h4
            className={cn(
              "font-display font-semibold tracking-[-0.035em] text-fg transition-[font-size] duration-700 ease-(--ease-out)",
              isActive
                ? "text-[clamp(2rem,4.6vw,4.25rem)]"
                : "text-[clamp(1.375rem,1.8vw,1.75rem)]",
              "leading-[1.02]",
            )}
          >
            {project.title}
          </h4>
          <div
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-700 ease-(--ease-out)",
              isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              {summary && (
                <p className="mt-4 line-clamp-3 max-w-[46ch] text-small text-fg-muted md:text-body">
                  {summary}
                </p>
              )}
              {meta && (
                <p className="mt-3 text-small text-fg-muted">
                  {meta.category} · {meta.year}
                </p>
              )}
              {isCase && (
                <span className="mt-5 inline-flex items-center gap-2 text-small font-medium text-fg">
                  View case study <ArrowRight aria-hidden className="size-4" />
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const frame =
    "relative block h-full overflow-hidden rounded-media border border-line bg-surface outline-offset-4";

  if (!isCase) {
    // Not a link. A narrow panel can still be clicked to bring it forward.
    return (
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events
      <article
        className={cn(frame, isActive ? "cursor-default" : "cursor-pointer")}
        data-cursor={isActive ? "soon" : undefined}
        onClick={isActive ? undefined : onActivate}
      >
        {body}
      </article>
    );
  }

  return (
    <Link
      to={`/projects/${project.slug}`}
      draggable={false}
      className={frame}
      data-cursor={isActive ? "view" : undefined}
      tabIndex={isActive ? 0 : -1}
      onFocus={onActivate}
      onClick={(e) => {
        if (!isActive) {
          e.preventDefault();
          onActivate();
        }
      }}
    >
      {body}
      <span className="sr-only">, view case study</span>
    </Link>
  );
}
