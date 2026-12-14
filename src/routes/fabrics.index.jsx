import { createFileRoute } from "@tanstack/react-router";
import { FabricsPage } from "@/pages/FabricsPage";

export const Route = createFileRoute("/fabrics/")({
  head: () => ({
    meta: [{ title: "Sustainable Plant-Based Fabrics | greatergood eco" }],
  }),
  component: FabricsPage,
});
