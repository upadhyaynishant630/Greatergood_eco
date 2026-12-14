import { createFileRoute } from "@tanstack/react-router";
import { ImpactPage } from "@/pages/ImpactPage";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [{ title: "Environmental Impact & Zero-Waste | greatergood eco" }],
  }),
  component: ImpactPage,
});
