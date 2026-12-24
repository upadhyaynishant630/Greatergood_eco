import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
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
const buildCategoryMarqueeItems = (items, minimumItems = 8) => {
  if (!Array.isArray(items) || items.length === 0) return [];

  const itemCount = Math.max(items.length, minimumItems);

  return Array.from(
    { length: itemCount },
    (_, index) => items[index % items.length],
  );
};

const categoryMarqueeSplitIndex = Math.ceil(homeCategoryProducts.length / 2);
const topCategoryMarqueeSource = homeCategoryProducts.slice(
  0,
  categoryMarqueeSplitIndex,
);
const bottomCategoryMarqueeSource = homeCategoryProducts.slice(
  categoryMarqueeSplitIndex,
);
const bottomCategoryMarqueeBase =
  bottomCategoryMarqueeSource.length > 0
    ? bottomCategoryMarqueeSource
    : topCategoryMarqueeSource;

const topCategoryMarqueeProducts = buildCategoryMarqueeItems(
  topCategoryMarqueeSource,
);
const bottomCategoryMarqueeProducts = buildCategoryMarqueeItems(
  bottomCategoryMarqueeBase,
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

export function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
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

  const handleNewsletter = (event) => {
    event.preventDefault();

    const email = newsletterEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (!isValidEmail) return;

    // Front-end confirmation only. Connect this handler to your newsletter
    // provider/API before launch so submissions are actually stored.
    setNewsletterSubmitted(true);
    setNewsletterEmail("");
  };

  return (
    <main className="gg-paper-texture gg-home-page">
      {/* 1. IMAGE-ONLY HERO — the client explicitly requested no banner text. */}
      <section
        className="gg-home-hero gg-home-hero--image-only"
        aria-label="Greatergood campaign image"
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
      </section>

      {/* 2. SHOP CATEGORIES — two-row continuous marquee. */}
      <section
        className="gg-section gg-home-collection"
        aria-labelledby="gg-home-categories-title"
      >
        <div className="gg-container">
          <div className="gg-section-heading gg-section-heading--split">
            <div>
              <span className="gg-eyebrow">The Collection</span>
              <h2 className="gg-section-title" id="gg-home-categories-title">
                Shop by Category
              </h2>
            </div>
            <Link to="/shop" className="gg-editorial-link">
              {homeProductShowcase?.title || "Explore the collection"}{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {homeCategoryProducts.length > 0 ? (
            <div
              className="gg-home-category-marquee"
              role="group"
              aria-label="Browse product categories"
            >
              {/* Upper row: moves from left to right. */}
              <div className="gg-home-marquee-row gg-home-marquee-row--right">
                <div className="gg-home-marquee-track gg-home-marquee-track--right">
                  <div className="gg-home-marquee-group">
                    {renderCategoryMarqueeItems(
                      topCategoryMarqueeProducts,
                      "top",
                      false,
                      topCategoryMarqueeSource.length,
                    )}
                  </div>

                  <div
                    className="gg-home-marquee-group gg-home-marquee-group--duplicate"
                    aria-hidden="true"
                  >
                    {renderCategoryMarqueeItems(
                      topCategoryMarqueeProducts,
                      "top-copy",
                      true,
                      topCategoryMarqueeSource.length,
                    )}
                  </div>
                </div>
              </div>

              {/* Lower row: moves from right to left. */}
              <div className="gg-home-marquee-row gg-home-marquee-row--left">
                <div className="gg-home-marquee-track gg-home-marquee-track--left">
                  <div className="gg-home-marquee-group">
                    {renderCategoryMarqueeItems(
                      bottomCategoryMarqueeProducts,
                      "bottom",
                      false,
                      bottomCategoryMarqueeBase.length,
                    )}
                  </div>

                  <div
                    className="gg-home-marquee-group gg-home-marquee-group--duplicate"
                    aria-hidden="true"
                  >
                    {renderCategoryMarqueeItems(
                      bottomCategoryMarqueeProducts,
                      "bottom-copy",
                      true,
                      bottomCategoryMarqueeBase.length,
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
        className="gg-section gg-certs-band"
        aria-labelledby="gg-home-certs-title"
      >
        <div className="gg-container">
          <div className="gg-certs-intro">
            <div className="gg-certs-copy">
              <span className="gg-eyebrow gg-eyebrow--light">
                A considered standard
              </span>
              <h2 className="gg-section-title" id="gg-home-certs-title">
                Sustainability, with the details in view.
              </h2>
              <p className="gg-serif-body">
                Explore the certifications and standards connected to our
                materials and manufacturing. Each one has a purpose, a scope
                and details worth understanding.
              </p>
            </div>
            <Link
              to="/certifications"
              className="gg-editorial-link gg-editorial-link--light"
            >
              Explore certifications <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {safeCertifications.length > 0 ? (
            <div className="gg-certs-grid">
              {safeCertifications.map((certification) => (
                <Link
                  key={certification.slug}
                  to="/certifications/$slug"
                  params={{ slug: certification.slug }}
                  className="gg-cert-card"
                >
                  <span className="gg-cert-card-top">
                    <span className="gg-cert-code">{certification.code}</span>
                    <ShieldCheck size={19} aria-hidden="true" />
                  </span>
                  <span className="gg-cert-scope">{certification.pillar}</span>
                  <span className="gg-cert-description">
                    {certification.shortDesc}
                  </span>
                  <span className="gg-cert-read">
                    Read standard <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="gg-home-empty-state gg-home-empty-state--light">
              Certification details will be available soon.
            </p>
          )}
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
              {newsletterSubmitted ? (
                <div
                  className="gg-newsletter-success"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={22} aria-hidden="true" />
                  <div>
                    <strong>Thank you.</strong>
                    <span>
                      The form interaction is working. Connect your newsletter
                      service to receive and store subscriptions.
                    </span>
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
              <p className="gg-newsletter-note">
                No noise. Just considered updates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
