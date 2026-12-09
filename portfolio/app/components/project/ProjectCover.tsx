import type { CSSProperties } from "react";
import { getCover } from "~/content/covers";
import type { Project } from "~/content/projects";
import { cn } from "~/lib/cn";

/**
 * Project cover. Genuine design exports are shown as images; every other project gets a
 * lettering-only cover — its name set large over a soft tinted glow. Decorative here:
 * the project name is always present as real text next to the cover.
 */
export function ProjectCover({
  project,
  className,
  eager = false,
  bare = false,
}: {
  project: Project;
  className?: string;
  eager?: boolean;
  /** Leave out the lettering, for layouts that set the project name themselves. */
  bare?: boolean;
}) {
  const cover = getCover(project.slug);

  if (cover.kind === "image") {
    return (
      <div
        className={cn("relative overflow-hidden bg-raised", className)}
        style={cover.contain ? { backgroundColor: cover.contain } : undefined}
      >
        <img
          src={cover.src}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={cn(
            "absolute inset-0 size-full",
            cover.contain ? "object-contain" : "object-cover",
          )}
          style={{ objectPosition: cover.position }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={cn("@container relative isolate overflow-hidden bg-surface", className)}
      style={{ "--tone": cover.tone } as CSSProperties}
    >
      {/* Tinted glow and fine grid give each cover its own colour without any imagery. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_85%_0%,color-mix(in_oklab,var(--tone)_38%,transparent),transparent_62%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_100%,color-mix(in_oklab,var(--tone)_16%,transparent),transparent_70%)]" />
      <div className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] [background-size:28px_28px]" />
      {!bare && (
        <div className="flex h-full flex-col justify-between p-[8%]">
          <span className="size-2.5 rounded-[3px]" style={{ background: cover.tone }} />
          <p className="font-display text-[clamp(1.75rem,9cqi,4.25rem)] leading-[0.95] font-semibold tracking-[-0.04em] break-words text-fg">
            {project.title}
          </p>
        </div>
      )}
    </div>
  );
}
