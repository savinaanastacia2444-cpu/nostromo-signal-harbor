import { createFileRoute } from "@tanstack/react-router";
import { PartnersPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/partners")({
  component: Page,
  head: () =>
    pageHead(
      "Производители и партнёры",
      "Технологическая экосистема NOSTROMO и ведущие мировые производители.",
    ),
});
function Page() {
  return <PartnersPage />;
}
