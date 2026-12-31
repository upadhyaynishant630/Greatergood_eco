import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Plus, Search } from "lucide-react";
import { faqCategories, faqsList } from "@/data/faq";

/* Questions shown before "Show all". Set to Infinity to always show everything. */
const FIRST_VIEW = 6;

/* ---------- Line drawing of fields, trees and a workshop ---------- */

const round = (n) => Math.round(n * 10) / 10;

/* Crop rows that run towards a point on the horizon. */
const FIELD_ROWS = Array.from({ length: 33 }, (_, i) => {
  const endX = -360 + i * 68;
  const startX = 720 + (endX - 720) * 0.16;
  const bend = 720 + (endX - 720) * 0.5 + 34;
  return `M${round(startX)} 214Q${round(bend)} 252 ${round(endX)} 340`;
}).join("");

/* Small leaf marks sitting on the rows. */
const FIELD_PLANTS = Array.from({ length: 150 }, (_, i) => {
  const depth = ((i * 37) % 97) / 97;
  const x = ((i * 211) % 1440) + ((i % 3) - 1) * 5;
  const y = 232 + depth * 92;
  const size = 2 + depth * 5;
  return `M${round(x)} ${round(y)}q${round(-size)} ${round(-size * 0.4)} ${round(-size)} ${round(-size * 1.3)}M${round(x)} ${round(y)}q${round(size)} ${round(-size * 0.4)} ${round(size)} ${round(-size * 1.3)}M${round(x)} ${round(y)}v${round(-size * 1.6)}`;
}).join("");

/* Tall slim trees: [x, ground, height] */
const POPLARS = [
  [66, 206, 92],
  [104, 202, 126],
  [140, 204, 84],
  [214, 196, 138],
  [252, 198, 104],
  [330, 192, 150],
  [372, 196, 96],
  [452, 190, 118],
  [1262, 190, 110],
  [1300, 194, 78],
  [1384, 200, 122],
];

function Poplar({ x, ground, height }) {
  const top = ground - height;
  const half = height * 0.11;
  const branches = [0.3, 0.46, 0.62, 0.76]
    .map((step) => {
      const y = top + height * step;
      return `M${x} ${round(y + 9)}l${round(-half * 0.6)} -9M${x} ${round(y + 9)}l${round(half * 0.6)} -9`;
    })
    .join("");

  return (
    <g>
      <path
        d={`M${x} ${top}C${round(x + half * 1.3)} ${round(top + height * 0.3)} ${round(x + half * 1.2)} ${round(ground - height * 0.16)} ${x} ${ground - 8}C${round(x - half * 1.2)} ${round(ground - height * 0.16)} ${round(x - half * 1.3)} ${round(top + height * 0.3)} ${x} ${top}Z`}
      />
      <path d={`M${x} ${ground + 4}V${round(top + 12)}${branches}`} />
    </g>
  );
}

function Landscape() {
  return (
    <svg
      className="gg-faqx-landscape"
      viewBox="0 0 1440 330"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      {/* hills */}
      <path d="M0 168C150 120 280 150 420 162S650 108 820 140 1100 176 1220 138 1380 128 1440 150" />
      <path d="M0 196C180 172 300 214 520 194S820 172 980 190 1260 214 1440 184" />
      <path d="M0 214C240 200 420 224 720 214S1180 204 1440 216" />

      {POPLARS.map(([x, ground, height]) => (
        <Poplar key={x} x={x} ground={ground} height={height} />
      ))}

      {/* round shade tree */}
      <path d="M884 190c-4-20-2-34 2-46M884 168l-14-16M886 160l15-18" />
      <path d="M886 92c14-12 36-8 40 8 18-2 30 18 18 30 10 16-6 32-24 26-8 14-32 14-40 2-16 10-38-4-32-20-16-8-10-32 8-30 0-18 18-26 30-16z" />
      <path d="M868 118q8-8 16 0M900 112q8-8 16 0M878 138q8-8 16 0M910 134q8-8 16 0" />

      {/* workshop */}
      <path d="M990 196v-42l42-26 42 26v42M982 160l50-31 50 31M1074 156h98v40M1070 148h108l-6 10M984 196h196" />
      <path d="M1022 196v-24h20v24M1002 166h12v12h-12zM1050 166h12v12h-12zM1092 168h14v14h-14zM1122 168h14v14h-14zM1152 168h10v14h-10zM1056 137v-15h10v21" />
      <path d="M1061 112c-6-8 8-12 2-20s4-14 10-14" />

      {/* fields */}
      <path d={FIELD_ROWS} />
      <path d={FIELD_PLANTS} />
    </svg>
  );
}

/* ---------- Page ---------- */

export function FaqPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqsList.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (q) {
        return item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      }
      return true;
    });
  }, [category, search]);

  const isSearching = search.trim() !== "";
  const visible = showAll || isSearching ? filtered : filtered.slice(0, FIRST_VIEW);

  const chooseCategory = (value) => {
    setCategory(value);
    setOpenQuestion(null);
    setShowAll(false);
  };

  return (
    <div className="gg-faqx">
      <div className="gg-faqx-column">
        <header className="gg-faqx-header">
          <span className="gg-faqx-eyebrow">Wholesale &amp; Sustainability Desk</span>
          <h1>
            <span>Frequently Asked</span> <em>Questions</em>
          </h1>
          <p>
            {faqsList.length} verified answers covering wholesale MOQs, FOB/EXW incoterms,
            GOTS/SMETA audits, international shipping, and fabric care.
          </p>
        </header>

        <div className="gg-faqx-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (MOQ, GOTS, shipping…)"
            aria-label="Search FAQs"
          />
        </div>

        <div className="gg-faqx-topics" role="group" aria-label="Question topics">
          {faqCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => chooseCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="gg-faqx-list">
          {filtered.length === 0 ? (
            <p className="gg-faqx-empty" role="status">
              No matching questions found. Please contact us directly below.
            </p>
          ) : (
            visible.map((item) => {
              const isOpen = openQuestion === item.question;
              const id = `faq-${faqsList.indexOf(item)}`;
              return (
                <div key={item.question} className="gg-faqx-row" data-open={isOpen}>
                  <h2>
                    <button
                      type="button"
                      id={`${id}-question`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-answer`}
                      onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                    >
                      <span>{item.question}</span>
                      <Plus size={16} aria-hidden="true" />
                    </button>
                  </h2>
                  <div
                    className="gg-faqx-panel"
                    id={`${id}-answer`}
                    role="region"
                    aria-labelledby={`${id}-question`}
                  >
                    <div>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="gg-faqx-actions">
          {!isSearching && filtered.length > FIRST_VIEW ? (
            <button
              type="button"
              className="gg-faqx-more"
              onClick={() => {
                setShowAll((current) => !current);
                setOpenQuestion(null);
              }}
            >
              {showAll ? "Show fewer" : `Show all ${filtered.length} questions`}
            </button>
          ) : null}

          <Link to="/contact" className="gg-btn gg-btn-outline-light">
            Still Have Questions? Message Our Team <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <Landscape />
    </div>
  );
}