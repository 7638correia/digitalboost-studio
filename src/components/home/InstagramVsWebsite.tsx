"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { BrowserFrame, MiniSite } from "@/components/projects/MiniSite";
import type { MiniContent, MiniTheme } from "@/lib/projects";
import { Button } from "@/components/ui/Button";

const siteTheme: MiniTheme = {
  bg: "#0E1116",
  surface: "#171B23",
  fg: "#FFFFFF",
  muted: "#9AA3B2",
  accent: "#D4FF3A",
  accentFg: "#0E1116",
  font: "grotesk",
  radius: 999,
  layout: "split",
  pattern: "grid",
};
const siteContent: MiniContent = {
  brand: "O TEU NEGÓCIO",
  nav: ["Serviços", "Preços", "Contacto"],
  kicker: "Aberto hoje · 9h–19h",
  title: "Tudo o que o cliente precisa, num só lugar.",
  sub: "Serviços, preços, localização e marcação — claros em qualquer ecrã.",
  cta: "Marcar agora",
  ctaAlt: "Como chegar",
  blockTitle: "Serviços",
  items: [
    { label: "Serviço principal", meta: "desde [€]" },
    { label: "Serviço premium", meta: "desde [€]" },
    { label: "Pacote completo", meta: "desde [€]" },
  ],
  infoTitle: "Encontra-nos",
  info: ["Morada e mapa", "Telefone e WhatsApp"],
};

const dms = [
  { t: "Quanto custa?", x: "8%", y: "18%" },
  { t: "Têm vaga sábado?", x: "62%", y: "12%" },
  { t: "Onde ficam?", x: "4%", y: "62%" },
  { t: "Estão abertos hoje?", x: "64%", y: "58%" },
];

const pains = ["Informação perdida em stories", "Perguntas repetidas por mensagem", "Invisível nas pesquisas do Google"];
const gains = ["Preços e serviços sempre claros", "Contacto e marcação num toque", "Encontrado por quem procura"];

export function InstagramVsWebsite() {
  const [pos, setPos] = useState(50);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Pequena demonstração automática quando a secção aparece
  useEffect(() => {
    if (!stage.current || prefersReducedMotion()) return;
    const obj = { v: 50 };
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: stage.current, start: "top 70%", once: true } })
        .to(obj, { v: 78, duration: 1.1, ease: "power3.inOut", onUpdate: () => !touched.current && setPos(obj.v) })
        .to(obj, { v: 24, duration: 1.3, ease: "power3.inOut", onUpdate: () => !touched.current && setPos(obj.v) })
        .to(obj, { v: 50, duration: 1, ease: "power3.inOut", onUpdate: () => !touched.current && setPos(obj.v) });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="section overflow-hidden" aria-labelledby="ig-title">
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-40" />
      <div className="wrap relative">
        <p className="eyebrow">(02) Presença digital</p>
        <h2 id="ig-title" className="sr-only">
          Your business deserves more than just an Instagram page.
        </h2>
        <div aria-hidden="true" className="split-ready display display-lg mt-8 uppercase">
          <span className="split-line">
            <span className="split-inner">Your business</span>
          </span>
          <span className="split-line">
            <span className="split-inner">
              deserves <span className="serif-i normal-case text-[var(--accent)]">more</span> than
            </span>
          </span>
          <span className="split-line">
            <span className="split-inner text-[var(--muted)]">just an Instagram page.</span>
          </span>
        </div>

        <div className="mt-10 grid items-end gap-8 md:grid-cols-2">
          <p data-reveal className="lead">
            Cria uma presença digital profissional, conquista a confiança dos teus clientes e transforma visitantes em
            oportunidades de negócio.
          </p>
          <div data-reveal className="md:text-right">
            <Button href="/contacto" variant="ghost">
              Quero sair só do Instagram
            </Button>
          </div>
        </div>

        {/* Comparador */}
        <div
          ref={stage}
          data-reveal
          data-cursor="Arrastar"
          className="relative mt-14 aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--surface)] select-none sm:aspect-[16/10] md:mt-20 lg:aspect-[16/8]"
        >
          {/* Lado A: só Instagram */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#1d222c,#0e1116_70%)]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-[78%] max-h-[520px] w-auto" style={{ aspectRatio: "9 / 17" }}>
                <div className="absolute inset-0 rounded-[2.2rem] border border-[#323947] bg-[#12161c] p-[6%]">
                  <div className="flex items-center gap-[6%]">
                    <div className="aspect-square w-[24%] rounded-full bg-[conic-gradient(#3a4352,#9aa3b2,#3a4352)] p-[3px]">
                      <div className="h-full w-full rounded-full bg-[#12161c]" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-2 w-3/4 rounded bg-[#2c3340]" />
                      <div className="h-2 w-1/2 rounded bg-[#232a35]" />
                    </div>
                  </div>
                  <p className="mt-[8%] font-mono text-[clamp(8px,1vw,11px)] text-[var(--muted)]">@o.teu.negocio · link na bio</p>
                  <div className="mt-[6%] grid grid-cols-3 gap-[3px]">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div key={i} className="aspect-square rounded-[3px]" style={{ background: `hsl(220 12% ${12 + ((i * 7) % 11)}%)` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {dms.map((d, i) => (
              <div
                key={d.t}
                className="absolute rounded-2xl rounded-bl-sm border border-[#323947] bg-[#1b2029] px-3 py-2 text-[clamp(11px,1.3vw,15px)] text-[var(--color-fg-soft)] shadow-xl"
                style={{ left: d.x, top: d.y, animation: `floaty ${5 + i}s ease-in-out ${i * 0.4}s infinite` }}
              >
                {d.t}
                <span className="ml-2 font-mono text-[10px] text-[#ff8a8a]">sem resposta</span>
              </div>
            ))}
            <ul className="absolute bottom-[5%] left-[4%] hidden space-y-2 md:block">
              {pains.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                  <span className="grid h-5 w-5 place-items-center rounded-full border border-[#ff8a8a55] text-[10px] text-[#ff8a8a]">✕</span>
                  {p}
                </li>
              ))}
            </ul>
            <span className="chip absolute top-5 left-5 bg-[var(--bg)]">Só Instagram</span>
          </div>

          {/* Lado B: com website */}
          <div className="absolute inset-0 bg-[#0b0d11]" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
            <div className="absolute inset-0 flex items-center justify-center p-[5%] md:p-[6%]">
              <BrowserFrame url="oteunegocio.pt" className="w-full max-w-[880px]">
                <div className="aspect-[16/10] overflow-hidden">
                  <MiniSite theme={siteTheme} content={siteContent} />
                </div>
              </BrowserFrame>
            </div>
            <ul className="absolute right-[4%] bottom-[5%] hidden space-y-2 text-right md:block">
              {gains.map((p) => (
                <li key={p} className="flex items-center justify-end gap-2 text-sm text-white">
                  {p}
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-ink)]">✓</span>
                </li>
              ))}
            </ul>
            <span className="chip chip-accent absolute top-5 right-5 bg-[var(--bg)]">Com website</span>
          </div>

          {/* Pega */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-[var(--accent)]" style={{ left: `${pos}%` }}>
            <div className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_40px_rgba(212,255,58,0.5)]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={pos}
            onChange={(e) => {
              touched.current = true;
              setPos(Number(e.target.value));
            }}
            aria-label="Comparar: só Instagram (esquerda) e com website (direita)"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
        <ul className="mt-6 grid gap-2 text-sm md:hidden">
          {gains.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-ink)]">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
