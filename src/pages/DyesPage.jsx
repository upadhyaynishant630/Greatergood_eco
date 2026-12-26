import { ArrowRight, Droplets, Leaf, ShieldCheck } from "lucide-react";
import { dyesData } from "@/data/sustainability";

const pillarIcons = [ShieldCheck, Leaf, Droplets];

export function DyesPage() {
  return (
    <div className="gg-paper-texture gg-dyes-page">
      <section className="gg-editorial-hero gg-dyes-hero">
        <div className="gg-container gg-dyes-hero-grid">
          <div className="gg-dyes-hero-copy">
            <span className="gg-eyebrow">{dyesData.eyebrow}</span>
            <h1 className="gg-display-title">{dyesData.title}</h1>
            <p className="gg-serif-body">{dyesData.lead}</p>
            <a href="#dyes-commitments-title" className="gg-btn gg-btn-primary">
              Explore the palette <ArrowRight size={15} />
            </a>
            <p className="gg-dyes-hero-note">{dyesData.heroNote}</p>
          </div>

          <div className="gg-dyes-hero-art" aria-hidden="true">
            <span className="gg-dyes-art-label">COLOUR STUDY / 01</span>
            <div className="gg-dyes-art-orbit">
              {dyesData.swatches.map((swatch) => (
                <span
                  key={swatch.name}
                  className="gg-dyes-art-swatch"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
            <span className="gg-dyes-art-caption">Earth / Plant / Fibre</span>
          </div>
        </div>
      </section>

      <section className="gg-section gg-dyes-commitments" aria-labelledby="dyes-commitments-title">
        <div className="gg-container">
          <div className="gg-dyes-section-heading">
            <span className="gg-eyebrow">{dyesData.commitments.eyebrow}</span>
            <h2 id="dyes-commitments-title" className="gg-section-title">
              {dyesData.commitments.title}
            </h2>
            <p className="gg-serif-body">{dyesData.commitments.lead}</p>
          </div>

          <div className="gg-dyes-pillar-grid">
            {dyesData.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index] ?? Droplets;

              return (
                <article key={pillar.title} className="gg-dyes-pillar-card">
                  <div className="gg-dyes-pillar-topline">
                    <span className="gg-dyes-pillar-icon">
                      <Icon size={21} strokeWidth={1.7} />
                    </span>
                    <span className="gg-dyes-pillar-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

     

      <section className="gg-section gg-dyes-methods" aria-labelledby="dyes-methods-title">
        <div className="gg-container">
          <div className="gg-dyes-section-heading">
            <span className="gg-eyebrow">{dyesData.methods.eyebrow}</span>
            <h2 id="dyes-methods-title" className="gg-section-title">
              {dyesData.methods.title}
            </h2>
            <p className="gg-serif-body">{dyesData.methods.lead}</p>
          </div>

          <div className="gg-dyes-method-grid">
            {dyesData.methods.items.map((method, index) => (
              <article key={method.title} className="gg-dyes-method-card">
                <span className="gg-dyes-method-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{method.title}</h3>
                <p>{method.body}</p>
              </article>
            ))}
          </div>

          <p className="gg-dyes-variation-note">{dyesData.methods.variationNote}</p>
        </div>
      </section>

      <section className="gg-section gg-dyes-care-section" aria-labelledby="dyes-care-title">
        <div className="gg-container gg-dyes-care-grid">
          <div className="gg-dyes-care-copy">
            <span className="gg-eyebrow">{dyesData.care.eyebrow}</span>
            <h2 id="dyes-care-title" className="gg-section-title">
              {dyesData.care.title}
            </h2>
            <p className="gg-serif-body">{dyesData.care.lead}</p>
          </div>
          <ul className="gg-dyes-care-list">
            {dyesData.care.tips.map((tip, index) => (
              <li key={tip}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </section>

    
    </div>
  );
}