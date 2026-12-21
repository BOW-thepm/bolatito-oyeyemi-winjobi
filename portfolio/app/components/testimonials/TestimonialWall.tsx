import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { LetterPaper, Testimonial } from "~/content/testimonials";
import { cn } from "~/lib/cn";

/*
 * The testimonial wall: each testimonial is a closed envelope on a staggered wall. Opening one
 * lifts its flap and slides the letter up out of it, in the page flow, so an open letter never
 * covers anything (the content below moves down instead).
 *
 * - Mouse: hovering opens it (after a short pause, so passing over does nothing) and leaving
 *   puts the letter back, unless it was opened deliberately.
 * - Touch, click and keyboard (Enter / Space): the envelope is a button that opens it and keeps
 *   it open; the same again, or opening another envelope, closes it. Escape closes it too.
 * - The letter is always in the accessibility tree, so screen readers read every quote in full;
 *   the button states whether it is open (aria-expanded).
 * - Reduced motion: no transitions, the letter simply appears.
 *
 * The content (quotes, names, colours, marks) comes from content/testimonials.ts.
 */

interface PaperColours {
  /** Front of the envelope, its side and bottom folds, the flap and the inside. */
  paper: string;
  side: string;
  bottom: string;
  flap: string;
  inner: string;
  /** Text on the envelope. */
  ink: string;
  muted: string;
  /** Wax seal, stamp and accents on the letter. */
  wax: string;
  waxInk: string;
}

const papers: Record<LetterPaper, PaperColours> = {
  cream: {
    paper: "#ece1c8",
    side: "#f1e8d3",
    bottom: "#e4d7b9",
    flap: "#e8dcc0",
    inner: "#bfae8a",
    ink: "#2a2218",
    muted: "#5a4c38",
    wax: "#5c3f8e",
    waxInk: "#f1e8d3",
  },
  ivory: {
    paper: "#f3eee3",
    side: "#f7f3ea",
    bottom: "#ebe4d6",
    flap: "#efe9dc",
    inner: "#c9bfab",
    ink: "#221f1a",
    muted: "#544d42",
    wax: "#7a2e2e",
    waxInk: "#f7f3ea",
  },
  green: {
    paper: "#1f3b30",
    side: "#234236",
    bottom: "#1b3529",
    flap: "#264739",
    inner: "#10221a",
    ink: "#efe6d1",
    muted: "#bdc8b8",
    wax: "#c9a65e",
    waxInk: "#1b3529",
  },
  charcoal: {
    paper: "#29292f",
    side: "#2e2e35",
    bottom: "#25252a",
    flap: "#323239",
    inner: "#151519",
    ink: "#ece6da",
    muted: "#adaab5",
    wax: "#b49cff",
    waxInk: "#1d1730",
  },
  lavender: {
    paper: "#b8abd6",
    side: "#c1b5dd",
    bottom: "#ae9fcf",
    flap: "#c6bbe2",
    inner: "#8576ad",
    ink: "#1f182d",
    muted: "#3b3150",
    wax: "#2e2347",
    waxInk: "#e9e3f6",
  },
};

/** Papers used in turn when a testimonial names none. */
const paperCycle: readonly LetterPaper[] = ["cream", "charcoal", "green", "lavender", "ivory"];
/** Resting tilt of each envelope, in degrees, in turn. */
const tilts = [-2, 1.5, -1, 2, -1.5, 1];

/** Fine paper grain (SVG noise), laid over the paper colours. */
const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E\")";

const paperFill = (colour: string): CSSProperties => ({
  backgroundColor: colour,
  backgroundImage: grain,
});

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** The pause before hovering opens an envelope, so passing over one does nothing. */
const HOVER_DELAY_MS = 120;

export function TestimonialWall({
  items,
  className,
}: {
  items: readonly Testimonial[];
  className?: string;
}) {
  // Opened deliberately (touch, click, keyboard): stays open until closed or another opens.
  const [pinned, setPinned] = useState<string | null>(null);
  // Opened by the mouse pointer resting on it.
  const [hovered, setHovered] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <ul
      className={cn(
        "flex flex-wrap items-start justify-center gap-x-8 gap-y-14 lg:gap-x-10",
        className,
      )}
    >
      {items.map((t, i) => {
        const open = pinned === t.id || hovered === t.id;
        return (
          <Envelope
            key={t.id}
            testimonial={t}
            index={i}
            open={open}
            onToggle={() => {
              window.clearTimeout(timer.current);
              if (pinned === t.id) {
                setPinned(null);
                setHovered(null);
              } else {
                setPinned(t.id);
              }
            }}
            onClose={() => {
              setPinned((p) => (p === t.id ? null : p));
              setHovered((h) => (h === t.id ? null : h));
            }}
            onHover={(entering) => {
              window.clearTimeout(timer.current);
              if (entering) {
                timer.current = window.setTimeout(() => setHovered(t.id), HOVER_DELAY_MS);
              } else {
                setHovered((h) => (h === t.id ? null : h));
              }
            }}
          />
        );
      })}
    </ul>
  );
}

