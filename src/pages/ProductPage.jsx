import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  Heart,
  HelpCircle,
  Leaf,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { getProductBySlug, products } from "@/data/products";
import { getFabricBySlug } from "@/data/fabrics";
import { useInquiryBag } from "@/components/context/InquiryBagContext";
import { ProductImpactCharts } from "@/components/product/ProductImpactCharts";
import { ProductCard } from "@/components/product/ProductCard";

/**
 * Product Detail Page matching product page.docx & mockups:
 * - Left thumbnails + main stage with Prev/Next arrows
 * - Color swatches, Sizes S-XXL, Inquiry Sample Bag CTA, Trust icons, Accordions
 * - "Details that make it unique" split showcase
 * - Interactive Pie Charts ("how much better than conventional product & fabrics")
 * - Environmental Benefits
 * - FAQ page link
 * - Redirect to corresponding fabric page
 */
export function ProductPage({ slug }) {
  const product = getProductBySlug(slug);
  const { addItem } = useInquiryBag();

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colorName || "");
  const [selectedSize, setSelectedSize] = useState("M");
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("description");

  if (!product) {
    return (
      <div className="gg-container gg-section" style={{ textAlign: "center" }}>
        <h1 className="gg-section-title">Piece Not Found</h1>
        <p style={{ marginTop: "0.75rem", color: "var(--gg-muted)" }}>
          This silhouette may have moved or been archived.
        </p>
        <Link to="/shop" className="gg-btn gg-btn-primary" style={{ marginTop: "1.5rem" }}>
          Return to Catalog
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [];
  const fabricInfo = getFabricBySlug(product.fabricKey);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const prevImage = () =>
    setImgIdx((i) => (i - 1 + images.length) % images.length);
  const nextImage = () => setImgIdx((i) => (i + 1) % images.length);

  const handleAdd = () => {
    addItem(product, {
      size: selectedSize,
      color: selectedColor || product.colorName,
      qty: 1,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const accordions = [
    {
      id: "description",
      title: "Garment Construction & Silhouette",
      content: product.details.join(" • ") || "Tailored zero-waste silhouette crafted in India.",
    },
    {
      id: "materials",
      title: "Materials, GSM & Lining",
      content: `Primary Cloth: ${product.fabricComposition} (${product.gsm} GSM). Lining: ${product.lining}. Coloured exclusively using non-toxic, AZO-free / natural dye baths.`,
    },
    {
      id: "care",
      title: "Garment Care",
      content:
        "Gentle cold hand wash or delicate cycle with pH-neutral plant detergent. Dry flat in shade to preserve natural fibre longevity and low-impact pigments. Steam or warm iron inside-out.",
    },
    {
      id: "shipping",
      title: "Wholesale MOQ & Global Shipping",
      content:
        "Sample orders dispatch in 3–7 business days. Standard Private Label MOQ is 500 pieces/style (2–3 weeks prototyping, 4–8 weeks production). Worldwide EXW/FOB dispatch via DHL/FedEx air or sea freight.",
    },
    {
      id: "certifications",
      title: "Factory Audits & Traceability",
      content:
        "Produced in a SMETA 4-Pillar audited & SA 8000 socially accountable facility operating under ISO 9001, ISO 14001, ISO 45001, ISO 14064-1, GOTS, and GRS frameworks.",
    },
  ];

  return (
    <div className="gg-paper-texture">
      <div className="gg-container" style={{ paddingBlock: "clamp(2rem, 4vw, 3.5rem)" }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: "1.5rem" }}>
          <Link
            to="/shop"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--gg-muted)",
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={14} /> Back to Shop Catalog
          </Link>
        </div>

        {/* Main Split PDP (product page/image1.jpg) */}
        <div className="gg-pdp-main">
          {/* Gallery */}
          <div className="gg-pdp-gallery">
            <div className="gg-pdp-thumbs">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  className="gg-pdp-thumb-btn"
                  data-active={imgIdx === idx ? "true" : "false"}
                  onClick={() => setImgIdx(idx)}
                  aria-label={`View angle ${idx + 1}`}
                >
                  <img src={src} alt={`${product.name} angle ${idx + 1}`} />
                </button>
              ))}
            </div>

            <div className="gg-pdp-stage">
              <img src={images[imgIdx]} alt={product.name} />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gg-pdp-arrow gg-pdp-arrow--prev"
                    onClick={prevImage}
                    aria-label="Previous image"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="gg-pdp-arrow gg-pdp-arrow--next"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    <ArrowRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Purchase / Wholesale Spec Column */}
          <div>
            <span className="gg-pdp-sku">
              SKU: {product.sku} • {product.isNew ? "NEW IN" : "COLLECTION PIECE"}
            </span>
            <h1 className="gg-pdp-title">{product.name}</h1>
            <p className="gg-pdp-fabric-sub">{product.fabricComposition}</p>

            <div className="gg-pdp-price-bar">
              <span className="gg-pdp-price">${product.wholesalePriceUsd} FOB</span>
              <span className="gg-pdp-moq">{product.moq}</span>
            </div>

            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.08rem",
                lineHeight: 1.65,
                color: "var(--gg-ink)",
                marginTop: "1rem",
              }}
            >
              {product.details[0] ||
                "Mindfully tailored from biodegradable plant-based cloth inside our SMETA 4-Pillar audited atelier."}
            </p>

            {/* Color Swatches */}
            <div style={{ marginTop: "1.4rem" }}>
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--gg-garden)",
                }}
              >
                Colorway:{" "}
                <strong style={{ color: "var(--gg-tomato)" }}>
                  {selectedColor || product.colorName}
                </strong>
              </span>
              <div className="gg-pdp-swatches">
                {product.altColors.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    className="gg-pdp-swatch-btn"
                    data-active={
                      (selectedColor || product.colorName) === sw.name
                        ? "true"
                        : "false"
                    }
                    onClick={() => setSelectedColor(sw.name)}
                    aria-label={`Select color ${sw.name}`}
                    title={sw.name}
                  >
                    <span
                      className="gg-pdp-swatch-inner"
                      style={{ backgroundColor: sw.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div style={{ marginTop: "1.35rem" }}>
              <span
                style={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--gg-garden)",
                }}
              >
                Size Range ({product.sizeRange}): <strong>{selectedSize}</strong>
              </span>
              <div className="gg-pdp-sizes">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className="gg-pdp-size-btn"
                    data-active={selectedSize === sz ? "true" : "false"}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                marginTop: "1.75rem",
                alignItems: "stretch",
              }}
            >
              <button
                type="button"
                onClick={handleAdd}
                className="gg-btn gg-btn-primary"
                style={{ flex: 1 }}
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to Sample Bag
                  </>
                ) : (
                  "Add to Wholesale Sample Bag"
                )}
              </button>

              <button
                type="button"
                onClick={() => setWishlisted((w) => !w)}
                aria-label="Save to shortlist"
                className="gg-btn gg-btn-outline"
                style={{ paddingInline: "1rem" }}
              >
                <Heart
                  size={18}
                  fill={wishlisted ? "var(--gg-tomato)" : "none"}
                  color={wishlisted ? "var(--gg-tomato)" : "currentColor"}
                />
              </button>
            </div>

            {/* Trust Icons Row (product page/image1.jpg) */}
            <div className="gg-pdp-trust-row">
              <div className="gg-pdp-trust-item">
                <Truck size={18} />
                <span>Worldwide EXW / FOB</span>
              </div>
              <div className="gg-pdp-trust-item">
                <RefreshCw size={18} />
                <span>Zero-Waste Packing</span>
              </div>
              <div className="gg-pdp-trust-item">
                <ShieldCheck size={18} />
                <span>SMETA & GOTS Audited</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="gg-accordion">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="gg-accordion-item">
                    <button
                      type="button"
                      className="gg-accordion-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "none",
                          transition: "transform 200ms ease",
                        }}
                      />
                    </button>
                    {isOpen && <div className="gg-accordion-body">{acc.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BELOW EVERY PRODUCT 1: Details That Make It Unique (product page/image1.jpg & image2.jpg) */}
        <section className="gg-pdp-details-split">
          <div style={{ aspectRatio: "4 / 5", overflow: "hidden", border: "1px solid var(--gg-border)" }}>
            <img
              src={images[1] || images[0]}
              alt={`${product.name} detail view`}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }}
            />
          </div>

          <div>
            <span className="gg-eyebrow">Below Every Garment</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              Details That Make It Unique
            </h2>
            <p
              className="gg-serif-body"
              style={{ marginTop: "0.75rem", color: "var(--gg-muted)" }}
            >
              Every element of {product.name} is engineered for breathable drape,
              repairability, and soil-safe end-of-life compostability.
            </p>

            <div className="gg-spec-table">
              <div className="gg-spec-row">
                <span className="gg-spec-label">SKU Reference</span>
                <span>{product.sku}</span>
              </div>
              <div className="gg-spec-row">
                <span className="gg-spec-label">Fabric Composition</span>
                <span>{product.fabricComposition}</span>
              </div>
              <div className="gg-spec-row">
                <span className="gg-spec-label">Inner Lining</span>
                <span>{product.lining}</span>
              </div>
              <div className="gg-spec-row">
                <span className="gg-spec-label">Fabric Weight</span>
                <span>{product.gsm} GSM</span>
              </div>
              <div className="gg-spec-row">
                <span className="gg-spec-label">Dye Chemistry</span>
                <span>100% AZO-Free / Botanical Low-Impact Dye</span>
              </div>
              <div className="gg-spec-row">
                <span className="gg-spec-label">Origin & Audit</span>
                <span>Handcrafted in India • SMETA 4-Pillar & ISO 9001</span>
              </div>
            </div>
          </div>
        </section>

        {/* BELOW EVERY PRODUCT 2: Interactive Pie Charts (product page.docx) */}
        <ProductImpactCharts product={product} />

        {/* BELOW EVERY PRODUCT 3: Environmental Benefits + FAQ Link (product page.docx) */}
        <section style={{ marginTop: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "1rem",
            }}
          >
            <div>
              <span className="gg-eyebrow">Verified Positive Impact</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.4rem" }}>
                Environmental Benefits of This Piece
              </h2>
            </div>

            <Link to="/faq" className="gg-btn gg-btn-outline">
              <HelpCircle size={15} /> Read Wholesale & Fabric FAQs
            </Link>
          </div>

          <div className="gg-pdp-benefits-grid">
            <div className="gg-pdp-benefit-card">
              <Leaf size={22} style={{ color: "var(--gg-tomato)" }} />
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                  marginTop: "0.75rem",
                  color: "var(--gg-garden)",
                }}
              >
                Zero Microplastic Pollution
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.02rem",
                  lineHeight: 1.6,
                  color: "var(--gg-muted)",
                  marginTop: "0.45rem",
                }}
              >
                Unlike polyester garments that shed up to 700,000 synthetic microfibres
                per wash, this {product.fabricComposition} piece leaves zero plastic
                residue in waterways.
              </p>
            </div>

            <div className="gg-pdp-benefit-card">
              <Globe size={22} style={{ color: "var(--gg-tomato)" }} />
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                  marginTop: "0.75rem",
                  color: "var(--gg-garden)",
                }}
              >
                Closed-Loop & Rain-Fed Stewardship
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.02rem",
                  lineHeight: 1.6,
                  color: "var(--gg-muted)",
                  marginTop: "0.45rem",
                }}
              >
                Saves ~{product.impact?.waterLitersSaved?.toLocaleString()} litres of
                freshwater versus conventional irrigated cotton while keeping farmland
                free of synthetic pesticides.
              </p>
            </div>

            <div className="gg-pdp-benefit-card">
              <ShieldCheck size={22} style={{ color: "var(--gg-tomato)" }} />
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                  marginTop: "0.75rem",
                  color: "var(--gg-garden)",
                }}
              >
                Soil-Safe & Skin-Pure Chemistry
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.02rem",
                  lineHeight: 1.6,
                  color: "var(--gg-muted)",
                  marginTop: "0.45rem",
                }}
              >
                Dyed without carcinogenic AZO compounds or heavy metals, and shipped in
                compostable cornstarch, seed-paper, and upcycled scrap-cloth pouches.
              </p>
            </div>
          </div>
        </section>

        {/* BELOW EVERY PRODUCT 4: Redirect to Fabric Page (product page.docx) */}
        {fabricInfo && (
          <section className="gg-pdp-fabric-redirect surface-tomato">
            <div style={{ maxWidth: "660px" }}>
              <span className="gg-eyebrow">Deep Dive Into The Material</span>
              <h2
                className="gg-section-title"
                style={{ marginTop: "0.45rem", color: "var(--gg-cream-soft)" }}
              >
                Crafted in {fabricInfo.name} — {fabricInfo.subtitle}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.12rem",
                  lineHeight: 1.6,
                  color: "rgba(241, 239, 231, 0.9)",
                  marginTop: "0.6rem",
                }}
              >
                {fabricInfo.tagline} Explore full fibre micron specs, water savings,
                compostability timelines, and all other pieces in this fabric.
              </p>
            </div>

            <Link
              to="/fabrics/$slug"
              params={{ slug: fabricInfo.slug }}
              className="gg-btn gg-btn-outline-light"
            >
              Explore {fabricInfo.name} Fabric Page <ArrowRight size={15} />
            </Link>
          </section>
        )}

        {/* Related Pieces */}
        {related.length > 0 && (
          <section style={{ marginTop: "4.5rem" }}>
            <span className="gg-eyebrow">Complete The Edit</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.4rem", marginBottom: "1.75rem" }}>
              Related Silhouettes
            </h2>
            <div className="gg-products-grid-4">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
