import { sustainabilityStory as story } from "@/data/sustainability";
import { PhotoHero, StoryLink, TornEdge } from "@/components/story/Story";

/* Thin line drawing of a path through hills, trees and a workshop. */
function TrailDrawing() {
  const tree = (x, y, s = 1) => (
    <path key={`${x}-${y}`} d={`M${x} ${y}v${-8 * s}m${-9 * s} 0l${9 * s} ${-26 * s} ${9 * s} ${26 * s}z`} />
  );
  return (
    <svg className="gg-st-trail" viewBox="0 0 1200 260" aria-hidden="true" focusable="false">
      <path d="M40 120l70-62 34 30 46-58 78 90M150 110l40-80 18 52" />
      <path className="gg-st-trail-path" d="M60 150C190 150 170 225 310 215S450 120 590 130s130 100 280 90 130-120 270-110" />
      {[tree(330, 170), tree(356, 176, 0.8), tree(520, 100), tree(720, 250), tree(748, 252, 0.8), tree(1030, 210), tree(1058, 214, 0.75)]}
      <path d="M1120 108V76l28-22 28 22v32zm20 0V88h16v20" />
      <path d="M40 150l14-12m-14-2l14 12" />
      <path d="M600 72q12-14 24 0q12-14 24 0M930 48q10-12 20 0q10-12 20 0" />
    </svg>
  );
}

/**
 * Sustainability: one continuous page. Each chapter flows into the next
 * through a torn-paper edge and links to its detailed page.
 */
export function SustainabilityPage() {
  return (
    <div className="gg-st gg-st-flow">
      <PhotoHero
        align="left"
        image={story.hero.image}
        alt={story.hero.imageAlt}
        eyebrow={story.hero.eyebrow}
        title={story.hero.title}
        lead={story.hero.lead}
      >
        <a className="gg-st-btn gg-st-btn-solid" href={`#${story.chapters[0].id}`}>
          {story.hero.cta}
        </a>
      </PhotoHero>

      <div className="gg-st-statements">
        <div className="gg-st-wrap">
          {story.statements.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <ol aria-label={story.indexLabel}>
            {story.chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>{c.label}</a>
              </li>
            ))}
          </ol>
          <TrailDrawing />
        </div>
      </div>

      {story.chapters.map((c, i) => {
        const dark = i % 2 === 0;
        const next = i + 1 < story.chapters.length ? (dark ? "cream" : "garden") : null;
        return (
          <section
            key={c.id}
            id={c.id}
            className={`gg-st-chapter ${dark ? "gg-st-dark" : "gg-st-light"} ${i % 2 ? "gg-st-flip" : ""}`}
          >
            <div className="gg-st-wrap">
              <figure>
                <img src={c.image} alt={c.imageAlt} loading="lazy" />
              </figure>
              <div>
                <p className="gg-st-kicker">{c.label}</p>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
                <StoryLink to={c.to}>{c.cta}</StoryLink>
              </div>
            </div>
            {next && <TornEdge tone={next} />}
          </section>
        );
      })}
    </div>
  );
}
