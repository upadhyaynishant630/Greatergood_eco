import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getArticleBySlug, journalArticles } from "@/data/journal";

export function JournalDetailPage({ slug }) {
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="gg-container gg-section" style={{ textAlign: "center" }}>
        <h1 className="gg-section-title">Article Not Found</h1>
        <Link to="/journal" className="gg-btn gg-btn-primary" style={{ marginTop: "1.25rem" }}>
          Back to Journal
        </Link>
      </div>
    );
  }

  const related = journalArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="gg-paper-texture">
      <div className="gg-container" style={{ paddingBlock: "clamp(2rem, 5vw, 4rem)" }}>
        <Link
          to="/journal"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            fontSize: "0.74rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--gg-muted)",
            textDecoration: "none",
            marginBottom: "1.5rem",
          }}
        >
          <ArrowLeft size={14} /> All Journal Stories
        </Link>

        <header style={{ maxWidth: "820px", marginInline: "auto", textAlign: "center" }}>
          <span className="gg-eyebrow">
            {article.category} • {article.date} • {article.readTime}
          </span>
          <h1 className="gg-display-title" style={{ marginTop: "0.65rem" }}>
            {article.title}
          </h1>
          <p
            className="gg-serif-body"
            style={{ marginTop: "1rem", color: "var(--gg-muted)" }}
          >
            {article.excerpt}
          </p>
        </header>

        <div
          style={{
            maxWidth: "920px",
            margin: "2.25rem auto",
            border: "1px solid var(--gg-border-strong)",
            overflow: "hidden",
          }}
        >
          <img
            src={article.image}
            alt={article.title}
            style={{ width: "100%", maxHeight: "520px", objectFit: "cover", display: "block" }}
          />
        </div>

        <article className="gg-article-body">
          {article.blocks.map((blk, idx) =>
            blk.type === "heading" ? (
              <h2 key={idx}>{blk.text}</h2>
            ) : (
              <p key={idx} style={{ marginBottom: "1.15rem" }}>
                {blk.text}
              </p>
            )
          )}
        </article>

        <section
          style={{
            marginTop: "4.5rem",
            paddingTop: "3rem",
            borderTop: "1px solid var(--gg-border-strong)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.75rem",
            }}
          >
            <h2 className="gg-section-title">Continue Reading</h2>
            <Link to="/journal" className="gg-btn gg-btn-outline">
              All Stories <ArrowRight size={14} />
            </Link>
          </div>

          <div className="gg-journal-home-grid" style={{ marginTop: 0 }}>
            {related.map((post) => (
              <Link
                key={post.slug}
                to="/journal/$slug"
                params={{ slug: post.slug }}
                className="gg-journal-card"
              >
                <div className="gg-journal-thumb" style={{ aspectRatio: "16 / 10" }}>
                  <img src={post.image} alt={post.title} loading="lazy" />
                </div>
                <span className="gg-journal-kicker">
                  {post.category} • {post.date}
                </span>
                <h3 className="gg-journal-title">{post.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
