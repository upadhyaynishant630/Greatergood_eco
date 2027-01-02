import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  Heart,
  HelpCircle,
  Leaf,
  Minus,
  Plus,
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
 * Product detail page, laid out like the reference document:
 * - large soft image tile with the buying column beside it
 * - one wide panel with a close-up and the garment details as label / value rows
 * - thin line-drawing pie charts
 * - environmental benefits, FAQ link and the fabric page link
 * - "See also" row of three pieces
 */
export function ProductPage({ slug }) {
  // A new key per product resets the photo, colour and size when moving between pieces.
  return <ProductView key={slug} slug={slug} />;
}

const SHORTLIST_KEY = "gg_shortlist";

const readShortlist = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(SHORTLIST_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

function ProductView({ slug }) {
  const product = getProductBySlug(slug);
  const { addItem } = useInquiryBag();

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colorName || "");
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes.includes("M") ? "M" : product?.sizes[0] || "",
  );
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("description");

  useEffect(() => {
    setWishlisted(readShortlist().includes(slug));
  }, [slug]);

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
  const others = products.filter((p) => p.slug !== product.slug);
  // Same category first, then fill the row of three with other pieces.
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, 3);

  const prevImage = () => setImgIdx((i) => (i - 1 + images.length) % images.length);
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

  const toggleWishlist = () => {
    const next = !wishlisted;
    setWishlisted(next);
    try {
      const rest = readShortlist().filter((s) => s !== slug);
      window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next ? [...rest, slug] : rest));
    } catch {
      /* storage can be blocked; the button still works for this visit */
    }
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

  const specs = [
    ["SKU Reference", product.sku],
    ["Fabric Composition", product.fabricComposition],
    ["Inner Lining", product.lining],
    ["Fabric Weight", `${product.gsm} GSM`],
    ["Dye Chemistry", "100% AZO-Free / Botanical Low-Impact Dye"],
    ["Origin & Audit", "Handcrafted in India • SMETA 4-Pillar & ISO 9001"],
  ];

  const benefits = [
    {
      Icon: Leaf,
      title: "Zero Microplastic Pollution",
      text: `Unlike polyester garments that shed up to 700,000 synthetic microfibres per wash, this ${product.fabricComposition} piece leaves zero plastic residue in waterways.`,
    },
    {
      Icon: Globe,
      title: "Closed-Loop & Rain-Fed Stewardship",
      text: `Saves ~${product.impact?.waterLitersSaved?.toLocaleString()} litres of freshwater versus conventional irrigated cotton while keeping farmland free of synthetic pesticides.`,
    },
    {
      Icon: ShieldCheck,
      title: "Soil-Safe & Skin-Pure Chemistry",
      text: "Dyed without carcinogenic AZO compounds or heavy metals, and shipped in compostable cornstarch, seed-paper, and upcycled scrap-cloth pouches.",
    },
  ];

  return (
    <div className="gg-paper-texture">
      <div className="gg-container gg-pd">
        <Link to="/shop" className="gg-pd-back">
          <ArrowLeft size={14} /> Back to Shop Catalog
        </Link>

        <div className="gg-pd-top">
          <div className="gg-pd-gallery">
            <div className="gg-pd-stage">
              <img src={images[imgIdx]} alt={product.name} />
              {images.length > 1 && (
                <div className="gg-pd-arrows">
                  <button type="button" onClick={prevImage} aria-label="Previous image">
                    <ArrowLeft size={16} />
                  </button>
                  <button type="button" onClick={nextImage} aria-label="Next image">
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="gg-pd-thumbs">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  aria-pressed={imgIdx === idx}
                  onClick={() => setImgIdx(idx)}
                  aria-label={`View angle ${idx + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="gg-pd-info">
            <span className="gg-pd-sku">
              SKU: {product.sku} • {product.isNew ? "NEW IN" : "COLLECTION PIECE"}
            </span>
            <h1 className="gg-pd-title">{product.name}</h1>
            <p className="gg-pd-fabric">{product.fabricComposition}</p>
            <p className="gg-pd-moq">{product.moq}</p>
            <p className="gg-pd-lead">
              {product.details[0] ||
                "Mindfully tailored from biodegradable plant-based cloth inside our SMETA 4-Pillar audited atelier."}
            </p>

            <div className="gg-pd-option">
              <span>
                Colorway: <strong>{selectedColor || product.colorName}</strong>
              </span>
              <div className="gg-pd-swatches">
                {product.altColors.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    aria-pressed={(selectedColor || product.colorName) === sw.name}
                    onClick={() => setSelectedColor(sw.name)}
                    aria-label={`Select color ${sw.name}`}
                    title={sw.name}
                  >
                    <span style={{ backgroundColor: sw.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="gg-pd-option">
              <span>
                Size Range ({product.sizeRange}): <strong>{selectedSize}</strong>
              </span>
              <div className="gg-pd-sizes">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={selectedSize === sz}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="gg-pd-actions">
              <button type="button" onClick={handleAdd} className="gg-btn gg-btn-primary">
                {added ? (
                  <>
                    <Check size={16} /> Added to Sample Bag
                  </>
                ) : (
                  "Add to Sample Bag"
                )}
              </button>
              <button
                type="button"
                onClick={toggleWishlist}
                aria-pressed={wishlisted}
                className="gg-btn gg-btn-outline"
              >
                <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
                {wishlisted ? "Shortlisted" : "Add to Shortlist"}
              </button>
            </div>

            <div className="gg-pd-accordion">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                    >
                      <span>{acc.title}</span>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </button>
                    {isOpen && <p>{acc.content}</p>}
                  </div>
                );
              })}
            </div>

            <ul className="gg-pd-trust">
              <li>
                <Truck size={18} /> Worldwide EXW / FOB
              </li>
              <li>
                <RefreshCw size={18} /> Zero-Waste Packing
              </li>
              <li>
                <ShieldCheck size={18} /> SMETA & GOTS Audited
              </li>
            </ul>
          </div>
        </div>

        <section className="gg-pd-detail">
          <figure>
            <img src={images[1] || images[0]} alt={`${product.name} detail view`} />
          </figure>
          <div>
            <span className="gg-eyebrow">Below Every Garment</span>
            <h2 className="gg-section-title">Details That Make It Unique</h2>
            <p className="gg-pd-detail-intro">
              Every element of {product.name} is engineered for breathable drape, repairability, and
              soil-safe end-of-life compostability.
            </p>
            <dl>
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ProductImpactCharts product={product} />

        <section className="gg-pd-benefits">
          <header className="gg-pd-head">
            <div>
              <span className="gg-eyebrow">Verified Positive Impact</span>
              <h2 className="gg-section-title">Environmental Benefits of This Piece</h2>
            </div>
            <Link to="/faq" className="gg-btn gg-btn-outline">
              <HelpCircle size={15} /> Read Wholesale & Fabric FAQs
            </Link>
          </header>
          <ul>
            {benefits.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon size={24} strokeWidth={1.2} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {fabricInfo && (
          <section className="gg-pd-fabric-link">
            <div>
              <span className="gg-eyebrow">Deep Dive Into The Material</span>
              <h2 className="gg-section-title">
                Crafted in {fabricInfo.name} — {fabricInfo.subtitle}
              </h2>
              <p>
                {fabricInfo.tagline} Explore full fibre micron specs, water savings, compostability
                timelines, and all other pieces in this fabric.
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

        {related.length > 0 && (
          <section className="gg-pd-related">
            <h2 className="gg-section-title">See Also</h2>
            <div>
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