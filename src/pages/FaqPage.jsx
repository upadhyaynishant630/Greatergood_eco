import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ArrowRight } from "lucide-react";
import { faqCategories, faqsList } from "@/data/faq";

/**
 * FAQ Page matching contact us + faq/faq questions.docx & faq questions/image1.jpg:
 * - Botanical olive-moss textured surface with crisp hairline dividers
 * - All 43 wholesale, MOQ, pricing, certification, shipping, and media questions
 * - Live search + category filter
 */
export function FaqPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqsList.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (q) {
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, search]);

  return (
    <div className="gg-faq-surface surface-dark">
      <div className="gg-container gg-faq-container">
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <span className="gg-eyebrow">Wholesale &amp; Sustainability Desk</span>
          <h1
            className="gg-display-title"
            style={{ marginTop: "0.55rem", color: "var(--gg-cream-soft)" }}
          >
            FAQ
          </h1>
          <p
            className="gg-serif-body"
            style={{
              maxWidth: "56ch",
              margin: "0.85rem auto 0",
              color: "rgba(241, 239, 231, 0.85)",
            }}
          >
            {faqsList.length} verified answers covering wholesale MOQs, FOB/EXW
            incoterms, GOTS/SMETA audits, international shipping, and fabric care.
          </p>
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions (e.g., MOQ, FOB, GOTS, shipping, samples)..."
          aria-label="Search FAQs"
          className="gg-faq-search"
        />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginTop: "1.25rem",
          }}
        >
          {faqCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setOpenIndex(0);
              }}
              style={{
                padding: "0.4rem 0.9rem",
                borderRadius: "999px",
                border: "1px solid rgba(241, 239, 231, 0.36)",
                background:
                  category === cat ? "var(--gg-cream)" : "transparent",
                color:
                  category === cat ? "var(--gg-garden)" : "var(--gg-cream)",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gg-faq-list">
          {filtered.length === 0 ? (
            <p style={{ paddingBlock: "2rem", textAlign: "center" }}>
              No matching questions found. Please contact us directly below.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="gg-faq-row">
                  <button
                    type="button"
                    className="gg-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={16}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? "rotate(180deg)" : "none",
                        transition: "transform 200ms ease",
                      }}
                    />
                  </button>
                  {isOpen && <div className="gg-faq-answer">{item.answer}</div>}
                </div>
              );
            })
          )}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link to="/contact" className="gg-btn gg-btn-outline-light">
            Still Have Questions? Message Our Team <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
