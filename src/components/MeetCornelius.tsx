import { useScrollReveal } from "../hooks/useScrollReveal";

export default function MeetCornelius() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  const highlights = [
    { label: "Community Leadership", desc: "Building and nurturing local communities through consistent engagement and programming." },
    { label: "Youth Initiatives", desc: "Creating pathways for young people to discover their potential through creative programs." },
    { label: "Media Production", desc: "Producing content that amplifies voices and tells authentic stories." },
    { label: "Strategic Advisory", desc: "Guiding organizations and individuals toward meaningful community impact." },
    { label: "Creative Collaborations", desc: "Partnering with artists, organizations, and brands to create unforgettable experiences." },
  ];

  return (
    <section id="meet-cornelius" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-16 bg-warm-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className={`font-heading text-sm sm:text-base lg:text-lg text-brand tracking-widest uppercase text-center reveal ${revealed ? "visible" : ""}`}>
          The Founder
        </p>
        <h2 className={`section-heading text-warm-900 mt-1.5 sm:mt-2 text-center reveal reveal-d1 ${revealed ? "visible" : ""}`}>
          Meet Cornelius
          <br />
          Sangster
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mt-10 sm:mt-14 lg:mt-16">
          <div className={`reveal reveal-left ${revealed ? "visible" : ""}`}>
            <div className="relative group">
              <div className="aspect-[4/5] rounded-xl lg:rounded-2xl overflow-hidden max-w-md lg:max-w-none mx-auto lg:mx-0">
                <img
                  src="/Cornelius Image.jfif"
                  alt="Cornelius Sangster"
                  className={`image-cover image-reveal ${revealed ? "visible" : ""}`}
                />
              </div>

              <div className="relative sm:absolute -bottom-3 sm:-bottom-4 right-0 sm:-right-4 mt-3 sm:mt-0 max-w-[260px] sm:max-w-none mx-auto sm:mx-0">
                <div className="bg-white/80 backdrop-blur-xl rounded-xl lg:rounded-2xl p-3 sm:p-4 shadow-xl border border-white/50">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0 ring-2 ring-brand/20">
                      <img src="/Cornelius DP.jfif" alt="Cornelius" className="image-cover" />
                    </div>
                    <div>
                      <p className="font-heading text-base sm:text-lg font-bold text-warm-900 leading-tight">Cornelius Sangster</p>
                      <p className="text-xs text-warm-800/60">Founder, Running Wolves LLC</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`flex flex-col justify-center reveal reveal-right ${revealed ? "visible" : ""}`}>
            <p className="body-text">
              Cornelius Sangster is a community builder, creative producer, and strategic advisor
              dedicated to creating spaces where people connect, collaborate, and grow. With years
              of experience in community leadership, youth programming, media production, and event
              curation, he brings a unique vision to everything he builds.
            </p>
            <p className="body-text mt-3 sm:mt-4">
              Running Wolves LLC is the culmination of that vision — a platform for cultural
              experiences, creative collaborations, and meaningful community impact.
            </p>

            <div className="relative my-8 pl-6 border-l-2 border-brand/40 bg-warm-200/20 py-4 pr-4 rounded-r-lg">
              <span className="absolute -top-3 left-2 text-7xl text-brand/15 font-serif select-none pointer-events-none">“</span>
              <p className="font-heading text-2xl sm:text-3xl text-warm-900/80 italic leading-tight relative z-10 pl-2">
                "People trust people. Not companies. Not logos."
              </p>
            </div>

            <div className="w-full h-px bg-warm-200 mb-6 sm:mb-8" />

            <div className="space-y-4">
              {highlights.map((h, i) => (
                <div
                  key={h.label}
                  className={`flex gap-3 sm:gap-4 reveal reveal-left reveal-d${Math.min(i + 1, 6)} ${revealed ? "visible" : ""}`}
                >
                  <span className="font-heading text-lg sm:text-xl font-bold text-brand shrink-0 w-6">0{i + 1}</span>
                  <div>
                    <p className="font-heading text-base sm:text-lg font-bold text-warm-900">{h.label}</p>
                    <p className="text-xs sm:text-sm text-warm-800/70 mt-0.5 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
