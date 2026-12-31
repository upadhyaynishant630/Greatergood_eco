import { useState } from "react";
import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";

import { aboutData } from "@/data/sustainability";
import { siteConfig } from "@/data/site";

const UPLOADS = "https://greatergoodeco.com/wp-content/uploads";

/*
 * The photos of the collage.
 * "spot" is the place on the board (positions are in sustainability.css).
 * "focus" decides which part stays visible inside the frame: change it if
 * a face or a detail sits too close to an edge.
 */
const COLLAGE = [
  {
    spot: "main",
    src: `${UPLOADS}/2026/08/Factory-Page-2.jpg`,
    alt: "Inside our manufacturing facility",
  },
  { spot: "a", src: `${UPLOADS}/2026/08/Factory-Page-4.jpg`, alt: "At work in our facility" },
  { spot: "b", src: `${UPLOADS}/2026/02/Fabrics-1.jpg`, alt: "Natural fabric" },
  { spot: "c", src: `${UPLOADS}/2026/02/Fabrics-2.jpg`, alt: "Plant-based fabrics" },
  { spot: "d", src: `${UPLOADS}/2026/06/Recycled-Cotton-2.jpg`, alt: "Recycled cotton" },
  { spot: "e", src: `${UPLOADS}/2026/07/Puff-Sleeve-Dress-4.jpg`, alt: "Puff sleeve dress" },
  { spot: "f", src: `${UPLOADS}/2026/02/Ethical-fabric.jpeg`, alt: "Hands cutting fabric" },
  { spot: "g", src: `${UPLOADS}/2025/12/GG-14-1.jpg`, alt: "A greatergood garment" },
  { spot: "h", src: `${UPLOADS}/2026/02/Zero-waste.jpg`, alt: "Zero-waste workspace" },
  { spot: "i", src: `${UPLOADS}/2026/07/White-Dress-4.jpg`, alt: "White dress" },
  { spot: "j", src: `${UPLOADS}/2026/08/Factory-Page-1.jpg`, alt: "Our factory floor" },
  { spot: "k", src: aboutData.founder.photo, alt: aboutData.founder.name, focus: "center top" },
];

