import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import FlexCarousel, {
  type FlexCarouselItem,
} from "~/components/react-bits/FlexCarousel/FlexCarousel";
import { ComingSoonBadge } from "~/components/ui/StatusBadge";
import { carouselImages } from "~/content/carousel";
import { displayMeta, type Project } from "~/content/projects";
import { cn } from "~/lib/cn";
import { WorkCarousel } from "./WorkCarousel";

/** WebGL2 support, checked once in the browser. `null` while prerendering. */
let webgl2: boolean | undefined;
function hasWebgl2() {
  if (webgl2 === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl2 = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl2 = false;
    }
  }
  return webgl2;
}
const noop = () => () => {};
const useWebgl2 = () => useSyncExternalStore<boolean | null>(noop, hasWebgl2, () => null);

/** Sends a key to the React Bits carousel, which listens for keys on its own element. */
function press(root: HTMLElement | null, key: string) {
  root
    ?.querySelector<HTMLElement>(".flex-carousel")
    ?.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
}

/**
 * Selected Work, presented with the React Bits FlexCarousel exactly as supplied and with
 * the owner's configuration. The component's own files are not changed; this wrapper only
 * gives it the projects and adds what the portfolio needs around it:
 *
 * - Case studies link to their page from the action row under the carousel.
 * - Coming-soon projects never open the enlarged focus view (see `guardComingSoon`).
 * - Previous and next buttons for people who neither drag nor use the keyboard.
 * - A descriptive label and keyboard instructions for screen readers.
 * - The carousel only mounts (and loads its images) as the section nears the viewport.
 * - Without WebGL2 the accessible WorkCarousel is shown instead.
 */
export function WorkFlexCarousel({ projects }: { projects: readonly Project[] }) {
  const supported = useWebgl2();
  const rootRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const hintId = useId();

  const items: FlexCarouselItem[] = projects.map((p) => ({
    src: carouselImages[p.slug] ?? "",
    alt: p.title,
    title: p.title,
    subtitle: p.status === "coming-soon" ? "Coming soon" : "Case study",
  }));
  const isSoon = (i: number) => projects[i]?.status === "coming-soon";

  // Mount the WebGL carousel only when the section is within a screen of the viewport.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !supported) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [supported]);

  // Name the carousel region and point it at the instructions (the component labels
  // itself "Image carousel"; React leaves these attributes alone after mount).
  useEffect(() => {
    const region = rootRef.current?.querySelector(".flex-carousel");
    region?.setAttribute("aria-label", "Selected work");
    region?.setAttribute("aria-describedby", hintId);
  }, [near, hintId]);

  // Safety net: if the enlarged view ever opens on a coming-soon project, close it at once.
  // The component marks its counter `data-hidden` while the focus view is open.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !near) return;
    const mo = new MutationObserver(() => {
      const open = root.querySelector(".flex-carousel__count[data-hidden]");
      if (open && isSoon(activeRef.current)) press(root, "Escape");
    });
    mo.observe(root, { subtree: true, attributes: true, attributeFilter: ["data-hidden"] });
    return () => mo.disconnect();
  });

  if (supported === false) return <WorkCarousel projects={projects} />;

  const current = projects[active];
  const meta = current ? displayMeta(current) : null;

  const onChange = (index: number) => {
    activeRef.current = index;
    setActive(index);
    // A click on a card that is not centred queues the focus view for when it lands.
    // Escape clears that queue, so a coming-soon card is brought to the centre only.
    if (isSoon(index)) press(rootRef.current, "Escape");
  };
  const onSelect = (index: number) => {
    // The component opens its focus view straight after this call; close it again
    // before the next frame so nothing is drawn.
    if (isSoon(index)) queueMicrotask(() => press(rootRef.current, "Escape"));
  };

  return (
    <div ref={rootRef}>
      <p id={hintId} className="sr-only">
        Use the left and right arrow keys to move between projects. On a case study, press Enter to
        enlarge it, then use the link after the carousel to open it.
      </p>
      {/* Capture only: stops Enter / Space from enlarging a coming-soon project. The
          carousel inside handles every other key. */}
      <div
        data-cursor="drag"
        data-soon={isSoon(active) ? "" : undefined}
        className="work-flex"
        onKeyDownCapture={(e) => {
          if ((e.key === "Enter" || e.key === " ") && isSoon(activeRef.current)) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div style={{ width: "100%", height: "560px", position: "relative" }}>
          {near && (
            <FlexCarousel
              items={items}
              preset="liquid"
              intro="rise"
              cardHeight={0.5}
              gap={12}
              squeeze={0.2}
              focusOnClick
              captions
              onChange={onChange}
              onSelect={onSelect}
            />
          )}
        </div>
      </div>

      {/* Action row: what the centred project is, and where it leads. */}
      <Container size="wide" className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => press(rootRef.current, "ArrowLeft")}
            className="grid size-11 place-items-center rounded-pill border border-line-strong text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => press(rootRef.current, "ArrowRight")}
            className="grid size-11 place-items-center rounded-pill border border-line-strong text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>

        <div aria-live="polite" className="flex min-h-11 items-center">
          {current?.status === "case-study" ? (
            <Link
              to={`/projects/${current.slug}`}
              aria-label={`View case study: ${current.title}`}
              data-cursor="view"
              className={cn(
                "group inline-flex min-h-11 items-center gap-2 rounded-pill bg-light px-5 text-small font-medium text-on-light",
                "transition-transform duration-(--duration-base) hover:-translate-y-0.5",
              )}
            >
              View case study
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          ) : current ? (
            <p className="flex flex-wrap items-center gap-3 text-small text-fg-muted">
              <span className="sr-only">{current.title}: </span>
              <ComingSoonBadge />
              {meta && (
                <span>
                  {meta.category} · {meta.year}
                </span>
              )}
            </p>
          ) : null}
        </div>
      </Container>
    </div>
  );
}
