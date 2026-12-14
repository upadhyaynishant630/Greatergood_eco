import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from "lucide-react";
import { useInquiryBag } from "@/components/context/InquiryBagContext";

export function InquiryDrawer() {
  const {
    items,
    totalCount,
    drawerOpen,
    setDrawerOpen,
    updateQty,
    removeItem,
    clearBag,
  } = useInquiryBag();

  if (!drawerOpen) return null;

  const estimatedTotal = items.reduce(
    (sum, it) => sum + (it.priceUsd || 0) * it.qty,
    0
  );

  return (
    <>
      <div
        className="gg-mobile-backdrop"
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="gg-drawer-panel"
        role="dialog"
        aria-label="Wholesale & Sample Inquiry Bag"
      >
        <div className="gg-drawer-header">
          <div>
            <span className="gg-eyebrow">Wholesale Shortlist</span>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.45rem",
                color: "var(--gg-garden)",
                marginTop: "0.2rem",
              }}
            >
              Sample Bag ({totalCount})
            </h3>
          </div>
          <button
            type="button"
            className="gg-mobile-trigger"
            style={{ display: "inline-grid" }}
            aria-label="Close sample bag"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="gg-drawer-body">
          {items.length === 0 ? (
            <div style={{ textAlign: "center", paddingBlock: "3rem" }}>
              <ShoppingBag
                size={34}
                style={{ margin: "0 auto", color: "var(--gg-muted)" }}
              />
              <p
                style={{
                  marginTop: "1rem",
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.15rem",
                  color: "var(--gg-muted)",
                }}
              >
                Your wholesale sample bag is empty. Add garments from our catalog
                to request swatches, line-sheet pricing, or custom private-label
                quotes.
              </p>
              <Link
                to="/shop"
                className="gg-btn gg-btn-primary"
                style={{ marginTop: "1.25rem" }}
                onClick={() => setDrawerOpen(false)}
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="gg-drawer-item">
                <img src={item.image} alt={item.name} />
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                    }}
                  >
                    <Link
                      to="/product/$slug"
                      params={{ slug: item.slug }}
                      onClick={() => setDrawerOpen(false)}
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.12rem",
                        fontWeight: 600,
                        color: "var(--gg-garden)",
                        textDecoration: "none",
                      }}
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      style={{
                        border: 0,
                        background: "transparent",
                        color: "var(--gg-muted)",
                        cursor: "pointer",
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <p
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--gg-muted)",
                      marginTop: "0.15rem",
                    }}
                  >
                    {item.sku} • Size {item.size} • {item.color}
                  </p>
                  <p
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--gg-tomato)",
                      fontWeight: 600,
                      marginTop: "0.2rem",
                    }}
                  >
                    Est. ${item.priceUsd} FOB / unit
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginTop: "0.6rem",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => updateQty(item.key, -1)}
                      aria-label="Decrease quantity"
                      style={{
                        width: 26,
                        height: 26,
                        border: "1px solid var(--gg-border-strong)",
                        background: "transparent",
                        display: "grid",
                        placeItems: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Minus size={12} />
                    </button>
                    <span
                      style={{
                        minWidth: 22,
                        textAlign: "center",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                      }}
                    >
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.key, 1)}
                      aria-label="Increase quantity"
                      style={{
                        width: 26,
                        height: 26,
                        border: "1px solid var(--gg-border-strong)",
                        background: "transparent",
                        display: "grid",
                        placeItems: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="gg-drawer-footer">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.85rem",
                fontSize: "0.88rem",
              }}
            >
              <span style={{ color: "var(--gg-muted)" }}>
                Sample / Line Reference Total
              </span>
              <strong style={{ color: "var(--gg-garden)" }}>
                ${estimatedTotal} USD
              </strong>
            </div>
            <Link
              to="/contact"
              className="gg-btn gg-btn-primary"
              style={{ width: "100%" }}
              onClick={() => setDrawerOpen(false)}
            >
              Request Wholesale Quote <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              onClick={clearBag}
              style={{
                width: "100%",
                marginTop: "0.55rem",
                border: 0,
                background: "transparent",
                color: "var(--gg-muted)",
                fontSize: "0.72rem",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                cursor: "pointer",
              }}
            >
              Clear Shortlist
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
