import { useEffect, useRef, useState } from "react";

interface NavSection {
  label: string;
  href: string;
  active: boolean;
  locked: boolean;
  status?: string;
  desc?: string;
  subItems: string[];
}

const storySections = [
  { id: "hero", label: "Hero" },
  { id: "why-running-wolves", label: "Why Running Wolves Exists" },
  { id: "meet-cornelius", label: "Meet Cornelius" },
  { id: "what-we-create", label: "What We Create" },
  { id: "community-impact", label: "Community Impact" },
  { id: "vision-expands", label: "The Vision Expands" },
  { id: "connect", label: "Connect With Cornelius" },
];

const navSections: NavSection[] = [
  { label: "Home", href: "#hero", active: true, locked: false, subItems: [] },
  {
    label: "About Running Wolves",
    href: "#",
    active: false,
    locked: true,
    status: "Future Chapter",
    desc: "The deep story behind our origins, philosophy, and founder's vision.",
    subItems: ["Our Story", "Mission & Vision", "Founder Journey"],
  },
  {
    label: "Experiences",
    href: "#",
    active: false,
    locked: true,
    status: "Coming Soon",
    desc: "Dance nights, karaoke, and curated spaces designed for belonging.",
    subItems: ["Dance Nights", "Karaoke Events", "Community Gatherings", "Special Experiences"],
  },
  {
    label: "Community",
    href: "#",
    active: false,
    locked: true,
    status: "In Development",
    desc: "Youth initiatives, local programs, and spaces built to support growth.",
    subItems: ["Community Programs", "Youth Engagement", "Volunteer Opportunities", "Local Initiatives"],
  },
  {
    label: "Collaborations",
    href: "#",
    active: false,
    locked: true,
    status: "Future Chapter",
    desc: "Creative partnerships with local brands, artists, and sponsors.",
    subItems: ["Brand Partnerships", "Community Partners", "Creative Collaborations", "Sponsorship Opportunities"],
  },
  {
    label: "Media",
    href: "#",
    active: false,
    locked: true,
    status: "Coming Soon",
    desc: "Storytelling, event archives, and photo and video showcases.",
    subItems: ["Photo Gallery", "Video Stories", "Event Highlights", "Community Spotlight"],
  },
  {
    label: "Merchandise",
    href: "#",
    active: false,
    locked: true,
    status: "Coming Soon",
    desc: "Exclusive apparel and community goods representing the movement.",
    subItems: ["Apparel", "Limited Releases", "Community Merchandise"],
  },
  { label: "Contact", href: "#footer", active: false, locked: false, subItems: [] },
];

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  pastHero: boolean;
  activeSection: string;
}

