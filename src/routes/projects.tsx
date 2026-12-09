import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/projects")({
  component: Page,
  head: () => pageHead("Проекты", "Подтверждённые кейсы системной интеграции NOSTROMO."),
});
function Page() {
  return <ProjectsPage />;
}
