import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";

import {
  homeBanner,
  homeCategoryCards,
  homeFabricGuide,
  homeInstagramFeed,
  homeInstagramPosts,
  homeProductShowcase,
  homeValues,
} from "@/data/home";
import { certificationsList } from "@/data/certifications";
import { fabricsList } from "@/data/fabrics";
import { journalArticles } from "@/data/journal";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";
import { getInstagramFeed } from "@/lib/instagramFeed";
import { ContactPopup } from "@/components/common/ContactPopup";

// Keep the homepage resilient if a data module is temporarily empty.
const safeProducts = Array.isArray(products) ? products : [];
const safeFabrics = Array.isArray(fabricsList) ? fabricsList : [];
const safeCategories = Array.isArray(homeCategoryCards) ? homeCategoryCards : [];
const safeCertifications = Array.isArray(certificationsList)
  ? certificationsList
  : [];
const safeArticles = Array.isArray(journalArticles) ? journalArticles : [];
const safeValueCards = Array.isArray(homeValues?.cards) ? homeValues.cards : [];

const homeShopFabrics = safeFabrics.filter((fabric) =>
  safeProducts.some((product) => product?.fabricKey === fabric?.slug),
);

const homeCategoryProductGroups = safeCategories.map((category) =>
  safeProducts.filter(
    (product) =>
      product?.category === category.id &&
      typeof product?.images?.[0] === "string",
  ),
);

const homeCategoryProducts = [];
for (let productIndex = 0; homeCategoryProducts.length < 12; productIndex += 1) {
  const nextProducts = homeCategoryProductGroups
    .map((group) => group[productIndex])
    .filter(Boolean);

  if (nextProducts.length === 0) break;

  homeCategoryProducts.push(
    ...nextProducts.slice(0, 12 - homeCategoryProducts.length),
  );
}

/*
 * Prepare two equal, sufficiently wide marquee rows.
 * Repeating items within each group prevents an empty gap on wide screens
 * when the product catalogue contains only a few category images.
 */
const buildCategoryMarqueeItems = (items) => {
  if (!Array.isArray(items) || items.length === 0) return [];

  return items.filter(
    (product, index, allItems) =>
      allItems.findIndex((item) => item?.slug === product?.slug) === index,
  );
};

/* =========================================================
   SHOP CATEGORY MARQUEE — SINGLE ROW
   Keep all categories in one continuous collection.
========================================================= */

const categoryMarqueeProducts = buildCategoryMarqueeItems(
  homeCategoryProducts,
);
function renderCategoryMarqueeItems(
  items,
  rowName,
  isDuplicate = false,
  originalItemCount = items.length,
) {
  return items.map((product, index) => {
    const isDecorativeRepeat = isDuplicate || index >= originalItemCount;

    return (
      <Link
        key={`${rowName}-${product.slug}-${index}`}
        to="/shop"
        search={{ category: product.category }}
        className="gg-home-category-tile"
        tabIndex={isDecorativeRepeat ? -1 : undefined}
        aria-hidden={isDecorativeRepeat ? true : undefined}
        aria-label={
          isDecorativeRepeat
            ? undefined
            : `Explore ${product.name} collection`
        }
      >
        <img
          src={product.images[0]}
          alt={isDecorativeRepeat ? "" : product.name}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <span className="gg-home-category-tile-arrow" aria-hidden="true">
          ↗
        </span>
      </Link>
    );
  });
}

/* =========================================================
   HERO TEXT — editorial layout over the banner image.
   Set to false for an image-only banner.
========================================================= */
const SHOW_HERO_TEXT = true;

/* Positions measured from the reference: x = left %, y = line centre % */
const heroFabricSpots = [
  { x: 23.3, y: 27 },
  { x: 15.1, y: 32 },
  { x: 34.2, y: 35.6 },
  { x: 30.4, y: 41.2 },
  { x: 40.8, y: 46.7 },
  { x: 19.4, y: 66.3 },
];

const heroWords = [
  { text: "Natural dyeing", x: 74.8, y: 18.6 },
  { text: "Hand block print", x: 70.7, y: 27.8 },
  { text: "Small batch", x: 78.5, y: 32.8 },
  { text: "Zero waste", x: 57.5, y: 66.3 },
  { text: "Private label", x: 72.8, y: 73.6 },
  { text: "Wholesale", x: 80.4, y: 79.1 },
];

const spotStyle = (spot) => ({ left: `${spot.x}%`, top: `${spot.y}%` });

