import { createFileRoute } from "@tanstack/react-router";
import { EthicalFactoryPage } from "@/pages/EthicalFactoryPage";

export const Route = createFileRoute("/ethical")({
  head: () => ({
    meta: [{ title: "Ethical Manufacturing & SMETA Audited Factory | greatergood eco" }],
  }),
  component: EthicalFactoryPage,
});
