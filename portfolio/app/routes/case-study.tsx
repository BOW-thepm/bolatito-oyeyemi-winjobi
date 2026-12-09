import { Navigate } from "react-router";
import { CaseStudyView } from "~/components/case-study/CaseStudyView";
import { NotFoundContent } from "~/components/layout/NotFoundContent";
import { NextProject } from "~/components/project/NextProject";
import { getCaseStudy } from "~/content/case-studies";
import { getProject, projectAnchor } from "~/content/projects";
import { pageMeta } from "~/lib/seo";
import type { Route } from "./+types/case-study";

export const meta = ({ params }: Route.MetaArgs) => {
  const project = getProject(params.slug);
  if (project?.status !== "case-study")
    return pageMeta({ title: "Not found", path: "/404", noindex: true });
  return pageMeta({
    title: project.title,
    description: getCaseStudy(project.slug)?.hero.summary,
    path: `/projects/${project.slug}`,
  });
};

export default function CaseStudy({ params }: Route.ComponentProps) {
  const project = getProject(params.slug);

  if (!project) return <NotFoundContent />;

  // Upcoming projects have no case-study page: send visitors to their card on /projects.
  // (On Vercel the same redirect also happens server-side, see vercel.json.)
  if (project.status === "coming-soon") {
    return <Navigate to={`/projects#${projectAnchor(project.slug)}`} replace />;
  }

  const study = getCaseStudy(project.slug);
  if (!study) return <NotFoundContent />;

  return (
    <>
      <CaseStudyView study={study} title={project.title} />
      <NextProject currentSlug={project.slug} />
    </>
  );
}