function Snapshot({ photo, onOpen, className = "" }) {
  return (
    <button
      type="button"
      className={`gg-scrap-photo ${className}`}
      onClick={() => onOpen(photo)}
      aria-label={`View full photo: ${photo.alt}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        decoding="async"
        style={photo.focus ? { objectPosition: photo.focus } : undefined}
      />
    </button>
  );
}

function Postmark({ id, className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="56" />
      <circle cx="60" cy="60" r="36" />
      <path id={id} d="M60 14a46 46 0 1 1 -0.1 0" />
      <text>
        <textPath href={`#${id}`} textLength="276">
          MADE IN INDIA • MADE WITH PURPOSE •
        </textPath>
      </text>
      <path d="M60 78c0-14 0-26 0-36M60 56c-12-1-17-8-17-16 12 1 17 7 17 16zM60 66c12-1 17-8 17-16-12 1-17 7-17 16z" />
    </svg>
  );
}

export function AboutPage() {
  const [viewing, setViewing] = useState(null);
  const { founder, principles, whoWeAre, closing, wearYourValues } = aboutData;

  return (
    <div className="gg-about-page">
      {/* 1. The collage */}
      <section className="gg-scrap-stage" aria-labelledby="gg-about-heading">
        <div className="gg-scrap-board">
          <div className="gg-scrap-photos">
            {COLLAGE.map((photo) => (
              <Snapshot
                key={photo.spot}
                photo={photo}
                onOpen={setViewing}
                className={`gg-scrap-spot gg-scrap-spot--${photo.spot}`}
              />
            ))}
          </div>

          <svg className="gg-scrap-sprig" viewBox="0 0 100 90" aria-hidden="true">
            <path d="M14 82C34 66 56 46 86 8" />
            <path d="M32 67c-17 1-24-8-24-18 14 0 23 6 24 18zM34 65c3 14 14 19 26 16-3-11-13-18-26-16zM50 50c-15-3-19-13-17-23 12 3 19 11 17 23zM53 48c6 13 18 15 28 9-6-10-17-13-28-9zM68 31c-10-6-11-15-7-22 9 5 12 13 7 22zM70 30c9 8 18 7 26 0-8-7-18-7-26 0z" />
          </svg>

          <div className="gg-scrap-note">
            <h1 id="gg-about-heading">{aboutData.title}.</h1>
            <p>
              {aboutData.heroLead} Explore <Link to="/fabrics">our fabrics</Link>, meet the people
              behind them at <Link to="/ethical">our factory</Link>, or write to us at{" "}
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
            </p>
          </div>

          <div className="gg-scrap-sign">
            <span className="gg-scrap-badge">{siteConfig.name}</span>
            <span className="gg-scrap-tagline">Fashion made with care.</span>
          </div>

          <div className="gg-scrap-marks" aria-hidden="true">
            <Postmark id="gg-mark-one" className="gg-scrap-mark gg-scrap-mark--one" />
            <Postmark id="gg-mark-two" className="gg-scrap-mark gg-scrap-mark--two" />
          </div>
        </div>
      </section>

      {/* 2. Who we are */}
      <section className="gg-scrap-section gg-scrap-who">
        <Snapshot
          photo={{ src: whoWeAre.leftImage, alt: "Plant-based natural fabric craftsmanship" }}
          onOpen={setViewing}
          className="gg-scrap-who-photo gg-scrap-tilt-left"
        />
        <div className="gg-scrap-who-copy">
          <h2>{whoWeAre.title}</h2>
          <p>{whoWeAre.body}</p>
        </div>
        <Snapshot
          photo={{ src: whoWeAre.rightImage, alt: "Zero-waste cutting room" }}
          onOpen={setViewing}
          className="gg-scrap-who-photo gg-scrap-tilt-right"
        />
      </section>

      {/* 3. Principles as three pinned prints */}
      <section className="gg-scrap-section gg-scrap-rule">
        <header className="gg-scrap-head">
          <span>{principles.eyebrow}</span>
          <h2>{principles.title}</h2>
          <p>{principles.lead}</p>
        </header>

        <div className="gg-scrap-cards">
          {principles.items.map((item) => (
            <article className="gg-scrap-card" key={item.number}>
              <div className="gg-scrap-card-photo">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <span className="gg-scrap-card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <Link to={item.to}>
                {item.linkLabel} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Founder */}
      <section className="gg-scrap-section gg-scrap-rule gg-scrap-founder">
        <figure className="gg-scrap-portrait">
          <img src={founder.photo} alt={founder.name} loading="lazy" />
          <figcaption>{founder.name}</figcaption>
        </figure>

        <div className="gg-scrap-letter">
          <span>{founder.role}</span>
          <h2>About {founder.name}</h2>
          {founder.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="gg-scrap-actions">
            <Link to="/our-values" className="gg-btn gg-btn-primary">
              Read Our Values
            </Link>
            <Link to="/private-label" className="gg-btn gg-btn-outline">
              Partner With Our Atelier
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Closing postcard */}
      <section className="gg-scrap-section">
        <div className="gg-scrap-postcard">
          <div className="gg-scrap-postcard-photo">
            <img src={closing.image} alt={closing.imageAlt} loading="lazy" />
          </div>
          <div className="gg-scrap-postcard-copy">
            <span>{closing.eyebrow}</span>
            <h2>{closing.title}</h2>
            <p>{closing.body}</p>
            <div className="gg-scrap-actions">
              <Link to="/shop" className="gg-btn gg-btn-primary">
                {closing.primaryCtaLabel} <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/our-values" className="gg-scrap-textlink">
                {wearYourValues.title}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full photo, never cropped */}
      <Dialog.Root open={viewing !== null} onOpenChange={(open) => !open && setViewing(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="gg-scrap-lightbox-overlay" />
          <Dialog.Content className="gg-scrap-lightbox" aria-describedby={undefined}>
            <Dialog.Title className="gg-scrap-lightbox-title">{viewing?.alt}</Dialog.Title>
            {viewing ? <img src={viewing.src} alt={viewing.alt} /> : null}
            <Dialog.Close className="gg-scrap-lightbox-close" aria-label="Close photo">
              <X size={20} aria-hidden="true" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}