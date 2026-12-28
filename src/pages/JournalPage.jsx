import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { journalArticles } from "@/data/journal";

const JOURNAL_CATEGORIES = [
  "All",
  "Sourcing & Trade",
  "Material Craft",
  "Conscious Living",
];

export function JournalPage() {
  const [catFilter, setCatFilter] = useState("All");

  const filteredArticles = useMemo(() => {
    if (catFilter === "All") return journalArticles;

    return journalArticles.filter((article) => article.category === catFilter);
  }, [catFilter]);

  const articleCount = filteredArticles.length;

  return (
    <main className="gg-paper-texture gg-journal-page">
      {/* Compact editorial heading, inspired by the H&M listing structure. */}
      <section className="gg-journal-hero" aria-labelledby="gg-journal-heading">
        <div className="gg-container">
          <div className="gg-journal-heading-row">
            <div className="gg-journal-heading-copy">
              <span className="gg-eyebrow">Sustainable Fashion Insights</span>
              <h1 id="gg-journal-heading" className="gg-journal-page-title">
                The greatergood Journal
              </h1>
              <p className="gg-journal-description">
                Field notes on plant-based textiles, GOTS &amp; GRS certification
                verification, handloom heritage, and building slow-fashion brands
                without greenwashing.
              </p>
            </div>

            <p className="gg-journal-count" aria-live="polite">
              {articleCount} {articleCount === 1 ? "article" : "articles"}
            </p>
          </div>

          <nav className="gg-journal-filter-bar" aria-label="Filter journal articles">
            {JOURNAL_CATEGORIES.map((category) => {
              const isActive = catFilter === category;

              return (
                <button
                  key={category}
                  type="button"
                  className="gg-filter-pill"
                  data-active={isActive ? "true" : "false"}
                  aria-pressed={isActive}
                  onClick={() => setCatFilter(category)}
                >
                  {category}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Flat, image-led article grid. */}
      <section className="gg-journal-listing" aria-label="Journal articles">
        <div className="gg-container">
          {filteredArticles.length > 0 ? (
            <div className="gg-journal-grid">
              {filteredArticles.map((post) => (
                <Link
                  key={post.slug}
                  to="/journal/$slug"
                  params={{ slug: post.slug }}
                  className="gg-journal-card"
                >
                  <div className="gg-journal-thumb">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="gg-journal-card-copy">
                    <span className="gg-journal-kicker">
                      <span>{post.category}</span>
                      <span className="gg-journal-meta-dot" aria-hidden="true">
                        ·
                      </span>
                      <span>{post.date}</span>
                      <span className="gg-journal-meta-dot" aria-hidden="true">
                        ·
                      </span>
                      <span>{post.readTime}</span>
                    </span>

                    <h2 className="gg-journal-title">{post.title}</h2>
                    <p className="gg-journal-excerpt">{post.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="gg-journal-empty" role="status">
              <h2>No articles in this category yet.</h2>
              <p>Choose another topic to explore the greatergood Journal.</p>
              <button
                type="button"
                className="gg-journal-reset"
                onClick={() => setCatFilter("All")}
              >
                View all articles
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
