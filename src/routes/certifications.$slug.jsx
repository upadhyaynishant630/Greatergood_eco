import { createFileRoute } from "@tanstack/react-router";
import { CertificationDetailPage } from "@/pages/CertificationDetailPage";
import { getCertificationBySlug } from "@/data/certifications";

export const Route = createFileRoute("/certifications/$slug")({
  head: ({ params }) => {
    const cert = getCertificationBySlug(params.slug);
    return {
      meta: [
        {
          title: cert
            ? `${cert.code} Certification | greatergood eco`
            : "Certification Standard | greatergood eco",
        },
      ],
    };
  },
  component: function CertificationDetailRoute() {
    const { slug } = Route.useParams();
    return <CertificationDetailPage slug={slug} />;
  },
});
