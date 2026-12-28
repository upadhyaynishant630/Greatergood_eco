import { createFileRoute } from "@tanstack/react-router";
import { JournalPage } from "@/pages/JournalPage";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: [
      {
        title: "The greatergood Journal | Sustainable Fashion Insights",
      },
      {
        name: "description",
        content:
          "Explore greatergood Journal field notes on plant-based textiles, responsible sourcing, handloom heritage and conscious living.",
      },
    ],
  }),
  component: JournalPage,
});
