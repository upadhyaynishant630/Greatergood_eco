import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { expertPageData } from "@/data/expert";

export function ExpertPage() {
  const { hero, story, material, craft, closing } = expertPageData;

  return (
    <div className="gg-expert-page">
      <section className="gg-expert-hero" aria-labelledby="gg-expert-title">
        <img
          className="gg-expert-hero-image"
          src={hero.image}
          alt="Greatergood sustainable fashion"
          fetchPriority="high"
        />
        <div className="gg-expert-hero-shade" aria-hidden="true" />
        <div className="gg-expert-hero-copy">
          <span className="gg-expert-eyebrow">{hero.eyebrow}</span>
          <h1 id="gg-expert-title">{hero.title}</h1>
          <Link to="/shop" className="gg-expert-circle-link" aria-label="Explore the collection">
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <section className="gg-expert-story" aria-label="Our process">
        {story.map((item) => (
          <article className="gg-expert-story-card" key={item.number}>
            <img src={item.image} alt={item.alt} loading="lazy" />
            <div className="gg-expert-story-label">
              <span>{item.number}</span>
              <h2>{item.title}</h2>
            </div>
          </article>
        ))}
      </section>

      <section className="gg-expert-material">
        <div className="gg-expert-material-image">
          <img src={material.image} alt="Plant-based fashion silhouette" loading="lazy" />
        </div>
        <div className="gg-expert-material-copy">
          <span className="gg-expert-eyebrow">{material.eyebrow}</span>
          <h2>{material.title}</h2>
          <Link to="/fabrics" className="gg-expert-text-link">
            Our fabrics <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="gg-expert-craft" aria-labelledby="gg-expert-craft-title">
        <div className="gg-expert-craft-heading">
          <span className="gg-expert-eyebrow">{craft.eyebrow}</span>
          <h2 id="gg-expert-craft-title">{craft.title}</h2>
        </div>
        <div className="gg-expert-craft-grid">
          {craft.items.map((item) => (
            <article className="gg-expert-craft-card" key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="gg-expert-closing">
        <h2>{closing.title}</h2>
        <Link to={closing.ctaTo} className="gg-expert-closing-link">
          {closing.ctaLabel} <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
