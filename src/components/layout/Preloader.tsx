"use client";

import { useEffect, useState } from "react";
import { BoostSymbol } from "@/components/brand/Logo";

/** Preloader curto: o símbolo desenha-se, a contagem chega a 100 e a cortina sobe. */
export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("db-seen") === "1";
      sessionStorage.setItem("db-seen", "1");
    } catch {}
    const total = reduced ? 0 : seen ? 450 : 1300;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = total === 0 ? 1 : Math.min(1, (t - start) / total);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else {
        setDone(true);
        (window as unknown as { __dbReady?: boolean }).__dbReady = true;
        window.dispatchEvent(new Event("db:ready"));
        window.setTimeout(() => setGone(true), 1000);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;
  return (
    <div className="preloader" data-done={done} aria-hidden="true">
      <div className="flex flex-col items-center gap-8">
        <BoostSymbol className="w-28 text-white md:w-36" animated />
        <div className="flex w-56 items-center justify-between gap-6 font-mono text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
          <span>Boosting</span>
          <span className="tabular-nums text-white">{String(count).padStart(3, "0")}</span>
        </div>
        <div className="h-px w-56 overflow-hidden bg-[var(--line)]">
          <div className="h-full bg-[var(--accent)]" style={{ width: `${count}%` }} />
        </div>
      </div>
    </div>
  );
}
