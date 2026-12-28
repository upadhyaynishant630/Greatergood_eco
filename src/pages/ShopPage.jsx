import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";

import { productCategories, products } from "@/data/products";
import { fabricsList } from "@/data/fabrics";
import { ProductCard } from "@/components/product/ProductCard";

const allProducts = Array.isArray(products) ? products : [];
const allCategories = Array.isArray(productCategories) ? productCategories : [];
const allFabrics = Array.isArray(fabricsList) ? fabricsList : [];

const shopFabrics = allFabrics.filter((fabric) =>
  allProducts.some((product) => product.fabricKey === fabric.slug),
);

const normalizeText = (value) => String(value ?? "").trim().toLowerCase();

const isValidCategory = (value) =>
  value === "all" || allCategories.some((item) => item.id === value);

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
    if (
      typeof candidate === "number" &&
      Number.isFinite(candidate) &&
      candidate >= 0
    ) {
      return candidate;
    }

    if (typeof candidate === "string" && candidate.trim()) {
      const match = candidate.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
      if (match) {
        const parsed = Number(match[0]);
        if (Number.isFinite(parsed) && parsed >= 0) return parsed;
      }
    }
  }

  return null;
}

const hasPublishedPrices = allProducts.some(
  (product) => getNumericProductPrice(product) !== null,
);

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
  const [filtersOpen, setFiltersOpen] = useState(false);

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

  const resetFilters = () => {
    updateRouteFilters("all", "all");
    setQuery("");
    setSortBy("featured");
    setPricingStatus("all");
    setMinPrice("");
    setMaxPrice("");
  };

  const filteredProducts = useMemo(() => {
    const searchTerm = normalizeText(query);
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    return allProducts.filter((product) => {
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
          allCategories.find((item) => item.id === product.category)?.label ?? "";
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
        return (
          (priceA ?? Number.POSITIVE_INFINITY) -
          (priceB ?? Number.POSITIVE_INFINITY)
        );
      });
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => {
        const priceA = getNumericProductPrice(a);
        const priceB = getNumericProductPrice(b);
        return (
          (priceB ?? Number.NEGATIVE_INFINITY) -
          (priceA ?? Number.NEGATIVE_INFINITY)
        );
      });
    }

    return result;
  }, [filteredProducts, sortBy]);

  const activeCategoryLabel =
    allCategories.find((item) => item.id === category)?.label ?? category;
  const activeFabricLabel =
    shopFabrics.find((item) => item.slug === fabric)?.name ?? fabric;

  const hasPriceRange = minPrice !== "" || maxPrice !== "";
  const hasActiveFilters =
    category !== "all" ||
    fabric !== "all" ||
    pricingStatus !== "all" ||
    hasPriceRange ||
    query.trim() !== "" ||
    sortBy !== "featured";

  const activeFilterCount =
    Number(category !== "all") +
    Number(fabric !== "all") +
    Number(pricingStatus !== "all") +
    Number(hasPriceRange) +
    Number(query.trim() !== "");

  return (
    <main className="gg-paper-texture gg-shop-page">
      <section className="gg-shop-listing" aria-labelledby="gg-shop-heading">
        <div className="gg-container">
          <header className="gg-shop-page-heading">
            <div>
              <span className="gg-shop-eyebrow">GREATERGOOD ECO</span>
              <h1 id="gg-shop-heading" className="gg-shop-title">
                Shop all styles
              </h1>
            </div>
          </header>

          <div className="gg-shop-toolbar" aria-label="Product listing controls">
            <div className="gg-shop-toolbar-leading">
              <button
                type="button"
                className="gg-shop-filter-toggle"
                aria-expanded={filtersOpen}
                aria-controls="gg-shop-filter-panel"
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <span className="gg-shop-filter-count">{activeFilterCount}</span>
                )}
                <ChevronDown
                  size={15}
                  className="gg-shop-filter-chevron"
                  data-open={filtersOpen}
                  aria-hidden="true"
                />
              </button>

              <span className="gg-shop-results-count" aria-live="polite">
                {sortedProducts.length} {sortedProducts.length === 1 ? "product" : "products"}
              </span>
            </div>

            <div className="gg-shop-toolbar-trailing">
              <label className="gg-shop-search">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search products"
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
              </label>

              <label className="gg-shop-sort">
                <span>Sort by</span>
                <span className="gg-shop-sort-select-wrap">
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    aria-label="Sort products"
                  >
                    <option value="featured">Recommended</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                    {hasPublishedPrices && (
                      <>
                        <option value="price-asc">Price: Low to high</option>
                        <option value="price-desc">Price: High to low</option>
                      </>
                    )}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </span>
              </label>
            </div>
          </div>

          <div
            id="gg-shop-filter-panel"
            className="gg-shop-filter-panel"
            hidden={!filtersOpen}
            aria-label="Filter products"
          >
            <div className="gg-shop-filter-panel-heading">
              <span>Filter products</span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="gg-shop-reset"
                  onClick={resetFilters}
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="gg-shop-filter-controls">
              <label className="gg-shop-filter-control">
                <span>Category</span>
                <span className="gg-shop-select-wrap">
                  <select
                    value={category}
                    onChange={(event) => selectCategory(event.target.value)}
                  >
                    <option value="all">All categories</option>
                    {allCategories.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </span>
              </label>

              <label className="gg-shop-filter-control">
                <span>Fabric</span>
                <span className="gg-shop-select-wrap">
                  <select
                    value={fabric}
                    onChange={(event) => selectFabric(event.target.value)}
                  >
                    <option value="all">All fabrics</option>
                    {shopFabrics.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name}
                      </option>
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
                    {hasPublishedPrices && (
                      <option value="published">Published price</option>
                    )}
                  </select>
                  <ChevronDown size={14} aria-hidden="true" />
                </span>
              </label>

              {hasPublishedPrices && (
                <div className="gg-shop-price-range">
                  <label>
                    <span>Minimum price</span>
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
                    <span>Maximum price</span>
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
              )}
            </div>
          </div>

          {hasActiveFilters && (
            <div className="gg-shop-active-filters" aria-label="Active filters">
              <span className="gg-shop-active-label">Selected:</span>

              {category !== "all" && (
                <button type="button" onClick={() => selectCategory("all")}>
                  {activeCategoryLabel} <X size={13} />
                </button>
              )}

              {fabric !== "all" && (
                <button type="button" onClick={() => selectFabric("all")}>
                  {activeFabricLabel} <X size={13} />
                </button>
              )}

              {pricingStatus !== "all" && (
                <button type="button" onClick={() => setPricingStatus("all")}>
                  {pricingStatus === "quote" ? "Price on enquiry" : "Published price"}
                  <X size={13} />
                </button>
              )}

              {hasPriceRange && (
                <button
                  type="button"
                  onClick={() => {
                    setMinPrice("");
                    setMaxPrice("");
                  }}
                >
                  Price range <X size={13} />
                </button>
              )}

              {query.trim() !== "" && (
                <button type="button" onClick={() => setQuery("")}>
                  Search: {query.trim()} <X size={13} />
                </button>
              )}

              {sortBy !== "featured" && (
                <button type="button" onClick={() => setSortBy("featured")}>
                  Custom sort <X size={13} />
                </button>
              )}

              <button
                type="button"
                className="gg-shop-clear-all"
                onClick={resetFilters}
              >
                Clear all
              </button>
            </div>
          )}

          {sortedProducts.length === 0 ? (
            <div className="gg-shop-empty" role="status">
              <h2>No products found</h2>
              <p>Try changing or clearing your selected filters.</p>
              <button type="button" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="gg-products-grid-4" aria-live="polite">
              {sortedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
