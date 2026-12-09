import { createFileRoute } from "@tanstack/react-router";
import { SolutionsPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/services")({
  component: Page,
  head: () =>
    pageHead(
      "Услуги",
      "Анализ, проектирование, поставка, интеграция и техническая поддержка NOSTROMO.",
    ),
});
function Page() {
  return <SolutionsPage services />;
}
