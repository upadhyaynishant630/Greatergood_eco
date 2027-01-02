import {
  Droplets,
  HandHeart,
  Package,
  Palette,
  Recycle,
  Scale,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { aboutData, valuesData } from "@/data/sustainability";
import { PhotoHero, StoryLink, TornEdge } from "@/components/story/Story";

const GUIDE_ICONS = [ShieldCheck, Scale, Droplets, Sprout, Palette, Recycle, Package, HandHeart];

const two = (n) => String(n).padStart(2, "0");

/**
 * Our Values in the story layout: five commitments along one thread,
 * then the eight guidelines as arched cards.
 */
export function ValuesPage() {
  return (
    <div className="gg-st gg-civ">
      <PhotoHero
        image={aboutData.closing.image}
        alt="Hands cutting fabric in a greatergood workspace"
        eyebrow={valuesData.eyebrow}
        title={valuesData.title}
      />

      <section className="gg-st-block gg-st-center">
        <div className="gg-st-wrap">
          <figure className="gg-civ-arch">
            <img
              src={valuesData.heroImage}
              alt="Wear the future built to last made sustainably"
              loading="lazy"
            />
          </figure>
          <p className="gg-st-lead">{valuesData.lead}</p>
        </div>
      </section>

      <section className="gg-civ-band">
        <div className="gg-st-wrap">
          <div className="gg-st-center">
            <p className="gg-st-kicker">Our Mission &amp; Vision</p>
            <h2 className="gg-st-heading">Five Commitments Guiding Every Collection</h2>
          </div>
          <ol className="gg-civ-thread">
            {valuesData.missions.map((mission, i) => (
              <li key={mission}>
                <span aria-hidden="true">{two(i + 1)}</span>
                <p>{mission}</p>
              </li>
            ))}
          </ol>
        </div>
        <TornEdge tone="garden" />
      </section>

      <section className="gg-civ-guides gg-st-center">
        <div className="gg-st-wrap">
          <p className="gg-st-kicker">Sustainability Guidelines</p>
          <h2 className="gg-st-heading">Sustainability Is Not a Trend — It Is a Necessity</h2>
          <ul>
            {valuesData.guidelines.map((g, i) => {
              const Icon = GUIDE_ICONS[i % GUIDE_ICONS.length];
              return (
                <li key={g.title}>
                  <span aria-hidden="true">
                    <Icon size={26} strokeWidth={1.25} />
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.desc}</p>
                </li>
              );
            })}
          </ul>
          <StoryLink to="/certifications">Explore Factory Certifications</StoryLink>
        </div>
      </section>
    </div>
  );
}