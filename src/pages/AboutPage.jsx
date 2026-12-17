import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { aboutData } from "@/data/sustainability";
import { BotanicalTreeSketch } from "@/components/common/BotanicalDivider";

/**
 * About Us Page matching sustainability/about us.docx:
 * - Hand-drawn tree sketch header (about us/image1.jpg)
 * - Split "WHO WE ARE" framed card (inspiration photos/image3.jpg)
 * - Founder Maitri Patel story & portrait (greatergoodeco.com/about)
 */
export function AboutPage() {
  return (
    <div className="gg-paper-texture">
      {/* Editorial Hero with Botanical Tree Sketch */}
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <BotanicalTreeSketch />
          <span className="gg-eyebrow">{aboutData.eyebrow}</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.6rem" }}>
            {aboutData.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "58ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            {aboutData.heroLead}
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <Link to="/shop" className="gg-btn gg-btn-primary">
              Explore Collection <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="gg-section gg-about-principles">
        <div className="gg-container">
          <div className="gg-about-principles-heading">
            <span className="gg-eyebrow">{aboutData.principles.eyebrow}</span>
            <h2 className="gg-section-title">{aboutData.principles.title}</h2>
            <p className="gg-serif-body">{aboutData.principles.lead}</p>
          </div>

          <div className="gg-about-principle-grid">
            {aboutData.principles.items.map((item) => (
              <article className="gg-about-principle-card" key={item.number}>
                <div className="gg-about-principle-image">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  <span className="gg-about-principle-number">{item.number}</span>
                </div>
                <div className="gg-about-principle-copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <Link to={item.to} className="gg-about-principle-link">
                    {item.linkLabel} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Split "WHO WE ARE" Centered Framed Card (inspiration photos/image3.jpg) */}
      <section className="gg-section">
        <div className="gg-container">
          <div className="gg-who-split">
            <div className="gg-who-split-img">
              <img
                src={aboutData.whoWeAre.leftImage}
                alt="Plant-based natural fabric craftsmanship"
              />
            </div>
            <div className="gg-who-split-img">
              <img src={aboutData.whoWeAre.rightImage} alt="Zero-waste cutting room" />
            </div>

            <div className="gg-who-center-card">
              <div className="gg-who-center-inner">
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--gg-garden)",
                  }}
                >
                  {aboutData.whoWeAre.title}
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.06rem",
                    lineHeight: 1.65,
                    color: "var(--gg-muted)",
                    marginTop: "0.85rem",
                  }}
                >
                  {aboutData.whoWeAre.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story — Maitri Patel */}
      <section
        className="gg-section"
        style={{
          backgroundColor: "var(--gg-cream-soft)",
          borderTop: "1px solid var(--gg-border)",
        }}
      >
        <div className="gg-container gg-founder-grid">
          <div className="gg-founder-photo">
            <img src={aboutData.founder.photo} alt={aboutData.founder.name} loading="lazy" />
          </div>

          <div>
            <span className="gg-eyebrow">{aboutData.founder.role}</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              About {aboutData.founder.name}
            </h2>
            <div
              style={{
                display: "grid",
                gap: "1.1rem",
                marginTop: "1.25rem",
                fontFamily: "var(--font-serif)",
                fontSize: "1.14rem",
                lineHeight: 1.75,
                color: "var(--gg-ink)",
              }}
            >
              {aboutData.founder.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div style={{ marginTop: "2rem", display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <Link to="/our-values" className="gg-btn gg-btn-primary">
                Read Our Values
              </Link>
              <Link to="/private-label" className="gg-btn gg-btn-outline">
                Partner With Our Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="gg-section gg-about-closing">
        <div className="gg-container">
          <div className="gg-about-closing-panel">
            <img src={aboutData.closing.image} alt={aboutData.closing.imageAlt} loading="lazy" />
            <div className="gg-about-closing-scrim" aria-hidden="true" />
            <div className="gg-about-closing-copy">
              <span className="gg-eyebrow">{aboutData.closing.eyebrow}</span>
              <h2 className="gg-display-title">{aboutData.closing.title}</h2>
              <p className="gg-serif-body">{aboutData.closing.body}</p>
              <div className="gg-about-closing-actions">
                <Link to="/shop" className="gg-btn gg-btn-outline-light">
                  {aboutData.closing.primaryCtaLabel} <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/our-values" className="gg-about-values-link">
                  {aboutData.wearYourValues.title}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