export default function Sidebar({ open, onToggle, onClose, pastHero, activeSection }: SidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (open && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    onClose();
  };

  /* ---- DESKTOP FLOATING NAV RAIL ---- */
  const railBg = pastHero
    ? "bg-warm-900/80 glass-dark border border-white/10 shadow-2xl"
    : "bg-transparent";

  const progressPercent = Math.round(scrollProgress * 100);

  return (
    <>
      {/* Overlay (with removed heavy blur to fix white artifacts) */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* ===== DESKTOP FLOATING NAV RAIL (visible after hero) ===== */}
      <div
        onClick={onToggle}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
        role="button"
        tabIndex={0}
        aria-label="Open menu"
        className={`
          hidden lg:flex nav-rail cursor-pointer select-none group
          ${pastHero ? "nav-rail-visible" : "nav-rail-hidden"}
          ${railBg}
          hover:bg-warm-900/90 hover:border-brand/30 hover:shadow-[0_0_30px_rgba(180,83,9,0.15)]
        `}
      >
        <div className="w-6 h-6 rounded-md bg-warm-800/50 flex items-center justify-center overflow-hidden transition-all duration-200 group-hover:scale-105 group-hover:bg-warm-800/70">
          <img src="/Business Logo.png" alt="" className="w-4 h-4 object-contain brightness-0 invert" />
        </div>

        {/* Vertical scroll progress bar */}
        <div className="relative w-0.5 flex-1 my-2 bg-warm-800/30 rounded-full overflow-hidden min-h-[60px]">
          <div
            className="absolute bottom-0 left-0 w-full bg-brand rounded-full transition-all duration-150 ease-out"
            style={{ height: `${progressPercent}%` }}
          />
        </div>

        <div className="flex flex-col items-center gap-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-warm-200/50 transition-all duration-200 group-hover:text-brand group-hover:scale-110">
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
          <span className="text-[6px] text-warm-200/0 uppercase tracking-[0.25em] [writing-mode:vertical-rl] transition-all duration-300 group-hover:text-brand/70 h-0 group-hover:h-4 overflow-hidden">
            Open
          </span>
        </div>
        <div className="w-0.5 h-6 bg-brand/30 rounded-full transition-all duration-200 group-hover:h-8 group-hover:bg-brand/60" />
        <span className="text-[7px] text-warm-200/30 uppercase tracking-[0.3em] [writing-mode:vertical-rl] transition-all duration-200 group-hover:text-warm-200/60">Menu</span>
      </div>

      {/* ===== MOBILE NAV RAIL (visible after hero) ===== */}
      <div
        onClick={onToggle}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
        role="button"
        tabIndex={0}
        aria-label="Open menu"
        className={`
          lg:hidden fixed z-40 transition-all duration-500 ease-out cursor-pointer select-none group
          ${pastHero ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}
          bottom-6 left-1/2 -translate-x-1/2
          glass-dark border border-white/10 shadow-2xl
          flex items-center gap-3 px-5 py-3 rounded-full
          active:scale-95 active:border-brand/30
        `}
      >
        <div className="w-5 h-5 rounded bg-warm-800/50 flex items-center justify-center overflow-hidden transition-all duration-200 group-hover:scale-105">
          <img src="/Business Logo.png" alt="" className="w-3.5 h-3.5 object-contain brightness-0 invert" />
        </div>
        <span className="text-xs text-warm-200/70 font-medium transition-all duration-200 group-hover:text-white">Menu</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-warm-200/50 transition-all duration-200 group-hover:text-brand">
          <path d="M3 12h18M3 6h18M3 18h18" />
        </svg>
      </div>

      {/* ===== FULL SIDEBAR (Reduced width to 320px) ===== */}
      <aside
        ref={sidebarRef}
        className={`
          fixed left-0 top-0 h-full z-50
          w-full lg:w-[320px]
          transition-transform duration-300 ease-out will-change-transform
          ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-[calc(64px-100%)]"}
        `}
      >
        <div className="relative h-full w-full bg-warm-900 text-white flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-warm-800/50">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-warm-800/50 flex items-center justify-center overflow-hidden">
                <img src="/Business Logo.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
              </div>
              <div>
                <p className="font-heading text-base font-bold leading-none text-white tracking-tight">Running Wolves</p>
                <p className="text-[9px] text-warm-200/50 uppercase tracking-[0.2em] mt-0.5">LLC</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-warm-200/50 hover:text-white hover:bg-warm-800/50 transition-all duration-200"
              aria-label="Close menu"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Founder Profile Card (Immediate human connection) */}
          <div className="px-5 py-4 border-b border-warm-800/50 bg-warm-950/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-brand/40 shrink-0">
                  <img src="/Cornelius DP.jfif" alt="Cornelius Sangster" className="image-cover" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-warm-900 shadow-[0_0_6px_#10b981] animate-pulse" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white tracking-wide leading-tight">Cornelius Sangster</p>
                <p className="text-[9px] text-warm-200/40 uppercase tracking-wider font-semibold">Founder & Community Builder</p>
              </div>
            </div>
            <span className="text-[8px] uppercase tracking-widest text-emerald-500/80 bg-emerald-500/5 border border-emerald-500/30 px-1.5 py-0.5 rounded-md font-mono">Live</span>
          </div>

          {/* Scrollable Navigation Sections */}
          <div className="flex-1 overflow-y-auto custom-scrollbar py-2">
            
            {/* ── SITE NAVIGATION ── */}
            <nav className="px-3.5 py-2 space-y-1">
              {navSections.filter(n => !n.locked).map((section) => (
                <a
                  key={section.label}
                  href={section.href}
                  onClick={() => onClose()}
                  className={`nav-section block ${section.active ? "active" : ""} hover:bg-warm-800/30`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-heading text-base font-semibold tracking-wide ${
                        section.active ? "text-white" : "text-warm-200/80 hover:text-white"
                      }`}
                    >
                      {section.label}
                    </span>
                    {section.active && <span className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_8px_#D97706] shrink-0 animate-pulse" />}
                  </div>
                </a>
              ))}
            </nav>

            {/* ── STORY NAVIGATION (Staggered Entry) ── */}
            <div className="px-5 py-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-warm-200/30 mb-2">On This Page</p>
              <nav className="space-y-0.5">
                {storySections.map((s, i) => {
                  const isActive = activeSection === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => scrollTo(s.id)}
                      style={{
                        transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                        transitionDelay: open ? `${i * 40 + 80}ms` : "0ms",
                        opacity: open ? 1 : 0,
                        transform: open ? "translateX(0)" : "translateX(-12px)",
                      }}
                      className={`
                        w-full text-left flex items-center gap-2.5 px-3 py-1.5 rounded-lg
                        transition-all duration-200 text-xs
                        ${isActive
                          ? "bg-brand/10 text-brand-light font-medium shadow-[inset_1px_0_0_rgba(217,119,6,0.3)]"
                          : "text-warm-200/60 hover:text-warm-200/80 hover:bg-warm-800/30"
                        }
                      `}
                    >
                      <span className={`w-1 h-1 rounded-full shrink-0 transition-all duration-200 ${isActive ? "bg-brand scale-125 shadow-[0_0_6px_#D97706]" : "bg-warm-200/20"}`} />
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* ── SCROLL PROGRESS ── */}
            <div className="px-5 py-2">
              <div className="h-px bg-warm-800/30 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-brand/50 transition-all duration-150 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-[10px] text-warm-200/20 text-right mt-1 font-mono">{progressPercent}%</p>
            </div>

            {/* ── FUTURE ROADMAP CARDS (Visually locked preview cards) ── */}
            <div className="px-5 py-4 border-t border-warm-800/40">
              <p className="text-[10px] uppercase tracking-[0.2em] text-warm-200/30 mb-3">Future Chapters</p>
              <div className="space-y-3 pr-1">
                {navSections.filter(n => n.locked).map((section, i) => (
                  <div
                    key={section.label}
                    style={{
                      transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                      transitionDelay: open ? `${(i + storySections.length) * 30 + 120}ms` : "0ms",
                      opacity: open ? 1 : 0,
                      transform: open ? "translateY(0)" : "translateY(8px)",
                    }}
                    className="bg-warm-800/20 border border-warm-800/60 rounded-xl p-3 hover:border-brand/20 transition-all duration-300 group/card"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-heading text-sm font-semibold tracking-wide text-warm-200 group-hover/card:text-white transition-colors">{section.label}</span>
                      <span className="text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-brand/20 text-brand/80 bg-brand/5 shrink-0 font-medium">{section.status || "Coming Soon"}</span>
                    </div>
                    <p className="text-[10px] text-warm-200/40 mt-1.5 leading-relaxed group-hover/card:text-warm-200/50 transition-colors">
                      {section.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom brand footer and mini manifesto */}
          <div className="px-5 py-4 border-t border-warm-800/50 bg-warm-950/10 space-y-2 mt-auto">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-warm-800/50 flex items-center justify-center overflow-hidden">
                <img src="/Business Logo.png" alt="" className="w-3.5 h-3.5 object-contain brightness-0 invert" />
              </div>
              <p className="text-[10px] text-warm-200/40 font-mono">Running Wolves LLC</p>
            </div>
            <p className="text-[10px] text-warm-200/30 leading-relaxed italic">
              "We don't build projects. We build the spaces where human connection thrives."
            </p>
          </div>

          {/* Slim rail for desktop overlay toggling (visible when closed) */}
          <div
            onClick={onToggle}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}
            role="button"
            tabIndex={0}
            aria-label="Open menu"
            className={`
              absolute inset-y-0 right-0 w-16 flex flex-col items-center pt-5 pb-3 bg-warm-900 z-10
              transition-all duration-200 cursor-pointer select-none
              border-l border-warm-800/30
              group
              ${open ? "opacity-0 pointer-events-none" : "opacity-100"}
              hover:bg-warm-800/60 hover:border-brand/30 hover:shadow-[inset_0_0_20px_rgba(180,83,9,0.08)]
            `}
          >
            {/* Logo mark */}
            <div className="w-7 h-7 rounded-lg bg-warm-800/40 flex items-center justify-center overflow-hidden transition-all duration-200 group-hover:bg-warm-800/60 group-hover:scale-105">
              <img src="/Business Logo.png" alt="" className="w-4.5 h-4.5 object-contain brightness-0 invert" />
            </div>

            {/* Vertical scroll progress bar in slim bar */}
            <div className="relative w-0.5 flex-1 my-2 bg-warm-800/30 rounded-full overflow-hidden min-h-[60px]">
              <div
                className="absolute bottom-0 left-0 w-full bg-brand rounded-full transition-all duration-150 ease-out"
                style={{ height: `${progressPercent}%` }}
              />
            </div>

            {/* Burger icon */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-warm-200/50 transition-all duration-200 group-hover:text-brand group-hover:bg-brand/10">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              </div>
              <span className="text-[6px] text-warm-200/0 uppercase tracking-[0.3em] [writing-mode:vertical-rl] transition-all duration-300 group-hover:text-brand/70 h-0 group-hover:h-5 overflow-hidden">
                Open Menu
              </span>
              <span className="text-[8px] text-warm-200/20 uppercase tracking-[0.25em] [writing-mode:vertical-rl] transition-opacity duration-300 group-hover:opacity-0">
                Menu
              </span>
            </div>

            {/* Bottom accent line */}
            <div className="w-8 h-0.5 mt-3 rounded-full bg-warm-800/50 transition-all duration-300 group-hover:w-10 group-hover:bg-brand/40" />
          </div>
        </div>
      </aside>
    </>
  );
}
