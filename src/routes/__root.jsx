import { QueryClientProvider } from "@tanstack/react-query";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { InquiryBagProvider } from "@/components/context/InquiryBagContext";
import { AnnouncementBar } from "@/components/common/AnnouncementBar";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { InquiryDrawer } from "@/components/common/InquiryDrawer";

function NotFoundComponent() {
  return (
    <section className="surface-dark gg-section" style={{ minHeight: "65vh", display: "grid", alignItems: "center" }}>
      <div className="gg-container" style={{ textAlign: "center" }}>
        <span className="gg-eyebrow">404</span>
        <h1 className="gg-display-title" style={{ marginTop: "0.6rem", color: "var(--gg-cream-soft)" }}>
          This Page Took a Different Path.
        </h1>
        <p className="gg-serif-body" style={{ marginTop: "0.85rem", color: "rgba(241,239,231,0.82)" }}>
          The page you&apos;re looking for has moved or doesn&apos;t exist. Explore our
          plant-based collection or return home.
        </p>
        <div style={{ marginTop: "1.75rem", display: "flex", justifyContent: "center", gap: "0.85rem", flexWrap: "wrap" }}>
          <Link to="/" className="gg-btn gg-btn-tomato">
            Back to Home
          </Link>
          <Link to="/shop" className="gg-btn gg-btn-outline-light">
            Browse Shop
          </Link>
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", background: "var(--gg-cream)" }}>
      <div style={{ maxWidth: "460px", textAlign: "center" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2rem", color: "var(--gg-garden)" }}>
          Something Went Wrong
        </h1>
        <p style={{ marginTop: "0.75rem", color: "var(--gg-muted)" }}>
          We encountered an unexpected error loading this view.
        </p>
        <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="gg-btn gg-btn-primary"
          >
            Try Again
          </button>
          <a href="/" className="gg-btn gg-btn-outline">
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "greatergood eco | Sustainable Fashion & Private Label Manufacturing" },
      {
        name: "description",
        content:
          "End-to-end sustainable apparel & private-label manufacturing using plant-based, GOTS-certified fabrics inside a SMETA 4-Pillar audited facility.",
      },
      { property: "og:site_name", content: "greatergood eco" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#14362C" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Roboto+Mono&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        href: "https://greatergoodeco.com/wp-content/uploads/2024/07/cropped-greater-good-new-logo-32x32.png",
        type: "image/png",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <InquiryBagProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Navbar />
        <main id="main">
          <Outlet />
        </main>
        <Footer />
        <InquiryDrawer />
        <WhatsAppFloat />
      </InquiryBagProvider>
    </QueryClientProvider>
  );
}
