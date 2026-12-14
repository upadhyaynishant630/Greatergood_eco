import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/pages/LegalPage";

export const Route = createFileRoute("/terms-conditions")({
  head: () => ({ meta: [{ title: "Terms & Conditions | greatergood eco" }] }),
  component: function TermsRoute() {
    return <LegalPage docKey="terms-conditions" />;
  },
});
