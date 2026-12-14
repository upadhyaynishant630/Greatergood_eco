import { Link } from "@tanstack/react-router";
import { ArrowRight, Globe } from "lucide-react";
import { stockistsCopy, stockistsList } from "@/data/stockists";

/**
 * Stockists Page matching stockists.docx:
 * Faire, Wolf & Badger, The Iconic, Brown Living
 */
export function StockistsPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{stockistsCopy.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {stockistsCopy.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "60ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {stockistsCopy.lead}
          </p>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container">
          <div className="gg-stockists-grid" style={{ marginTop: 0 }}>
            {stockistsList.map((stk) => (
              <article key={stk.id} className="gg-stockist-card">
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="gg-eyebrow">{stk.type}</span>
                    <Globe size={18} style={{ color: "var(--gg-garden)" }} />
                  </div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "2.1rem",
                      color: "var(--gg-garden)",
                      marginTop: "0.45rem",
                    }}
                  >
                    {stk.name}
                  </h2>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--gg-tomato)",
                      marginTop: "0.25rem",
                    }}
                  >
                    {stk.region}
                  </p>
                  <p
                    className="gg-serif-body"
                    style={{ marginTop: "0.85rem", color: "var(--gg-muted)" }}
                  >
                    {stk.description}
                  </p>
                </div>

                <div>
                  <Link to={stk.to} className="gg-btn gg-btn-outline">
                    {stk.ctaLabel} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            className="surface-dark"
            style={{
              marginTop: "3.5rem",
              padding: "clamp(2rem, 4vw, 3.25rem)",
              textAlign: "center",
            }}
          >
            <span className="gg-eyebrow">Become an Authorized Stockist</span>
            <h2
              className="gg-section-title"
              style={{ marginTop: "0.5rem", color: "var(--gg-cream-soft)" }}
            >
              Curate greatergood eco in Your Boutique
            </h2>
            <p
              className="gg-serif-body"
              style={{
                maxWidth: "54ch",
                margin: "0.85rem auto 1.5rem",
                color: "rgba(241, 239, 231, 0.85)",
              }}
            >
              Mixed style orders, transparent EXW/FOB wholesale pricing, and high-res
              lookbook imagery available for approved stockists.
            </p>
            <Link to="/contact" className="gg-btn gg-btn-outline-light">
              Apply for Stockist Account <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
