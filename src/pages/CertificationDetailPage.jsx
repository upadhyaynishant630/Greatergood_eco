import { Link } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { certificationsList, getCertificationBySlug } from "@/data/certifications";

/**
 * Dedicated Subpage for each of the 8 Certifications from certifications.docx.
 */
export function CertificationDetailPage({ slug }) {
  const cert = getCertificationBySlug(slug);

  if (!cert) {
    return (
      <div className="gg-container gg-section" style={{ textAlign: "center" }}>
        <h1 className="gg-section-title">Certificate Guide Not Found</h1>
        <Link to="/certifications" className="gg-btn gg-btn-primary" style={{ marginTop: "1.25rem" }}>
          All 8 Certifications
        </Link>
      </div>
    );
  }

  return (
    <div className="gg-paper-texture">
      <div className="gg-container" style={{ paddingBlock: "clamp(2rem, 5vw, 4rem)" }}>
        <Link
          to="/certifications"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontSize: "0.74rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--gg-muted)",
            textDecoration: "none",
            marginBottom: "1.75rem",
          }}
        >
          <ArrowLeft size={14} /> All 8 Factory Certifications
        </Link>

        <div className="gg-cert-detail-layout">
          {/* Sidebar switcher across all 8 standards */}
          <aside className="gg-cert-sidebar">
            <span className="gg-eyebrow">All 8 Standards</span>
            <nav style={{ marginTop: "0.85rem", display: "grid" }}>
              {certificationsList.map((item) => (
                <Link
                  key={item.slug}
                  to="/certifications/$slug"
                  params={{ slug: item.slug }}
                  className="gg-cert-nav-link"
                  data-active={item.slug === cert.slug ? "true" : "false"}
                >
                  <span>{item.code}</span>
                  <ChevronRight size={14} />
                </Link>
              ))}
            </nav>
          </aside>

          {/* Certificate Content */}
          <article>
            <span className="gg-eyebrow">{cert.pillar}</span>
            <h1 className="gg-display-title" style={{ marginTop: "0.5rem" }}>
              {cert.code} — {cert.name}
            </h1>

            <div className="gg-fabric-panel" style={{ marginTop: "1.75rem" }}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.55rem",
                  color: "var(--gg-garden)",
                }}
              >
                What It Means
              </h2>
              <p className="gg-serif-body" style={{ marginTop: "0.6rem", color: "var(--gg-ink)" }}>
                {cert.whatItMeans}
              </p>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.75rem",
                  color: "var(--gg-garden)",
                  marginBottom: "1rem",
                }}
              >
                What Does It Actually Cover?
              </h2>
              <div className="gg-fabric-detail-grid" style={{ marginTop: 0 }}>
                {cert.covers.map((sec) => (
                  <div key={sec.heading} className="gg-fabric-panel">
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        color: "var(--gg-tomato)",
                      }}
                    >
                      {sec.heading}
                    </h3>
                    <ul>
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* SMETA 2-pillar vs 4-pillar comparison table */}
            {cert.comparisonTable && (
              <div style={{ marginTop: "2.25rem" }}>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.55rem",
                    color: "var(--gg-garden)",
                    marginBottom: "0.85rem",
                  }}
                >
                  {cert.comparisonTable.title}
                </h2>
                <div className="gg-impact-table-wrap">
                  <table className="gg-impact-table">
                    <thead>
                      <tr>
                        <th>Audit Area</th>
                        <th>2-Pillar SMETA</th>
                        <th>4-Pillar SMETA (Our Facility)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cert.comparisonTable.rows.map((r) => (
                        <tr key={r.feature}>
                          <td>
                            <strong>{r.feature}</strong>
                          </td>
                          <td>{r.twoPillar}</td>
                          <td>{r.fourPillar}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Example in a Garment Factory */}
            <div
              className="surface-dark"
              style={{ marginTop: "2.25rem", padding: "2rem", border: "1px solid var(--gg-border)" }}
            >
              <span className="gg-eyebrow">Real-World Application</span>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.55rem",
                  color: "var(--gg-cream-soft)",
                  marginTop: "0.45rem",
                }}
              >
                Example in a Clothing Factory
              </h2>
              <p
                className="gg-serif-body"
                style={{ marginTop: "0.6rem", color: "rgba(241, 239, 231, 0.88)" }}
              >
                {cert.factoryExample}
              </p>
            </div>

            {/* What it guarantees vs does NOT guarantee */}
            <div className="gg-guarantee-grid">
              <div className="gg-guarantee-box">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <CheckCircle2 size={20} style={{ color: "var(--gg-garden)" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem" }}>
                    What {cert.code} Guarantees
                  </h3>
                </div>
                <p
                  className="gg-serif-body"
                  style={{ marginTop: "0.65rem", color: "var(--gg-ink)" }}
                >
                  {cert.guarantees}
                </p>
                <p
                  style={{
                    marginTop: "0.9rem",
                    paddingTop: "0.8rem",
                    borderTop: "1px solid var(--gg-border)",
                    fontSize: "0.9rem",
                    color: "var(--gg-garden)",
                  }}
                >
                  <strong>Why it matters to greatergood:</strong> {cert.whyItMatters}
                </p>
              </div>

              <div className="gg-guarantee-box gg-guarantee-box--limit">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <AlertCircle size={20} style={{ color: "var(--gg-tomato)" }} />
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem" }}>
                    Honest Boundaries (Does Not Guarantee)
                  </h3>
                </div>
                <ul
                  style={{
                    marginTop: "0.65rem",
                    paddingLeft: "1.15rem",
                    display: "grid",
                    gap: "0.45rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.02rem",
                    color: "var(--gg-ink)",
                  }}
                >
                  {cert.doesNotGuarantee.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
