import { useEffect, useState } from "react";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const zoom = 1 + scrollY * 0.0003;
  const parallax = scrollY * 0.15;

  return (
    <section id="hero" className="relative min-h-[90svh] sm:min-h-screen flex items-center overflow-hidden bg-warm-900">
        <div className="absolute inset-0" style={{ transform: `scale(${zoom})`, transition: "transform 0.1s linear" }}>
        <img
          src="/hero-bg.jpg"
          alt=""
          className="image-cover"
          style={{ transform: `translateY(${parallax}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-900/80 via-warm-900/65 to-warm-900/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-900/25 via-transparent to-transparent" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-32">
        <div className="max-w-3xl">
          <p className="font-heading text-base sm:text-lg lg:text-xl text-brand tracking-widest uppercase opacity-0 animate-[fadeIn_0.8s_ease-out_0.1s_forwards]">
            Cornelius Sangster
          </p>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] mt-3 sm:mt-4">
            <span className="hero-line"><span>Community.</span></span>
            <span className="hero-line"><span>Creativity.</span></span>
            <span className="hero-line"><span>Connection.</span></span>
          </h1>

          <p className="text-sm sm:text-base lg:text-xl text-warm-200/80 max-w-xl mt-4 sm:mt-6 leading-relaxed opacity-0 animate-[fadeIn_0.8s_ease-out_0.9s_forwards]">
            Running Wolves LLC is a community-rooted movement built to bring people together through culture, collaboration, and shared experiences.
          </p>

          <div className="relative mt-8 sm:mt-10 opacity-0 animate-[fadeIn_0.8s_ease-out_1.2s_forwards]">
            <div className="absolute -inset-8 pointer-events-none" style={{ background: "radial-gradient(circle, rgba(217,119,6,0.12), transparent 70%)" }} />
            <div className="relative flex flex-col sm:flex-row gap-5">
              <a href="#why-running-wolves" className="btn-primary group">
                <span>Explore the Movement</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#meet-cornelius" className="btn-secondary group">
                <span>Meet Cornelius</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-warm-200/50 opacity-0 animate-[fadeIn_0.8s_ease-out_1.5s_forwards]">
          <span className="text-[10px] lg:text-xs uppercase tracking-[0.25em] text-warm-200/40">Scroll to Explore</span>
          <div className="scroll-arrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
