import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { footerColumns, siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="gg-footer surface-dark">
      <div className="gg-container gg-footer-intro">
        <h2>{siteConfig.tagline}</h2>
        <Link to={siteConfig.ctaTo} className="gg-footer-intro-cta">
          {siteConfig.ctaLabel}
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {/* Glass-like footer panel and oversized wordmark inspired by homepage/image1.jpg. */}
      <div className="gg-footer-panel">
        <div className="gg-container gg-footer-bottom-meta">
          <span>© {year} greatergood eco. All Rights Reserved.</span>
          <span className="developed-by">
            Developed by
            <img src="/virtuemedia.png" alt="Virtue Media" className="virtue-media-logo" />
            <strong>Virtue Media</strong>
          </span>
        </div>

        <div className="gg-container gg-footer-grid">
          <div>
            <Link to="/" className="gg-brand-logo" style={{ color: "var(--gg-cream)" }}>
              <img
                src={siteConfig.logoUrl}
                alt="greatergood eco"
                width={44}
                height={38}
                style={{
                  width: "44px",
                  height: "38px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
              />
              <span>
                <span className="gg-brand-wordmark" style={{ color: "var(--gg-cream)" }}>
                  greatergood
                </span>
              </span>
            </Link>

            <p
              style={{
                marginTop: "1rem",
                fontFamily: "var(--font-serif)",
                fontSize: "1.06rem",
                lineHeight: 1.65,
                color: "rgba(241, 239, 231, 0.82)",
                maxWidth: "36ch",
              }}
            >
              {siteConfig.description}
            </p>

            <div className="gg-footer-socials">
              {siteConfig.social.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gg-footer-social-pill"
                >
                  {soc.label}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <div className="gg-footer-col-title">{col.title}</div>
              <ul className="gg-footer-list">
                {col.links.map((item) => (
                  <li key={item.label}>
                    {item.to ? (
                      <Link to={item.to} className="gg-footer-link">
                        {item.label}
                      </Link>
                    ) : (
                      <a href={item.href} className="gg-footer-link">
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gg-footer-huge-wordmark" aria-hidden="true">
          greatergood
        </div>
      </div>
    </footer>
  );
}
