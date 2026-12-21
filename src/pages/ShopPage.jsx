import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";

import { priceTiers, productCategories, products } from "@/data/products";
import { fabricsList } from "@/data/fabrics";
import { ProductCard } from "@/components/product/ProductCard";

const shopFabrics = fabricsList.filter((fab) =>
  products.some((product) => product.fabricKey === fab.slug)
);

/**
 * Shop Page matching shop page.docx specifications:
 * - All categories mentioned in shop page
 * - Shop by category + Shop by fabrics
 * - Highlight products in big (2-up monumental showcase)
 * - 4 products in one row
 * - Filters: category, fabrics, pricing + live search
 * - Interactive Atelier Lookbook Hotspot banner (inspired by shop page/image3.jpg)
 */
export function ShopPage({ initialCategory = "all", initialFabric = "all" }) {
  const [category, setCategory] = useState(initialCategory || "all");
  const [fabric, setFabric] = useState(initialFabric || "all");
  const [priceTier, setPriceTier] = useState("all");
  const [query, setQuery] = useState("");
  const [activeHotspot, setActiveHotspot] = useState(0);

  const highlighted = useMemo(
    () =>
      products
        .filter((p) => p.isFeatured && (fabric === "all" || p.fabricKey === fabric))
        .slice(0, 2),
    [fabric]
  );

  const filtered = useMemo(() => {
    const tier = priceTiers.find((t) => t.id === priceTier);
    const q = query.trim().toLowerCase();

    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (fabric !== "all" && p.fabricKey !== fabric) return false;
      if (tier && tier.id !== "all") {
        if (p.wholesalePriceUsd < tier.min || p.wholesalePriceUsd > tier.max) {
          return false;
        }
      }
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.fabricComposition} ${p.colorName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, fabric, priceTier, query]);

  const lookbookHotspots = [
    {
      label: "Vegan Silk Shirtdress",
      top: "28%",
      left: "26%",
      slug: "belted-pleated-shirtdress",
      note: "65 GSM 100% Vegan Silk with natural shell buttons & removable belt.",
    },
    {
      label: "Hemp Canvas Co-ord",
      top: "52%",
      left: "56%",
      slug: "canvas-cropped-jacket-and-trouser-set",
      note: "265 GSM 70% Hemp / 30% Organic Cotton tailored cropped suit.",
    },
    {
      label: "Himalayan Wool Blazer",
      top: "68%",
      left: "34%",
      slug: "single-breasted-blazer",
      note: "280 GSM free-grazing Himalayan sheep wool with recycled cotton lining.",
    },
  ];

  const resetFilters = () => {
    setCategory("all");
    setFabric("all");
    setPriceTier("all");
    setQuery("");
  };

  const currentHotspot = lookbookHotspots[activeHotspot];
  const hotspotProduct = products.find((p) => p.slug === currentHotspot.slug) || products[0];

  return (
    <div className="gg-paper-texture">
      {/* Editorial Shop Header */}
      <section className="gg-shop-hero">
        <div className="gg-container">
          <div className="gg-shop-hero-top">
            <div>
              <span className="gg-eyebrow">Wholesale & Curated Retail</span>
              <h1 className="gg-display-title" style={{ marginTop: "0.5rem" }}>
                Curated Plant-Based Silhouettes
              </h1>
              <p
                className="gg-serif-body"
                style={{
                  marginTop: "0.75rem",
                  maxWidth: "56ch",
                  color: "var(--gg-muted)",
                }}
              >
                36 consciously engineered silhouettes across Dresses, Tunics & Shirts,
                Bottoms, Co-ord Sets, and Tailored Blazers. Craftsmanship you can trace.
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.55rem 0.9rem",
                  border: "1px solid var(--gg-border-strong)",
                  background: "var(--gg-cream-soft)",
                }}
              >
                <Search size={16} style={{ color: "var(--gg-muted)" }} />
                <input
                  type="search"
                  placeholder="Search SKU, style, fabric..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search products"
                  style={{
                    border: 0,
                    outline: 0,
                    background: "transparent",
                    fontSize: "0.85rem",
                    width: "200px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="gg-shop-fabric-guide" aria-labelledby="shop-fabric-heading">
        <div className="gg-container">
          <div className="gg-shop-fabric-heading">
            <div>
              <span className="gg-eyebrow">Choose your material</span>
              <h2 id="shop-fabric-heading" className="gg-section-title">
                Shop by fabric
              </h2>
              <p className="gg-serif-body">Select a fabric to see the pieces made with it.</p>
            </div>
            <Link to="/fabrics" className="gg-btn gg-btn-outline">
              Explore all 7 fabrics
            </Link>
          </div>

          <div
            className="gg-fabric-swatch-grid"
            role="group"
            aria-label="Filter products by fabric"
          >
            <button
              type="button"
              className="gg-fabric-swatch"
              data-active={fabric === "all" ? "true" : "false"}
              aria-pressed={fabric === "all"}
              onClick={() => setFabric("all")}
            >
              <span className="gg-fabric-swatch-all-image" aria-hidden="true" />
              <span className="gg-fabric-swatch-copy">
                <strong>All fabrics</strong>
                <span>{products.length} styles</span>
              </span>
            </button>
            {shopFabrics.map((fab) => {
              const styleCount = products.filter(
                (product) => product.fabricKey === fab.slug,
              ).length;

              return (
                <button
                  key={fab.slug}
                  type="button"
                  className="gg-fabric-swatch"
                  data-active={fabric === fab.slug ? "true" : "false"}
                  aria-pressed={fabric === fab.slug}
                  onClick={() => setFabric(fab.slug)}
                >
                  <img
                    className="gg-fabric-swatch-image"
                    src={fab.heroImage}
                    alt=""
                    loading="lazy"
                  />
                  <span className="gg-fabric-swatch-copy">
                    <strong>{fab.name}</strong>
                    <span>
                      {styleCount} {styleCount === 1 ? "style" : "styles"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="gg-container gg-section" style={{ paddingTop: "2.75rem" }}>
        {/* Highlight Products in Big (shop page.docx) */}
        {highlighted.length > 0 && (
          <section aria-labelledby="highlight-heading" style={{ marginBottom: "3.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <span className="gg-eyebrow">Atelier Highlights</span>
                <h2
                  id="highlight-heading"
                  className="gg-section-title"
                  style={{ marginTop: "0.35rem" }}
                >
                  Signature Silhouettes
                </h2>
              </div>
            </div>

            <div className="gg-highlight-grid">
              {highlighted.map((item) => (
                <Link
                  key={item.slug}
                  to="/product/$slug"
                  params={{ slug: item.slug }}
                  className="gg-highlight-card"
                >
                  <div className="gg-highlight-img">
                    <img src={item.images[0]} alt={item.name} />
                  </div>
                  <div className="gg-highlight-body">
                    <div>
                      <span className="gg-eyebrow">{item.sku}</span>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.8rem",
                          color: "var(--gg-garden)",
                          marginTop: "0.45rem",
                          lineHeight: 1.12,
                        }}
                      >
                        {item.name}
                      </h3>
                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontStyle: "italic",
                          fontSize: "1.08rem",
                          color: "var(--gg-muted)",
                          marginTop: "0.35rem",
                        }}
                      >
                        {item.fabricComposition} • {item.gsm} GSM
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "0.98rem",
                          lineHeight: 1.55,
                          color: "var(--gg-ink)",
                          marginTop: "0.85rem",
                        }}
                      >
                        {item.details[0] || "Thoughtfully crafted zero-waste silhouette."}
                      </p>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "1.25rem",
                        paddingTop: "1rem",
                        borderTop: "1px solid var(--gg-border)",
                      }}
                    >
                      <strong style={{ color: "var(--gg-tomato)", fontSize: "1rem" }}>
                        ${item.wholesalePriceUsd} FOB
                      </strong>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                        }}
                      >
                        Inspect Piece <ArrowRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Filter Toolbar: Category and Pricing */}
        <section className="gg-filter-bar" aria-label="Catalog Filters">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid var(--gg-border)",
              paddingBottom: "0.75rem",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.74rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--gg-garden)",
              }}
            >
              <SlidersHorizontal size={15} /> Filter Collection ({filtered.length} of{" "}
              {products.length})
            </span>

            {(category !== "all" || fabric !== "all" || priceTier !== "all" || query) && (
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  border: 0,
                  background: "transparent",
                  color: "var(--gg-tomato)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                <X size={14} /> Reset Filters
              </button>
            )}
          </div>

          <div className="gg-filter-row">
            <span className="gg-filter-label">Shop by Category</span>
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="gg-filter-pill"
                data-active={category === cat.id ? "true" : "false"}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>

          <div className="gg-filter-row">
            <span className="gg-filter-label">Pricing Tier</span>
            {priceTiers.map((tier) => (
              <button
                key={tier.id}
                type="button"
                className="gg-filter-pill"
                data-active={priceTier === tier.id ? "true" : "false"}
                onClick={() => setPriceTier(tier.id)}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </section>

        {/* 4 Products in One Row (shop page.docx) */}
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 1.5rem",
              border: "1px solid var(--gg-border)",
              background: "var(--gg-cream-soft)",
            }}
          >
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem" }}>
              No pieces match those exact filters
            </h3>
            <p style={{ color: "var(--gg-muted)", marginTop: "0.5rem" }}>
              Reset filters or reach out to our private-label team for custom fabric
              combinations.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="gg-btn gg-btn-primary"
              style={{ marginTop: "1.25rem" }}
            >
              Show All 36 Styles
            </button>
          </div>
        ) : (
          <div className="gg-products-grid-4">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}

        {/* Interactive Atelier Lookbook Hotspot Banner (shop page/image3.jpg) */}
        <section className="gg-atelier-lookbook surface-dark">
          <div className="gg-atelier-visual">
            <img
              src="https://greatergoodeco.com/wp-content/uploads/2026/05/Wrap-sash-dress-3.jpg"
              alt="greatergood Atelier Lookbook"
            />
            {lookbookHotspots.map((spot, idx) => (
              <button
                key={spot.slug}
                type="button"
                className="gg-hotspot-btn"
                data-active={activeHotspot === idx ? "true" : "false"}
                style={{ top: spot.top, left: spot.left }}
                onClick={() => setActiveHotspot(idx)}
              >
                <span>○</span> {spot.label}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: "clamp(1.75rem, 4vw, 3rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span className="gg-eyebrow">Interactive Atelier Study</span>
              <h2
                className="gg-section-title"
                style={{ marginTop: "0.5rem", color: "var(--gg-cream-soft)" }}
              >
                {hotspotProduct.name}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.12rem",
                  lineHeight: 1.65,
                  color: "rgba(241, 239, 231, 0.85)",
                  marginTop: "0.75rem",
                }}
              >
                {currentHotspot.note}
              </p>
              <div
                style={{
                  marginTop: "1.25rem",
                  padding: "1rem",
                  border: "1px solid rgba(241, 239, 231, 0.2)",
                  fontSize: "0.82rem",
                }}
              >
                <div>SKU: {hotspotProduct.sku}</div>
                <div style={{ marginTop: "0.25rem" }}>
                  Fabric: {hotspotProduct.fabricComposition} ({hotspotProduct.gsm} GSM)
                </div>
              </div>
            </div>

            <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <Link
                to="/product/$slug"
                params={{ slug: hotspotProduct.slug }}
                className="gg-btn gg-btn-tomato"
              >
                View Full Product Details <ArrowRight size={14} />
              </Link>
              <Link to="/fabrics" className="gg-btn gg-btn-outline-light">
                Fabric Archive
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
