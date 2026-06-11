import { useScrollReveal } from "../hooks/useScrollReveal";

const items = [
  {
    title: "Community Experiences",
    desc: "Curated gatherings that bring people together through music, art, and shared moments. From intimate meetups to larger cultural events.",
    image: "/community-2.jpg",
    reverse: false,
  },
  {
    title: "Dance Nights & Karaoke",
    desc: "High-energy dance events and karaoke nights where self-expression takes center stage. Safe, vibrant spaces for people to connect and celebrate.",
    image: "/dance.jpg",
    reverse: true,
  },
  {
    title: "Creative Projects",
    desc: "Original productions and collaborative projects that push creative boundaries. We produce content, events, and experiences that inspire.",
    image: "/creative.jpg",
    reverse: false,
  },
  {
    title: "Strategic Collaborations",
    desc: "Partnering with artists, brands, and organizations to create impact-driven experiences that resonate with communities and amplify shared values.",
    image: "/collab-1.jpg",
    reverse: true,
  },
];

function WhatWeCreateItem({ item }: { item: typeof items[0] }) {
  const { ref, revealed } = useScrollReveal({ threshold: 0.15 });

  return (
    <div ref={ref} className={`reveal ${revealed ? "visible" : ""}`}>
      <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">
        <div className={`${item.reverse ? "lg:order-2" : "lg:order-1"}`}>
          <div className="aspect-[4/3] rounded-xl lg:rounded-2xl overflow-hidden group">
            <img
              src={item.image}
              alt={item.title}
              className={`image-cover image-reveal ${revealed ? "visible" : ""}`}
            />
          </div>
        </div>
        <div className={item.reverse ? "lg:order-1" : "lg:order-2"}>
          <h3 className="font-heading text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold text-warm-900 leading-tight">
            {item.title}
          </h3>
          <div className="w-10 lg:w-12 h-0.5 lg:h-1 bg-brand mt-4 sm:mt-5 lg:mt-6" />
          <p className="body-text mt-4 sm:mt-5 lg:mt-6">{item.desc}</p>
        </div>
      </div>
    </div>
  );
}

export default function WhatWeCreate() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  return (
    <section id="what-we-create" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-16 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <p className={`font-heading text-sm sm:text-base lg:text-lg text-brand tracking-widest uppercase text-center reveal ${revealed ? "visible" : ""}`}>
          Our Work
        </p>
        <h2 className={`section-heading text-warm-900 mt-1.5 sm:mt-2 text-center reveal reveal-d1 ${revealed ? "visible" : ""}`}>
          What We
          <br />
          Create
        </h2>

        <div className="mt-10 sm:mt-14 lg:mt-16 space-y-12 sm:space-y-16 lg:space-y-20">
          {items.map((item) => (
            <WhatWeCreateItem key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
