import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/solutions")({
  component: Page,
  head: () =>
    pageHead(
      "IT-решения",
      "Корпоративная инфраструктура, сети, кибербезопасность, AI и дата-центры.",
    ),
});
function Page() {
  return <SolutionsPage />;
}
