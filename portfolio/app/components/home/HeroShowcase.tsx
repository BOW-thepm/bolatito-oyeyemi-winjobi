import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router";
import mscAdmin from "~/assets/images/hero-msc-admin.webp";
import mscH5 from "~/assets/images/hero-msc-h5.webp";
import mscPc from "~/assets/images/hero-msc-pc.webp";

/**
 * The hero's visual: genuine product screens from the MSC project (crops of the owner's
 * design exports, nothing redrawn), layered like a working desk. On fine pointers the stack
 * tilts gently toward the cursor and the layers separate in depth; on touch and with
 * reduced motion it stays still. Screens open from a centre line, echoing the splash door.
 */
const layers = [
  {
    src: mscAdmin,
    w: 856,
    h: 820,
    alt: "MSC admin dashboard with transaction volume, user count and a monthly product trend chart",
    className: "top-0 right-0 w-[54%]",
    depth: 0,
    delay: 0.35,
  },
  {
    src: mscPc,
    w: 1066,
    h: 774,
    alt: "MSC desktop marketplace home page for structured pharmaceutical procurement",
    className: "top-[20%] left-0 w-[74%]",
    depth: 40,
    delay: 0.5,
  },
  {
    src: mscH5,
    w: 680,
    h: 860,
    alt: "MSC H5 mobile app showing featured products and a product detail screen",
    className: "right-[2%] bottom-0 w-[34%]",
    depth: 80,
    delay: 0.65,
  },
] as const;

export function HeroShowcase() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <figure className="relative">
      <div className="[perspective:1600px]">
        <div
          ref={stage}
          className="relative aspect-[10/8] w-full [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,-6deg))] transition-transform duration-700 ease-(--ease-out) [transform-style:preserve-3d]"
        >
          {layers.map((l) => (
            <div
              key={l.src}
              className={`door-open absolute ${l.className}`}
              style={
                {
                  "--rise-delay": `${l.delay}s`,
                  transform: `translateZ(${l.depth}px)`,
                } as CSSProperties
              }
            >
              <img
                src={l.src}
                alt={l.alt}
                width={l.w}
                height={l.h}
                fetchPriority={l.depth === 40 ? "high" : "auto"}
                className="h-auto w-full rounded-card border border-line-strong shadow-[0_30px_60px_-20px_rgb(0_0_0/0.75)]"
              />
            </div>
          ))}
        </div>
      </div>
      <figcaption
        className="rise mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-caption tracking-[0.14em] text-fg-subtle uppercase"
        style={{ "--rise-delay": "0.8s" } as CSSProperties}
      >
        <span>Product thinking · User experience · Thoughtful design</span>
        <Link
          to="/projects/msc"
          className="group inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg"
        >
          From the work: MSC
          <ArrowUpRight
            aria-hidden
            className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </figcaption>
    </figure>
  );
}
