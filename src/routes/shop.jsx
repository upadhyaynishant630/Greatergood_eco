import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/pages/ShopPage";

export const Route = createFileRoute("/shop")({
  validateSearch: (search) => ({
    category:
      typeof search.category === "string"
        ? search.category
        : "all",

    fabric:
      typeof search.fabric === "string"
        ? search.fabric
        : "all",
  }),

  head: () => ({
    meta: [
      {
        title: "Shop Sustainable Apparel | Greatergood Eco",
      },
      {
        name: "description",
        content:
          "Explore Greatergood Eco's thoughtfully designed apparel, natural fabrics and wholesale private-label collection.",
      },
    ],
  }),

  component: ShopRoute,
});

function ShopRoute() {
  const { category, fabric } = Route.useSearch();

  return (
    <ShopPage
      initialCategory={category}
      initialFabric={fabric}
    />
  );
}