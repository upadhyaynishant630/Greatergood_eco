import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/pages/FaqPage";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [{ title: "Wholesale & Sustainability FAQs | greatergood eco" }],
  }),
  component: FaqPage,
});
