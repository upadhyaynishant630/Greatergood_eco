import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { privateLabelData } from "@/data/privateLabel";

export function PrivateLabelPage() {
  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">{privateLabelData.eyebrow}</span>
          <h1
            className="gg-display-title"
            style={{ marginTop: "0.55rem", maxWidth: "22ch", marginInline: "auto" }}
          >
            {privateLabelData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "62ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {privateLabelData.lead}
          </p>

          <div
            style={{
              marginTop: "2rem",
              display: "flex",
              justifyContent: "center",
              gap: "0.85rem",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="gg-btn gg-btn-primary">
              Start an Enquiry <ArrowRight size={14} />
            </Link>
            <Link to="/certifications" className="gg-btn gg-btn-outline">
              Inspect Factory Certifications
            </Link>
          </div>

          <div className="gg-pl-stats">
            {privateLabelData.stats.map((st) => (
              <div key={st.label} className="gg-pl-stat-cell">
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer (5 Pillars) */}
      <section className="gg-section">
        <div className="gg-container">
          <span className="gg-eyebrow">Full Customisation</span>
          <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
            Make It Entirely Yours — From Silhouette to Packaging
          </h2>

          <div className="gg-pl-offer-grid">
            {privateLabelData.offers.map((o) => (
              <div key={o.num} className="gg-pl-offer-card">
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "var(--gg-tomato)",
                  }}
                >
                  {o.num}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    color: "var(--gg-garden)",
                    marginTop: "0.35rem",
                  }}
                >
                  {o.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.02rem",
                    lineHeight: 1.6,
                    color: "var(--gg-muted)",
                    marginTop: "0.4rem",
                  }}
                >
                  {o.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials & Partners */}
      <section className="gg-section surface-dark">
        <div className="gg-container gg-fabric-detail-grid" style={{ marginTop: 0 }}>
          <div>
            <span className="gg-eyebrow">Our Materials</span>
            <h2
              className="gg-section-title"
              style={{ marginTop: "0.45rem", color: "var(--gg-cream-soft)" }}
            >
              14 Plant-Based, Cellulosic &amp; Ahimsa Fibres
            </h2>
            <p
              className="gg-serif-body"
              style={{ marginTop: "0.75rem", color: "rgba(241, 239, 231, 0.84)" }}
            >
              Every textile we work with is renewable, responsibly sourced, and
              biodegradable.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", marginTop: "1.35rem" }}>
              {privateLabelData.materials.map((m) => (
                <span
                  key={m}
                  style={{
                    padding: "0.45rem 0.9rem",
                    border: "1px solid rgba(241, 239, 231, 0.28)",
                    fontSize: "0.78rem",
                    borderRadius: "999px",
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="gg-eyebrow">Who We Work With</span>
            <h2
              className="gg-section-title"
              style={{ marginTop: "0.45rem", color: "var(--gg-cream-soft)" }}
            >
              Built for Brands That Mean Business
            </h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                marginTop: "1.25rem",
                display: "grid",
                gap: "0.75rem",
              }}
            >
              {privateLabelData.partners.map((pt) => (
                <li
                  key={pt}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.65rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.1rem",
                    color: "rgba(241, 239, 231, 0.9)",
                  }}
                >
                  <CheckCircle2 size={17} style={{ color: "#E8C5BF", flexShrink: 0 }} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="gg-section">
        <div className="gg-container">
          <span className="gg-eyebrow">How It Works</span>
          <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
            From Brief to Finished Garment
          </h2>

          <div className="gg-pl-step-grid">
            {privateLabelData.workflow.map((wf) => (
              <div key={wf.step} className="gg-fabric-panel">
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.2rem",
                    color: "var(--gg-tomato)",
                    fontWeight: 500,
                  }}
                >
                  {wf.step}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    color: "var(--gg-garden)",
                    marginTop: "0.35rem",
                  }}
                >
                  {wf.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.04rem",
                    lineHeight: 1.6,
                    color: "var(--gg-muted)",
                    marginTop: "0.45rem",
                  }}
                >
                  {wf.desc}
                </p>
              </div>
            ))}
          </div>

          <div
            className="surface-tomato"
            style={{
              marginTop: "3.5rem",
              padding: "clamp(2rem, 4vw, 3.25rem)",
              textAlign: "center",
            }}
          >
            <span className="gg-eyebrow">Ready When You Are</span>
            <h2
              className="gg-section-title"
              style={{ marginTop: "0.5rem", color: "var(--gg-cream-soft)" }}
            >
              Let&apos;s Build Something Conscious Together.
            </h2>
            <p
              className="gg-serif-body"
              style={{
                maxWidth: "52ch",
                margin: "0.85rem auto 1.5rem",
                color: "rgba(241, 239, 231, 0.9)",
              }}
            >
              Share your brief, fabric wish-list, or moodboard and receive a tailored
              production roadmap within 2 business days.
            </p>
            <Link to="/contact" className="gg-btn gg-btn-outline-light">
              Start Your Private Label Enquiry <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