function HeroEditorial({ fabrics }) {
  return (
    <div className="gg-hero-ed">
      <p className="gg-hero-ed-intro">
        <span>Plant-based fabrics made with</span>
        <span>care, intention and purpose.</span>
        <span>Fashion as nature, not excess</span>
      </p>
      <span className="gg-hero-ed-handle">@greatergoodeco</span>

      <ul className="gg-hero-ed-labels">
        {fabrics.slice(0, heroFabricSpots.length).map((fabric, index) => (
          <li key={fabric.slug} style={spotStyle(heroFabricSpots[index])}>
            <Link to="/shop" search={{ fabric: fabric.slug }}>
              {fabric.name}
            </Link>
          </li>
        ))}
        {heroWords.map((word) => (
          <li key={word.text} style={spotStyle(word)}>
            {word.text}
          </li>
        ))}
      </ul>

      <span className="gg-hero-ed-mid gg-hero-ed-mid--left">
        Sustainable Fashion
      </span>
      <span className="gg-hero-ed-mid gg-hero-ed-mid--right">
        Wear more. Waste less.
      </span>

      <span className="gg-hero-ed-brand">GREATERGOOD ECO</span>
      <Link to="/shop" className="gg-hero-ed-cta">
        <span>Explore Collection</span>
        <span>&amp; Private Label</span>
        <span>Made in India — 2026</span>
      </Link>
      <span className="gg-hero-ed-number">01</span>
    </div>
  );
}

/* =========================================================
   CERTIFICATIONS — three-card fanned carousel
========================================================= */
function getCardOffset(index, active, total) {
  let offset = (index - active + total) % total;
  if (offset > total / 2) offset -= total;
  return offset;
}

