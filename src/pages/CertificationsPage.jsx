import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { certificationsList, certificationsOverview } from "@/data/certifications";

/**
 * Main Certifications Page matching sustainability/certifications.docx:
 * - 4 pillars of responsible garment manufacturing
 * - All 8 individual certificate cards linking to /certifications/:slug
 */
export function CertificationsPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{certificationsOverview.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            {certificationsOverview.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "64ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {certificationsOverview.lead}
          </p>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container">
          <span className="gg-eyebrow">Four Pillars Covered</span>
          <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
            How Our 8 Standards Protect Quality, People &amp; Planet
          </h2>

          <div className="gg-pillars-grid">
            {certificationsOverview.pillars.map((pil) => (
              <div key={pil.title} className="gg-pillar-card">
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    color: "var(--gg-garden)",
                  }}
                >
                  {pil.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.02rem",
                    lineHeight: 1.6,
                    color: "var(--gg-muted)",
                    flex: 1,
                  }}
                >
                  {pil.summary}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.5rem" }}>
                  {pil.standards.map((st) => (
                    <span
                      key={st}
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        padding: "0.25rem 0.6rem",
                        background: "var(--gg-tomato-soft)",
                        color: "var(--gg-tomato)",
                      }}
                    >
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "4rem" }}>
            <span className="gg-eyebrow">Dedicated Certificate Subpages</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              Inspect Every Standard in Detail
            </h2>

            <div className="gg-cert-matrix">
              {certificationsList.map((cert) => (
                <Link
                  key={cert.slug}
                  to="/certifications/$slug"
                  params={{ slug: cert.slug }}
                  className="gg-cert-card"
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          letterSpacing: "0.16em",
                          textTransform: "uppercase",
                          color: "var(--gg-tomato)",
                        }}
                      >
                        {cert.pillar}
                      </span>
                      <ShieldCheck size={20} style={{ color: "var(--gg-garden)" }} />
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.85rem",
                        color: "var(--gg-garden)",
                        marginTop: "0.4rem",
                      }}
                    >
                      {cert.code} — {cert.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.08rem",
                        lineHeight: 1.6,
                        color: "var(--gg-muted)",
                        marginTop: "0.65rem",
                      }}
                    >
                      {cert.shortDesc}
                    </p>
                  </div>

                  <span
                    style={{
                      marginTop: "1.35rem",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--gg-garden)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                    }}
                  >
                    Read Full Standard Guide <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
