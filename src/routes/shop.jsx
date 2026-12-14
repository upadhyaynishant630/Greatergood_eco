import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/pages/ShopPage";

export const Route = createFileRoute("/shop")({
  validateSearch: (search) => ({
    category: typeof search.category === "string" ? search.category : "all",
    fabric: typeof search.fabric === "string" ? search.fabric : "all",
  }),
  head: () => ({
    meta: [{ title: "Shop Wholesale & Sustainable Collection | greatergood eco" }],
  }),
  component: function ShopRoute() {
    const { category, fabric } = Route.useSearch();
    return <ShopPage initialCategory={category} initialFabric={fabric} />;
  },
});
