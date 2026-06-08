import weddingData from "../data/data";
import AnimatedSection from "./AnimatedSection";
import CoupleImage from "./CoupleImage";

export default function Story() {
  const { story, photos } = weddingData;

  return (
    <AnimatedSection
      id="story"
      className="bg-gradient-to-b from-white to-secondary/10 px-6 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="order-2 md:order-1">
          <h2 className="font-display text-3xl tracking-wide text-primary sm:text-4xl">
            {story.title}
          </h2>
          <div className="mt-4 h-px w-16 bg-secondary" />
          <p className="mt-8 font-body text-lg leading-relaxed text-primary/70 sm:text-xl">
            {story.text}
          </p>
        </div>

        <div className="order-1 md:order-2">
          <CoupleImage
            src={photos.story}
            alt={story.imageAlt}
            className="aspect-[4/5] w-full object-cover shadow-lg shadow-primary/10"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
