import { createFileRoute } from "@tanstack/react-router";
import { PrivateLabelPage } from "@/pages/PrivateLabelPage";

export const Route = createFileRoute("/private-label")({
  head: () => ({
    meta: [{ title: "Private Label & White Label Manufacturing | greatergood eco" }],
  }),
  component: PrivateLabelPage,
});
