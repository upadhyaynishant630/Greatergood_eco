import { createFileRoute } from "@tanstack/react-router";
import { ExpertPage } from "@/pages/ExpertPage";

export const Route = createFileRoute("/expert")({
  head: () => ({
    meta: [
      {
        title: "Expert | Greatergood Eco",
      },
    ],
  }),
  component: ExpertPage,
});
