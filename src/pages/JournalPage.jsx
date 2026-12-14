import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { journalArticles } from "@/data/journal";

/**
 * Journal / Blog Page matching journal/blog.docx & journal/blog/image1.jpg:
 * - "every blog" (all 14 authentic essays)
 * - Staggered 4-column editorial masonry layout with serif italic headlines
 */
export function JournalPage() {
  const [catFilter, setCatFilter] = useState("All");
  const categories = ["All", "Sourcing & Trade", "Material Craft", "Conscious Living"];

  const filtered = useMemo(() => {
    if (catFilter === "All") return journalArticles;
    return journalArticles.filter((a) => a.category === catFilter);
  }, [catFilter]);

  return (
    <div className="gg-paper-texture">
      <section className="gg-editorial-hero">
        <div className="gg-container">
          <span className="gg-eyebrow">Sustainable Fashion Insights</span>
          <h1 className="gg-display-title" style={{ marginTop: "0.55rem" }}>
            The greatergood Journal
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "60ch",
              margin: "1rem auto 0",
              color: "var(--gg-muted)",
            }}
          >
            Field notes on plant-based textiles, GOTS &amp; GRS certification verification,
            handloom heritage, and building slow-fashion brands without greenwashing.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0.55rem",
              marginTop: "2rem",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className="gg-filter-pill"
                data-active={catFilter === cat ? "true" : "false"}
                onClick={() => setCatFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="gg-section">
        <div className="gg-container">
          <div className="gg-journal-grid">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                to="/journal/$slug"
                params={{ slug: post.slug }}
                className="gg-journal-card"
              >
                <div className="gg-journal-thumb">
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <span className="gg-journal-kicker">
                  {post.category} • {post.date} • {post.readTime}
                </span>
                <h2 className="gg-journal-title">{post.title}</h2>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "0.98rem",
                    color: "var(--gg-muted)",
                    lineHeight: 1.55,
                    marginTop: "0.35rem",
                  }}
                >
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
