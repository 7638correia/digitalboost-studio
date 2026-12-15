"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const text =
  "A DigitalBoost Studio não vende simplesmente websites. Criamos experiências digitais que ajudam negócios a crescer — para que sejam encontrados, percebidos e escolhidos.";
const highlight = ["experiências", "digitais", "crescer", "encontrados,", "percebidos", "escolhidos."];

const pillars = [
  { k: "O que fazemos", v: "Websites, landing pages e experiências digitais desenhadas à medida de cada negócio." },
  { k: "Como ajudamos", v: "Transformamos a tua presença online num canal que gera confiança e pedidos de contacto." },
  { k: "Porque nós", v: "Design de nível internacional, pensado para negócios reais — e para o telemóvel primeiro." },
];

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mf-word",
        { opacity: 0.14 },
        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: ".mf-text", start: "top 80%", end: "bottom 45%", scrub: true } },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section" aria-labelledby="manifesto-title">
      <div ref={ref} className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow" id="manifesto-title">
              (01) O estúdio
            </p>
          </div>
          <p className="mf-text text-[clamp(1.75rem,3.9vw,3.6rem)] leading-[1.08] font-medium tracking-[-0.035em] lg:col-span-9">
            {text.split(" ").map((w, i) => (
              <span key={i} className={`mf-word ${highlight.includes(w) ? "text-[var(--accent)]" : ""}`}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] md:mt-28 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.k} data-reveal data-delay={i * 0.08} className="bg-[var(--bg)] p-7 md:p-9">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--accent)] uppercase">0{i + 1} — {p.k}</p>
              <p className="mt-5 text-lg leading-snug text-[var(--color-fg-soft)] md:text-xl">{p.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
