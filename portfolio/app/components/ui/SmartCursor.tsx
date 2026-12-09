import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "link" | "view" | "drag" | "soon" | "text";

const LABELS: Partial<Record<CursorState, string>> = {
  view: "View",
  drag: "Drag",
  soon: "Soon",
};

/** What the pointer is over. Elements opt into richer states with data-cursor. */
function stateFor(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return "default";
  const tagged = target.closest<HTMLElement>("[data-cursor]");
  if (tagged) return (tagged.dataset.cursor as CursorState) ?? "default";
  if (target.closest("input, textarea, [contenteditable='true']")) return "text";
  if (target.closest("a[href], button, [role='button'], [role='tab'], label, summary"))
    return "link";
  return "default";
}

/**
 * A soft ring that follows the pointer and changes with context: it grows over links and
 * buttons, says "View" over case studies, "Soon" over upcoming projects and "Drag" over the
 * carousel. It is an addition to the native cursor, never a replacement, and it is only
 * created for fine pointers that can hover. With reduced motion it tracks without easing.
 */
export function SmartCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");

  useEffect(() => {
    const query = matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(query.matches);
    const frame = requestAnimationFrame(update);
    query.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      query.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduced ? 1 : 0.22;
    const target = { x: -100, y: -100 };
    const pos = { ...target };
    let raf = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * ease;
      pos.y += (target.y - pos.y) * ease;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (Math.abs(target.x - pos.x) > 0.1 || Math.abs(target.y - pos.y) > 0.1) {
        raf = requestAnimationFrame(tick);
      } else raf = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (el.dataset.visible !== "true") {
        pos.x = target.x;
        pos.y = target.y;
        el.dataset.visible = "true";
      }
      setState(stateFor(e.target));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => (el.dataset.visible = "false");
    const onDown = () => (el.dataset.pressed = "true");
    const onUp = () => (el.dataset.pressed = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ref} aria-hidden className="smart-cursor" data-state={state}>
      <span className="smart-cursor-label">{LABELS[state]}</span>
    </div>
  );
}
