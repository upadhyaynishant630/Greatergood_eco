import { createFileRoute } from "@tanstack/react-router";
import { SustainabilityPage } from "@/pages/SustainabilityPage";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [{ title: "Sustainability | greatergood eco" }],
  }),
  component: SustainabilityPage,
});
