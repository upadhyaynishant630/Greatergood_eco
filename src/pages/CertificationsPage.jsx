import { Link } from "@tanstack/react-router";
import { ArrowRight, HardHat, Leaf, Shirt, ShieldCheck } from "lucide-react";
import { certificationsList, certificationsOverview } from "@/data/certifications";
import { getFabricBySlug } from "@/data/fabrics";
import { ethicalFactoryData } from "@/data/sustainability";
import { IconStory, PhotoHero, RoundPair } from "@/components/story/Story";

const PILLAR_ICONS = [ShieldCheck, Leaf, HardHat, Shirt];

const photo = (slug) => getFabricBySlug(slug).heroImage;

/** Round stamp with the standard's code around the edge. */
function Seal({ id, code }) {
  // Short codes are repeated more often so the ring reads evenly.
  const ring = Array(Math.max(2, Math.round(30 / (code.length + 3))))
    .fill(`${code} •`)
    .join(" ");
  return (
    <svg className="gg-civ-seal" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <path id={`seal-${id}`} d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="57" />
      <circle cx="60" cy="60" r="33" />
      <text>
        <textPath href={`#seal-${id}`} textLength="270">
          {ring}
        </textPath>
      </text>
      <path d="M47 61l9 9 18-19" />
    </svg>
  );
}

/** Certifications in the story layout: hero, four pillars, then one seal per standard. */
export function CertificationsPage() {
  const { images } = ethicalFactoryData;

  return (
    <div className="gg-st gg-civ">
      <PhotoHero
        image={images[0]}
        alt="greatergood factory floor"
        eyebrow={certificationsOverview.eyebrow}
        title={certificationsOverview.title}
      >
        <a className="gg-st-btn gg-st-btn-solid" href="#standards">
          Inspect Every Standard <ArrowRight size={14} aria-hidden="true" />
        </a>
      </PhotoHero>

      <section className="gg-st-block gg-st-center">
        <div className="gg-st-wrap">
          <p className="gg-st-kicker">Four Pillars Covered</p>
          <h2 className="gg-st-heading">
            How Our 8 Standards Protect Quality, People &amp; Planet
          </h2>
          <RoundPair images={[images[1], photo("hemp")]} alt="Audited production" />
          <p className="gg-st-lead">{certificationsOverview.lead}</p>
        </div>
      </section>

      <IconStory
        image={images[2]}
        title="The Four Pillars"
        items={certificationsOverview.pillars.map((pillar, i) => ({
          icon: PILLAR_ICONS[i % PILLAR_ICONS.length],
          title: pillar.title,
          bullets: [pillar.summary, pillar.standards.join("  •  ")],
        }))}
      />

      <section id="standards" className="gg-st-block gg-st-center gg-civ-anchor">
        <div className="gg-st-wrap">
          <p className="gg-st-kicker">Dedicated Certificate Subpages</p>
          <h2 className="gg-st-heading">Inspect Every Standard in Detail</h2>

          <ul className="gg-civ-certs">
            {certificationsList.map((cert) => (
              <li key={cert.slug}>
                <Link to="/certifications/$slug" params={{ slug: cert.slug }}>
                  <Seal id={cert.slug} code={cert.code} />
                  <span className="gg-st-kicker">{cert.pillar}</span>
                  <h3>{cert.code}</h3>
                  <strong>{cert.name}</strong>
                  <p>{cert.shortDesc}</p>
                  <span className="gg-civ-more">
                    Read Full Standard Guide <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}