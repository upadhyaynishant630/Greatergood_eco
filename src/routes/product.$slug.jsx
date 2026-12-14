import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/pages/ProductPage";
import { getProductBySlug } from "@/data/products";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return {
      meta: [
        {
          title: product
            ? `${product.name} | greatergood eco`
            : "Product Details | greatergood eco",
        },
      ],
    };
  },
  component: function ProductRoute() {
    const { slug } = Route.useParams();
    return <ProductPage slug={slug} />;
  },
});
