import { ArrowLeft } from "lucide-react";
import { Link, Navigate } from "react-router";
import { Container } from "~/components/layout/Container";
import { NotFoundContent } from "~/components/layout/NotFoundContent";
import { NextProject } from "~/components/project/NextProject";
import { displayMeta, getProject, projectAnchor } from "~/content/projects";
import { pageMeta } from "~/lib/seo";
import type { Route } from "./+types/case-study";

export const meta = ({ params }: Route.MetaArgs) => {
  const project = getProject(params.slug);
  if (project?.status !== "case-study")
    return pageMeta({ title: "Not found", path: "/404", noindex: true });
  return pageMeta({ title: project.title, path: `/projects/${project.slug}` });
};

export default function CaseStudy({ params }: Route.ComponentProps) {
  const project = getProject(params.slug);

  if (!project) return <NotFoundContent />;

  // Upcoming projects have no case-study page: send visitors to their card on /projects.
  // (On Vercel the same redirect also happens server-side, see vercel.json.)
  if (project.status === "coming-soon") {
    return <Navigate to={`/projects#${projectAnchor(project.slug)}`} replace />;
  }

  const meta = displayMeta(project);

  // Phase 1 shell. The case-study visual system is presented in Phase 2; Bubblr is built in Phase 3.
  return (
    <>
      <Container className="pt-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-small text-fg-muted transition-colors hover:text-fg"
        >
          <ArrowLeft aria-hidden className="size-4" />
          All projects
        </Link>
      </Container>
      <Container className="pt-16 pb-section">
        {meta && (
          <p className="mb-5 text-eyebrow">
            {meta.year} · {meta.category}
          </p>
        )}
        <h1 className="text-h1">{project.title}</h1>
      </Container>
      <NextProject currentSlug={project.slug} />
    </>
  );
}
