import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/pages/LegalPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy | greatergood eco" }] }),
  component: function PrivacyRoute() {
    return <LegalPage docKey="privacy-policy" />;
  },
});
