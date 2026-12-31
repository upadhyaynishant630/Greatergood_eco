import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/* Shared building blocks of the story pages (Sustainability, Fabrics, Factory). */

/** Torn-paper edge. It takes the colour of the section that follows. */
export function TornEdge({ tone = "cream" }) {
  return (
    <svg
      className={`gg-st-torn gg-st-fill-${tone}`}
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 60V26l38 5 27-12 41 8 33-14 52 11 29-6 36 15 47-4 31-17 44 7 26 13 58-3 34-15 49 9 37-6 28 14 61-2 33-18 42 10 55-5 30 15 46 1 39-20 51 12 27-4 43 13 56-8 32-11 48 14 36-3 41-13 52 9 29 8 45-12 38 4 30-9 37 6V60Z" />
    </svg>
  );
}

/** Full-width photograph with a title on it and a torn lower edge. */
export function PhotoHero({ image, alt, eyebrow, title, lead, align = "center", tone, children }) {
  return (
    <header className={`gg-st-hero gg-st-hero-${align}`}>
      <img className="gg-st-hero-img" src={image} alt={alt} fetchPriority="high" />
      <div className="gg-st-hero-copy">
        {eyebrow && <p className="gg-st-kicker">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="gg-st-hero-lead">{lead}</p>}
        {children}
      </div>
      <TornEdge tone={tone} />
    </header>
  );
}

/** Two half-round photographs that meet in the middle. */
export function RoundPair({ images, alt }) {
  return (
    <div className="gg-st-pair">
      {images.slice(0, 2).map((src, i) => (
        <img key={src} src={src} alt={`${alt} ${i + 1}`} loading="lazy" />
      ))}
    </div>
  );
}

/** Round line icons with text, laid over a photograph. */
export function IconStory({ image, title, items }) {
  return (
    <section className="gg-st-iconstory">
      <img src={image} alt="" loading="lazy" />
      <div className="gg-st-wrap">
        <h2>{title}</h2>
        <ul>
          {items.map(({ icon: Icon, title: heading, bullets }) => (
            <li key={heading}>
              <span className="gg-st-ring" aria-hidden="true">
                <Icon size={24} strokeWidth={1.25} />
              </span>
              <div>
                <h3>{heading}</h3>
                {bullets.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Moving swatches: a video when one is set in the data, otherwise the photograph. */
export function Swatches({ title, note, items }) {
  return (
    <section className="gg-st-block">
      <div className="gg-st-wrap">
        <h2 className="gg-st-heading">{title}</h2>
        {note && <p className="gg-st-note">{note}</p>}
        <ul className="gg-st-swatches">
          {items.map((item, i) => (
            <li key={item.video || item.image}>
              {item.video ? (
                <video
                  src={item.video}
                  poster={item.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  aria-label={`${item.label} video swatch ${i + 1}`}
                />
              ) : (
                <img src={item.image} alt={`${item.label} swatch ${i + 1}`} loading="lazy" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StoryLink({ children, ...props }) {
  return (
    <Link className="gg-st-btn" {...props}>
      {children} <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}
