import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

/**
 * Interactive Pie/Donut comparison charts requested in product page.docx:
 * "how much better than conventional product and fabrics statistics pie chart"
 */
export function ProductImpactCharts({ product }) {
  const impact = product.impact || {
    waterSavedPct: 78,
    co2SavedPct: 64,
    chemicalFreePct: 98,
    biodegradablePct: 100,
    waterLitersSaved: 2100,
    conventionalComparison:
      "Significantly lowers water, carbon, and synthetic toxin burden compared to conventional cotton or polyester.",
  };

  const metrics = [
    {
      label: "Water Saved vs Conventional",
      pct: impact.waterSavedPct,
      sub: `~${impact.waterLitersSaved.toLocaleString()} L saved / garment`,
      accent: "#E8C5BF",
    },
    {
      label: "CO₂ Emission Reduction",
      pct: impact.co2SavedPct,
      sub: "Lower farming & local India sourcing",
      accent: "#B8D4C7",
    },
    {
      label: "Chemical & AZO-Free Purity",
      pct: impact.chemicalFreePct,
      sub: "Zero heavy metals or toxic finishes",
      accent: "#D9B99B",
    },
    {
      label: "Natural Biodegradability",
      pct: impact.biodegradablePct,
      sub: "0% plastic microfibre shedding",
      accent: "#F1EFE7",
    },
  ];

  return (
    <section
      className="gg-pdp-impact-section surface-dark"
      aria-labelledby="pdp-impact-heading"
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1rem",
        }}
      >
        <div>
          <span className="gg-eyebrow">Comparative Lifecycle Benchmark</span>
          <h2
            id="pdp-impact-heading"
            className="gg-section-title"
            style={{ marginTop: "0.5rem", color: "var(--gg-cream-soft)" }}
          >
            How Much Better Than Conventional Fabrics
          </h2>
        </div>
        <p
          style={{
            maxWidth: "46ch",
            fontFamily: "var(--font-serif)",
            fontSize: "1.08rem",
            color: "rgba(241, 239, 231, 0.86)",
          }}
        >
          {impact.conventionalComparison}
        </p>
      </div>

      <div className="gg-pie-grid">
        {metrics.map((m) => {
          const chartData = [
            { name: "Saved / Pure", value: m.pct },
            { name: "Conventional Baseline Gap", value: Math.max(0, 100 - m.pct) },
          ];

          return (
            <div key={m.label} className="gg-pie-card">
              <div style={{ width: "100%", height: 160 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      innerRadius={44}
                      outerRadius={66}
                      startAngle={90}
                      endAngle={-270}
                      stroke="none"
                    >
                      <Cell fill={m.accent} />
                      <Cell fill="rgba(241, 239, 231, 0.14)" />
                    </Pie>
                    <Tooltip
                      formatter={(val) => [`${val}%`, ""]}
                      contentStyle={{
                        background: "#0D261F",
                        border: "1px solid rgba(241,239,231,0.28)",
                        color: "#F1EFE7",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="gg-pie-metric">{m.pct}%</div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.12rem",
                  marginTop: "0.35rem",
                  color: "var(--gg-cream-soft)",
                }}
              >
                {m.label}
              </h3>
              <p
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(241, 239, 231, 0.72)",
                  marginTop: "0.3rem",
                }}
              >
                {m.sub}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