function CertificationCarousel({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = items.length;
  const active = activeIndex % total;

  const move = (step) =>
    setActiveIndex((current) => (current + step + total) % total);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) > 40) move(distance > 0 ? -1 : 1);
  };

  const pad = (value) => String(value).padStart(2, "0");

  return (
    <div
      className="gg-cdeck"
      role="group"
      aria-roledescription="carousel"
      aria-label="Certifications"
      onKeyDown={handleKeyDown}
    >
      <div
        className="gg-cdeck-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {items.map((certification, index) => {
          const offset = getCardOffset(index, active, total);
          const isActive = offset === 0;
          const position = isActive
            ? "center"
            : offset === -1
              ? "left"
              : offset === 1
                ? "right"
                : offset < 0
                  ? "hidden-left"
                  : "hidden-right";
          const isSide = position === "left" || position === "right";

          return (
            <article
              key={certification.slug}
              className={`gg-cdeck-card gg-cdeck-card--${position}`}
              aria-hidden={isActive ? undefined : true}
            >
              <div className="gg-cdeck-top">
                <h3>{certification.code}</h3>
                <span className="gg-cdeck-shield" aria-hidden="true">
                  <ShieldCheck size={20} />
                </span>
              </div>
              <span className="gg-cdeck-scope">{certification.pillar}</span>
              <p className="gg-cdeck-desc">{certification.shortDesc}</p>
              <Link
                to="/certifications/$slug"
                params={{ slug: certification.slug }}
                className="gg-cdeck-read"
                tabIndex={isActive ? undefined : -1}
                aria-label={`Read standard: ${certification.code}`}
              >
                Read standard <ArrowUpRight size={15} aria-hidden="true" />
              </Link>

              {isSide ? (
                <button
                  type="button"
                  className="gg-cdeck-select"
                  tabIndex={-1}
                  onClick={() => setActiveIndex(index)}
                />
              ) : null}
            </article>
          );
        })}
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            className="gg-cdeck-arrow gg-cdeck-arrow--prev"
            aria-label="Previous certification"
            onClick={() => move(-1)}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="gg-cdeck-arrow gg-cdeck-arrow--next"
            aria-label="Next certification"
            onClick={() => move(1)}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      ) : null}

      {total > 1 ? (
        <ul className="gg-cdeck-chips">
          {items.map((certification, index) => (
            <li key={certification.slug}>
              <button
                type="button"
                aria-current={index === active ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              >
                {certification.code}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {items[active]?.code}, {active + 1} of {total}
      </p>
    </div>
  );
}

export function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");
  const [instagramMarqueePaused, setInstagramMarqueePaused] = useState(false);
  const [instagramPosts, setInstagramPosts] = useState(homeInstagramPosts);
  const fetchInstagramFeed = useServerFn(getInstagramFeed);

  const instagramSocial = Array.isArray(siteConfig?.social)
    ? siteConfig.social.find((social) => social?.id === "instagram")
    : undefined;
  const instagramHref =
    typeof instagramSocial?.href === "string" && instagramSocial.href.trim()
      ? instagramSocial.href
      : null;

  const quickReads = safeArticles.slice(0, 3);
  const validInstagramPosts = instagramPosts.slice(0, 5).flatMap((post) => {
    const postUrl =
      typeof post.link === "string" &&
      /^https:\/\/(www\.)?instagram\.com\/(p|reel|tv)\/[\w-]+\/?$/.test(
        post.link,
      )
        ? post.link
        : null;
    if (!postUrl) return [];

    const postDate = post.timestamp ? new Date(post.timestamp) : null;
    const dateLabel =
      postDate && !Number.isNaN(postDate.getTime())
        ? new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          }).format(postDate)
        : "Recent post";

    return [
      {
        key: post.id || postUrl,
        postUrl,
        embedUrl: `${postUrl.replace(/\/+$/, "")}/embed/`,
        dateLabel,
      },
    ];
  });

  useEffect(() => {
    let active = true;

    fetchInstagramFeed()
      .then((posts) => {
        if (active && Array.isArray(posts)) setInstagramPosts(posts.slice(0, 5));
      })
      .catch((error) => {
        console.warn("Unable to refresh the Instagram feed.", error);
      });

    return () => {
      active = false;
    };
  }, [fetchInstagramFeed]);

  const heroDesktopImage = homeBanner?.desktopImage || "";
  const heroMobileImage = homeBanner?.mobileImage || "";
  const missionImage =
    safeProducts.find((product) => typeof product?.images?.[0] === "string")
      ?.images?.[0] || safeValueCards[0]?.image;

  // Banner height = screen height minus everything above it.
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const measure = () => {
      // The navbar shrinks on scroll, so only measure at the top of the page.
      if (window.scrollY > 8) return;
      const offset = hero.getBoundingClientRect().top + window.scrollY;
      hero.style.setProperty("--gg-hero-offset", `${Math.round(offset)}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    document
      .querySelectorAll(".gg-announcement, .gg-navbar")
      .forEach((element) => observer.observe(element));
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const handleNewsletter = async (event) => {
    event.preventDefault();
    if (newsletterStatus === "sending") return;

    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return;

    // Show success only when the server has really accepted the email.
    if (!siteConfig.contactEndpoint) {
      setNewsletterStatus("error");
      return;
    }

    setNewsletterStatus("sending");
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, source: "greatergoodeco-newsletter" }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setNewsletterStatus("success");
      setNewsletterEmail("");
    } catch {
      setNewsletterStatus("error");
    }
  };

  return (
    <div className="gg-paper-texture gg-home-page">
      <ContactPopup />
      {/* 1. HERO — image with optional editorial text. */}
      <section
        ref={heroRef}
        className="gg-home-hero gg-home-hero--image-only"
        aria-label="Greatergood campaign"
      >
        <div className="gg-home-hero-media" aria-hidden="true">
          {heroDesktopImage ? (
            <picture>
              {heroMobileImage ? (
                <source
                  media="(max-width: 767px)"
                  srcSet={heroMobileImage}
                />
              ) : null}
              <img
                src={heroDesktopImage}
                alt=""
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          ) : null}
        </div>
        <h1 className="sr-only">
          Sustainable Fashion &amp; Ethical Private Label Manufacturing from India
        </h1>
        {SHOW_HERO_TEXT ? <HeroEditorial fabrics={homeShopFabrics} /> : null}
      </section>
{/* 2. SHOP CATEGORIES — single-row continuous marquee. */}
<section
  className="gg-section gg-home-collection"
  aria-labelledby="gg-home-categories-title"
>
  <div className="gg-container">

    {/* Section heading */}
    <div className="gg-section-heading gg-section-heading--split">
      <div>
        <span className="gg-eyebrow">The Collection</span>

        <h2
          className="gg-section-title"
          id="gg-home-categories-title"
        >
          Shop by Category
        </h2>
      </div>

      <Link to="/shop" className="gg-editorial-link">
        {homeProductShowcase?.title || "Explore the collection"}{" "}
        <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>

    {/* Single-row category marquee */}
    {categoryMarqueeProducts.length > 0 ? (
      <div
        className="gg-home-category-marquee gg-home-category-marquee--single"
        role="group"
        aria-label="Browse product categories"
      >
        <div className="gg-home-marquee-row gg-home-marquee-row--single">

          <div className="gg-home-marquee-track gg-home-marquee-track--single">

            {/* Original category items */}
            <div className="gg-home-marquee-group">
              {renderCategoryMarqueeItems(
                categoryMarqueeProducts,
                "single",
                false,
                categoryMarqueeProducts.length,
              )}
            </div>

            {/* Duplicate group for seamless scrolling */}
            <div
              className="gg-home-marquee-group gg-home-marquee-group--duplicate"
              aria-hidden="true"
            >
              {renderCategoryMarqueeItems(
                categoryMarqueeProducts,
                "single-copy",
                true,
                categoryMarqueeProducts.length,
              )}
            </div>

          </div>
        </div>
      </div>
    ) : (
      <p className="gg-home-empty-state">
        New collection categories are coming soon.
      </p>
    )}

  </div>
</section>
      {/* Supporting collection discovery: fabrics remain close to Shop. */}
      <section
        className="gg-home-fabric-section"
        aria-labelledby="gg-home-fabric-title"
      >
        <div className="gg-container">
          <div className="gg-fabric-heading">
            <span className="gg-eyebrow">Material Matters</span>
            <h2 className="gg-section-title" id="gg-home-fabric-title">
              {homeFabricGuide?.title || "Explore by Fabric"}
            </h2>
          </div>

          {homeShopFabrics.length > 0 ? (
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
                    <img
                      src={fabric.heroImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="gg-home-fabric-name">{fabric.name}</span>
                  <span className="gg-home-fabric-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="gg-home-empty-state">
              Fabric details will be available soon.
            </p>
          )}
        </div>
      </section>

      {/* 3. SUSTAINABILITY AND CERTIFICATIONS */}
      <section
        className="gg-section gg-cdeck-section"
        aria-labelledby="gg-home-certs-title"
      >
        <div className="gg-container">
          <div className="gg-cdeck-heading">
            <h2 className="gg-section-title" id="gg-home-certs-title">
              Sustainability, with the details in view.
            </h2>
            <p className="gg-serif-body">
              Explore the certifications and standards connected to our
              materials and manufacturing. Each one has a purpose, a scope and
              details worth understanding.
            </p>
          </div>

          {safeCertifications.length > 0 ? (
            <CertificationCarousel items={safeCertifications} />
          ) : (
            <p className="gg-home-empty-state gg-home-empty-state--light">
              Certification details will be available soon.
            </p>
          )}

          <div className="gg-cdeck-footer">
            <Link
              to="/certifications"
              className="gg-editorial-link gg-editorial-link--light"
            >
              Explore certifications{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY GREATERGOOD / MISSION — separate from the values grid. */}
      <section
        className="gg-section gg-mission-section"
        aria-labelledby="gg-home-mission-title"
      >
        <div className="gg-container gg-mission-layout">
          <div className="gg-mission-copy">
            <span className="gg-eyebrow">Why Greatergood</span>
            <h2 className="gg-section-title" id="gg-home-mission-title">
              A more considered way to make and wear.
            </h2>
            <p className="gg-serif-body">
              We believe the story of a piece goes beyond how it looks. It is
              shaped by the materials chosen, the hands and processes behind
              it, and the thought given to the details. Greatergood brings
              those parts of the story together through considered design and
              a closer look at how things are made.
            </p>
            <Link to="/about" className="gg-editorial-link">
              Discover our story <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {missionImage ? (
            <figure className="gg-mission-image">
              <img
                src={missionImage}
                alt="A detail from the Greatergood collection"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Designed with intention. Made to be considered.
              </figcaption>
            </figure>
          ) : (
            <div
              className="gg-mission-image gg-mission-image--placeholder"
              aria-hidden="true"
            />
          )}
        </div>
      </section>

      {/* 6. JOURNAL */}
      <section
        className="gg-section gg-journal-section"
        aria-labelledby="gg-home-journal-title"
      >
        <div className="gg-container">
          <div className="gg-section-heading gg-section-heading--split">
            <div>
              <span className="gg-eyebrow">Notes, ideas & perspectives</span>
              <h2 className="gg-section-title" id="gg-home-journal-title">
                From the greatergood Journal
              </h2>
            </div>
            <Link to="/journal" className="gg-editorial-link">
              Explore the journal <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {quickReads.length > 0 ? (
            <div className="gg-journal-home-grid">
              {quickReads.map((post, index) => (
                <Link
                  key={post.slug}
                  to="/journal/$slug"
                  params={{ slug: post.slug }}
                  className={`gg-journal-card gg-journal-card--${index + 1}`}
                >
                  <span className="gg-journal-thumb">
                    <img
                      src={post.image}
                      alt={post.title || ""}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="gg-journal-image-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                  <span className="gg-journal-kicker">
                    {[post.category, post.date].filter(Boolean).join(" · ")}
                  </span>
                  <span className="gg-journal-title">{post.title}</span>
                  {post.excerpt ? (
                    <span className="gg-journal-excerpt">{post.excerpt}</span>
                  ) : null}
                </Link>
              ))}
            </div>
          ) : (
            <p className="gg-home-empty-state">
              Journal stories are coming soon.
            </p>
          )}
        </div>
      </section>

      {/* 7. SOCIAL + NEWSLETTER — grouped as in the homepage brief. */}
      <section
        className="gg-section gg-community-section"
        aria-labelledby="gg-home-community-title"
      >
        <div className="gg-container">
          <div className="gg-community-heading">
            <div>
              <span className="gg-eyebrow">
                {homeInstagramFeed?.eyebrow || "A closer look"}
              </span>
              <h2 className="gg-section-title" id="gg-home-community-title">
                {homeInstagramFeed?.title || "Follow the greatergood journey"}
              </h2>
            </div>
            <div className="gg-community-actions">
              {validInstagramPosts.length > 0 ? (
                <button
                  className="gg-instagram-motion-toggle"
                  type="button"
                  aria-label={
                    instagramMarqueePaused
                      ? "Resume Instagram posts"
                      : "Pause Instagram posts"
                  }
                  aria-pressed={instagramMarqueePaused}
                  onClick={() =>
                    setInstagramMarqueePaused((paused) => !paused)
                  }
                >
                  {instagramMarqueePaused ? (
                    <Play size={15} aria-hidden="true" />
                  ) : (
                    <Pause size={15} aria-hidden="true" />
                  )}
                  <span>{instagramMarqueePaused ? "Play" : "Pause"}</span>
                </button>
              ) : null}
              {instagramHref ? (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gg-editorial-link"
                >
                  {homeInstagramFeed?.ctaLabel || "Follow on Instagram"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {validInstagramPosts.length > 0 ? (
            <div
              className={`gg-instagram-grid${instagramMarqueePaused ? " is-paused" : ""}`}
              role="region"
              aria-label="Latest five Instagram posts, scrolling horizontally"
              tabIndex={0}
            >
              <div className="gg-instagram-track">
                {[false, true].map((isDuplicate) => (
                  <div
                    className="gg-instagram-group"
                    aria-hidden={isDuplicate}
                    key={isDuplicate ? "duplicate" : "original"}
                  >
                    {validInstagramPosts.map((post) => (
                      <article
                        className="gg-instagram-card"
                        key={`${post.key}-${isDuplicate ? "duplicate" : "original"}`}
                      >
                        <div className="gg-instagram-card-embed">
                          <iframe
                            src={post.embedUrl}
                            title={`Greatergood Instagram post from ${post.dateLabel}`}
                            loading="lazy"
                            scrolling="no"
                            tabIndex={isDuplicate ? -1 : undefined}
                            referrerPolicy="strict-origin-when-cross-origin"
                            allow="encrypted-media; picture-in-picture; web-share"
                          />
                        </div>
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="gg-newsletter-box">
            <div className="gg-newsletter-copy">
              <span className="gg-eyebrow">Letters from greatergood</span>
              <h3>Thoughtful updates, occasionally.</h3>
              <p className="gg-serif-body">
                Get collection news, material stories and journal notes in your inbox.
              </p>
            </div>

            <div className="gg-newsletter-form-wrap">
              {newsletterStatus === "success" ? (
                <div
                  className="gg-newsletter-success"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={22} aria-hidden="true" />
                  <div>
                    <strong>Thank you.</strong>
                    <span>You are on our list.</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="gg-newsletter-form">
                  <label htmlFor="gg-home-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="gg-home-newsletter-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="Your email address"
                    value={newsletterEmail}
                    onChange={(event) => setNewsletterEmail(event.target.value)}
                    className="gg-newsletter-input"
                  />
                  <button type="submit" className="gg-newsletter-submit">
                    Sign up <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
              {newsletterStatus === "error" ? (
                <p className="gg-newsletter-note" role="alert">
                  We could not sign you up just now. Please email{" "}
                  <a href={`mailto:${siteConfig.contactEmail}?subject=Newsletter signup`}>
                    {siteConfig.contactEmail}
                  </a>
                  .
                </p>
              ) : (
                <p className="gg-newsletter-note">
                  No noise. Just considered updates.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}