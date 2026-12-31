import { Link } from "@tanstack/react-router";
import { ArrowLeft, Feather, Leaf, Recycle, Sprout } from "lucide-react";

import { fabricPageCopy, fabricsList, getFabricBySlug } from "@/data/fabrics";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { IconStory, PhotoHero, RoundPair, StoryLink, Swatches } from "@/components/story/Story";

const SECTION_ICONS = [Sprout, Feather, Leaf, Recycle];

/**
 * One page per fabric: landscape hero, round photo pair, icon story,
 * swatches, numbers, products and the other fabrics.
 */
export function FabricDetailPage({ slug }) {
  const fabric = getFabricBySlug(slug);

  if (!fabric) {
    return (
      <div className="gg-container gg-section" style={{ textAlign: "center" }}>
        <h1 className="gg-section-title">Fabric Dossier Not Found</h1>
        <Link to="/fabrics" className="gg-btn gg-btn-primary" style={{ marginTop: "1.25rem" }}>
          All Sustainable Fabrics
        </Link>
      </div>
    );
  }

  const matching = products.filter((p) => p.fabricKey === fabric.slug);
  const photos = [fabric.heroImage, ...fabric.gallery];
  const videos = fabric.videos ?? [];
  const swatches = photos.map((image, i) => ({ image, video: videos[i], label: fabric.name }));

  return (
    <div className="gg-st">
      <PhotoHero
        image={fabric.heroImage}
        alt={`${fabric.name} fabric`}
        eyebrow={fabric.subtitle}
        title={`${fabricPageCopy.heroPrefix} ${fabric.name}`}
        lead={fabric.tagline}
      >
        <Link to="/fabrics" className="gg-st-back">
          <ArrowLeft size={14} aria-hidden="true" /> {fabricPageCopy.back}
        </Link>
      </PhotoHero>

      <section className="gg-st-block gg-st-center">
        <div className="gg-st-wrap">
          <h2 className="gg-st-heading">{`${fabric.name} ${fabricPageCopy.introSuffix}`}</h2>
          <RoundPair images={fabric.gallery.length > 1 ? fabric.gallery : photos} alt={fabric.name} />
          <p className="gg-st-lead">{fabric.overview}</p>
        </div>
      </section>

      <IconStory
        image={fabric.gallery[0] ?? fabric.heroImage}
        title={fabricPageCopy.storyTitle}
        items={fabric.sections.map((sec, i) => ({
          icon: SECTION_ICONS[i % SECTION_ICONS.length],
          title: sec.title,
          bullets: sec.bullets,
        }))}
      />

      <Swatches title={`${fabric.name} ${fabricPageCopy.swatchTitle}`} items={swatches} />

      <section className="gg-st-numbers" aria-label={fabricPageCopy.numbersTitle}>
        <div className="gg-st-wrap">
          <h2 className="gg-st-heading">{fabricPageCopy.numbersTitle}</h2>
          <dl>
            {fabric.keyMetrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="gg-st-block">
        <div className="gg-st-wrap">
          <div className="gg-st-row">
            <h2 className="gg-st-heading">{`${fabricPageCopy.productsTitle} ${fabric.name}`}</h2>
            <StoryLink to="/shop" search={{ fabric: fabric.slug }}>
              {fabricPageCopy.shopLink}
            </StoryLink>
          </div>

          {matching.length > 0 ? (
            <div className="gg-st-products">
              {matching.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="gg-st-empty">
              <p>
                {fabric.name} is available for custom Private Label &amp; White Label collections
                (500 pcs / style MOQ).
              </p>
              <StoryLink to="/private-label">Request {fabric.name} Swatches</StoryLink>
            </div>
          )}
        </div>
      </section>

      <nav className="gg-st-block gg-st-tint" aria-label={fabricPageCopy.othersTitle}>
        <div className="gg-st-wrap">
          <h2 className="gg-st-heading">{fabricPageCopy.othersTitle}</h2>
          <ul className="gg-st-arches">
            {fabricsList.map((f) => (
              <li key={f.slug}>
                <Link
                  to="/fabrics/$slug"
                  params={{ slug: f.slug }}
                  aria-current={f.slug === fabric.slug ? "page" : undefined}
                >
                  <span className="gg-st-arch">
                    <img src={f.heroImage} alt="" loading="lazy" />
                  </span>
                  <span>{f.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
