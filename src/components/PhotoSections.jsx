import weddingData from "../data/data";
import AnimatedSection from "./AnimatedSection";
import CoupleImage from "./CoupleImage";

export default function PhotoSections() {
  const { photoSections, photos } = weddingData;

  return (
    <div id="photos">
      {photoSections.map((section, index) => (
        <AnimatedSection
          key={section.id}
          className="px-6 py-16 sm:py-24"
          delay={index * 0.1}
        >
          <div
            className={`mx-auto grid max-w-6xl items-center gap-10 md:gap-16 ${
              section.layout === "image-left"
                ? "md:grid-cols-2"
                : "md:grid-cols-2"
            }`}
          >
            <div
              className={
                section.layout === "image-right" ? "md:order-2" : "md:order-1"
              }
            >
              <CoupleImage
                src={photos[section.imageKey]}
                alt={section.imageAlt}
                className="aspect-[4/3] w-full object-cover shadow-lg shadow-primary/10"
              />
            </div>

            <div
              className={
                section.layout === "image-right" ? "md:order-1" : "md:order-2"
              }
            >
              <h3 className="font-display text-2xl tracking-wide text-primary sm:text-3xl">
                {section.title}
              </h3>
              <div className="mt-4 h-px w-12 bg-secondary" />
              <p className="mt-6 font-body text-lg leading-relaxed text-primary/70 sm:text-xl">
                {section.text}
              </p>
            </div>
          </div>
        </AnimatedSection>
      ))}

      <AnimatedSection className="px-0 py-8 sm:py-12">
        <CoupleImage
          src={photos.fullWidth}
          alt={weddingData.couple.fullNames}
          className="aspect-[21/9] w-full rounded-none object-cover shadow-xl shadow-primary/10 sm:aspect-[3/1]"
        />
      </AnimatedSection>
    </div>
  );
}
