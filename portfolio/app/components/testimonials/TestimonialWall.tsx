import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { LetterTone, Testimonial } from "~/content/testimonials";
import { cn } from "~/lib/cn";

/*
 * The testimonial wall: each testimonial is a closed digital envelope, a rounded folder with a
 * dark, sculpted front panel over a coloured gradient, with the letter tucked in behind the
 * panel. Opening one slides the letter up out of it. The letter grows in the page flow, so an
 * open letter never covers anything (the content below moves down instead).
 *
 * - Mouse: hovering opens it (after a short pause, so passing over does nothing) and leaving
 *   puts the letter back, unless it was opened deliberately.
 * - Touch, click and keyboard (Enter / Space): the envelope is a button that opens it and keeps
 *   it open; the same again, or opening another envelope, closes it. Escape closes it too.
 * - The letter is always in the accessibility tree, so screen readers read every quote in full;
 *   the button states whether it is open (aria-expanded).
 * - Reduced motion: no transitions, the letter simply appears.
 *
 * The content (quotes, names, tones) comes from content/testimonials.ts.
 */

/** Accent gradients, each a soft highlight over a two-colour sweep. */
const tones: Record<LetterTone, { fill: string; dot: string }> = {
  blue: {
    fill: "radial-gradient(90% 120% at 15% 0%, rgb(170 214 255 / 0.85), transparent 60%), linear-gradient(120deg, #3f7bf2 0%, #5a86f0 45%, #3354d6 100%)",
    dot: "#7fa9ff",
  },
  violet: {
    fill: "radial-gradient(90% 120% at 85% 0%, rgb(226 208 255 / 0.8), transparent 60%), linear-gradient(120deg, #6a3fd0 0%, #a06ce0 50%, #5b3cc4 100%)",
    dot: "#b49cff",
  },
  ember: {
    fill: "radial-gradient(80% 120% at 80% 10%, rgb(255 205 214 / 0.85), transparent 55%), linear-gradient(120deg, #e2362a 0%, #f0533c 40%, #d94a8c 100%)",
    dot: "#ff8a7a",
  },
  emerald: {
    fill: "radial-gradient(90% 120% at 20% 0%, rgb(190 255 225 / 0.75), transparent 60%), linear-gradient(120deg, #11845e 0%, #2bb383 50%, #0f6b5a 100%)",
    dot: "#5fd7a8",
  },
  amber: {
    fill: "radial-gradient(90% 120% at 80% 0%, rgb(255 236 190 / 0.85), transparent 60%), linear-gradient(120deg, #e08a1e 0%, #f2b23a 50%, #d0622a 100%)",
    dot: "#f6c56a",
  },
};

/** Tones used in turn when a testimonial names none. */
const toneCycle: readonly LetterTone[] = ["blue", "violet", "ember", "emerald", "amber"];

