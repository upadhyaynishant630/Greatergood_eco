import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { fabricsList, getFabricBySlug } from "@/data/fabrics";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

/**
 * Individual Fabric Subpage matching fabrics.docx:
 * - Separate subpage for Hemp, Recycled Cotton, Eucalyptus, Bamboo,
 *   Himalayan Wool, Hand Spun Cotton, and Vegan Silk
 * - "below each fabric explanation shop product in this fabric"
 */
export function FabricDetailPage({ slug }) {
  const fabric = getFabricBySlug(slug);

  if (!fabric) {
    return (
      <div className="gg-container gg-section" style={{ textAlign: "center" }}>
        <h1 className="gg-section-title">Fabric Dossier Not Found</h1>
        <Link to="/fabrics" className="gg-btn gg-btn-primary" style={{ marginTop: "1.25rem" }}>
          All Sustainable Fabrics
        </Link>
      </div>
    );
  }

  const matchingProducts = products.filter((p) => p.fabricKey === fabric.slug);

  return (
    <div className="gg-paper-texture">
      <div className="gg-container" style={{ paddingBlock: "clamp(2rem, 5vw, 4rem)" }}>
        <Link
          to="/fabrics"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontSize: "0.74rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--gg-muted)",
            textDecoration: "none",
            marginBottom: "1.75rem",
          }}
        >
          <ArrowLeft size={14} /> All 7 Sustainable Fabrics
        </Link>

        {/* Hero Split */}
        <div className="gg-founder-grid">
          <div className="gg-founder-photo" style={{ aspectRatio: "4 / 4" }}>
            <img src={fabric.heroImage} alt={fabric.name} />
          </div>

          <div>
            <span className="gg-eyebrow">{fabric.subtitle}</span>
            <h1 className="gg-display-title" style={{ marginTop: "0.5rem" }}>
              {fabric.name} Fabric
            </h1>
            <p
              className="gg-serif-body"
              style={{ marginTop: "1rem", color: "var(--gg-ink)" }}
            >
              {fabric.overview}
            </p>

            {/* Key Metrics Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "0.85rem",
                marginTop: "1.75rem",
              }}
            >
              {fabric.keyMetrics.map((m) => (
                <div
                  key={m.label}
                  style={{
                    padding: "1rem",
                    background: "var(--gg-cream-soft)",
                    border: "1px solid var(--gg-border)",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      fontSize: "0.68rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--gg-tomato)",
                      fontWeight: 700,
                    }}
                  >
                    {m.label}
                  </span>
                  <strong
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.32rem",
                      color: "var(--gg-garden)",
                    }}
                  >
                    {m.value}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Properties & Sustainability Sections */}
        <div className="gg-fabric-detail-grid" style={{ marginTop: "3.5rem" }}>
          {fabric.sections.map((sec) => (
            <div key={sec.title} className="gg-fabric-panel">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.55rem",
                  color: "var(--gg-garden)",
                }}
              >
                {sec.title}
              </h2>
              <ul>
                {sec.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* BELOW FABRIC EXPLANATION: Shop Products in This Fabric (fabrics.docx) */}
        <section
          style={{
            marginTop: "4.5rem",
            paddingTop: "3.5rem",
            borderTop: "1px solid var(--gg-border-strong)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
              marginBottom: "2rem",
            }}
          >
            <div>
              <span className="gg-eyebrow">Shop By Material</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.4rem" }}>
                Shop Products in {fabric.name}
              </h2>
            </div>

            <Link
              to="/shop"
              search={{ fabric: fabric.slug }}
              className="gg-btn gg-btn-outline"
            >
              Filter in Full Shop <ArrowRight size={14} />
            </Link>
          </div>

          {matchingProducts.length > 0 ? (
            <div className="gg-products-grid-4">
              {matchingProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: "2.5rem",
                background: "var(--gg-cream-soft)",
                border: "1px solid var(--gg-border)",
                textAlign: "center",
              }}
            >
              <p className="gg-serif-body" style={{ color: "var(--gg-muted)" }}>
                {fabric.name} is available for custom Private Label &amp; White Label
                collections (500 pcs / style MOQ).
              </p>
              <Link
                to="/private-label"
                className="gg-btn gg-btn-primary"
                style={{ marginTop: "1rem" }}
              >
                Request {fabric.name} Swatches
              </Link>
            </div>
          )}
        </section>

        {/* Quick switcher across all 7 fabrics */}
        <section style={{ marginTop: "3.5rem" }}>
          <span className="gg-eyebrow">Explore Other Fibres</span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1rem" }}>
            {fabricsList.map((f) => (
              <Link
                key={f.slug}
                to="/fabrics/$slug"
                params={{ slug: f.slug }}
                className="gg-filter-pill"
                data-active={f.slug === fabric.slug ? "true" : "false"}
                style={{ textDecoration: "none" }}
              >
                {f.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
