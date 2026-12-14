import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { legalPages } from "@/data/legal";

export function LegalPage({ docKey }) {
  const doc = legalPages[docKey];

  if (!doc) {
    return (
      <div className="gg-container gg-section" style={{ textAlign: "center" }}>
        <h1 className="gg-section-title">Document Not Found</h1>
        <Link to="/" className="gg-btn gg-btn-primary" style={{ marginTop: "1rem" }}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="gg-paper-texture">
      <div className="gg-container gg-section">
        <div className="gg-legal-doc">
          <Link
            to="/"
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
              marginBottom: "1.5rem",
            }}
          >
            <ArrowLeft size={14} /> Home
          </Link>

          <span className="gg-eyebrow">{doc.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.5rem" }}>
            {doc.title}
          </h1>
          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--gg-tomato)",
              fontWeight: 600,
              marginTop: "0.5rem",
            }}
          >
            {doc.updated}
          </p>

          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} style={{ marginBottom: "0.85rem" }}>
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
