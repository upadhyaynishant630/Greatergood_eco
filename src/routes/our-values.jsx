import { createFileRoute } from "@tanstack/react-router";
import { ValuesPage } from "@/pages/ValuesPage";

export const Route = createFileRoute("/our-values")({
  head: () => ({
    meta: [{ title: "Our Values & Sustainability Guidelines | greatergood eco" }],
  }),
  component: ValuesPage,
});
