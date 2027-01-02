import { Droplets, Leaf, ShieldCheck, Shirt } from "lucide-react";
import { getFabricBySlug } from "@/data/fabrics";
import { dyesData } from "@/data/sustainability";
import { IconStory, PhotoHero, RoundPair } from "@/components/story/Story";

const PILLAR_ICONS = [ShieldCheck, Leaf, Droplets];
const METHOD_ICONS = [Leaf, Droplets, Shirt];

const two = (n) => String(n).padStart(2, "0");

/* Photographs come from the fabric library. */
const photo = (slug) => getFabricBySlug(slug).heroImage;

/**
 * Dyes page in the same story layout as the fabric and factory pages,
 * with a ribbon of the botanical shades under the hero.
 */
export function DyesPage() {
  const { commitments, pillars, palette, swatches, methods, care } = dyesData;

  return (
    <div className="gg-st gg-dye">
      <PhotoHero
        image={photo("hand-spun-cotton")}
        alt="Hand spun cotton cloth"
        eyebrow={dyesData.eyebrow}
        title={dyesData.title}
        lead={dyesData.heroNote}
      />

     

      <section className="gg-st-block gg-st-center">
        <div className="gg-st-wrap">
          <p className="gg-st-kicker">{commitments.eyebrow}</p>
          <h2 className="gg-st-heading">{commitments.title}</h2>
          <RoundPair images={[photo("eucalyptus"), photo("recycled-cotton")]} alt="Dyed fabric" />
          <p className="gg-st-lead">{`${dyesData.lead} ${commitments.lead}`}</p>

          <ul className="gg-dye-pillars">
            {pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
              return (
                <li key={pillar.title}>
                  <span aria-hidden="true">
                    <Icon size={26} strokeWidth={1.25} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <IconStory
        image={photo("hemp")}
        title={methods.title}
        items={methods.items.map((method, i) => ({
          icon: METHOD_ICONS[i % METHOD_ICONS.length],
          title: method.title,
          bullets: [method.body],
        }))}
      />
      <div className="gg-dye-note">
        <div className="gg-st-wrap">
          <p>{methods.lead}</p>
          <p>{methods.variationNote}</p>
        </div>
      </div>

      <section className="gg-st-block gg-st-center" aria-labelledby="dye-care-title">
        <div className="gg-st-wrap">
          <p className="gg-st-kicker">{care.eyebrow}</p>
          <h2 id="dye-care-title" className="gg-st-heading">
            {care.title}
          </h2>
          <p className="gg-st-lead">{care.lead}</p>
          <ol className="gg-dye-care">
            {care.tips.map((tip, i) => (
              <li key={tip}>
                <span aria-hidden="true">{two(i + 1)}</span>
                <p>{tip}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}