import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Footer() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-16 bg-warm-900 text-white overflow-hidden border-t border-warm-800/60"
    >
      {/* Cinematic gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-warm-900/50 to-warm-900" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Founder Statement & Direct Connection */}
          <div className={`space-y-6 sm:space-y-8 reveal ${revealed ? "visible" : ""}`}>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden ring-2 ring-brand/30 shrink-0">
                <img src="/Cornelius DP.jfif" alt="Cornelius Sangster" className="image-cover" />
              </div>
              <div>
                <p className="font-heading text-xl sm:text-2xl font-bold text-white tracking-wide">Cornelius Sangster</p>
                <p className="text-xs text-warm-200/50 uppercase tracking-wider">Founder & Community Builder</p>
              </div>
            </div>

            <blockquote className="text-lg sm:text-xl text-warm-200/80 italic leading-relaxed border-l-2 border-brand/40 pl-4 py-1">
              "We don't build projects. We build the spaces where human connection thrives. Let's create something meaningful together."
            </blockquote>

            <div className="pt-2">
              <a
                href="mailto:cornelius@runningwolves.com"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl shadow-lg shadow-brand/20 hover:shadow-brand/40 transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>Start a Conversation</span>
              </a>
            </div>
          </div>

          {/* Right Column: Navigation, Socials, & Info */}
          <div className={`grid grid-cols-2 gap-8 lg:gap-12 reveal reveal-d2 ${revealed ? "visible" : ""}`}>
            {/* Quick Links */}
            <div>
              <p className="font-heading text-base font-bold text-white tracking-wider uppercase mb-4 text-brand-light">On This Page</p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "Hero", href: "#hero" },
                  { label: "Why Running Wolves", href: "#why-running-wolves" },
                  { label: "Meet Cornelius", href: "#meet-cornelius" },
                  { label: "What We Create", href: "#what-we-create" },
                  { label: "Community Impact", href: "#community-impact" },
                  { label: "The Vision Expands", href: "#vision-expands" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-warm-200/60 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials & Brand Info */}
            <div className="flex flex-col justify-between h-full">
              <div>
                <p className="font-heading text-base font-bold text-white tracking-wider uppercase mb-4 text-brand-light">Connect</p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a
                      href="mailto:cornelius@runningwolves.com"
                      className="text-warm-200/60 hover:text-white transition-colors duration-200 flex items-center gap-1.5"
                    >
                      Email
                    </a>
                  </li>
                  <li>
                    <span className="text-warm-200/30 flex items-center gap-1.5 cursor-not-allowed">
                      Instagram <span className="text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-brand/20 text-brand/40 bg-brand/5">Soon</span>
                    </span>
                  </li>
                </ul>
              </div>

              {/* Logo / Small Brand block */}
              <div className="pt-8 lg:pt-0">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-warm-800/40 flex items-center justify-center overflow-hidden">
                    <img src="/Business Logo.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold leading-none text-white tracking-tight">Running Wolves</p>
                    <p className="text-[9px] text-warm-200/40 uppercase tracking-[0.2em] mt-0.5">LLC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Footer */}
        <div className={`mt-16 pt-8 border-t border-warm-800/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-warm-200/30 reveal reveal-d4 ${revealed ? "visible" : ""}`}>
          <p>&copy; {new Date().getFullYear()} Running Wolves LLC. All rights reserved.</p>
          <p>Built with purpose. Powered by community.</p>
        </div>
      </div>
    </footer>
  );
}
