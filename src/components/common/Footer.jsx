
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { footerColumns, siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  // Keep all existing footer links, but display them in one navigation row.
  const footerLinks = footerColumns.flatMap((column) => column.links ?? []);

  const hasHomeLink = footerLinks.some(
    (item) => item.label?.trim().toLowerCase() === "home"
  );

  return (
    <footer className="gg-footer surface-dark">
      {/* Scenic landscape background */}
      <div className="gg-footer-landscape" aria-hidden="true" />

      {/* Centered footer CTA */}
      <div className="gg-footer-intro">
        <span className="gg-footer-eyebrow">GREATERGOOD ECO</span>

        <h2>{siteConfig.tagline}</h2>

        <p>{siteConfig.description}</p>

        <Link to={siteConfig.ctaTo} className="gg-footer-intro-cta">
          <span>{siteConfig.ctaLabel}</span>
          <span className="gg-footer-cta-icon">
            <ArrowUpRight size={19} />
          </span>
        </Link>
      </div>

      {/* Overlapping translucent footer panel */}
      <div className="gg-footer-panel">

        {/* Copyright and developer information */}
        <div className="gg-footer-bottom-meta">
          <span className="gg-footer-copyright">
            © {year} greatergood eco.
          </span>

          <span className="developed-by">
            Developed by
            <img
              src="/virtuemedia.png"
              alt="Virtue Media"
              className="virtue-media-logo"
            />
            <strong>Virtue Media</strong>
          </span>

          <span className="gg-footer-rights">
            All Rights Reserved.
          </span>
        </div>

        {/* Single-row footer navigation */}
        <nav className="gg-footer-nav" aria-label="Footer navigation">
          {!hasHomeLink && (
            <Link to="/" className="gg-footer-link">
              Home
            </Link>
          )}

          {footerLinks.map((item, index) => {
            const linkKey = `${item.label}-${item.to ?? item.href ?? index}`;

            return item.to ? (
              <Link
                key={linkKey}
                to={item.to}
                className="gg-footer-link"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={linkKey}
                href={item.href}
                className="gg-footer-link"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Social media links */}
        <div className="gg-footer-socials">
          {siteConfig.social.map((soc) => (
            <a
              key={soc.id}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="gg-footer-social-link"
            >
              {soc.label}
              <ArrowUpRight size={12} />
            </a>
          ))}
        </div>

        {/* Oversized brand typography */}
        <div className="gg-footer-huge-wordmark" aria-hidden="true">
          greatergood
        </div>
      </div>
    </footer>
  );
}
