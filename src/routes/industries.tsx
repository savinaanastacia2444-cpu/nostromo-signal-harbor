import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/industries")({
  component: Page,
  head: () =>
    pageHead(
      "Отраслевые решения",
      "IT-решения для банков, государственного сектора, промышленности и других отраслей.",
    ),
});
function Page() {
  return <IndustriesPage />;
}