/** Colour of the front panel (and of the folder's tab). */
const PANEL = "#232328";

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
        // One centred column of equal folders until there is room for two, side by side.
        "mx-auto grid max-w-[76rem] items-start gap-x-16 gap-y-12 sm:gap-y-16 [&>li]:mx-auto [&>li]:w-full [&>li]:max-w-[36rem]",
        // A lone letter (one only, or the last of an odd number) sits centred.
        items.length > 1 &&
          "lg:grid-cols-2 lg:[&>li:last-child:nth-child(odd)]:col-span-2 lg:[&>li:last-child:nth-child(odd)]:w-[calc(50%-2rem)]",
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
            staggered={items.length > 1}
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
  staggered,
  open,
  onToggle,
  onClose,
  onHover,
}: {
  testimonial: Testimonial;
  index: number;
  staggered: boolean;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  onHover: (entering: boolean) => void;
}) {
  const tone = tones[t.tone ?? toneCycle[index % toneCycle.length]!];
  const letterId = `letter-${t.id}`;
  const motion =
    "duration-[650ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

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
      className={cn("group relative isolate", staggered && "lg:nth-[2n]:mt-24")}
    >
      {/* Contact shadow under the envelope. */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-[8%] -bottom-4 h-10 rounded-[50%] bg-[rgb(0_0_0/0.6)] blur-2xl transition-opacity",
          open ? "opacity-100" : "opacity-70",
          motion,
        )}
      />

      {/* Outer bezel, lifting slightly on hover and while open. */}
      <div
        className={cn(
          "relative rounded-[2rem] bg-[#16161a] p-[7px] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(255_255_255/0.07)] transition-transform group-hover:-translate-y-1",
          open && "-translate-y-1",
          motion,
        )}
      >
        <div className="relative overflow-hidden rounded-[1.6rem]">
          {/* The coloured back of the envelope, with a soft gloss along its top edge. */}
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 transition-transform duration-[1400ms] ease-(--ease-out) group-hover:scale-[1.06] motion-reduce:transition-none",
              open && "scale-[1.06]",
            )}
            style={{ background: tone.fill }}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_bottom,rgb(255_255_255/0.28),transparent)]"
          />

          {/* The letters inside: two tucked behind, and the one that slides out. */}
          <div className="relative px-[9%] pt-12 sm:pt-14">
            <div aria-hidden className="absolute inset-x-[7%] bottom-0 h-24">
              <span className="absolute bottom-0 left-0 h-full w-[46%] -rotate-[5deg] rounded-t-[12px] bg-[#e9eaef] shadow-[0_-4px_14px_-6px_rgb(0_0_0/0.35)]" />
              <span className="absolute right-0 bottom-0 h-[92%] w-[46%] rotate-[6deg] rounded-t-[12px] bg-[#eef0f4] shadow-[0_-4px_14px_-6px_rgb(0_0_0/0.35)]" />
            </div>

            <div
              className={cn(
                "relative rounded-t-[14px] bg-[#f7f7f9] text-[#18181c] shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.45)] transition-transform",
                open ? "translate-y-0" : "translate-y-3 group-hover:translate-y-0",
                motion,
              )}
            >
              <div
                className={cn(
                  "grid transition-[grid-template-rows]",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  motion,
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <figure
                    id={letterId}
                    className={cn(
                      "px-6 pt-7 pb-2 transition-[translate,opacity] sm:px-9 sm:pt-9",
                      open
                        ? "translate-y-0 opacity-100 delay-150"
                        : "translate-y-6 opacity-0 duration-300!",
                      motion,
                    )}
                  >
                    <span
                      aria-hidden
                      className="block font-display text-[3rem] leading-[0.6] font-semibold"
                      style={{ color: tone.dot }}
                    >
                      “
                    </span>
                    <blockquote className="mt-4 space-y-4 text-[0.9375rem] leading-[1.75] text-[#26262c] sm:text-base">
                      {t.quote.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-[#18181c]/12 pt-4">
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
                          className="grid size-10 shrink-0 place-items-center rounded-full bg-[#18181c] font-display text-[0.8rem] font-semibold text-[#f7f7f9]"
                        >
                          {initials(t.name)}
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block font-display text-[0.95rem] font-semibold">
                          {t.name}
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-[#4a4a55]">
                          {t.role}, {t.company}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>
              {/* The top of the letter, seen peeking out while the envelope is closed. */}
              <div aria-hidden className="space-y-2.5 px-6 pt-5 pb-16 sm:px-8">
                <span className="block h-1.5 w-[58%] rounded-full bg-[#18181c]/10" />
                <span className="block h-1.5 w-[42%] rounded-full bg-[#18181c]/10" />
              </div>
            </div>
          </div>

          {/* The dark front panel, with its sculpted tab along the top edge. */}
          <div
            aria-hidden
            className="relative z-10 -mt-14 [filter:drop-shadow(0_-10px_16px_rgb(0_0_0/0.32))]"
          >
            <div className="-mb-px flex items-end">
              <div
                className="h-8 w-[46%] rounded-tl-[1.4rem] shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]"
                style={{ backgroundColor: PANEL }}
              />
              <svg
                viewBox="0 0 64 32"
                preserveAspectRatio="none"
                className="h-8 w-16 shrink-0"
                style={{ color: PANEL }}
              >
                <path d="M0 0 C 26 0, 30 32, 64 32 L 0 32 Z" fill="currentColor" />
              </svg>
            </div>
            <div className="rounded-tr-[1.4rem] bg-[linear-gradient(to_bottom,#232328,#1d1d22)] px-6 pb-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] sm:px-7">
              <div className="-mt-6 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.18em] text-[#9a9aa5] uppercase">
                    <span className="size-1.5 rounded-full" style={{ backgroundColor: tone.dot }} />
                    {t.company}
                  </p>
                  <p className="mt-2 font-display text-[1.3125rem] leading-tight font-medium tracking-[-0.01em] text-[#f4f4f6]">
                    {t.name}
                  </p>
                  <p className="mt-1 text-[0.875rem] leading-snug text-[#a3a3ad]">{t.role}</p>
                </div>
                <span className="mt-1 flex gap-1">
                  <span className="size-1 rounded-full bg-[#d8d8de]" />
                  <span className="size-1 rounded-full bg-[#d8d8de]" />
                  <span className="size-1 rounded-full bg-[#d8d8de]" />
                </span>
              </div>
              <div className="mt-10 flex items-center justify-between gap-4">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.8125rem] transition-colors",
                    open
                      ? "border-[#f4f4f6]/25 bg-[#f4f4f6]/8 text-[#f4f4f6]"
                      : "border-[#f4f4f6]/12 text-[#c9c9d1] group-hover:border-[#f4f4f6]/25 group-hover:text-[#f4f4f6]",
                    motion,
                  )}
                >
                  {open ? "Close letter" : "Read letter"}
                  <svg
                    viewBox="0 0 16 16"
                    className={cn("size-3.5 transition-transform", open && "rotate-180", motion)}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      d="M8 12.5v-9M4 7.5l4-4 4 4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {t.avatar ? (
                  <img
                    src={t.avatar}
                    alt=""
                    width={160}
                    height={160}
                    loading="lazy"
                    className="size-8 rounded-full object-cover ring-2 ring-[#1d1d22]"
                  />
                ) : (
                  <span className="grid size-8 place-items-center rounded-full bg-[#f4f4f6] font-display text-[0.6875rem] font-semibold text-[#18181c]">
                    {initials(t.name)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={letterId}
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className="absolute inset-0 z-20 cursor-pointer rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <span className="sr-only">
            Letter from {t.name}, {t.role}, {t.company}
          </span>
        </button>
      </div>
    </li>
  );
}
