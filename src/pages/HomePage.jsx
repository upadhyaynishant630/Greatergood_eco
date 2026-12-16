import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

import {
  homeBanner,
  homeCategoryCards,
  homeProductDetails,
  homeTomatoManifesto,
  homeValues,
} from "@/data/home";
import { certificationsList } from "@/data/certifications";
import { journalArticles } from "@/data/journal";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";
import { ProductCard } from "@/components/product/ProductCard";

export function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const featuredProducts = products.slice(0, 4);
  const quickReads = journalArticles.slice(0, 3);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsletterEmail.trim())) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div className="gg-paper-texture">
     
{/* 1. PREMIUM EDITORIAL HOME HERO */}

<section className="gg-home-hero" aria-labelledby="gg-home-hero-title">

  {/* Background image */}
  <div className="gg-home-hero-media">
    <picture>
      <source
        media="(max-width: 767px)"
        srcSet={homeBanner.mobileImage}
      />
      <img
        src={homeBanner.desktopImage}
        alt="Greatergood Eco — Ethical, Sustainable, Plant-Based Fashion"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  </div>

  {/* Background overlay */}
  <div className="gg-home-hero-scrim" aria-hidden="true" />

  {/* Main hero content */}
  <div className="gg-container gg-home-hero-content">

    {/* LEFT: Main heading and content */}
    <div className="gg-hero-copy">

      {/* Brand values */}
      <div className="gg-hero-tags">
        <span className="gg-hero-tag">Ethical</span>
        <span className="gg-hero-tag">Sustainable</span>
        <span className="gg-hero-tag">Plant-Based</span>
      </div>

      {/* Main heading */}
      <h1 className="gg-hero-title" id="gg-home-hero-title">

        <span className="gg-hero-title-line">
          greatergood
        </span>

        <span className="gg-hero-title-line gg-hero-title-second">
          has a <em>Mission.</em>
        </span>

        <span className="gg-hero-title-note">
          And it's <em>{homeBanner.headlineEmphasis}</em>
        </span>

      </h1>

      {/* Description */}
      <p className="gg-hero-lead">
        {homeBanner.lead}
      </p>

      {/* CTA buttons */}
      <div className="gg-hero-actions">

        <Link to="/shop" className="gg-hero-primary-btn">
          Shop Wholesale Catalog
          <ArrowRight size={17} aria-hidden="true" />
        </Link>

        <Link to="/private-label" className="gg-hero-secondary-btn">
          Private Label Manufacturing
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>

      </div>

    </div>

    {/* RIGHT: Floating information card */}
    <aside className="gg-hero-floating-card">

      <span className="gg-eyebrow">
        {homeBanner.floatingCard.eyebrow}
      </span>

      <h2 className="gg-hero-card-title">
        {homeBanner.floatingCard.title}
      </h2>

      <p className="gg-hero-card-copy">
        {homeBanner.floatingCard.copy}
      </p>

      {/* Statistics */}
      <div className="gg-hero-stat-row">

        {homeBanner.floatingCard.stats.map((st) => (
          <div key={st.label}>
            <strong>{st.value}</strong>
            <span>{st.label}</span>
          </div>
        ))}

      </div>

    </aside>

  </div>

