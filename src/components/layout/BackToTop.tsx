"use client";

import { useEffect, useState } from "react";
import { useExperience } from "@/components/providers/Experience";
import { Arrow } from "@/components/ui/Arrow";

export function BackToTop() {
  const { scrollTo } = useExperience();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setShow(window.scrollY > window.innerHeight * 1.2);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const c = 2 * Math.PI * 22;
  return (
    <button
      type="button"
      onClick={() => scrollTo(0)}
      aria-label="Voltar ao topo"
      className="fixed right-4 bottom-4 z-[80] grid h-14 w-14 place-items-center rounded-full border border-[var(--line)] bg-[rgba(14,17,22,0.8)] backdrop-blur-md transition-all duration-500 hover:border-[var(--accent)] md:right-6 md:bottom-6"
      style={{ opacity: show ? 1 : 0, transform: show ? "none" : "translateY(16px)", pointerEvents: show ? "auto" : "none" }}
      tabIndex={show ? 0 : -1}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="22" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray={c} strokeDashoffset={c * (1 - progress)} />
      </svg>
      <Arrow className="h-4 w-4" dir="n" />
    </button>
  );
}
