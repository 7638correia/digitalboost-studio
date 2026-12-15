"use client";

import { useState } from "react";
import { BrowserFrame, MiniSite } from "@/components/projects/MiniSite";
import type { MiniContent, MiniTheme } from "@/lib/projects";
import { SplitText } from "@/components/ui/SplitText";

type Style = { id: string; label: string; note: string; theme: MiniTheme; content: Partial<MiniContent> };

const base: MiniContent = {
  brand: "O TEU NEGÓCIO",
  nav: ["Serviços", "Sobre", "Contacto"],
  kicker: "O teu setor · A tua cidade",
  title: "O teu negócio, no seu melhor.",
  sub: "O mesmo conteúdo, cinco personalidades. O estilo certo depende de quem és e de quem queres atrair.",
  cta: "Pedir orçamento",
  ctaAlt: "Saber mais",
  blockTitle: "Serviços",
  items: [
    { label: "Serviço principal", meta: "01" },
    { label: "Serviço secundário", meta: "02" },
    { label: "Pacote completo", meta: "03" },
  ],
  infoTitle: "Contacto",
  info: ["Morada · Mapa", "Telefone · WhatsApp"],
};

const styles: Style[] = [
  {
    id: "minimal",
    label: "Minimal",
    note: "Clareza absoluta. Ideal para profissionais independentes e consultoria.",
    theme: { bg: "#F5F5F1", surface: "#FFFFFF", fg: "#111111", muted: "#6B6B66", accent: "#111111", accentFg: "#FFFFFF", font: "grotesk", radius: 4, layout: "center", pattern: "none" },
    content: { kicker: "Consultoria · Lisboa e online" },
  },
  {
    id: "bold",
    label: "Bold",
    note: "Impacto imediato. Para marcas que querem ser lembradas.",
    theme: { bg: "#0E1116", surface: "#171B23", fg: "#FFFFFF", muted: "#9AA3B2", accent: "#D4FF3A", accentFg: "#0E1116", font: "display", radius: 0, layout: "editorial", pattern: "grid" },
    content: { title: "Impossível de ignorar." },
  },
  {
    id: "luxury",
    label: "Luxury",
    note: "Elegância e tempo. Para estética, hotelaria e serviços premium.",
    theme: { bg: "#100F0D", surface: "#1A1815", fg: "#EEE7D9", muted: "#8F877A", accent: "#C9A96B", accentFg: "#100F0D", font: "serif", radius: 0, layout: "editorial", pattern: "stripes" },
    content: { title: "Uma experiência, não um serviço." },
  },
  {
    id: "local",
    label: "Local & próximo",
    note: "Caloroso e direto. Para barbearias, restaurantes e negócios de bairro.",
    theme: { bg: "#FFF4E8", surface: "#FFFFFF", fg: "#2A1D14", muted: "#86705F", accent: "#E5562A", accentFg: "#FFFFFF", font: "grotesk", radius: 999, layout: "split", pattern: "dots" },
    content: { title: "Aqui ao lado, sempre que precisares." },
  },
  {
    id: "tech",
    label: "Tech",
    note: "Preciso e técnico. Para oficinas, eletricistas e serviços especializados.",
    theme: { bg: "#0B0F17", surface: "#131926", fg: "#E7ECF5", muted: "#7D8798", accent: "#22D3EE", accentFg: "#0B0F17", font: "mono", radius: 4, layout: "split", pattern: "grid" },
    content: { title: "Diagnóstico claro. Trabalho certo." },
  },
];

export function Showcase() {
  const [active, setActive] = useState(1);
  const s = styles[active];

  return (
    <section className="section overflow-x-clip" aria-labelledby="showcase-title">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">(05) Website Showcase</p>
            <SplitText id="showcase-title" as="h2" text={"Um negócio.\nCinco personalidades."} serif={["personalidades."]} className="display display-md mt-5" />
          </div>
          <p data-reveal className="text-[var(--color-fg-soft)] lg:col-span-4 lg:col-start-9">
            Experimenta: escolhe um estilo e vê o mesmo website transformar-se. Cada projeto que fazemos começa por encontrar a
            personalidade certa para o teu negócio.
          </p>
        </div>

        <div role="tablist" aria-label="Estilos de website" className="mt-12 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {styles.map((st, i) => (
            <button
              key={st.id}
              role="tab"
              id={`tab-${st.id}`}
              aria-selected={active === i}
              aria-controls="showcase-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  const n = (i + (e.key === "ArrowRight" ? 1 : -1) + styles.length) % styles.length;
                  setActive(n);
                  document.getElementById(`tab-${styles[n].id}`)?.focus();
                }
              }}
              className={`relative min-h-[46px] flex-none rounded-full border px-5 text-sm font-medium transition-all duration-500 ${
                active === i ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]" : "border-[var(--line)] text-[var(--color-fg-soft)] hover:border-[#3a4352]"
              }`}
            >
              <span className="mr-2 font-mono text-[10px] opacity-60">0{i + 1}</span>
              {st.label}
            </button>
          ))}
        </div>

        <div id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} className="mt-8">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-10 -z-10 rounded-full opacity-40 blur-[100px] transition-colors duration-1000"
              style={{ background: `radial-gradient(closest-side, ${s.theme.accent}55, transparent)` }}
            />
            <BrowserFrame url="oteunegocio.pt">
              <div className="aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-[16/8.5]">
                <div key={s.id} className="h-full animate-[swap_0.9s_cubic-bezier(0.16,1,0.3,1)]">
                  <MiniSite theme={s.theme} content={{ ...base, ...s.content }} />
                </div>
              </div>
            </BrowserFrame>
          </div>
          <p className="mt-5 flex items-center gap-3 text-sm text-[var(--muted)]" aria-live="polite">
            <span className="h-2 w-2 rounded-full" style={{ background: s.theme.accent }} />
            <span>
              <strong className="font-medium text-white">{s.label}</strong> — {s.note}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
