import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { Container } from "~/components/layout/Container";
import { ButtonLink } from "~/components/ui/Button";
import type { CaseStudy } from "~/content/case-studies/types";
import { cn } from "~/lib/cn";
import { CaseMedia } from "./CaseMedia";

/** "All projects" link at the top of every case study. */
export function BackLink() {
  return (
    <Link
      to="/projects"
      className="inline-flex items-center gap-2 text-small text-fg-muted transition-colors hover:text-fg"
    >
      <ArrowLeft aria-hidden className="size-4" />
      All projects
    </Link>
  );
}

function Eyebrow() {
  return (
    <p className="flex items-center gap-3 text-label font-medium text-fg-muted">
      <span aria-hidden className="size-2 rounded-[2px] bg-(--tone)" />
      Case study
    </p>
  );
}

/** The project details row (label over value) shared by every case-study opening. */
export function Facts({ facts, className }: { facts: CaseStudy["facts"]; className?: string }) {
  return (
    <dl
      className={cn(
        "grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none",
        className,
      )}
    >
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="text-eyebrow">{f.label}</dt>
          <dd className="mt-2 text-small text-fg">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The immersive opening's backdrop: a tone glow over a faint grid (Cosmic Defender, Bubblr). */
export function ImmersiveBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_0%,color-mix(in_oklab,var(--tone)_26%,transparent),transparent_70%),radial-gradient(40%_40%_at_85%_80%,color-mix(in_oklab,var(--color-brand)_16%,transparent),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(70%_70%_at_50%_40%,black,transparent)] [background-size:56px_56px]"
      />
    </>
  );
}

/**
 * Three openings, chosen per project:
 * - editorial: title and summary set like a magazine spread, product image below (MSC, PaydayHub)
 * - cinematic: centred title over a soft tone glow, wide image (Bubblr)
 * - immersive: full-height dark stage with the live experience as the call to action (Cosmic Defender)
 */
export function CaseHero({ study, title }: { study: CaseStudy; title: string }) {
  const { hero, facts } = study;

  if (hero.variant === "immersive") {
    return (
      <header className="relative isolate overflow-hidden border-b border-line">
        <ImmersiveBackdrop />
        <Container size="wide" className="pt-10">
          <BackLink />
        </Container>
        <Container className="flex min-h-[min(82svh,52rem)] flex-col items-center justify-center py-section text-center">
          <Eyebrow />
          <h1 className="mt-6 max-w-[14ch] text-display text-balance">{title}</h1>
          <p className="mt-8 max-w-reading text-lead text-fg-muted">{hero.summary}</p>
          {hero.action && (
            <ButtonLink href={hero.action.href} size="lg" className="mt-10">
              {hero.action.label}
            </ButtonLink>
          )}
        </Container>
        <Container className="pb-12">
          <Facts facts={facts} />
        </Container>
      </header>
    );
  }

  if (hero.variant === "cinematic") {
    return (
      <header className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(55%_65%_at_50%_0%,color-mix(in_oklab,var(--tone)_22%,transparent),transparent_72%)]"
        />
        <Container size="wide" className="pt-10">
          <BackLink />
        </Container>
        <Container className="pt-[calc(var(--spacing-section)*0.8)] text-center">
          <div className="flex justify-center">
            <Eyebrow />
          </div>
          <h1 className="mx-auto mt-6 text-display text-balance">{title}</h1>
          <p className="mx-auto mt-8 max-w-reading text-lead text-fg-muted">{hero.summary}</p>
        </Container>
        {hero.media && (
          <Container size="wide" className="mt-block">
            <CaseMedia media={hero.media} eager />
          </Container>
        )}
        <Container className="pt-12">
          <Facts facts={facts} />
        </Container>
      </header>
    );
  }

  return (
    <header>
      <Container size="wide" className="pt-10">
        <BackLink />
      </Container>
      <Container className="pt-[calc(var(--spacing-section)*0.8)]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14">
          <div>
            <Eyebrow />
            <h1 className="mt-6 text-h1 text-balance">{title}</h1>
          </div>
          <p className="text-lead text-fg-muted">{hero.summary}</p>
        </div>
        <Facts facts={facts} className="mt-12" />
      </Container>
      {hero.media && (
        <Container size="wide" className="mt-block">
          <CaseMedia media={hero.media} eager />
        </Container>
      )}
    </header>
  );
}
