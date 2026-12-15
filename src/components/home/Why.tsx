import { TiltCard } from "@/components/ui/TiltCard";
import { SplitText } from "@/components/ui/SplitText";

const reasons = [
  {
    t: "Feito à medida, nunca template",
    d: "Cada website nasce do zero, com uma identidade própria. O teu negócio não é genérico — o teu site também não deve ser.",
    v: "layers",
    span: "md:col-span-2",
  },
  { t: "Pensado para converter", d: "CTAs, WhatsApp, marcações e formulários no sítio certo. Bonito, mas com objetivo.", v: "funnel", span: "" },
  { t: "Mobile primeiro", d: "A maioria dos teus clientes vai ver-te no telemóvel. Desenhamos primeiro para eles.", v: "phone", span: "" },
  { t: "Rápido por natureza", d: "Código moderno, imagens otimizadas e SEO técnico de base. Velocidade é confiança.", v: "speed", span: "" },
  { t: "Comunicação clara", d: "Sem jargão técnico. Explicamos cada passo e decidimos contigo.", v: "chat", span: "" },
  {
    t: "Preparado para crescer",
    d: "Uma base modular, pronta para novas páginas, funcionalidades e integrações quando o teu negócio precisar.",
    v: "grow",
    span: "md:col-span-2",
  },
];

function Visual({ v }: { v: string }) {
  const c = "stroke-[var(--accent)]";
  switch (v) {
    case "layers":
      return (
        <div className="relative h-full w-full">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute rounded-xl border border-[var(--line)] bg-[var(--surface)] transition-transform duration-700 group-hover:translate-x-[var(--dx)]"
              style={{ inset: `${10 + i * 10}% ${30 - i * 10}% ${30 - i * 10}% ${10 + i * 10}%`, ["--dx" as string]: `${i * 8}px`, borderColor: i === 2 ? "var(--accent)" : undefined }}
            />
          ))}
        </div>
      );
    case "funnel":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" fill="none" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={10 + i * 12} y={8 + i * 16} width={100 - i * 24} height="9" rx="4.5" className={i === 3 ? "fill-[var(--accent)]" : "fill-[#262C37]"} />
          ))}
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="44" y="4" width="32" height="72" rx="7" className="stroke-[#3a4352]" strokeWidth="1.5" />
          <rect x="50" y="16" width="20" height="4" rx="2" className="fill-[var(--accent)]" />
          <rect x="50" y="26" width="20" height="22" rx="3" className="fill-[#262C37]" />
          <rect x="50" y="58" width="20" height="8" rx="4" className="fill-[var(--accent)]" />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 120 80" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M20 66a40 40 0 0180 0" className="stroke-[#262C37]" strokeWidth="6" strokeLinecap="round" />
          <path d="M20 66a40 40 0 0168-28" className={c} strokeWidth="6" strokeLinecap="round" />
          <path d="M60 66l22-26" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "chat":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-4">
          <span className="self-start rounded-2xl rounded-bl-sm bg-[#262C37] px-3 py-1.5 text-xs">O que é preciso?</span>
          <span className="self-end rounded-2xl rounded-br-sm bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[var(--accent-ink)]">Explicamos tudo.</span>
        </div>
      );
    default:
      return (
        <svg viewBox="0 0 160 80" className="h-full w-full" fill="none" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={14 + i * 28} y={70 - (i + 1) * 12} width="20" height={(i + 1) * 12} rx="3" className={i === 4 ? "fill-[var(--accent)]" : "fill-[#262C37]"} />
          ))}
        </svg>
      );
  }
}

export function Why() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow">(06) Why DigitalBoost?</p>
          <SplitText id="why-title" as="h2" text={"Porque um website\ntem de trabalhar."} serif={["trabalhar."]} className="display display-md mt-5" />
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r.t} data-reveal data-delay={(i % 3) * 0.08} className={r.span}>
              <TiltCard className="group flex h-full flex-col justify-between gap-10 p-7 md:p-8">
                <div className="h-28 md:h-32">
                  <Visual v={r.v} />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.03em] md:text-2xl">{r.t}</h3>
                  <p className="mt-3 max-w-md text-[var(--muted)]">{r.d}</p>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
