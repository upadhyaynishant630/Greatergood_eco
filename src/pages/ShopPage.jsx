import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { productCategories, products } from "@/data/products";
import { fabricsList } from "@/data/fabrics";
import { ProductCard } from "@/components/product/ProductCard";


const shopFabrics = fabricsList.filter((fabric) =>
  products.some((product) => product.fabricKey === fabric.slug),
);

const FEATURED_PRODUCT_SLUGS = [
  "belted-pleated-shirtdress",
  "canvas-cropped-jacket-and-trouser-set",
  "single-breasted-blazer",
];

const lookbookHotspots = [
  {
    label: "Vegan Silk Shirtdress",
    top: "27%",
    left: "24%",
    slug: "belted-pleated-shirtdress",
    note: "65 GSM 100% Vegan Silk with natural shell buttons and a removable belt.",
  },
  {
    label: "Hemp Canvas Co-ord",
    top: "52%",
    left: "57%",
    slug: "canvas-cropped-jacket-and-trouser-set",
    note: "265 GSM 70% Hemp / 30% Organic Cotton tailored co-ord.",
  },
  {
    label: "Himalayan Wool Blazer",
    top: "70%",
    left: "32%",
    slug: "single-breasted-blazer",
    note: "A tailored silhouette made with Himalayan sheep wool and recycled-cotton lining.",
  },
];

const normalizeText = (value) => String(value ?? "").trim().toLowerCase();

const isValidCategory = (value) =>
  value === "all" || productCategories.some((item) => item.id === value);

const isValidFabric = (value) =>
  value === "all" || shopFabrics.some((item) => item.slug === value);


function getNumericProductPrice(product) {
  const candidates = [
    product?.wholesalePrice,
    product?.unitPrice,
    product?.price,
    product?.priceFrom,
    product?.startingPrice,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "number" && Number.isFinite(candidate) && candidate >= 0) {
      return candidate;
    }

    if (typeof candidate === "string" && candidate.trim()) {
      const normalized = candidate.replace(/,/g, "");
      const match = normalized.match(/\d+(?:\.\d+)?/);
      if (match) {
        const parsed = Number(match[0]);
        if (Number.isFinite(parsed) && parsed >= 0) return parsed;
      }
    }
  }

  return null;
}

const hasPublishedPrices = products.some(
  (product) => getNumericProductPrice(product) !== null,
);

const featuredProducts = FEATURED_PRODUCT_SLUGS
  .map((slug) => products.find((product) => product.slug === slug))
  .filter(Boolean);

/* ================================================================
   SHOP PAGE
================================================================ */

