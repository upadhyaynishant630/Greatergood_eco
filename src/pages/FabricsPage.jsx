import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { fabricsHubCopy, fabricsList } from "@/data/fabrics";

/**
 * Fabrics Overview Page matching sustainability/fabrics.docx:
 * - Preserves greatergoodeco.com/fabrics content faithfully
 * - Links to each of the 7 dedicated fabric subpages
 */
export function FabricsPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{fabricsHubCopy.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {fabricsHubCopy.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "64ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {fabricsHubCopy.lead}
          </p>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container">
          <div className="gg-fabric-detail-grid" style={{ marginTop: 0 }}>
            <div className="gg-fabric-panel">
              <span className="gg-eyebrow">Our Sourcing Prioritises</span>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  marginTop: "0.5rem",
                  color: "var(--gg-garden)",
                }}
              >
                Seed-to-Cloth Integrity
              </h2>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {fabricsHubCopy.priorities.map((p) => (
                  <li
                    key={p}
                    style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}
                  >
                    <Check size={16} style={{ color: "var(--gg-tomato)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  marginTop: "1rem",
                  fontSize: "0.92rem",
                  color: "var(--gg-muted)",
                  lineHeight: 1.6,
                }}
              >
                {fabricsHubCopy.certificationsNote}
              </p>
            </div>

            <div className="gg-fabric-panel">
              <span className="gg-eyebrow">Heritage Craftsmanship</span>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  marginTop: "0.5rem",
                  color: "var(--gg-garden)",
                }}
              >
                Traditional Techniques
              </h2>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {fabricsHubCopy.techniques.map((t) => (
                  <li
                    key={t}
                    style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}
                  >
                    <Check size={16} style={{ color: "var(--gg-tomato)" }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p
                style={{
                  marginTop: "1rem",
                  padding: "0.85rem",
                  background: "var(--gg-cream)",
                  border: "1px solid var(--gg-border)",
                  fontSize: "0.84rem",
                  color: "var(--gg-muted)",
                }}
              >
                {fabricsHubCopy.disclaimer}
              </p>
            </div>
          </div>

          <div style={{ marginTop: "4rem" }}>
            <span className="gg-eyebrow">7 Core Textile Subpages</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              Explore Each Fabric &amp; Its Collection
            </h2>

            <div className="gg-fabrics-grid">
              {fabricsList.map((fab) => (
                <Link
                  key={fab.slug}
                  to="/fabrics/$slug"
                  params={{ slug: fab.slug }}
                  className="gg-fabric-card"
                >
                  <div className="gg-fabric-card-img">
                    <img src={fab.heroImage} alt={fab.name} loading="lazy" />
                  </div>
                  <div className="gg-fabric-card-body">
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--gg-tomato)",
                      }}
                    >
                      {fab.subtitle}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.65rem",
                        color: "var(--gg-garden)",
                      }}
                    >
                      {fab.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.02rem",
                        lineHeight: 1.55,
                        color: "var(--gg-muted)",
                        flex: 1,
                      }}
                    >
                      {fab.tagline}
                    </p>
                    <span
                      style={{
                        marginTop: "0.65rem",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--gg-garden)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                      }}
                    >
                      Read Fabric Dossier &amp; Shop <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
