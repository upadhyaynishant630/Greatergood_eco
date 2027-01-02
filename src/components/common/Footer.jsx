import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { footerColumns, navigation, siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  // Use the site's existing primary navigation for the top row.
  const primaryLinks = (navigation ?? []).filter(
    (item) => item && item.label && item.to
  );

  const primaryRoutes = new Set(primaryLinks.map((item) => item.to));

  const shopLink = primaryLinks.find(
    (item) => item.label.trim().toLowerCase() === "shop"
  );

  const sustainabilityLink = primaryLinks.find((item) =>
    /sustainability/i.test(item.label)
  );

  // Keep the secondary links from the existing footer data. Avoid duplicating
  // destinations already present in the primary navigation, except Home.
  const secondaryLinks = [];
  const seenSecondaryLinks = new Set();

  for (const column of footerColumns ?? []) {
    for (const item of column.links ?? []) {
      if (!item?.label?.trim() || (!item.to && !item.href)) continue;

      const isHome = item.label.trim().toLowerCase() === "home";
      if (!isHome && item.to && primaryRoutes.has(item.to)) continue;

      const key = `${item.label.trim().toLowerCase()}|${item.to ?? item.href}`;
      if (seenSecondaryLinks.has(key)) continue;

      seenSecondaryLinks.add(key);
      secondaryLinks.push(item);
    }
  }

  const socials = (siteConfig.social ?? []).filter(
    (item) => item?.id && item.label && item.href
  );

  const logoUrl = siteConfig.logoUrl || "/images/logo/greatergood-logo.png";
  const headline = "Better Fabrics. A More Conscious Future.";
  const description =
    siteConfig.description ||
    "Thoughtfully made apparel and responsible textile manufacturing for a more conscious future.";

  return (
    <footer className="gg-footer surface-dark">
      <section className="gg-footer-visual" aria-label="Greatergood Eco footer">
        {/* Decorative background only. All text and links are accessible HTML. */}
        <img
          className="gg-footer-background"
          src="/images/footer/image.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />

        <div className="gg-footer-overlay" aria-hidden="true" />

        <div className="gg-footer-frame">
          <div className="gg-footer-topbar">
            <Link
              to="/"
              className="gg-footer-brand"
              aria-label="Greatergood Eco home"
            >
              <img
                src={logoUrl}
                alt="Greatergood Eco"
                className="gg-footer-brand-logo"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <nav className="gg-footer-nav" aria-label="Footer primary navigation">
              {primaryLinks.map((item) => (
                <Link
                  key={`${item.label}-${item.to}`}
                  to={item.to}
                  className="gg-footer-nav-link"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              to={shopLink?.to ?? "/shop"}
              className="gg-footer-explore"
            >
              <span>Explore</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="gg-footer-content">
            <div className="gg-footer-heading">
              <h2>{headline}</h2>
            </div>

            <span className="gg-footer-divider" aria-hidden="true" />

            <div className="gg-footer-copy">
              <p>{description}</p>

              <div className="gg-footer-actions">
                <Link
                  to={siteConfig.ctaTo || "/contact"}
                  className="gg-footer-primary"
                >
                  <span>{siteConfig.ctaLabel || "Wholesale Enquiry"}</span>
                  <span className="gg-footer-primary-icon">
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </Link>

                {sustainabilityLink?.to && (
                  <Link
                    to={sustainabilityLink.to}
                    className="gg-footer-secondary"
                  >
                    <span>Learn more</span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {secondaryLinks.length > 0 && (
            <nav
              className="gg-footer-utility-nav"
              aria-label="Additional footer links"
            >
              {secondaryLinks.map((item) => {
                const key = `${item.label}-${item.to ?? item.href}`;

                return item.to ? (
                  <Link key={key} to={item.to} className="gg-footer-utility-link">
                    {item.label}
                  </Link>
                ) : (
                  <a key={key} href={item.href} className="gg-footer-utility-link">
                    {item.label}
                  </a>
                );
              })}
            </nav>
          )}

          <div className="gg-footer-bottom-meta">
            <div className="gg-footer-copyright">
              <span>© {year} {siteConfig.legalName || "greatergood eco"}.</span>
              <span>All Rights Reserved.</span>
            </div>

            <div className="gg-footer-bottom-right">
              <div className="gg-footer-socials" aria-label="Social media links">
                {socials.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gg-footer-social-link"
                    aria-label={item.label}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>

              <a
                className="gg-footer-developed"
                href="https://virtuemedia.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Developed by</span>
                <img
                  src="/virtuemedia.png"
                  alt=""
                  className="gg-footer-developer-logo"
                  loading="lazy"
                  decoding="async"
                />
                <strong>Virtue Media</strong>
              </a>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
