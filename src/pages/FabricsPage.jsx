import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { fabricsHubCopy, fabricsList } from "@/data/fabrics";
import { dyesData } from "@/data/sustainability";

const two = (n) => String(n).padStart(2, "0");

/* Garment photos are tall: show their upper part inside the wide band. */
const PHOTO_FOCUS = { bamboo: "50% 25%", "vegan-silk": "50% 25%" };

/**
 * Fabrics main page: one full-width photo band for every fibre
 * (name top-left with short lines, as in the design reference),
 * a fibre index that follows the scroll, and how we source.
 */
export function FabricsPage() {
  const pageRef = useRef(null);
  const indexRef = useRef(null);
  const [active, setActive] = useState(fabricsList[0].slug);

  // Keep the index exactly under the site's sticky navigation bar.
  useEffect(() => {
    const nav = document.querySelector(".gg-navbar");
    if (!nav || typeof ResizeObserver === "undefined") return undefined;
    const update = () => pageRef.current?.style.setProperty("--fbx-nav", `${nav.offsetHeight}px`);
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    update();
    return () => observer.disconnect();
  }, []);

  // Mark the fibre that is in the middle of the screen.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.dataset.slug);
        });
      },
      { rootMargin: "-50% 0px -49% 0px" },
    );
    pageRef.current?.querySelectorAll("[data-slug]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // On narrow screens the index scrolls sideways: keep the current fibre visible.
  useEffect(() => {
    const list = indexRef.current;
    const link = list?.querySelector('[aria-current="true"]');
    if (!link) return;
    list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
  }, [active]);

  const sourcing = [
    {
      title: fabricsHubCopy.prioritiesTitle,
      items: fabricsHubCopy.priorities,
      note: fabricsHubCopy.certificationsNote,
    },
    {
      title: fabricsHubCopy.techniquesTitle,
      items: fabricsHubCopy.techniques,
      note: fabricsHubCopy.disclaimer,
    },
  ];

  return (
    <div className="gg-fbx" ref={pageRef}>
      <header className="gg-fbx-intro">
        <p className="gg-fbx-kicker">{fabricsHubCopy.eyebrow}</p>
        <h1>{fabricsHubCopy.title}</h1>
        <p className="gg-fbx-lead">{fabricsHubCopy.lead}</p>
      </header>

      <div className="gg-fbx-body">
        <nav className="gg-fbx-index" aria-label={fabricsHubCopy.eyebrow}>
          <ol ref={indexRef}>
            {fabricsList.map((fab, i) => (
              <li key={fab.slug}>
                <a href={`#fibre-${fab.slug}`} aria-current={active === fab.slug}>
                  <small aria-hidden="true">{two(i + 1)}</small>
                  {fab.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {fabricsList.map((fab, i) => {
          const metric = fab.keyMetrics[0];
          return (
            <section
              key={fab.slug}
              id={`fibre-${fab.slug}`}
              data-slug={fab.slug}
              className="gg-fbx-band"
              aria-labelledby={`fibre-${fab.slug}-name`}
            >
              <img
                className="gg-fbx-photo"
                src={fab.heroImage}
                alt=""
                style={{ objectPosition: PHOTO_FOCUS[fab.slug] }}
                loading={i === 0 ? "eager" : "lazy"}
              />

              <div className="gg-fbx-frame">
                <div className="gg-fbx-copy">
                 
                  <h2 id={`fibre-${fab.slug}-name`}>{fab.name}</h2>
                  <ul>
                    {(fab.bandLines ?? [fab.tagline]).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <Link to="/fabrics/$slug" params={{ slug: fab.slug }} className="gg-fbx-btn">
                    {fabricsHubCopy.bandLink} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>

                <figure className="gg-fbx-lens">
                  <img
                    src={fab.gallery[0] ?? fab.heroImage}
                    alt={`${fab.name} close-up`}
                    loading="lazy"
                  />
                  <figcaption>
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </figcaption>
                </figure>
              </div>
            </section>
          );
        })}
      </div>

      <section className="gg-fbx-source">
        <div className="gg-fbx-cards">
          {sourcing.map((card) => (
            <article key={card.title}>
              <h2>{card.title}</h2>
              <ol>
                {card.items.map((item, i) => (
                  <li key={item}>
                    <span aria-hidden="true">{two(i + 1)}</span>
                    {item}
                  </li>
                ))}
              </ol>
              <p>{card.note}</p>
            </article>
          ))}
        </div>

        <div className="gg-fbx-closing">
          <p>{dyesData.closing.title}</p>
          <Link to="/private-label" className="gg-fbx-btn">
            {dyesData.closing.contactLabel} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}