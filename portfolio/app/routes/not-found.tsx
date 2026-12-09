import { NotFoundContent } from "~/components/layout/NotFoundContent";
import { pageMeta } from "~/lib/seo";

export const meta = () => pageMeta({ title: "Page not found", path: "/404", noindex: true });

export default function NotFound() {
  return <NotFoundContent />;
}
