import { useScrollReveal } from "../hooks/useScrollReveal";

const stories = [
  {
    image: "/impact-1.jpg",
    alt: "Youth community program",
    caption: "Youth programs that inspire the next generation of leaders and creators.",
  },
  {
    image: "/culture.jpg",
    alt: "Cultural event",
    caption: "Cultural events that celebrate diversity and bring communities together.",
  },
  {
    image: "/impact-2.jpg",
    alt: "Community celebration",
    caption: "Moments of joy and connection that define what we do.",
  },
  {
    image: "/collab-2.jpg",
    alt: "Creative collaboration",
    caption: "Collaborations that amplify voices and create lasting impact.",
  },
];

export default function CommunityImpact() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  return (
    <section id="community-impact" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-16 bg-warm-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className={`font-heading text-sm sm:text-base lg:text-lg text-brand tracking-widest uppercase text-center reveal ${revealed ? "visible" : ""}`}>
          Our Impact
        </p>
        <h2 className={`section-heading text-warm-900 mt-1.5 sm:mt-2 text-center reveal reveal-d1 ${revealed ? "visible" : ""}`}>
          Community
          <br />
          Impact
        </h2>

        <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {stories.map((story, i) => {
            const layoutClasses = [
              "sm:col-span-2 sm:row-span-2 aspect-[4/3] lg:aspect-[16/10]",
              "col-span-1 aspect-square",
              "col-span-1 aspect-square",
              "sm:col-span-2 lg:col-span-3 aspect-[2.33/1] lg:h-60",
            ];
            return (
              <div
                key={story.caption}
                className={`relative group overflow-hidden rounded-xl lg:rounded-2xl gallery-item reveal ${revealed ? "visible" : ""} reveal-d${Math.min(i + 1, 6)} ${layoutClasses[i]}`}
              >
                <img
                  src={story.image}
                  alt={story.alt}
                  className={`image-cover image-reveal ${revealed ? "visible" : ""}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-900/90 via-warm-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-xs sm:text-sm lg:text-base text-white leading-snug">
                    {story.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
