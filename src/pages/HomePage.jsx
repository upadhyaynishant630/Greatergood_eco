import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Instagram, ShieldCheck } from "lucide-react";

import {
  homeBanner,
  homeCategoryCards,
  homeFabricGuide,
  homeInstagramFeed,
  homeProductShowcase,
  homeValues,
} from "@/data/home";
import { certificationsList } from "@/data/certifications";
import { fabricsList } from "@/data/fabrics";
import { journalArticles } from "@/data/journal";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";
import { ProductCard } from "@/components/product/ProductCard";

const homeShopFabrics = fabricsList.filter((fabric) =>
  products.some((product) => product.fabricKey === fabric.slug),
);

export function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const instagramSocial = siteConfig.social.find((social) => social.id === "instagram");
  const quickReads = journalArticles.slice(0, 3);
  const instagramPosts = products.filter((product) => product.images?.[0]).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsletterEmail.trim())) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <div className="gg-paper-texture">
      {/* 1. PREMIUM EDITORIAL HOME HERO */}
      <section className="gg-home-hero gg-home-hero--banner" aria-labelledby="gg-home-hero-title">
        {/* Background image */}
        <div className="gg-home-hero-media">
          <picture>
            <source media="(max-width: 767px)" srcSet={homeBanner.mobileImage} />
            <img src={homeBanner.desktopImage} alt="" fetchPriority="high" decoding="async" />
          </picture>
        </div>

        {/* Background overlay */}
        <div className="gg-home-hero-scrim" aria-hidden="true" />

        {/* Main hero content */}
        <div className="gg-container gg-home-hero-content">
          <div className="gg-hero-copy">
            <div className="gg-hero-tags">
              {homeBanner.keywords.map((keyword) => (
                <span className="gg-hero-tag" key={keyword}>
                  {keyword}
                </span>
              ))}
            </div>
            <h1 className="gg-hero-title" id="gg-home-hero-title">
              {homeBanner.headline}
            </h1>
            <p className="gg-hero-lead">{homeBanner.supportingText}</p>
            <div className="gg-hero-actions">
              <Link to="/shop" className="gg-hero-primary-btn">
                {homeBanner.ctaLabel}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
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
        </div>
      </section>

      {/* 3. SHOP BY FABRIC */}
      <section className="gg-home-fabric-section" aria-labelledby="home-fabric-heading">
        <div className="gg-container">
          <h2 id="home-fabric-heading" className="gg-section-title gg-home-fabric-title">
            {homeFabricGuide.title}
          </h2>
          <div className="gg-home-fabric-grid">
            {homeShopFabrics.map((fabric) => (
              <Link
                key={fabric.slug}
                to="/shop"
                search={{ fabric: fabric.slug }}
                className="gg-home-fabric-card"
                aria-label={`Shop ${fabric.name}`}
              >
                <span className="gg-home-fabric-image">
                  <img src={fabric.heroImage} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="gg-home-fabric-name">{fabric.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SUSTAINABILITY & CERTIFICATIONS (homepage.docx) */}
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

      {/* 5. WHY GREATERGOOD / VALUES (homepage/image3.jpg inspiration) */}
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

      {/* 7. PRODUCT DETAILS */}
      <section className="gg-section">
        <div className="gg-container">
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
              <span className="gg-eyebrow">{homeProductShowcase.eyebrow}</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
                {homeProductShowcase.title}
              </h2>
            </div>
            <Link to="/shop" className="gg-btn gg-btn-outline">
              {homeProductShowcase.ctaLabel} <ArrowRight size={14} />
            </Link>
          </div>
          <div className="gg-products-grid-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM POSTS */}
      <section className="gg-section gg-instagram-section">
        <div className="gg-container">
          <div className="gg-instagram-header">
            <div>
              <span className="gg-eyebrow">{homeInstagramFeed.eyebrow}</span>
              <h2 className="gg-section-title" style={{ marginTop: "0.45rem" }}>
                {homeInstagramFeed.title}
              </h2>
            </div>
            <a
              href={instagramSocial.href}
              target="_blank"
              rel="noopener noreferrer"
              className="gg-btn gg-btn-outline"
            >
              {homeInstagramFeed.ctaLabel} <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="gg-instagram-marquee" role="region" aria-label="Instagram posts preview">
            <div className="gg-instagram-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="gg-instagram-group"
                  aria-hidden={isDuplicate}
                  key={isDuplicate ? "duplicate" : "primary"}
                >
                  {instagramPosts.map((product) => (
                    <a
                      key={`${product.slug}-${isDuplicate ? "duplicate" : "primary"}`}
                      href={instagramSocial.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gg-instagram-post"
                      aria-label={`View ${product.name} on Instagram`}
                      tabIndex={isDuplicate ? -1 : undefined}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="gg-instagram-post-overlay" aria-hidden="true">
                        <Instagram size={24} />
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER */}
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
