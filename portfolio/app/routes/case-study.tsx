import { Navigate } from "react-router";
import { BubblrCaseStudy } from "~/components/case-study/bubblr/BubblrCaseStudy";
import { CaseStudyView } from "~/components/case-study/CaseStudyView";
import { NotFoundContent } from "~/components/layout/NotFoundContent";
import { NextProject } from "~/components/project/NextProject";
import { getCaseStudy } from "~/content/case-studies";
import { bubblrStory } from "~/content/case-studies/bubblr";
import { getProject, isDraftCaseStudy, projectAnchor } from "~/content/projects";
import { pageMeta } from "~/lib/seo";
import type { Route } from "./+types/case-study";

export const meta = ({ params }: Route.MetaArgs) => {
  const project = getProject(params.slug);
  // A draft for the owner's review: its page exists but is never indexed.
  if (project && isDraftCaseStudy(project.slug))
    return pageMeta({ title: project.title, path: `/projects/${project.slug}`, noindex: true });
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

  // A draft for the owner's review, reachable by direct link only: the shared layout with its
  // draft notice, and no next-project link (it is not in the sequence yet).
  const draft = isDraftCaseStudy(project.slug) ? getCaseStudy(project.slug) : undefined;
  if (draft) return <CaseStudyView study={draft} title={project.title} />;

  // Upcoming projects have no case-study page: send visitors to their card on /projects.
  // (On Vercel the same redirect also happens server-side, see vercel.json.)
  if (project.status === "coming-soon") {
    return <Navigate to={`/projects#${projectAnchor(project.slug)}`} replace />;
  }

  const study = getCaseStudy(project.slug);
  if (!study) return <NotFoundContent />;

  return (
    <>
      {/* Bubblr has its own editorial layout; the other case studies use the shared one. */}
      {study.slug === "bubblr" ? (
        <BubblrCaseStudy title={project.title} />
      ) : (
        <CaseStudyView study={study} title={project.title} />
      )}
      <NextProject
        currentSlug={project.slug}
        // Bubblr's original page closes with "MSC" and 2026.
        year={study.slug === "bubblr" ? bubblrStory.nextProjectYear : undefined}
        shortTitle={study.slug === "bubblr"}
      />
    </>
  );
}
