import { Lock, Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CaseImage } from "~/content/case-studies/types";
import { cn } from "~/lib/cn";

/*
 * A website shown running inside a browser frame. The page sits in a real scrollable
 * viewport: the frame stays still while the page scrolls inside it, from the top to the
 * footer, then waits for a replay. Visitors can scroll the page themselves at any time
 * (wheel, touch, keyboard), which pauses the tour; the rest of the case study scrolls as
 * usual. The tour only plays while the frame is on screen, never starts by itself under
 * reduced motion, and can be paused, resumed and replayed from the browser bar.
 */

type State = "waiting" | "holding" | "playing" | "paused" | "done";

/** How long the page rests on its opening screen before the tour starts (ms). */
const HOLD = 2200;
/** How long the tour takes from top to footer at full speed, roughly (s). */
const DURATION = 26;

export function BrowserTour({
  url,
  image,
  label,
}: {
  url: string;
  image: CaseImage;
  /** Accessible name of the scrollable page, e.g. "RefuCare landing page". */
  label: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  // Reduced motion: no autoplay; the tour waits for Play. (Both starting states render the
  // same markup, so the prerendered page matches.)
  const [initial] = useState<State>(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "paused"
      : "waiting",
  );
  const [state, setState] = useState<State>(initial);
  const bar = useRef<HTMLSpanElement>(null);
  const stateRef = useRef<State>(initial);
  const visible = useRef(false);
  const autoplay = useRef(initial === "waiting");

  // Written straight to the bar, so the tour never re-renders the component per frame.
  const setProgress = useCallback((p: number) => {
    if (bar.current) bar.current.style.scale = `${p} 1`;
  }, []);

  const go = useCallback((next: State) => {
    stateRef.current = next;
    setState(next);
  }, []);

  // Hold on the opening screen, then play.
  useEffect(() => {
    if (state !== "holding") return;
    const t = window.setTimeout(() => {
      if (stateRef.current === "holding") go("playing");
    }, HOLD);
    return () => window.clearTimeout(t);
  }, [state, go]);

  // Start once the frame is mostly on screen; pause while it is off screen.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = !!entry && entry.intersectionRatio >= 0.45;
        if (visible.current && stateRef.current === "waiting" && autoplay.current) go("holding");
      },
      { threshold: [0, 0.45] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [go]);

  // The scroll itself: eases in, keeps a steady pace, eases out before the footer.
  useEffect(() => {
    if (state !== "playing") return;
    const el = viewport.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    let started = 0;
    let y = el.scrollTop;
    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (!visible.current) {
        last = 0;
        return;
      }
      if (!last) {
        last = now;
        started ||= now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const end = el.scrollHeight - el.clientHeight;
      const remaining = end - y;
      if (remaining <= 0.5) {
        el.scrollTop = end;
        setProgress(1);
        go("done");
        return;
      }
      const speed = end / DURATION;
      const easeIn = Math.min(1, (now - started) / 900);
      const easeOut = Math.max(0.12, Math.min(1, remaining / (el.clientHeight * 0.7)));
      y = Math.min(end, y + speed * dt * easeIn * easeOut);
      el.scrollTop = y;
      setProgress(y / end);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [state, go, setProgress]);

  // A visitor taking hold of the page pauses the tour (never fights their scrolling).
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const takeOver = () => {
      autoplay.current = false;
      if (stateRef.current === "playing" || stateRef.current === "holding") go("paused");
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key))
        takeOver();
    };
    const onScroll = () => {
      const end = el.scrollHeight - el.clientHeight;
      if (stateRef.current !== "playing") setProgress(end > 0 ? el.scrollTop / end : 0);
    };
    el.addEventListener("wheel", takeOver, { passive: true });
    el.addEventListener("touchstart", takeOver, { passive: true });
    el.addEventListener("pointerdown", takeOver);
    el.addEventListener("keydown", onKey);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("wheel", takeOver);
      el.removeEventListener("touchstart", takeOver);
      el.removeEventListener("pointerdown", takeOver);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("scroll", onScroll);
    };
  }, [go, setProgress]);

  const replay = () => {
    const el = viewport.current;
    if (el) el.scrollTop = 0;
    setProgress(0);
    go("holding");
  };
  const toggle = () => {
    if (state === "playing" || state === "holding") {
      autoplay.current = false;
      go("paused");
    } else if (state === "done") {
      replay();
    } else {
      go("playing");
    }
  };
  const running = state === "playing" || state === "holding";

  return (
    <div
      ref={frame}
      className="mx-auto w-full max-w-[40rem] overflow-hidden rounded-[14px] border border-[rgb(255_255_255/0.1)] bg-[#17171c] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]"
    >
      {/* Browser bar */}
      <div className="relative flex h-11 items-center gap-3 border-b border-[rgb(255_255_255/0.07)] px-4">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[rgb(255_255_255/0.22)]" />
          <span className="size-2.5 rounded-full bg-[rgb(255_255_255/0.22)]" />
          <span className="size-2.5 rounded-full bg-[rgb(255_255_255/0.22)]" />
        </span>
        <span className="mx-auto flex h-7 max-w-[60%] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-pill bg-[rgb(255_255_255/0.06)] px-3 text-[0.75rem] text-fg-subtle">
          <Lock aria-hidden className="size-3 shrink-0" />
          <span className="truncate">{url}</span>
        </span>
        <span className="flex gap-0.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={running ? "Pause the tour" : "Play the tour"}
            title={running ? "Pause" : "Play"}
            className="grid size-8 place-items-center rounded-pill text-fg-muted transition-colors hover:bg-[rgb(255_255_255/0.08)] hover:text-fg"
          >
            {running ? (
              <Pause aria-hidden className="size-3.5" />
            ) : (
              <Play aria-hidden className="size-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="Replay the tour from the top"
            title="Replay"
            className="grid size-8 place-items-center rounded-pill text-fg-muted transition-colors hover:bg-[rgb(255_255_255/0.08)] hover:text-fg"
          >
            <RotateCcw aria-hidden className="size-3.5" />
          </button>
        </span>
        {/* How far down the page the tour is. */}
        <span
          ref={bar}
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-brand/60"
        />
      </div>

      {/* The page */}
      <div className="relative">
        {/* Focusable so keyboard users can scroll the page too (a scrollable region). */}
        <div
          ref={viewport}
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region
          tabIndex={0}
          role="region"
          aria-label={`${label}, scrollable`}
          className="aspect-[4/5] [scrollbar-width:thin] overflow-y-auto bg-[#fff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:aspect-[16/10]"
        >
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-auto w-full select-none"
          />
        </div>
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-linear-to-t from-[rgb(0_0_0/0.45)] to-transparent pt-16 pb-5 transition-opacity duration-500",
            state === "done" ? "opacity-100" : "opacity-0",
          )}
        >
          <button
            type="button"
            onClick={replay}
            tabIndex={state === "done" ? 0 : -1}
            aria-hidden={state !== "done"}
            className={cn(
              "flex items-center gap-2 rounded-pill bg-fg px-4 py-2 text-small font-medium text-canvas shadow-lg",
              state === "done" && "pointer-events-auto",
            )}
          >
            <RotateCcw aria-hidden className="size-3.5" />
            Replay
          </button>
        </div>
      </div>
    </div>
  );
}
