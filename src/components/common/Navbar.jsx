import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, ShoppingBag, X, ArrowRight } from "lucide-react";

import { navigation, siteConfig } from "@/data/site";
import { useInquiryBag } from "@/components/context/InquiryBagContext";

const brandSubtitles = [
  "Plant-Based Atelier",
  "Thoughtfully Crafted",
  "Rooted in Nature",
  "Made with Purpose",
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const megaRef = useRef(null);

  const { totalCount, setDrawerOpen } = useInquiryBag();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSubtitleIndex((index) => (index + 1) % brandSubtitles.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  const isActive = (to) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClickOutside);
    };
  }, []);

  const sustainItem = navigation.find((n) => n.hasDropdown);

  return (
    <header className="gg-navbar" data-scrolled={scrolled ? "true" : "false"}>
      <div className="gg-container gg-navbar-shell">
        <Link to="/" className="gg-brand-logo" aria-label="greatergood home">
          <img
            src={siteConfig.logoUrl}
            alt="greatergood eco"
            width={40}
            height={34}
            style={{ width: "40px", height: "34px", objectFit: "contain" }}
          />
          <span>
            <span className="gg-brand-wordmark">greatergood</span>
            <span
              key={brandSubtitles[subtitleIndex]}
              className="gg-brand-sub gg-brand-sub-rotating"
            >
              {brandSubtitles[subtitleIndex]}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="gg-nav-links">
            {navigation.map((item) => {
              if (item.hasDropdown) {
                return (
                  <li
                    key={item.label}
                    className="gg-nav-item"
                    ref={megaRef}
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <button
                      type="button"
                      className="gg-nav-link"
                      aria-expanded={megaOpen}
                      data-active={
                        pathname.startsWith("/certifications") ||
                        pathname.startsWith("/fabrics") ||
                        pathname.startsWith("/dyes") ||
                        pathname.startsWith("/our-values") ||
                        pathname.startsWith("/impact") ||
                        pathname.startsWith("/ethical")
                          ? "true"
                          : "false"
                      }
                      onClick={() => setMegaOpen((o) => !o)}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        style={{
                          transform: megaOpen ? "rotate(180deg)" : "none",
                          transition: "transform 200ms ease",
                        }}
                      />
                    </button>

                    {megaOpen && (
                      <div className="gg-mega-wrap">
                        <div className="gg-mega-panel">
                          <div>
                            <div className="gg-mega-col-title">
                              Sustainability Architecture
                            </div>
                            <div className="gg-mega-grid">
                              {item.children.map((child) => (
                                <Link
                                  key={child.to}
                                  to={child.to}
                                  className="gg-mega-link"
                                  onClick={() => setMegaOpen(false)}
                                >
                                  <strong>{child.label}</strong>
                                  <span>{child.summary}</span>
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="gg-mega-feature">
                            <div>
                              <span
                                className="gg-eyebrow"
                                style={{ color: "#E8C5BF" }}
                              >
                                Seed to Garment
                              </span>
                              <h4>
                                GOTS, GRS, SA 8000 & SMETA 4-Pillar Audited
                              </h4>
                              <p
                                style={{
                                  fontSize: "0.84rem",
                                  marginTop: "0.65rem",
                                  color: "rgba(241, 239, 231, 0.82)",
                                  lineHeight: 1.55,
                                }}
                              >
                                Explore every fibre, dye chemistry standard, and
                                factory audit certificate in full transparency.
                              </p>
                            </div>
                            <Link
                              to="/certifications"
                              className="gg-btn gg-btn-outline-light"
                              style={{ marginTop: "1.25rem", width: "100%" }}
                              onClick={() => setMegaOpen(false)}
                            >
                              Explore Certificates <ArrowRight size={14} />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.to} className="gg-nav-item">
                  <Link
                    to={item.to}
                    className="gg-nav-link"
                    data-active={isActive(item.to) ? "true" : "false"}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="gg-nav-actions">
          <button
            type="button"
            className="gg-bag-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open Wholesale Sample Bag (${totalCount} items)`}
          >
            <ShoppingBag size={15} />
            <span className="hidden sm:inline">Sample Bag</span>
            <span className="gg-bag-count">{totalCount}</span>
          </button>

          <Link to="/private-label" className="gg-btn gg-btn-tomato gg-nav-cta">
            Private Label
          </Link>

          <button
            type="button"
            className="gg-mobile-trigger"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="gg-mobile-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="gg-mobile-drawer" aria-label="Mobile Navigation">
            <div className="gg-mobile-drawer-head">
              <span className="gg-brand-wordmark">greatergood</span>
              <button
                type="button"
                className="gg-mobile-trigger"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="gg-mobile-nav-list">
              <Link to="/shop" className="gg-mobile-nav-link">
                Shop Collection
              </Link>

              {sustainItem && (
                <>
                  <button
                    type="button"
                    className="gg-mobile-nav-link"
                    onClick={() => setMobileSubOpen((v) => !v)}
                  >
                    <span>Sustainability</span>
                    <ChevronDown
                      size={16}
                      style={{
                        transform: mobileSubOpen ? "rotate(180deg)" : "none",
                      }}
                    />
                  </button>
                  {mobileSubOpen && (
                    <div className="gg-mobile-sub-list">
                      {sustainItem.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="gg-mobile-sub-link"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}

              <Link to="/about" className="gg-mobile-nav-link">
                About Us
              </Link>
              <Link to="/private-label" className="gg-mobile-nav-link">
                Private Label
              </Link>
              <Link to="/journal" className="gg-mobile-nav-link">
                Journal
              </Link>
              <Link to="/stockists" className="gg-mobile-nav-link">
                Stockists
              </Link>
              <Link to="/faq" className="gg-mobile-nav-link">
                FAQs
              </Link>
              <Link to="/contact" className="gg-mobile-nav-link">
                Contact Us
              </Link>
            </div>

            <div style={{ marginTop: "auto", paddingTop: "1.5rem" }}>
              <Link
                to="/contact"
                className="gg-btn gg-btn-primary"
                style={{ width: "100%" }}
              >
                Start Wholesale Enquiry
              </Link>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
