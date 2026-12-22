import { Send } from "lucide-react";
import { Container } from "~/components/layout/Container";
import { buttonStyles } from "~/components/ui/Button";
import { contact } from "~/content/home";
import { profile } from "~/content/profile";
import { MixedTitle, SectionIndex } from "./SectionIndex";

/** Former Contact call to action, concluding the page: heading, copy, email, one action. */
export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-(--header-height) overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute bottom-[-30rem] left-1/2 -z-10 h-[50rem] w-[80rem] max-w-[180vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(160_108_224/0.2),transparent)]"
      />
      <Container size="wide" className="py-section">
        <SectionIndex index={contact.index} aside={contact.aside} />
        <h2
          id="contact-title"
          data-reveal
          className="mt-block text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
        >
          <MixedTitle parts={contact.title} />
        </h2>
        <div data-reveal className="mt-12 grid items-end gap-10 md:grid-cols-2">
          <p className="max-w-md text-lead text-fg-muted">
            {contact.lead}{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-current"
            >
              {profile.email}
            </a>
            .
          </p>
          <div className="flex flex-col gap-6 md:items-end">
            <a href={`mailto:${profile.email}`} className={buttonStyles({ size: "lg" })}>
              <Send aria-hidden className="size-4" />
              {contact.actionLabel}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
