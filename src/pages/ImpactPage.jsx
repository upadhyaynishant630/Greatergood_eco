import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { impactData } from "@/data/sustainability";

export function ImpactPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{impactData.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {impactData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "60ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {impactData.lead}
          </p>
        </div>
      </section>

      {/* Zero Waste */}
      <section className="gg-section">
        <div className="gg-container gg-founder-grid">
          <div style={{ border: "1px solid var(--gg-border-strong)", overflow: "hidden" }}>
            <img
              src={impactData.zeroWaste.image}
              alt="Zero waste fabric cutting"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          <div>
            <span className="gg-eyebrow">Pattern &amp; Cut Room</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              {impactData.zeroWaste.title}
            </h2>
            <p className="gg-serif-body" style={{ marginTop: "0.85rem", color: "var(--gg-muted)" }}>
              {impactData.zeroWaste.summary}
            </p>
            <ul
              style={{
                marginTop: "1.25rem",
                listStyle: "none",
                padding: 0,
                display: "grid",
                gap: "0.65rem",
              }}
            >
              {impactData.zeroWaste.points.map((pt) => (
                <li key={pt} style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                  <Check size={16} style={{ color: "var(--gg-tomato)", flexShrink: 0 }} />
                  <span className="gg-serif-body">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Microplastics Comparison Table */}
      <section
        className="gg-section"
        style={{ backgroundColor: "var(--gg-cream-soft)", borderTop: "1px solid var(--gg-border)" }}
      >
        <div className="gg-container">
          <span className="gg-eyebrow">Synthetic-Free Pledge</span>
          <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
            {impactData.microplastics.title}
          </h2>
          <p
            className="gg-serif-body"
            style={{ maxWidth: "62ch", marginTop: "0.75rem", color: "var(--gg-muted)" }}
          >
            {impactData.microplastics.lead}
          </p>

          <div className="gg-impact-table-wrap" style={{ marginTop: "2rem" }}>
            <table className="gg-impact-table">
              <thead>
                <tr>
                  <th>Problem Area</th>
                  <th>Impact of Synthetic Fast Fashion (Eliminated by greatergood)</th>
                </tr>
              </thead>
              <tbody>
                {impactData.microplastics.table.map((row) => (
                  <tr key={row.area}>
                    <td>
                      <strong>{row.area}</strong>
                    </td>
                    <td>{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Compostable Packaging */}
      <section className="gg-section">
        <div className="gg-container gg-founder-grid">
          <div>
            <span className="gg-eyebrow">Circular Logistics</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              {impactData.packaging.title}
            </h2>
            <p className="gg-serif-body" style={{ marginTop: "0.85rem", color: "var(--gg-muted)" }}>
              {impactData.packaging.body}
            </p>
            <ul
              style={{
                marginTop: "1.25rem",
                listStyle: "none",
                padding: 0,
                display: "grid",
                gap: "0.65rem",
              }}
            >
              {impactData.packaging.highlights.map((hl) => (
                <li key={hl} style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                  <Check size={16} style={{ color: "var(--gg-tomato)", flexShrink: 0 }} />
                  <span className="gg-serif-body">{hl}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "1.75rem" }}>
              <Link to="/shop" className="gg-btn gg-btn-primary">
                Browse Plastic-Free Pieces <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div style={{ border: "1px solid var(--gg-border-strong)", overflow: "hidden" }}>
            <img
              src={impactData.packaging.image}
              alt="Compostable cornstarch and cloth packaging"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