function Envelope({
  testimonial: t,
  index,
  open,
  onToggle,
  onClose,
  onHover,
}: {
  testimonial: Testimonial;
  index: number;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onHover: (entering: boolean) => void;
}) {
  const c = papers[t.accent?.paper ?? paperCycle[index % paperCycle.length]!];
  const mark = t.accent?.mark ?? initials(t.company);
  const letterId = `letter-${t.id}`;
  const tilt = tilts[index % tilts.length]!;
  const motion = "duration-700 ease-[cubic-bezier(0.22,0.8,0.24,1)] motion-reduce:transition-none";

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) onClose();
  };

  return (
    // Hover-to-open is a mouse-only enhancement: the envelope's button is the accessible
    // control (click, tap, Enter, Space; Escape closes).
    <li
      id={`testimonial-${t.id}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(false)}
      className="group relative isolate flex w-full max-w-[26rem] flex-col-reverse sm:w-[calc(50%-1rem)] sm:max-md:nth-[2n]:mt-12 lg:w-[calc((100%-5rem)/3)] lg:nth-[3n]:mt-6 lg:nth-[3n+2]:mt-16"
    >
      {/* The envelope (first in reading order: its button, then the letter). */}
      <div
        style={{ rotate: open ? "0deg" : `${tilt}deg`, perspective: "1400px" }}
        className={cn(
          "relative z-10 aspect-[16/10] transition-[rotate,translate] group-hover:-translate-y-1.5",
          open && "-translate-y-1.5",
          motion,
        )}
      >
        {/* Soft contact shadow on the wall. */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-x-[6%] -bottom-3 h-6 rounded-[50%] bg-[rgb(0_0_0/0.55)] blur-xl transition-opacity group-hover:opacity-90",
            open ? "opacity-90" : "opacity-60",
            motion,
          )}
        />

        {/* Body: inside, the letter's tail when open, the front pocket and its folds. */}
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden rounded-[6px] shadow-[0_18px_40px_-22px_rgb(0_0_0/0.9)]"
        >
          <div className="absolute inset-0" style={paperFill(c.inner)} />
          <div
            className={cn(
              "absolute inset-x-[5%] top-0 h-1/2 transition-opacity",
              open ? "opacity-100" : "opacity-0",
              motion,
            )}
            style={paperFill("#f6f1e6")}
          />
          <div className="absolute inset-0 [filter:drop-shadow(0_-1px_1px_rgb(0_0_0/0.18))]">
            <div
              className="absolute inset-0"
              style={{ ...paperFill(c.side), clipPath: "polygon(0 0, 52% 55%, 0 100%)" }}
            />
            <div
              className="absolute inset-0"
              style={{ ...paperFill(c.side), clipPath: "polygon(100% 0, 48% 55%, 100% 100%)" }}
            />
          </div>
          <div className="absolute inset-0 [filter:drop-shadow(0_-2px_2px_rgb(0_0_0/0.18))]">
            <div
              className="absolute inset-0"
              style={{ ...paperFill(c.bottom), clipPath: "polygon(0 100%, 50% 44%, 100% 100%)" }}
            />
          </div>

          {/* Sender mark, bottom left. */}
          <div className="absolute bottom-[8%] left-[6%] max-w-[52%]" style={{ color: c.ink }}>
            <p
              className="text-[0.625rem] font-medium tracking-[0.22em] uppercase"
              style={{ color: c.muted }}
            >
              From
            </p>
            <p className="mt-1 font-display text-[clamp(0.95rem,1.4vw,1.1rem)] leading-tight font-semibold">
              {t.name}
            </p>
            <p className="mt-0.5 text-[0.75rem] leading-snug" style={{ color: c.muted }}>
              {t.company}
            </p>
          </div>

          {/* Stamp with its postmark, bottom right. */}
          <div className="absolute right-[6%] bottom-[9%] rotate-[4deg]">
            <div
              className="grid h-[3.4rem] w-[2.8rem] place-items-center border-[3px] border-dotted p-0.5"
              style={{ borderColor: c.paper, backgroundColor: c.wax }}
            >
              <span
                className="grid size-full place-items-center border font-display text-[0.8rem] font-semibold tracking-wide"
                style={{ borderColor: c.waxInk, color: c.waxInk }}
              >
                {mark}
              </span>
            </div>
            <span
              className="absolute -top-2 -left-4 size-10 rounded-full border opacity-60"
              style={{ borderColor: c.muted }}
            />
          </div>
        </div>

        {/* Flap: closed over the pocket, lifted open (behind the letter) when opened. */}
        <div
          aria-hidden
          style={{ transformStyle: "preserve-3d", rotate: open ? "x 180deg" : "x 0deg" }}
          className={cn("absolute inset-x-0 top-0 h-[58%] origin-top transition-[rotate]", motion)}
        >
          <div className="absolute inset-0 [filter:drop-shadow(0_3px_3px_rgb(0_0_0/0.28))] backface-hidden">
            <div
              className="absolute inset-0 rounded-t-[6px]"
              style={{ ...paperFill(c.flap), clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
            {/* Wax seal on the flap's point: it breaks away as the flap lifts. */}
            <span
              className="absolute top-full left-1/2 grid size-[3.25rem] -translate-1/2 place-items-center rounded-[48%_52%_50%_47%] font-display text-[0.85rem] font-bold tracking-wide shadow-[inset_0_-3px_6px_rgb(0_0_0/0.35),inset_0_2px_3px_rgb(255_255_255/0.25),0_3px_6px_rgb(0_0_0/0.35)]"
              style={{
                backgroundColor: c.wax,
                backgroundImage:
                  "radial-gradient(circle at 35% 30%, rgb(255 255 255 / 0.28), transparent 55%)",
                color: c.waxInk,
              }}
            >
              <span
                className="grid size-[2.3rem] place-items-center rounded-full border"
                style={{ borderColor: `color-mix(in oklab, ${c.waxInk} 45%, transparent)` }}
              >
                {mark}
              </span>
            </span>
          </div>
          {/* Inside of the flap, seen once it is open. */}
          <div
            className="absolute inset-0 rotate-x-180 backface-hidden"
            style={{ ...paperFill(c.inner), clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          />
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={letterId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className="absolute inset-0 z-20 cursor-pointer rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="sr-only">
            Letter from {t.name}, {t.role}, {t.company}
          </span>
        </button>
      </div>

      {/* The letter: lifts out of the envelope as it opens. Always readable by screen readers. */}
      <div
        className={cn(
          "relative z-20 grid transition-[grid-template-rows]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          motion,
        )}
      >
        <div className="min-h-0 overflow-hidden px-[5%] pt-3">
          <figure
            id={letterId}
            className={cn(
              "rounded-t-[4px] px-6 pt-6 pb-7 text-[#221e18] shadow-[0_-6px_24px_-12px_rgb(0_0_0/0.6)] transition-transform sm:px-7",
              open ? "translate-y-0" : "translate-y-1/3",
              motion,
            )}
            style={paperFill("#f6f1e6")}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#221e18]/15 pb-3">
              <p className="text-[0.6875rem] font-medium tracking-[0.2em] text-[#4f473b] uppercase">
                {t.company}
              </p>
              <span
                aria-hidden
                className="font-display text-[2.25rem] leading-[0.5]"
                style={{ color: `color-mix(in oklab, ${c.wax} 85%, #221e18)` }}
              >
                “
              </span>
            </div>
            <blockquote className="mt-4 space-y-3 text-[0.9375rem] leading-[1.65]">
              {t.quote.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-[#221e18]/15 pt-4">
              {t.avatar ? (
                <img
                  src={t.avatar}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  className="size-10 shrink-0 rounded-full object-cover"
                />
              ) : (
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-full font-display text-[0.8rem] font-semibold"
                  style={{ backgroundColor: c.wax, color: c.waxInk }}
                >
                  {initials(t.name)}
                </span>
              )}
              <span className="min-w-0">
                <span className="block font-display text-[0.95rem] font-semibold">{t.name}</span>
                <span className="block text-[0.8125rem] leading-snug text-[#4f473b]">
                  {t.role}, {t.company}
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </li>
  );
}
