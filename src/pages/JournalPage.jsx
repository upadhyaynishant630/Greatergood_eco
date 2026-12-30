import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";

import { journalArticles } from "@/data/journal";
import { siteConfig } from "@/data/site";

const CATEGORIES = ["Sourcing & Trade", "Material Craft", "Conscious Living", "All"];

const byNewest = [...journalArticles].sort((a, b) => String(b.date).localeCompare(String(a.date)));

/* "2026-11-27" -> "27.11.26" */
const shortDate = (iso = "") => {
  const [year, month, day] = String(iso).slice(0, 10).split("-");
  return day ? `${day}.${month}.${year.slice(2)}` : iso;
};

/* Imported excerpts end in "[…]"; show a normal ellipsis instead. */
const cleanExcerpt = (text = "") => text.replace(/\s*\[(…|\.\.\.)\]\s*$/, "…");

/* Makes the masthead exactly as wide as the page, whatever the font or screen. */
function useFitText() {
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return undefined;

    let cancelled = false;
    const fit = () => {
      if (cancelled) return;
      text.style.fontSize = "100px";
      const width = text.getBoundingClientRect().width;
      if (width) text.style.fontSize = `${(100 * box.clientWidth * 0.995) / width}px`;
    };

    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return [boxRef, textRef];
}

function MagCard({ post, excerpt = true, feature = false, eager = false }) {
  return (
    <Link
      to="/journal/$slug"
      params={{ slug: post.slug }}
      className={feature ? "gg-mag-card gg-mag-card--feature" : "gg-mag-card"}
    >
      <span className="gg-mag-media">
        <img src={post.image} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
      </span>
      <time className="gg-mag-date" dateTime={post.date}>
        {shortDate(post.date)}
      </time>
      <h2 className="gg-mag-title">{post.title}</h2>
      {excerpt ? <p className="gg-mag-excerpt">{cleanExcerpt(post.excerpt)}</p> : null}
    </Link>
  );
}

export function JournalPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mastBox, mastText] = useFitText();

  const needle = query.trim().toLowerCase();
  const isFiltering = category !== "All" || needle !== "";

  const results = useMemo(
    () =>
      byNewest.filter(
        (post) =>
          (category === "All" || post.category === category) &&
          (!needle || `${post.title} ${post.excerpt}`.toLowerCase().includes(needle)),
      ),
    [category, needle],
  );

  const [lead, sideA, sideB, sideC, sideD, ...others] = byNewest;
  const firstRow = others.slice(0, 4);
  const lastRows = others.slice(4);
  const follow = siteConfig.social?.find((item) => item.id === "instagram");

  const toggleSearch = () => {
    if (searchOpen) setQuery("");
    setSearchOpen(!searchOpen);
  };

  const reset = () => {
    setCategory("All");
    setQuery("");
    setSearchOpen(false);
  };

  return (
    <div className="gg-journal-page gg-mag">
      <div className="gg-mag-sheet">
        {/* Top bar */}
        <div className="gg-mag-bar">
          <div className="gg-mag-bar-left">
            {follow ? (
              <a href={follow.href} target="_blank" rel="noopener noreferrer">
                Follow
              </a>
            ) : null}
            <button type="button" aria-expanded={searchOpen} onClick={toggleSearch}>
              Search
            </button>
          </div>

          <nav className="gg-mag-topics" aria-label="Journal topics">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item === "All" ? "All Stories" : item}
              </button>
            ))}
          </nav>

          
        </div>

        {searchOpen ? (
          <form role="search" className="gg-mag-search" onSubmit={(e) => e.preventDefault()}>
            <Search size={16} aria-hidden="true" />
            <label htmlFor="gg-mag-search" className="sr-only">
              Search articles
            </label>
            <input
              id="gg-mag-search"
              type="search"
              placeholder="Search the journal…"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && toggleSearch()}
            />
            <button type="button" aria-label="Close search" onClick={toggleSearch}>
              <X size={16} aria-hidden="true" />
            </button>
          </form>
        ) : null}

        {/* Masthead */}
        <header className="gg-mag-mast" ref={mastBox}>
          <h1 ref={mastText}>Greatergood Journal</h1>
        </header>

        {isFiltering ? (
          <section aria-label="Matching articles">
            <p className="gg-mag-count" aria-live="polite">
              {results.length} {results.length === 1 ? "story" : "stories"}
            </p>

            {results.length ? (
              <div className="gg-mag-row">
                {results.map((post) => (
                  <MagCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="gg-mag-empty" role="status">
                <h2>No stories found.</h2>
                <button type="button" onClick={reset}>
                  View all stories
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Feature block: two small | one large | two small */}
            {lead ? (
              <section className="gg-mag-hero" aria-label="Latest stories">
                <div className="gg-mag-column gg-mag-column--left">
                  {sideA ? <MagCard post={sideA} excerpt={false} eager /> : null}
                  {sideB ? <MagCard post={sideB} excerpt={false} /> : null}
                </div>
                <div className="gg-mag-column gg-mag-column--centre">
                  <MagCard post={lead} feature eager />
                </div>
                <div className="gg-mag-column gg-mag-column--right">
                  {sideC ? <MagCard post={sideC} excerpt={false} eager /> : null}
                  {sideD ? <MagCard post={sideD} excerpt={false} /> : null}
                </div>
              </section>
            ) : null}

            {firstRow.length ? (
              <section className="gg-mag-row" aria-label="More stories">
                {firstRow.map((post) => (
                  <MagCard key={post.slug} post={post} />
                ))}
              </section>
            ) : null}

            <p className="gg-mag-statement">
              Our journal is a collection of field notes on plant-based textiles, GOTS &amp; GRS
              certification verification, handloom heritage, and building slow-fashion brands
              without greenwashing. We write to help brands and readers choose fabrics with proof,
              not just promises.
            </p>

            {lastRows.length ? (
              <section
                className={lastRows.length === 5 ? "gg-mag-row gg-mag-row--five" : "gg-mag-row"}
                aria-label="Earlier stories"
              >
                {lastRows.map((post) => (
                  <MagCard key={post.slug} post={post} />
                ))}
              </section>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}