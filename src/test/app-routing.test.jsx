import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

describe("Greatergood Eco app routing", () => {
  const paths = [
    "/",
    "/shop",
    "/product/belted-pleated-shirtdress",
    "/about",
    "/sustainability",
    "/our-values",
    "/fabrics",
    "/fabrics/hemp",
    "/dyes",
    "/certifications",
    "/certifications/gots",
    "/impact",
    "/ethical",
    "/private-label",
    "/journal",
    "/journal/how-to-source-sustainable-fabrics-for-your-brand",
    "/stockists",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
    "/returns",
  ];

  it.each(paths)("matches %s without falling back to not found", (path) => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    const matches = router.matchRoutes(path);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
