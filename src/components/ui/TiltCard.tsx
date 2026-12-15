"use client";

import { useRef } from "react";

/** Cartão com spotlight que segue o cursor e uma inclinação 3D subtil. */
export function TiltCard({ children, className = "", tilt = 6 }: { children: React.ReactNode; className?: string; tilt?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;

  return (
    <div
      ref={ref}
      className={`spot card transition-transform duration-500 ease-out will-change-transform ${className}`}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--sx", `${x * 100}%`);
        el.style.setProperty("--sy", `${y * 100}%`);
        if (fine()) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * tilt}deg) rotateY(${(x - 0.5) * tilt}deg)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}
