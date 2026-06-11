import { useEffect, useState } from "react";

const sections = [
  "hero",
  "why-running-wolves",
  "meet-cornelius",
  "what-we-create",
  "community-impact",
  "vision-expands",
  "connect",
];

export function useActiveSection(): string {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.3;
      let current = "hero";

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return active;
}
