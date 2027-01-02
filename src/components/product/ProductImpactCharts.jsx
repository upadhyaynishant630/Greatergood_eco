import { useId } from "react";

/**
 * "How much better than conventional" pie charts, drawn as thin line drawings
 * (reference document: "pie charts will be thin line drawing").
 */
const FALLBACK = {
  waterSavedPct: 78,
  co2SavedPct: 64,
  chemicalFreePct: 98,
  biodegradablePct: 100,
  waterLitersSaved: 2100,
  conventionalComparison:
    "Significantly lowers water, carbon, and synthetic toxin burden compared to conventional cotton or polyester.",
};

const C = 70;
const R = 54;

const point = (pct, radius = R) => {
  const angle = (pct / 100) * Math.PI * 2 - Math.PI / 2;
  return [C + radius * Math.cos(angle), C + radius * Math.sin(angle)].map((n) => n.toFixed(2));
};

function LinePie({ pct, label }) {
  const hatch = `gg-hatch-${useId().replace(/:/g, "")}`;
  const value = Math.min(100, Math.max(0, pct));
  const [x, y] = point(value);

  return (
    <svg className="gg-pd-pie" viewBox="0 0 140 140" role="img" aria-label={`${label}: ${pct}%`}>
      <defs>
        <pattern
          id={hatch}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="5" />
        </pattern>
      </defs>

      {/* dial ticks */}
      {Array.from({ length: 40 }, (_, i) => {
        const [x1, y1] = point(i * 2.5, R + 6);
        const [x2, y2] = point(i * 2.5, R + (i % 10 === 0 ? 13 : 9));
        return <line key={i} className="gg-pd-pie-tick" x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}

      <circle className="gg-pd-pie-ring" cx={C} cy={C} r={R} />

      {value >= 100 ? (
        <circle className="gg-pd-pie-slice" cx={C} cy={C} r={R} fill={`url(#${hatch})`} />
      ) : value > 0 ? (
        <path
          className="gg-pd-pie-slice"
          d={`M${C} ${C}V${C - R}A${R} ${R} 0 ${value > 50 ? 1 : 0} 1 ${x} ${y}Z`}
          fill={`url(#${hatch})`}
        />
      ) : null}

      <circle className="gg-pd-pie-hub" cx={C} cy={C} r="2.5" />
    </svg>
  );
}

export function ProductImpactCharts({ product }) {
  const impact = product.impact || FALLBACK;

  const metrics = [
    {
      label: "Water Saved vs Conventional",
      pct: impact.waterSavedPct,
      sub: `~${impact.waterLitersSaved.toLocaleString()} L saved / garment`,
    },
    {
      label: "CO₂ Emission Reduction",
      pct: impact.co2SavedPct,
      sub: "Lower farming & local India sourcing",
    },
    {
      label: "Chemical & AZO-Free Purity",
      pct: impact.chemicalFreePct,
      sub: "Zero heavy metals or toxic finishes",
    },
    {
      label: "Natural Biodegradability",
      pct: impact.biodegradablePct,
      sub: "0% plastic microfibre shedding",
    },
  ];

  return (
    <section className="gg-pd-impact" aria-labelledby="pdp-impact-heading">
      <header className="gg-pd-head">
        <div>
          <span className="gg-eyebrow">Comparative Lifecycle Benchmark</span>
          <h2 id="pdp-impact-heading" className="gg-section-title">
            How Much Better Than Conventional Fabrics
          </h2>
        </div>
        <p>{impact.conventionalComparison}</p>
      </header>

      <ul className="gg-pd-pies">
        {metrics.map((m) => (
          <li key={m.label}>
            <LinePie pct={m.pct} label={m.label} />
            <strong>{m.pct}%</strong>
            <h3>{m.label}</h3>
            <span>{m.sub}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}