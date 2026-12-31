import { HardHat, Leaf, Scale, Users } from "lucide-react";
import { ethicalFactoryData } from "@/data/sustainability";
import { IconStory, PhotoHero, RoundPair, StoryLink, Swatches } from "@/components/story/Story";

const PILLAR_ICONS = [Users, HardHat, Leaf, Scale];

/** Factory page: same story layout as the individual fabric pages. */
export function EthicalFactoryPage() {
  const { images, videos = [], page } = ethicalFactoryData;

  return (
    <div className="gg-st">
      <PhotoHero
        image={images[0]}
        alt={page.photoAlt}
        eyebrow={ethicalFactoryData.eyebrow}
        title={ethicalFactoryData.title}
      />

      <section className="gg-st-block gg-st-center">
        <div className="gg-st-wrap">
          <h2 className="gg-st-heading">{page.introTitle}</h2>
          <RoundPair images={images.slice(1)} alt={page.photoAlt} />
          <p className="gg-st-lead">{ethicalFactoryData.lead}</p>
        </div>
      </section>

      <IconStory
        image={images[1]}
        title={page.storyTitle}
        items={ethicalFactoryData.pillars.map((p, i) => ({
          icon: PILLAR_ICONS[i % PILLAR_ICONS.length],
          title: p.title,
          bullets: p.bullets,
        }))}
      />

      <Swatches
        title={page.floorTitle}
        items={images.map((image, i) => ({ image, video: videos[i], label: page.photoAlt }))}
      />

      <section className="gg-st-block gg-st-center gg-st-tint">
        <div className="gg-st-wrap">
          <StoryLink to="/certifications/$slug" params={{ slug: "sedex-smeta" }}>
            {page.cta}
          </StoryLink>
        </div>
      </section>
    </div>
  );
}
