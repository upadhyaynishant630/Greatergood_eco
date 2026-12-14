import { Link } from "@tanstack/react-router";
import { ArrowRight, Droplets } from "lucide-react";
import { dyesData } from "@/data/sustainability";

export function DyesPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{dyesData.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {dyesData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "60ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {dyesData.lead}
          </p>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {dyesData.pillars.map((pil) => (
              <div key={pil.title} className="gg-fabric-panel">
                <Droplets size={22} style={{ color: "var(--gg-tomato)" }} />
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    color: "var(--gg-garden)",
                    marginTop: "0.75rem",
                  }}
                >
                  {pil.title}
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.06rem",
                    lineHeight: 1.65,
                    color: "var(--gg-muted)",
                    marginTop: "0.5rem",
                  }}
                >
                  {pil.body}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "4rem" }}>
            <span className="gg-eyebrow">Botanical Color Library</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              Signature Earth &amp; Botanical Dye Tones
            </h2>

            <div className="gg-dye-swatches">
              {dyesData.swatches.map((sw) => (
                <div key={sw.name} className="gg-dye-card">
                  <div
                    className="gg-dye-swatch-block"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--gg-tomato)",
                    }}
                  >
                    {sw.pantone}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.4rem",
                      color: "var(--gg-garden)",
                      marginTop: "0.25rem",
                    }}
                  >
                    {sw.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "var(--gg-ink)",
                      marginTop: "0.35rem",
                    }}
                  >
                    Source: {sw.source}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "0.98rem",
                      color: "var(--gg-muted)",
                      marginTop: "0.35rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {sw.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "3rem", textAlign: "center" }}>
            <Link to="/shop" className="gg-btn gg-btn-primary">
              Shop AZO-Free Collection <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
