import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/pages/LegalPage";

export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [{ title: "Return & Exchange Policy | greatergood eco" }] }),
  component: function ReturnsRoute() {
    return <LegalPage docKey="returns" />;
  },
});
