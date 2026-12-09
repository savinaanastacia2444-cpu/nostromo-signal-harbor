import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/about")({
  component: Page,
  head: () =>
    pageHead("О компании", "NOSTROMO — системный интегратор полного цикла в Узбекистане."),
});
function Page() {
  return <AboutPage />;
}
