import { createFileRoute } from "@tanstack/react-router";
import { StockistsPage } from "@/pages/StockistsPage";

export const Route = createFileRoute("/stockists")({
  head: () => ({
    meta: [{ title: "Authorized Stockists & Marketplaces | greatergood eco" }],
  }),
  component: StockistsPage,
});
