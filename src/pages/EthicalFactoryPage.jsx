import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { ethicalFactoryData } from "@/data/sustainability";

export function EthicalFactoryPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{ethicalFactoryData.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {ethicalFactoryData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "62ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {ethicalFactoryData.lead}
          </p>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
              marginBottom: "3.5rem",
            }}
          >
            {ethicalFactoryData.images.map((src, idx) => (
              <div
                key={src}
                style={{
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  border: "1px solid var(--gg-border-strong)",
                }}
              >
                <img
                  src={src}
                  alt={`SMETA audited atelier floor ${idx + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ))}
          </div>

          <div className="gg-fabric-detail-grid" style={{ marginTop: 0 }}>
            {ethicalFactoryData.pillars.map((pil) => (
              <div key={pil.title} className="gg-fabric-panel">
                <span className="gg-eyebrow">SMETA 4-Pillar Standard</span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.65rem",
                    color: "var(--gg-garden)",
                    marginTop: "0.45rem",
                  }}
                >
                  {pil.title}
                </h2>
                <ul style={{ listStyle: "none", padding: 0, marginTop: "0.9rem" }}>
                  {pil.bullets.map((b) => (
                    <li
                      key={b}
                      style={{ display: "flex", alignItems: "flex-start", gap: "0.55rem" }}
                    >
                      <Check
                        size={16}
                        style={{ color: "var(--gg-tomato)", marginTop: "5px", flexShrink: 0 }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3rem", textAlign: "center" }}>
            <Link to="/certifications/sedex-smeta" className="gg-btn gg-btn-primary">
              Read Full SMETA 4-Pillar Breakdown <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
