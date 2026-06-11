import { useScrollReveal } from "../hooks/useScrollReveal";

const nodes = [
  { name: "Experiences", desc: "Events, dance nights, karaoke, and gatherings.", color: "bg-brand" },
  { name: "Community", desc: "Programs, youth engagement, and local initiatives.", color: "bg-amber-600" },
  { name: "Collaborations", desc: "Brand partnerships and creative alliances.", color: "bg-orange-600" },
  { name: "Media", desc: "Photo, video, and community storytelling.", color: "bg-yellow-700" },
  { name: "Merchandise", desc: "Apparel, limited releases, and brand goods.", color: "bg-warm-700" },
];

export default function FutureVision() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  return (
    <section id="vision-expands" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-16 bg-warm-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.5) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(180,83,9,0.5) 0%, transparent 50%)`
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <p className={`font-heading text-sm sm:text-base lg:text-lg text-brand tracking-widest uppercase text-center reveal ${revealed ? "visible" : ""}`}>
          The Road Ahead
        </p>
        <h2 className={`section-heading mt-1.5 sm:mt-2 text-center reveal reveal-d1 ${revealed ? "visible" : ""}`}>
          The Vision
          <br />
          Expands
        </h2>
        <p className={`text-warm-200/70 text-center max-w-xl mx-auto mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg reveal reveal-d2 ${revealed ? "visible" : ""}`}>
          This is just the beginning. We are building toward something bigger — more experiences, more impact, more ways to connect.
        </p>

        {/* ── Ecosystem Roadmap ── */}
        <div className="mt-10 sm:mt-14 lg:mt-16 max-w-4xl mx-auto">
          {/* Connection lines (decorative) */}
          <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0" style={{ opacity: revealed ? 0.12 : 0, transition: "opacity 1s ease-out 0.5s" }}>
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#b45309" stopOpacity="0" />
                <stop offset="50%" stopColor="#b45309" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="6 4" />
            <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="6 4" />
          </svg>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5 relative z-10">
            {nodes.map((node, i) => {
              const delay = Math.min(i + 2, 6);
              return (
                <div
                  key={node.name}
                  className={`eco-node flex-1 min-w-[140px] sm:min-w-[160px] lg:min-w-[180px] reveal reveal-scale reveal-d${delay} ${revealed ? "visible" : ""}`}
                >
                  <div className="bg-warm-800/60 border border-warm-700/40 rounded-xl p-4 sm:p-5 lg:p-6 group hover:border-brand/40 transition-all duration-500 hover:bg-warm-800/80 h-full flex flex-col hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(180,83,9,0.06)]">
                    <div className="flex items-center justify-between mb-2 sm:mb-3 gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${node.color} shrink-0`} />
                        <h3 className="font-heading text-base sm:text-lg lg:text-xl font-bold">{node.name}</h3>
                      </div>
                      <span className="badge-coming-soon shrink-0">Soon</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-warm-200/50 leading-relaxed flex-1">{node.desc}</p>
                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-warm-700/30 flex items-center gap-1.5 text-warm-200/30 text-[10px] sm:text-[11px]">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                      </svg>
                      <span>In development</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`text-center mt-10 sm:mt-14 lg:mt-16 reveal ${revealed ? "visible" : ""}`}>
          <p className="font-heading text-lg sm:text-xl lg:text-2xl text-warm-200/80">
            Interested in what we are building?
          </p>
          <a href="#footer" className="btn-primary mt-4 sm:mt-5 lg:mt-6 inline-flex group">
            <span>Let's Talk About It</span>
            <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
