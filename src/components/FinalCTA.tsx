import { useScrollReveal } from "../hooks/useScrollReveal";

export default function FinalCTA() {
  const { ref: sectionRef, revealed } = useScrollReveal();

  return (
    <section id="connect" ref={sectionRef} className="py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-16 bg-warm-50 relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <p className={`font-heading text-sm sm:text-base lg:text-lg text-brand tracking-widest uppercase text-center reveal ${revealed ? "visible" : ""}`}>
          Connect
        </p>
        <h2 className={`section-heading text-warm-900 mt-1.5 sm:mt-3 text-center reveal reveal-d1 ${revealed ? "visible" : ""}`}>
          Start a Conversation
        </h2>
        
        {/* Stationery / Envelope-style Letter Card */}
        <div className={`mt-10 sm:mt-12 bg-white border border-warm-200 shadow-xl rounded-2xl p-6 sm:p-10 lg:p-12 relative overflow-hidden reveal reveal-d2 ${revealed ? "visible" : ""}`}>
          {/* Subtle accent lines */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand/20 via-brand to-brand/20" />
          
          <div className="space-y-6 text-warm-800/90 leading-relaxed font-sans text-sm sm:text-base md:text-lg">
            <p className="font-medium text-warm-900">Hello,</p>
            <p>
              You have seen the vision of what we are building at Running Wolves. 
              Our movement is built on real connections, and every great community effort begins with a single conversation.
            </p>
            <p>
              Whether you are a community leader looking to collaborate, an event organizer wanting to partner, 
              or someone who simply believes in our mission — I would love to hear from you.
            </p>
            <p>Let's discuss how we can create something meaningful together.</p>
            
            {/* Signature Block */}
            <div className="pt-6 border-t border-warm-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs sm:text-sm text-warm-800/50 uppercase tracking-widest">Sincerely,</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-brand/30">
                    <img src="/Cornelius DP.jfif" alt="Cornelius Sangster" className="image-cover" />
                  </div>
                  <div>
                    <p className="font-heading text-base sm:text-lg font-bold text-warm-900 leading-tight">Cornelius Sangster</p>
                    <p className="text-xs text-warm-800/50">Founder & Community Builder</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                <a 
                  href="mailto:cornelius@runningwolves.com" 
                  className="btn-primary group w-full sm:w-auto text-center justify-center py-3 px-6 rounded-xl flex items-center gap-2"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>Email Cornelius</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
