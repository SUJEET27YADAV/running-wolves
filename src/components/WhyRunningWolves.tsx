import { useScrollReveal } from "../hooks/useScrollReveal";

export default function WhyRunningWolves() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  return (
    <section id="why-running-wolves" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-16 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <p className={`font-heading text-sm sm:text-base lg:text-lg text-brand tracking-widest uppercase reveal ${revealed ? "visible" : ""}`}>
              The Purpose
            </p>
            <h2 className={`section-heading text-warm-900 mt-1.5 sm:mt-2 reveal reveal-d1 ${revealed ? "visible" : ""}`}>
              Why Running
              <br />
              Wolves Exists
            </h2>
            <div className={`w-12 lg:w-16 h-0.5 lg:h-1 bg-brand mt-5 sm:mt-6 lg:mt-8 reveal reveal-d2 ${revealed ? "visible" : ""}`} />
            <p className={`body-text mt-5 sm:mt-6 lg:mt-8 reveal reveal-d3 ${revealed ? "visible" : ""}`}>
              Running Wolves was founded on a simple belief: people crave real connection.
              In a world that moves fast, we create spaces where community, creativity, and
              collaboration can thrive.
            </p>
            <p className={`body-text mt-3 sm:mt-4 lg:mt-6 reveal reveal-d4 ${revealed ? "visible" : ""}`}>
              We bring people together through cultural events, creative projects, and shared
              experiences that leave a lasting impact. This is not about entertainment. It is
              about belonging.
            </p>
          </div>

          <div className={`relative mt-4 lg:mt-0 reveal reveal-right ${revealed ? "visible" : ""}`}>
            <div className="aspect-[4/3] rounded-xl lg:rounded-2xl overflow-hidden">
              <img
                  src="/community-1.jpg"
                  alt="Community gathering"
                  className={`image-cover image-reveal ${revealed ? "visible" : ""}`}
                />
            </div>
            <div className="relative sm:absolute -bottom-4 sm:-bottom-5 lg:-bottom-6 left-0 sm:-left-5 lg:-left-6 bg-brand text-white p-4 sm:p-5 lg:p-6 rounded-xl lg:rounded-2xl max-w-[180px] sm:max-w-[200px] shadow-xl mt-4 sm:mt-0 sm:ml-5 lg:ml-0">
              <p className="font-heading text-2xl sm:text-3xl font-bold">4</p>
              <p className="text-xs sm:text-sm text-white/80 mt-0.5 sm:mt-1 leading-snug">
                Core pillars that drive everything we build
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mt-10 sm:mt-14 lg:mt-20">
          {["Community", "Creativity", "Connection"].map((title, i) => {
            const descs: Record<string, string> = {
              Community: "Building spaces where people belong and thrive together.",
              Creativity: "Bringing bold ideas to life through art, culture, and expression.",
              Connection: "Forging meaningful relationships through shared experiences.",
            };
            return (
              <div
                key={title}
                className={`bg-warm-50 rounded-xl p-4 sm:p-5 lg:p-6 border border-warm-200/50 reveal reveal-scale reveal-d${i + 2} ${revealed ? "visible" : ""}`}
              >
                <p className="font-heading text-xl sm:text-2xl font-bold text-warm-900">{title}</p>
                <p className="text-xs sm:text-sm text-warm-800/70 mt-1.5 sm:mt-2 leading-relaxed">{descs[title]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
