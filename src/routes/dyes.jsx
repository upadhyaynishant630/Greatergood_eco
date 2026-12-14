import { createFileRoute } from "@tanstack/react-router";
import { DyesPage } from "@/pages/DyesPage";

export const Route = createFileRoute("/dyes")({
  head: () => ({
    meta: [{ title: "Natural, Vegetable & AZO-Free Dyes | greatergood eco" }],
  }),
  component: DyesPage,
});