export function ShopPage({ initialCategory = "all", initialFabric = "all" }) {
  const navigate = useNavigate({ from: "/shop" });

  const [category, setCategory] = useState(
    isValidCategory(initialCategory) ? initialCategory : "all",
  );
  const [fabric, setFabric] = useState(
    isValidFabric(initialFabric) ? initialFabric : "all",
  );
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [pricingStatus, setPricingStatus] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [activeHotspot, setActiveHotspot] = useState(0);

  /* Keep local filters in sync when the route search changes. */
  useEffect(() => {
    setCategory(isValidCategory(initialCategory) ? initialCategory : "all");
  }, [initialCategory]);

  useEffect(() => {
    setFabric(isValidFabric(initialFabric) ? initialFabric : "all");
  }, [initialFabric]);

  const updateRouteFilters = (nextCategory, nextFabric) => {
    setCategory(nextCategory);
    setFabric(nextFabric);

    void navigate({
      search: (previousSearch) => ({
        ...previousSearch,
        category: nextCategory,
        fabric: nextFabric,
      }),
      replace: true,
    });
  };

  const selectCategory = (nextCategory) => {
    if (!isValidCategory(nextCategory)) return;
    updateRouteFilters(nextCategory, fabric);
  };

  const selectFabric = (nextFabric) => {
    if (!isValidFabric(nextFabric)) return;
    updateRouteFilters(category, nextFabric);
  };

  const selectFabricAndExplore = (nextFabric) => {
    if (!isValidFabric(nextFabric)) return;
    selectFabric(nextFabric);
    document
      .getElementById("gg-catalog-heading")
      ?.scrollIntoView({ behavior: "instant", block: "start" });
  };

  const resetFilters = () => {
    updateRouteFilters("all", "all");
    setQuery("");
    setSortBy("featured");
    setPricingStatus("all");
    setMinPrice("");
    setMaxPrice("");
  };

  const getCategoryCount = (categoryId) =>
    products.filter((product) => product.category === categoryId).length;

  const getFabricCount = (fabricSlug) =>
    products.filter((product) => product.fabricKey === fabricSlug).length;

  /* ==============================================================
     FILTERING — category + fabric + pricing + search
  ============================================================== */

  const filteredProducts = useMemo(() => {
    const searchTerm = normalizeText(query);
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    return products.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (fabric !== "all" && product.fabricKey !== fabric) return false;

      const price = getNumericProductPrice(product);

      if (pricingStatus === "quote" && price !== null) return false;
      if (pricingStatus === "published" && price === null) return false;

      if (min !== null && Number.isFinite(min)) {
        if (price === null || price < min) return false;
      }

      if (max !== null && Number.isFinite(max)) {
        if (price === null || price > max) return false;
      }

      if (searchTerm) {
        const categoryLabel =
          productCategories.find((item) => item.id === product.category)?.label ?? "";
        const fabricLabel =
          shopFabrics.find((item) => item.slug === product.fabricKey)?.name ?? "";

        const searchableContent = [
          product.name,
          product.sku,
          product.fabricComposition,
          product.colorName,
          product.category,
          categoryLabel,
          product.fabricKey,
          fabricLabel,
          product.gsm,
        ]
          .filter(Boolean)
          .join(" ");

        if (!normalizeText(searchableContent).includes(searchTerm)) return false;
      }

      return true;
    });
  }, [category, fabric, pricingStatus, minPrice, maxPrice, query]);

  /* ==============================================================
     SORTING — no price sort unless actual price data exists
  ============================================================== */

  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];

    if (sortBy === "name-asc") {
      result.sort((a, b) =>
        String(a.name ?? "").localeCompare(String(b.name ?? ""), undefined, {
          sensitivity: "base",
        }),
      );
    } else if (sortBy === "name-desc") {
      result.sort((a, b) =>
        String(b.name ?? "").localeCompare(String(a.name ?? ""), undefined, {
          sensitivity: "base",
        }),
      );
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => {
        const priceA = getNumericProductPrice(a);
        const priceB = getNumericProductPrice(b);
        return (priceA ?? Number.POSITIVE_INFINITY) - (priceB ?? Number.POSITIVE_INFINITY);
      });
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => {
        const priceA = getNumericProductPrice(a);
        const priceB = getNumericProductPrice(b);
        return (priceB ?? Number.NEGATIVE_INFINITY) - (priceA ?? Number.NEGATIVE_INFINITY);
      });
    }

    return result;
  }, [filteredProducts, sortBy]);

  const currentHotspot = lookbookHotspots[activeHotspot] ?? lookbookHotspots[0];
  const hotspotProduct = products.find(
    (product) => product.slug === currentHotspot.slug,
  );

  const activeCategoryLabel =
    productCategories.find((item) => item.id === category)?.label;
  const activeFabricLabel =
    shopFabrics.find((item) => item.slug === fabric)?.name;

  const hasPriceRange = minPrice !== "" || maxPrice !== "";
  const hasActiveFilters =
    category !== "all" ||
    fabric !== "all" ||
    pricingStatus !== "all" ||
    hasPriceRange ||
    query.trim() !== "" ||
    sortBy !== "featured";

  const showFeatured =
    category === "all" &&
    fabric === "all" &&
    pricingStatus === "all" &&
    !hasPriceRange &&
    !query.trim() &&
    sortBy === "featured" &&
    featuredProducts.length > 0;

  return (
    <main className="gg-paper-texture gg-shop-page">
      {/* ==========================================================
          01. SHOP HERO
      ========================================================== */}
      <section className="gg-shop-hero">
        <div className="gg-container">
          <div className="gg-shop-heading-row">
            <div className="gg-shop-heading-copy">
              <span className="gg-eyebrow">THE GREATERGOOD COLLECTION</span>
              <h1 className="gg-shop-title">
                Thoughtfully made.
                <br />
                Naturally considered.
              </h1>
              <p className="gg-shop-description">
                Explore considered silhouettes, plant-based materials and responsible
                craftsmanship. Find the right styles and fabrics for your next collection.
              </p>
            </div>

            <aside className="gg-shop-intro-note">
              <span>WHOLESALE & PRIVATE LABEL</span>
              <p>
                A considered apparel collection for conscious brands, boutiques and
                retail partners.
              </p>
              <Link to="/contact" className="gg-shop-text-link">
                Discuss your collection <ArrowRight size={15} />
              </Link>
            </aside>
          </div>
        </div>
      </section>




      {/* ==========================================================
          04. HIGHLIGHTED PRODUCTS — LARGE FEATURE CARDS
          Curated products are shown only in the unfiltered view.
      ========================================================== */}
      {showFeatured && (
        <section className="gg-shop-featured" aria-labelledby="gg-featured-heading">
          <div className="gg-container">
            <div className="gg-shop-featured-heading">
              <div>
                <span className="gg-eyebrow">A CLOSER LOOK</span>
                <h2 id="gg-featured-heading" className="gg-shop-section-title">
                  Featured styles
                </h2>
                <p>Selected silhouettes that bring our materials and craftsmanship to life.</p>
              </div>
              <span className="gg-shop-featured-count">THE GREATERGOOD EDIT · 01—03</span>
            </div>

            <div className="gg-shop-featured-grid">
              {featuredProducts.map((product, index) => (
                <article className="gg-shop-featured-card" key={product.slug}>
                  <div className="gg-shop-featured-card-kicker">
                    <span>FEATURED STYLE</span>
                    
                  </div>
                  <ProductCard product={product} />
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    className="gg-shop-featured-link"
                    aria-label={`View ${product.name} details`}
                  >
                    Explore this style <ArrowRight size={14} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==========================================================
          03. SHOP BY FABRIC
      ========================================================== */}
      {shopFabrics.length > 0 && (
        <section className="gg-shop-fabric-guide" aria-labelledby="gg-fabric-heading">
          <div className="gg-container">
            <div className="gg-shop-fabric-heading">
              <div>
                <span className="gg-eyebrow">MATERIALS THAT MATTER</span>
                <h2 id="gg-fabric-heading" className="gg-shop-section-title">
                  Shop by fabric
                </h2>
                <p>Discover the natural and considered materials behind each style.</p>
              </div>
              <Link to="/fabrics" className="gg-shop-text-link">
                Explore all fabrics <ArrowRight size={15} />
              </Link>
            </div>

            <div className="gg-fabric-swatch-grid" role="group" aria-label="Filter by fabric">
              <button
                type="button"
                className="gg-fabric-swatch"
                data-active={fabric === "all"}
                aria-pressed={fabric === "all"}
                onClick={() => selectFabricAndExplore("all")}
              >
                <span className="gg-fabric-swatch-all-image" aria-hidden="true" />
                <span className="gg-fabric-swatch-copy">
                  <strong>All fabrics</strong>
                  <span>{products.length} styles</span>
                </span>
              </button>

              {shopFabrics.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className="gg-fabric-swatch"
                  data-active={fabric === item.slug}
                  aria-pressed={fabric === item.slug}
                  onClick={() => selectFabricAndExplore(item.slug)}
                >
                  {item.heroImage ? (
                    <img
                      className="gg-fabric-swatch-image"
                      src={item.heroImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="gg-fabric-swatch-image gg-fabric-image-placeholder" />
                  )}
                  <span className="gg-fabric-swatch-copy">
                    <strong>{item.name}</strong>
                    <span>
                      {getFabricCount(item.slug)} {getFabricCount(item.slug) === 1 ? "style" : "styles"}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==========================================================
          05. PRODUCT CATALOG + COMPLETE FILTERS
      ========================================================== */}
      <section className="gg-shop-catalog" aria-labelledby="gg-catalog-heading">
        <div className="gg-container">
          <div className="gg-shop-catalog-heading">
            <div>
              <span className="gg-eyebrow">THE COLLECTION</span>
              <h2 id="gg-catalog-heading" className="gg-shop-section-title">
                Explore all styles
              </h2>
            </div>
            <span className="gg-shop-total-count" aria-live="polite">
              {sortedProducts.length} {sortedProducts.length === 1 ? "style" : "styles"}
            </span>
          </div>

          {/* Filter controls required by the shop-page brief: category, fabric, pricing. */}
          <div className="gg-shop-filter-panel" aria-label="Product filters">
            <div className="gg-shop-filter-panel-heading">
              <span className="gg-shop-filter-title">
                <SlidersHorizontal size={16} /> Filter collection
              </span>
              {hasActiveFilters && (
                <button type="button" className="gg-shop-reset" onClick={resetFilters}>
                  <X size={14} /> Clear all
                </button>
              )}
            </div>

            <div className="gg-shop-filter-controls">
              <label className="gg-shop-filter-control">
                <span>Category</span>
                <span className="gg-shop-select-wrap">
                  <select value={category} onChange={(event) => selectCategory(event.target.value)}>
                    <option value="all">All categories</option>
                    {productCategories.map((item) => (
                      <option key={item.id} value={item.id}>{item.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </span>
              </label>

              <label className="gg-shop-filter-control">
                <span>Fabric</span>
                <span className="gg-shop-select-wrap">
                  <select value={fabric} onChange={(event) => selectFabric(event.target.value)}>
                    <option value="all">All fabrics</option>
                    {shopFabrics.map((item) => (
                      <option key={item.slug} value={item.slug}>{item.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </span>
              </label>

              <label className="gg-shop-filter-control">
                <span>Pricing</span>
                <span className="gg-shop-select-wrap">
                  <select
                    value={pricingStatus}
                    onChange={(event) => setPricingStatus(event.target.value)}
                  >
                    <option value="all">All pricing</option>
                    <option value="quote">Price on enquiry</option>
                    {hasPublishedPrices && <option value="published">Published price</option>}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </span>
              </label>

              {hasPublishedPrices ? (
                <div className="gg-shop-price-range">
                  <label>
                    <span>Min. price</span>
                    <input
                      type="number"
                      min="0"
                      inputMode="decimal"
                      placeholder="No minimum"
                      value={minPrice}
                      onChange={(event) => setMinPrice(event.target.value)}
                    />
                  </label>
                  <label>
                    <span>Max. price</span>
                    <input
                      type="number"
                      min="0"
                      inputMode="decimal"
                      placeholder="No maximum"
                      value={maxPrice}
                      onChange={(event) => setMaxPrice(event.target.value)}
                    />
                  </label>
                </div>
              ) : (
                <p className="gg-shop-pricing-note">
                  <Check size={14} /> Wholesale pricing is shared on enquiry.
                </p>
              )}
            </div>
          </div>

          {/* Search + sorting */}
          <div className="gg-shop-toolbar">
            <div className="gg-shop-search">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search style, SKU or fabric..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search products by style, SKU or fabric"
              />
              {query && (
                <button
                  type="button"
                  className="gg-shop-search-clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="gg-shop-toolbar-actions">
              <label className="gg-shop-sort">
                <span>Sort by</span>
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="name-asc">Style A–Z</option>
                  <option value="name-desc">Style Z–A</option>
                  {hasPublishedPrices && (
                    <>
                      <option value="price-asc">Price: Low to high</option>
                      <option value="price-desc">Price: High to low</option>
                    </>
                  )}
                </select>
              </label>
            </div>
          </div>

          {/* Active filter indicators */}
          {(category !== "all" || fabric !== "all" || pricingStatus !== "all" || hasPriceRange) && (
            <div className="gg-shop-active-filters" aria-label="Active filters">
              <span>Active filters:</span>
              {category !== "all" && (
                <button type="button" onClick={() => selectCategory("all")}>
                  {activeCategoryLabel ?? category} <X size={13} />
                </button>
              )}
              {fabric !== "all" && (
                <button type="button" onClick={() => selectFabric("all")}>
                  {activeFabricLabel ?? fabric} <X size={13} />
                </button>
              )}
              {pricingStatus !== "all" && (
                <button type="button" onClick={() => setPricingStatus("all")}>
                  {pricingStatus === "quote" ? "Price on enquiry" : "Published price"} <X size={13} />
                </button>
              )}
              {hasPriceRange && (
                <button type="button" onClick={() => { setMinPrice(""); setMaxPrice(""); }}>
                  Price range <X size={13} />
                </button>
              )}
            </div>
          )}

          {/* Product grid / empty state */}
          {sortedProducts.length === 0 ? (
            <div className="gg-shop-empty">
              <span className="gg-eyebrow">NO MATCHING STYLES</span>
              <h3>No pieces found</h3>
              <p>
                We couldn't find products matching those filters. Try changing your
                selection or explore the full collection.
              </p>
              <button type="button" className="gg-shop-empty-button" onClick={resetFilters}>
                Explore all styles <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <div className="gg-products-grid-4">
              {sortedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ==========================================================
          06. EDITORIAL LOOKBOOK / HOTSPOT STORY
      ========================================================== */}
      {hotspotProduct && (
        <section className="gg-shop-lookbook-wrap">
          <div className="gg-container">
            <section className="gg-atelier-lookbook" aria-label="Greatergood editorial lookbook">
              <div className="gg-atelier-visual">
                <img
                  src="https://greatergoodeco.com/wp-content/uploads/2026/05/Wrap-sash-dress-3.jpg"
                  alt="Greatergood Eco sustainable apparel editorial"
                  loading="lazy"
                  decoding="async"
                />
                <div className="gg-atelier-image-label">THE GREATERGOOD EDIT</div>

                {lookbookHotspots.map((spot, index) => (
                  <button
                    key={spot.slug}
                    type="button"
                    className="gg-hotspot-btn"
                    data-active={activeHotspot === index}
                    style={{ top: spot.top, left: spot.left }}
                    onClick={() => setActiveHotspot(index)}
                    aria-label={`Show ${spot.label}`}
                    aria-pressed={activeHotspot === index}
                  >
                    <span className="gg-hotspot-dot">+</span>
                    <span className="gg-hotspot-name">{spot.label}</span>
                  </button>
                ))}
              </div>

              <div className="gg-atelier-content">
                <div>
                  <span className="gg-eyebrow">INTERACTIVE ATELIER STUDY</span>
                  <h2>{hotspotProduct.name}</h2>
                  <p className="gg-atelier-description">{currentHotspot.note}</p>

                  <div className="gg-atelier-specs">
                    <div>
                      <span>SKU</span>
                      <strong>{hotspotProduct.sku || "Available on enquiry"}</strong>
                    </div>
                    <div>
                      <span>FABRIC</span>
                      <strong>
                        {hotspotProduct.fabricComposition || "See product details"}
                        {hotspotProduct.gsm ? ` (${hotspotProduct.gsm} GSM)` : ""}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="gg-atelier-links">
                  <Link
                    to="/product/$slug"
                    params={{ slug: hotspotProduct.slug }}
                    className="gg-atelier-primary-link"
                  >
                    View product details <ArrowRight size={15} />
                  </Link>
                  <Link to="/fabrics" className="gg-atelier-secondary-link">
                    Explore fabrics
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </section>
      )}
    </main>
  );
}
