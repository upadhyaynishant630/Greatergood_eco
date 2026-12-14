import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { valuesData } from "@/data/sustainability";

export function ValuesPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{valuesData.eyebrow}</span>
          <h1
            className="gg-display-title"
            style={{ marginTop: "0.6rem", maxWidth: "20ch", marginInline: "auto" }}
          >
            {valuesData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "60ch",
              margin: "1.1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {valuesData.lead}
          </p>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container gg-founder-grid">
          <div style={{ border: "1px solid var(--gg-border-strong)", overflow: "hidden" }}>
            <img
              src={valuesData.heroImage}
              alt="Wear the future built to last made sustainably"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>

          <div>
            <span className="gg-eyebrow">Our Mission & Vision</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              Five Commitments Guiding Every Collection
            </h2>
            <ul
              style={{
                marginTop: "1.35rem",
                display: "grid",
                gap: "0.95rem",
                listStyle: "none",
                padding: 0,
              }}
            >
              {valuesData.missions.map((m, idx) => (
                <li
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.12rem",
                    lineHeight: 1.65,
                    color: "var(--gg-ink)",
                  }}
                >
                  <Check
                    size={18}
                    style={{ color: "var(--gg-tomato)", marginTop: "5px", flexShrink: 0 }}
                  />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="gg-section surface-dark">
        <div className="gg-container">
          <span className="gg-eyebrow">Sustainability Guidelines</span>
          <h2
            className="gg-section-title"
            style={{ marginTop: "0.45rem", color: "var(--gg-cream-soft)" }}
          >
            Sustainability Is Not a Trend — It Is a Necessity
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
              marginTop: "2.25rem",
            }}
          >
            {valuesData.guidelines.map((g, idx) => (
              <div
                key={g.title}
                style={{
                  padding: "1.5rem",
                  border: "1px solid rgba(241, 239, 231, 0.18)",
                  background: "rgba(241, 239, 231, 0.05)",
                }}
              >
                <span style={{ fontSize: "0.7rem", color: "#E8C5BF", fontWeight: 700 }}>
                  0{idx + 1}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    color: "var(--gg-cream-soft)",
                    marginTop: "0.35rem",
                  }}
                >
                  {g.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.02rem",
                    lineHeight: 1.6,
                    color: "rgba(241, 239, 231, 0.82)",
                    marginTop: "0.4rem",
                  }}
                >
                  {g.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2.5rem" }}>
            <Link to="/certifications" className="gg-btn gg-btn-outline-light">
              Explore Factory Certifications <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
