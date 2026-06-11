import { useEffect, useState } from "react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [phase, setPhase] = useState<"loading" | "fading">("loading");

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase("fading"), 4400);
    return () => clearTimeout(fadeTimer);
  }, []);

  useEffect(() => {
    if (phase !== "fading") return;
    const doneTimer = setTimeout(onComplete, 800);
    return () => clearTimeout(doneTimer);
  }, [phase, onComplete]);

  return (
    <div className={`loader-container ${phase === "fading" ? "fade-out" : ""}`}>
      <div className="loader-grain" />

      <div className="absolute inset-0 bg-gradient-to-b from-warm-900 via-warm-900/95 to-warm-900 pointer-events-none" />

      <div className="relative flex flex-col items-center justify-center">
        <div className="loader-glow" />
        <div className="loader-logo-ring" />

        <img
          src="/Business Logo.png"
          alt="Running Wolves"
          className="loader-logo brightness-0 invert"
        />
      </div>

      <div className="loader-tagline">
        <span className="loader-word">Community.</span>
        <span className="loader-word">Creativity.</span>
        <span className="loader-word">Connection.</span>
      </div>

      <div className="loader-line" />
    </div>
  );
}
