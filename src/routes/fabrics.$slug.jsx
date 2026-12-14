import { createFileRoute } from "@tanstack/react-router";
import { FabricDetailPage } from "@/pages/FabricDetailPage";
import { getFabricBySlug } from "@/data/fabrics";

export const Route = createFileRoute("/fabrics/$slug")({
  head: ({ params }) => {
    const fab = getFabricBySlug(params.slug);
    return {
      meta: [
        {
          title: fab
            ? `${fab.name} Fabric | greatergood eco`
            : "Fabric Dossier | greatergood eco",
        },
      ],
    };
  },
  component: function FabricDetailRoute() {
    const { slug } = Route.useParams();
    return <FabricDetailPage slug={slug} />;
  },
});
