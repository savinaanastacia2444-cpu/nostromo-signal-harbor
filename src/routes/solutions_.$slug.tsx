import { createFileRoute, notFound } from "@tanstack/react-router";
import { SolutionDetail } from "@/components/site/content-pages";
import { solutions } from "@/lib/site-data";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/solutions_/$slug")({
  beforeLoad: ({ params }) => {
    if (!solutions.some((s) => s.slug === params.slug)) throw notFound();
  },
  component: Page,
  head: ({ params }) => {
    const solution = solutions.find((s) => s.slug === params.slug);
    return pageHead(
      solution?.title[0] ?? "Решение не найдено",
      solution?.description[0] ?? "Решения NOSTROMO",
    );
  },
});
function Page() {
  const { slug } = Route.useParams();
  return <SolutionDetail slug={slug} />;
}
