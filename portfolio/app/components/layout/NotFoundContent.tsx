import { ButtonLink } from "~/components/ui/Button";
import { PageIntro } from "./PageIntro";

export function NotFoundContent() {
  return (
    <PageIntro
      label="404"
      title="This page doesn't exist."
      lead="The link may be out of date, or the page may have moved."
    >
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/" size="lg">
          Go home
        </ButtonLink>
        <ButtonLink href="/projects" variant="secondary" size="lg">
          View projects
        </ButtonLink>
      </div>
    </PageIntro>
  );
}
