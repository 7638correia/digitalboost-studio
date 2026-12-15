"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";

/**
 * Cursor contextual: anel + ponto. Só existe em dispositivos com rato.
 * - links/botões → anel cresce
 * - [data-cursor="Texto"] → anel preenchido com etiqueta
 * - campos de texto → barra de texto
 * Também alimenta as variáveis --mx/--my usadas pelo spotlight de fundo.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !ring.current || !dot.current || !root.current) return;
    document.documentElement.classList.add("has-cursor");
    const reduced = prefersReducedMotion();
    const rx = gsap.quickTo(ring.current, "x", { duration: reduced ? 0 : 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: reduced ? 0 : 0.5, ease: "power3.out" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power3.out" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power3.out" });
    const el = root.current;
    const html = document.documentElement;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      html.style.setProperty("--mx", `${e.clientX}px`);
      html.style.setProperty("--my", `${e.clientY}px`);
      el.dataset.hidden = "false";
    };

    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest) return;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        el.dataset.state = "label";
        setLabel(labelled.dataset.cursor || "");
        return;
      }
      if (t.closest("input:not([type=radio]):not([type=checkbox]), textarea")) {
        el.dataset.state = "text";
        return;
      }
      if (t.closest("a, button, [role=button], label, select, summary")) {
        el.dataset.state = "link";
        return;
      }
      el.dataset.state = "";
    };

    const leave = () => (el.dataset.hidden = "true");
    const down = () => gsap.to(ring.current, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={root} className="cursor" data-hidden="true" aria-hidden="true">
        <div ref={ring} className="cursor-ring">
          <span className="cursor-label">{label}</span>
        </div>
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
