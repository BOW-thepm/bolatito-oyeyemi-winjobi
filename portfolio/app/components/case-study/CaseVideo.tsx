import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { cn } from "~/lib/cn";

export interface CaseVideoSource {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** What the video shows, for screen readers. */
  label: string;
}

/*
 * A case study's opening video: shown whole in its own proportions (never cropped), muted,
 * looping and playing by itself where the browser allows it. It plays only while on screen.
 * With reduced motion it never starts by itself: the poster shows until the visitor presses
 * Play. A play / pause button and a seek bar sit over its lower edge.
 */
export function CaseVideo({ video }: { video: CaseVideoSource }) {
  const el = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  // Whether the video should play when on screen: off once the visitor pauses it, or from the
  // start under reduced motion.
  const wanted = useRef(true);

  useEffect(() => {
    const v = el.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) wanted.current = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && wanted.current) v.play().catch(() => {});
        else if (!entry?.isIntersecting) v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => setProgress(v.duration ? v.currentTime / v.duration : 0);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTime);
    return () => {
      io.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTime);
    };
  }, []);

  const toggle = () => {
    const v = el.current;
    if (!v) return;
    if (v.paused) {
      wanted.current = true;
      v.play().catch(() => {});
    } else {
      wanted.current = false;
      v.pause();
    }
  };
  const seek = (e: ChangeEvent<HTMLInputElement>) => {
    const v = el.current;
    if (!v || !v.duration) return;
    v.currentTime = (Number(e.target.value) / 1000) * v.duration;
    setProgress(Number(e.target.value) / 1000);
  };

  return (
    <div className="group/video relative overflow-hidden rounded-media bg-surface shadow-2xl ring-1 shadow-[rgb(0_0_0/0.5)] ring-line">
      <video
        ref={el}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={video.label}
        className="block h-auto w-full"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-[rgb(0_0_0/0.55)] to-transparent px-3 pt-10 pb-3 sm:gap-4 sm:px-5 sm:pb-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className="grid size-10 shrink-0 place-items-center rounded-pill bg-[rgb(10_10_12/0.7)] text-fg ring-1 ring-[rgb(255_255_255/0.15)] backdrop-blur-sm transition-colors hover:bg-[rgb(10_10_12/0.9)]"
        >
          {playing ? (
            <Pause aria-hidden className="size-4" />
          ) : (
            <Play aria-hidden className="size-4" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={1000}
          value={Math.round(progress * 1000)}
          onChange={seek}
          aria-label="Video position"
          className={cn(
            "h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-pill bg-[rgb(255_255_255/0.25)] accent-(--tone)",
            "[&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-fg",
            "[&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-fg",
          )}
          style={{
            background: `linear-gradient(to right, var(--tone) ${progress * 100}%, rgb(255 255 255 / 0.25) ${progress * 100}%)`,
          }}
        />
      </div>
    </div>
  );
}
