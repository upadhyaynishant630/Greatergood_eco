import { createFileRoute } from "@tanstack/react-router";
import { JournalPage } from "@/pages/JournalPage";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [{ title: "The greatergood Journal | Sustainable Fashion Insights" }],
  }),
  component: JournalPage,
});
