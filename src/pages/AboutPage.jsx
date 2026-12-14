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
            {aboutData.wearYourValues.body}
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <Link to="/shop" className="gg-btn gg-btn-primary">
              Explore Collection <ArrowRight size={14} />
            </Link>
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
              <img
                src={aboutData.whoWeAre.rightImage}
                alt="Zero-waste cutting room"
              />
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
            <img
              src={aboutData.founder.photo}
              alt={aboutData.founder.name}
              loading="lazy"
            />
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
    </div>
  );
}
