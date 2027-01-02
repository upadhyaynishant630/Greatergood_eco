import { Fish, HeartPulse, PawPrint, Sprout } from "lucide-react";
import { getFabricBySlug } from "@/data/fabrics";
import { impactData } from "@/data/sustainability";
import { IconStory, PhotoHero, StoryLink, TornEdge } from "@/components/story/Story";

const AREA_ICONS = [Fish, HeartPulse, Sprout, PawPrint];

const two = (n) => String(n).padStart(2, "0");

/* A photograph in a circle, inside a slowly turning dashed ring. */
function Orbit({ src, alt }) {
  return (
    <figure className="gg-civ-orbit">
      <span aria-hidden="true" />
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

function Points({ items }) {
  return (
    <ol className="gg-civ-points">
      {items.map((item, i) => (
        <li key={item}>
          <span aria-hidden="true">{two(i + 1)}</span>
          {item}
        </li>
      ))}
    </ol>
  );
}

/** Impact in the story layout: zero waste, microplastics, then packaging. */
export function ImpactPage() {
  const { zeroWaste, microplastics, packaging } = impactData;

  return (
    <div className="gg-st gg-civ">
      <PhotoHero
        image={getFabricBySlug("hemp").heroImage}
        alt="Hemp fabric"
        eyebrow={impactData.eyebrow}
        title={impactData.title}
        lead={impactData.lead}
      />

      <section className="gg-st-block">
        <div className="gg-st-wrap gg-civ-split">
          <Orbit src={zeroWaste.image} alt="Zero waste fabric cutting" />
          <div>
            <p className="gg-st-kicker">Pattern &amp; Cut Room</p>
            <h2 className="gg-st-heading">{zeroWaste.title}</h2>
            <p className="gg-civ-text">{zeroWaste.summary}</p>
            <Points items={zeroWaste.points} />
          </div>
        </div>
      </section>

      <section className="gg-civ-band gg-st-center">
        <div className="gg-st-wrap">
          <p className="gg-st-kicker">Synthetic-Free Pledge</p>
          <h2 className="gg-st-heading">{microplastics.title}</h2>
          <p className="gg-st-lead">{microplastics.lead}</p>
        </div>
        <TornEdge tone="garden" />
      </section>

      <IconStory
        image={getFabricBySlug("eucalyptus").heroImage}
        title="Impact of Synthetic Fast Fashion (Eliminated by greatergood)"
        items={microplastics.table.map((row, i) => ({
          icon: AREA_ICONS[i % AREA_ICONS.length],
          title: row.area,
          bullets: [row.impact],
        }))}
      />

      <section className="gg-st-block">
        <div className="gg-st-wrap gg-civ-split gg-civ-flip">
          <Orbit src={packaging.image} alt="Compostable cornstarch and cloth packaging" />
          <div>
            <p className="gg-st-kicker">Circular Logistics</p>
            <h2 className="gg-st-heading">{packaging.title}</h2>
            <p className="gg-civ-text">{packaging.body}</p>
            <Points items={packaging.highlights} />
            <StoryLink to="/shop">Browse Plastic-Free Pieces</StoryLink>
          </div>
        </div>
      </section>
    </div>
  );
}