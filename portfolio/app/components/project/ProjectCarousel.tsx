import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { Link } from "react-router";
import { ComingSoonBadge } from "~/components/ui/StatusBadge";
import { displayMeta, projectAnchor, type Project } from "~/content/projects";
import { cn } from "~/lib/cn";
import { ProjectCover } from "./ProjectCover";

const DRAG_THRESHOLD = 40;

/** Signed distance from the front position, in steps, within [-n/2, n/2). */
function offsetFromFront(index: number, rotation: number, n: number) {
  const raw = (((index - rotation) % n) + n) % n;
  return raw >= n / 2 ? raw - n : raw;
}

/**
 * Circular carousel: every project sits on a ring and the ring turns to bring one to the front.
 *
 * - All projects stay in the DOM as one ordered list, so screen readers and search engines
 *   get the full collection; the ring is presentation only.
 * - Turn it with the arrow buttons, ←/→ keys, a swipe or drag, or by clicking a side card.
 *   Tabbing to a card turns it to the front.
 * - Case studies are links. Coming-soon projects are not links and carry no hover or pointer
 *   cue that implies navigation.
 * - With reduced motion the ring snaps instead of turning.
 */
export function ProjectCarousel({ projects }: { projects: readonly Project[] }) {
  const n = projects.length;
  const step = 360 / n;
  const [rotation, setRotation] = useState(0);
  const activeIndex = ((rotation % n) + n) % n;
  const active = projects[activeIndex];
  const headingId = useId();
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const turnBy = useCallback((delta: number) => setRotation((r) => r + delta), []);
  const turnTo = useCallback(
    (index: number) => setRotation((r) => r + offsetFromFront(index, r, n)),
    [n],
  );

  // Arriving from a legacy URL (/projects#project-feetz), or following such a link while on
  // the page: bring that project to the front.
  useEffect(() => {
    const syncToHash = () => {
      const slug = window.location.hash.replace(/^#project-/, "");
      const index = projects.findIndex((p) => p.slug === slug);
      if (index >= 0) setRotation((r) => r + offsetFromFront(index, r, n));
    };
    const frame = requestAnimationFrame(syncToHash);
    window.addEventListener("hashchange", syncToHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncToHash);
    };
  }, [projects, n]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      turnBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      turnBy(-1);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > DRAG_THRESHOLD) {
      turnBy(dx < 0 ? 1 : -1);
      drag.current = { x: e.clientX, moved: true };
    }
  };
  const onPointerUp = () => {
    if (drag.current?.moved) suppressClick.current = true;
    drag.current = null;
  };

  return (
    // Arrow keys bubble up from the focusable cards and buttons inside the carousel.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-labelledby={headingId}
      className="relative"
      onKeyDown={onKeyDown}
    >
      <h2 id={headingId} className="sr-only">
        All projects
      </h2>

      <div
        className="relative mx-auto h-[var(--stage-h)] touch-pan-y overflow-hidden select-none [--card-w:clamp(14.5rem,62vw,19.5rem)] [--radius:calc(var(--card-w)*1.36)] [--stage-h:calc(var(--card-w)*1.62)] [perspective:1800px] md:[--card-w:clamp(17rem,24vw,21rem)] md:[--radius:calc(var(--card-w)*1.42)]"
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
        {/* Floor glow under the front card */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(50%_60%_at_50%_100%,rgb(160_108_224/0.16),transparent_70%)]"
        />
        <ul
          className="absolute top-1/2 left-1/2 size-0 transition-transform duration-[900ms] ease-out [transform-style:preserve-3d] motion-reduce:transition-none"
          style={{
            transform: `translateZ(calc(var(--radius) * -1)) rotateY(${-rotation * step}deg)`,
          }}
        >
          {projects.map((project, index) => {
            const offset = offsetFromFront(index, rotation, n);
            const distance = Math.abs(offset);
            const isFront = distance === 0;
            const visible = distance <= 2;
            return (
              <li
                key={project.slug}
                id={projectAnchor(project.slug)}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${n}`}
                className={cn(
                  "absolute top-0 left-0 w-(--card-w) scroll-mt-[calc(var(--header-height)+2rem)] transition-[opacity,filter] duration-[900ms] ease-out [backface-visibility:hidden] motion-reduce:transition-none",
                  !visible && "pointer-events-none",
                )}
                style={
                  {
                    transform: `translate(-50%, -50%) rotateY(${index * step}deg) translateZ(var(--radius))`,
                    opacity: isFront ? 1 : distance === 1 ? 0.55 : distance === 2 ? 0.18 : 0,
                    filter: isFront ? "none" : "saturate(0.7)",
                  } as CSSProperties
                }
              >
                <CarouselCard
                  project={project}
                  isFront={isFront}
                  onActivate={() => turnTo(index)}
                />
              </li>
            );
          })}
        </ul>
      </div>

      {/* Controls and position */}
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => turnBy(-1)}
          className="grid size-12 place-items-center rounded-pill border border-line-strong text-fg transition-colors duration-(--duration-base) hover:border-fg-muted hover:bg-raised"
        >
          <ArrowLeft aria-hidden className="size-5" />
          <span className="sr-only">Previous project</span>
        </button>
        <p className="min-w-[7.5rem] text-center font-display text-small text-fg-muted tabular-nums">
          <span className="text-fg">{String(activeIndex + 1).padStart(2, "0")}</span>
          <span aria-hidden> / </span>
          <span className="sr-only"> of </span>
          {String(n).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={() => turnBy(1)}
          className="grid size-12 place-items-center rounded-pill border border-line-strong text-fg transition-colors duration-(--duration-base) hover:border-fg-muted hover:bg-raised"
        >
          <ArrowRight aria-hidden className="size-5" />
          <span className="sr-only">Next project</span>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {active
          ? `${active.title}${active.status === "coming-soon" ? ", coming soon" : ""}, ${activeIndex + 1} of ${n}`
          : ""}
      </p>
    </section>
  );
}

function CarouselCard({
  project,
  isFront,
  onActivate,
}: {
  project: Project;
  isFront: boolean;
  onActivate: () => void;
}) {
  const meta = displayMeta(project);
  const body = (
    <>
      <div className="relative">
        <ProjectCover project={project} className="aspect-[4/5] rounded-media" eager={isFront} />
        {project.status === "coming-soon" && <ComingSoonBadge className="absolute top-4 left-4" />}
      </div>
      <div className="mt-5 flex items-start justify-between gap-4 px-1">
        <div>
          <p className="font-display text-h3 text-fg">{project.title}</p>
          {meta && (
            <p className="mt-1 text-small text-fg-muted">
              {meta.category} · {meta.year}
            </p>
          )}
        </div>
        {project.status === "case-study" && (
          <ArrowUpRight
            aria-hidden
            className="mt-1 size-5 shrink-0 text-fg-muted transition-transform duration-(--duration-base) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
          />
        )}
      </div>
    </>
  );

  if (project.status === "coming-soon") {
    // Not a link: no click target, no pointer cursor, nothing that implies it opens.
    return <article className="cursor-default">{body}</article>;
  }

  return (
    <Link
      to={`/projects/${project.slug}`}
      draggable={false}
      className="group block rounded-media outline-offset-4"
      onFocus={onActivate}
      onClick={(e) => {
        // A side card turns to the front first; the front card opens the case study.
        if (!isFront) {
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