</section>


      {/* 2. SHOP CATEGORIES (homepage.docx) */}
      <section className="gg-section">
        <div className="gg-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <span className="gg-eyebrow">Our Collection</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
                Shop by Category
              </h2>
            </div>
            <Link to="/shop" className="gg-btn gg-btn-outline">
              View All 36 Pieces <ArrowRight size={14} />
            </Link>
          </div>

          <div className="gg-categories-grid">
            {homeCategoryCards.map((cat) => (
              <Link
                key={cat.id}
                to="/shop"
                search={{ category: cat.id }}
                className="gg-cat-card"
              >
                <div className="gg-cat-img-wrap">
                  <img src={cat.image} alt={cat.title} loading="lazy" />
                </div>
                <div className="gg-cat-meta">
                  <h3>{cat.title}</h3>
                  <span>{cat.count}</span>
                </div>
              </Link>
            ))}
          </div>

          {/* 4 Featured Studio Pieces in One Row */}
          <div style={{ marginTop: "4rem" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "1rem",
                marginBottom: "1.75rem",
              }}
            >
              <div>
                <span className="gg-eyebrow">New Season Arrivals</span>
                <h2 className="gg-section-title" style={{ marginTop: "0.4rem" }}>
                  Curated Plant-Based Silhouettes
                </h2>
              </div>
              <Link to="/fabrics" className="gg-btn gg-btn-outline">
                Explore Our 7 Fabrics
              </Link>
            </div>
            <div className="gg-products-grid-4">
              {featuredProducts.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUSTAINABILITY & CERTIFICATIONS (homepage.docx) */}
      <section className="gg-section gg-certs-band surface-dark">
        <div className="gg-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1.5rem",
            }}
          >
            <div style={{ maxWidth: "660px" }}>
              <span className="gg-eyebrow">Certified Commitment</span>
              <h2
                className="gg-section-title"
                style={{ marginTop: "0.5rem", color: "var(--gg-cream-soft)" }}
              >
                Eight Global Audits. Zero Unverified Claims.
              </h2>
              <p
                className="gg-serif-body"
                style={{
                  marginTop: "0.75rem",
                  color: "rgba(241, 239, 231, 0.84)",
                }}
              >
                Designed using GOTS-certified fabrics inside a SMETA 4-Pillar
                audited manufacturing facility. Click any standard below to inspect
                what it covers and why it matters.
              </p>
            </div>
            <Link to="/certifications" className="gg-btn gg-btn-outline-light">
              View All 8 Certificates <ArrowRight size={14} />
            </Link>
          </div>

          <div className="gg-certs-grid">
            {certificationsList.map((cert) => (
              <Link
                key={cert.slug}
                to="/certifications/$slug"
                params={{ slug: cert.slug }}
                className="gg-cert-pill-card"
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span className="gg-cert-code">{cert.code}</span>
                    <ShieldCheck size={18} style={{ color: "#E8C5BF" }} />
                  </div>
                  <div className="gg-cert-scope">{cert.pillar}</div>
                  <p
                    style={{
                      marginTop: "0.65rem",
                      fontSize: "0.84rem",
                      lineHeight: 1.55,
                      color: "rgba(241, 239, 231, 0.8)",
                    }}
                  >
                    {cert.shortDesc}
                  </p>
                </div>
                <span
                  style={{
                    marginTop: "1rem",
                    fontSize: "0.7rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#E8C5BF",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  Read Standard <ArrowUpRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY GREATERGOOD / VALUES (homepage/image3.jpg inspiration) */}
      <section className="gg-section">
        <div className="gg-container">
          <div className="gg-values-header">
            <span className="gg-eyebrow">{homeValues.eyebrow}</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.5rem" }}>
              {homeValues.title}
            </h2>
            <p
              className="gg-serif-body"
              style={{ marginTop: "0.85rem", color: "var(--gg-muted)" }}
            >
              {homeValues.lead}
            </p>
          </div>

          <div className="gg-values-grid">
            {homeValues.cards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="gg-value-card"
                style={{ textDecoration: "none" }}
              >
                <div className="gg-value-card-img">
                  <img src={card.image} alt={card.title} loading="lazy" />
                </div>
                <h3 className="gg-value-title">{card.title}</h3>
                <p className="gg-value-desc">{card.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SUN-DRIED TOMATO BOTANICAL MANIFESTO BAND (homepage/image2.jpg inspiration) */}
      <section className="gg-tomato-manifesto surface-tomato">
        <div className="gg-container">
          <div className="gg-tomato-frame">
            <span className="gg-eyebrow">{homeTomatoManifesto.eyebrow}</span>
            <h2
              className="gg-display-title"
              style={{
                fontSize: "clamp(1.9rem, 3.8vw, 3.2rem)",
                marginTop: "0.9rem",
                color: "var(--gg-cream-soft)",
              }}
            >
              “{homeTomatoManifesto.quote}”
            </h2>
            <p
              className="gg-serif-body"
              style={{
                marginTop: "1.15rem",
                maxWidth: "56ch",
                marginInline: "auto",
                color: "rgba(241, 239, 231, 0.9)",
              }}
            >
              {homeTomatoManifesto.body}
            </p>
            <div style={{ marginTop: "1.75rem" }}>
              <Link
                to={homeTomatoManifesto.ctaTo}
                className="gg-btn gg-btn-outline-light"
              >
                {homeTomatoManifesto.ctaLabel} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRODUCT DETAILS ("It's in the little details" — homepage.docx) */}
      <section className="gg-section">
        <div className="gg-container">
          <div style={{ maxWidth: "660px" }}>
            <span className="gg-eyebrow">{homeProductDetails.eyebrow}</span>
            <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
              {homeProductDetails.title}
            </h2>
            <p
              className="gg-serif-body"
              style={{ marginTop: "0.7rem", color: "var(--gg-muted)" }}
            >
              {homeProductDetails.lead}
            </p>
          </div>

          <div className="gg-details-grid">
            {homeProductDetails.pillars.map((pil) => (
              <div key={pil.number} className="gg-detail-pillar">
                <div className="gg-detail-pillar-icon">
                  <Sparkles size={18} />
                </div>
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: "var(--gg-tomato)",
                  }}
                >
                  {pil.number}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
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
                  }}
                >
                  {pil.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. JOURNAL QUICK READS (homepage.docx) */}
      <section
        className="gg-section"
        style={{
          backgroundColor: "var(--gg-cream-soft)",
          borderTop: "1px solid var(--gg-border)",
          borderBottom: "1px solid var(--gg-border)",
        }}
      >
        <div className="gg-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <span className="gg-eyebrow">Quick Reads</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
                From The greatergood Journal
              </h2>
            </div>
            <Link to="/journal" className="gg-btn gg-btn-outline">
              All 14 Articles <ArrowRight size={14} />
            </Link>
          </div>

          <div className="gg-journal-home-grid">
            {quickReads.map((post) => (
              <Link
                key={post.slug}
                to="/journal/$slug"
                params={{ slug: post.slug }}
                className="gg-journal-card"
              >
                <div
                  className="gg-journal-thumb"
                  style={{ aspectRatio: "16 / 10" }}
                >
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <span className="gg-journal-kicker">
                  {post.category} • {post.date}
                </span>
                <h3 className="gg-journal-title">{post.title}</h3>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1rem",
                    color: "var(--gg-muted)",
                    marginTop: "0.45rem",
                    lineHeight: 1.55,
                  }}
                >
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SOCIAL MEDIA + NEWSLETTER (homepage.docx) */}
      <section className="gg-section">
        <div className="gg-container">
          <div className="gg-newsletter-box">
            <div>
              <span className="gg-eyebrow">Join Our Community</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
                Be amongst the first to create change and inspire.
              </h2>
              <p
                className="gg-serif-body"
                style={{ marginTop: "0.75rem", color: "var(--gg-muted)" }}
              >
                Receive seasonal fabric launches, wholesale line-sheet alerts,
                and slow-fashion essays — zero spam, only digital impressions.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.65rem",
                  marginTop: "1.25rem",
                }}
              >
                {siteConfig.social.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gg-filter-pill"
                    style={{ textDecoration: "none" }}
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              {newsletterSubscribed ? (
                <div
                  role="status"
                  style={{
                    padding: "1.5rem",
                    background: "var(--gg-cream)",
                    border: "1px solid var(--gg-garden)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                  }}
                >
                  <CheckCircle2
                    size={22}
                    style={{ color: "var(--gg-garden)", flexShrink: 0 }}
                  />
                  <div>
                    <strong
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        color: "var(--gg-garden)",
                      }}
                    >
                      Thank you for joining the greatergood community!
                    </strong>
                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--gg-muted)",
                        marginTop: "0.3rem",
                      }}
                    >
                      You&apos;ll receive our latest sustainable fabric stories and
                      seasonal releases directly in your inbox.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="gg-newsletter-form">
                  <label htmlFor="home-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-newsletter-email"
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="gg-newsletter-input"
                  />
                  <button type="submit" className="gg-btn gg-btn-primary">
                    Connect Now
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
