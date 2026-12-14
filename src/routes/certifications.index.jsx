import { createFileRoute } from "@tanstack/react-router";
import { CertificationsPage } from "@/pages/CertificationsPage";

export const Route = createFileRoute("/certifications/")({
  head: () => ({
    meta: [{ title: "Factory & Textile Certifications | greatergood eco" }],
  }),
  component: CertificationsPage,
});
